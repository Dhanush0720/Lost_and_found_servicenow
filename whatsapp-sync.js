/**
 * OpenWA <-> ServiceNow Bridge for Lost & Found AI
 *
 * 1. Inbound: Polls OpenWA (port 2785, session `lost-found-ai`) for new incoming messages,
 *    resolves @lid senders to real phone numbers, and forwards each message ONCE to ServiceNow.
 * 2. Outbound: Runs an @open-wa/wa-automate compatible HTTP bridge on port 8080
 *    (POST /api/messages/sendText and POST /sendText) so ServiceNow replies via ngrok
 *    are forwarded to OpenWA's /api/sessions/:sessionId/messages/send-text endpoint.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const crypto = require('crypto');

const CONFIG_FILE = path.join(__dirname, '.open-wa', 'config.json');
const STATE_FILE = path.join(__dirname, '.open-wa', 'processed-msgs.json');

function loadConfig() {
  let fileCfg = {};
  try {
    if (fs.existsSync(CONFIG_FILE)) {
      fileCfg = JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
    }
  } catch (err) {
    console.warn('Could not load .open-wa/config.json:', err.message);
  }
  return {
    openwaUrl: (process.env.OPENWA_URL || fileCfg.openwaUrl || 'http://localhost:2785').replace(/\/+$/, ''),
    sessionId: process.env.OPENWA_SESSION_ID || fileCfg.sessionId || '',
    sessionName: fileCfg.sessionName || 'lost-found-ai',
    apiKey: process.env.OPENWA_API_KEY || fileCfg.apiKey || '',
    webhookSecret: process.env.SERVICENOW_WEBHOOK_SECRET || fileCfg.webhookSecret || '',
    bridgePort: Number(process.env.BRIDGE_PORT || fileCfg.bridgePort || 8080),
    // Shared key ServiceNow must send in the api_key header (system property x_2334487_lost_and.openwa.api_key)
    bridgeApiKey: process.env.BRIDGE_API_KEY || fileCfg.bridgeApiKey || '',
    bridgeHost: process.env.BRIDGE_HOST || fileCfg.bridgeHost || '127.0.0.1',
    serviceNowUrl:
      process.env.SERVICENOW_URL ||
      fileCfg.serviceNowUrl ||
      'https://dev502183.service-now.com/api/x_2334487_lost_and/whatsapp/inbound',
  };
}

const config = loadConfig();
if (!config.sessionId) {
  console.error('Missing OPENWA_SESSION_ID or .open-wa/config.json sessionId.');
  process.exit(1);
}
const SESSION_BASE = `${config.openwaUrl}/api/sessions/${config.sessionId}`;

// Ignore ancient messages older than 15 minutes when first discovered without saved state
const START_CUTOFF_SEC = Math.floor(Date.now() / 1000) - 15 * 60;
const CONTACT_CACHE_TTL_MS = 10 * 60 * 1000;

function loadProcessedIds() {
  try {
    if (fs.existsSync(STATE_FILE)) {
      const raw = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8'));
      if (Array.isArray(raw)) {
        return new Set(raw);
      }
    }
  } catch (e) {
    console.warn('Could not load processed message cache:', e.message);
  }
  return new Set();
}

function saveProcessedIds(idSet) {
  try {
    const dir = path.dirname(STATE_FILE);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    // Keep last 2000 IDs to avoid unbounded growth
    const arr = Array.from(idSet).slice(-2000);
    fs.writeFileSync(STATE_FILE, JSON.stringify(arr, null, 2), 'utf8');
  } catch (e) {
    console.warn('Could not persist processed message cache:', e.message);
  }
}

function isImageMessage(msg) {
  if (!msg) return false;
  const t = String(msg.type || '').toLowerCase();
  const mime = String(msg.mimetype || msg.mimeType || '').toLowerCase();
  return t === 'image' || mime.startsWith('image/') || (Boolean(msg.hasMedia) && (!t || t === 'image'));
}

function getMessageText(msg) {
  const caption = msg.caption ? String(msg.caption).trim() : '';
  if (caption) return caption;
  const rawBody = typeof msg.body === 'string' ? msg.body.trim() : '';
  // Guard against raw base64 thumbnails placed inside msg.body on image messages
  if (isImageMessage(msg) && /^[A-Za-z0-9+/=\r\n]{120,}$/.test(rawBody)) {
    return '';
  }
  return rawBody;
}

function isIgnoredChatOrMessage(chat, msg) {
  if (!msg || !msg.id) return true;
  if (msg.fromMe) return true;
  if (msg.isStatusBroadcast) return true;
  if (chat.isGroup || (chat.kind && chat.kind !== 'individual')) return true;

  const textBody = getMessageText(msg);
  const hasPhoto = isImageMessage(msg);
  if (!textBody && !hasPhoto) return true;

  const chatId = String(chat.id || msg.chatId || msg.from || '').toLowerCase();
  if (
    !chatId ||
    chatId === '0@c.us' ||
    chatId.includes('status@broadcast') ||
    chatId.includes('@newsletter') ||
    chatId.includes('@g.us') ||
    chatId.includes('@broadcast')
  ) {
    return true;
  }

  const lowerBody = textBody.toLowerCase();
  if (
    lowerBody.startsWith('you said :') ||
    lowerBody.startsWith('lost & found report confirmed') ||
    lowerBody.includes('report id: lost') ||
    lowerBody.includes('report id: found') ||
    lowerBody.includes('configure your whatsapp sandbox') ||
    lowerBody.startsWith('lost & found alert:') ||
    lowerBody.startsWith('lost & found update:') ||
    lowerBody.includes('your found report has been recorded in desk custody as') ||
    lowerBody.includes('your lost property report has been recorded as')
  ) {
    return true;
  }

  return false;
}

const processedMsgIds = loadProcessedIds();
const lastChatTimestamp = new Map();
const contactCache = new Map();
let isPolling = false;

async function resolveContact(contactId) {
  if (!contactId) return null;
  const cached = contactCache.get(contactId);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }
  const res = await openwaRequest('GET', `${SESSION_BASE}/contacts/${encodeURIComponent(contactId)}`);
  if (res.statusCode >= 200 && res.statusCode < 300 && res.json) {
    contactCache.set(contactId, { data: res.json, expiresAt: Date.now() + CONTACT_CACHE_TTL_MS });
    return res.json;
  }
  return null;
}

async function fetchImageAttachment(msg) {
  if (!isImageMessage(msg)) return null;

  const defaultMime = String(msg.mimetype || msg.mimeType || 'image/jpeg');
  if (msg.mediaData && typeof msg.mediaData === 'string') {
    return { base64: msg.mediaData, mime: defaultMime };
  }
  if (msg.base64 && typeof msg.base64 === 'string') {
    return { base64: msg.base64, mime: defaultMime };
  }

  const encodedId = encodeURIComponent(String(msg.id));
  const candidateUrls = [
    `${SESSION_BASE}/messages/${encodedId}/media`,
    `${SESSION_BASE}/messages/${encodedId}/download`,
  ];

  for (const url of candidateUrls) {
    const res = await openwaRequestRaw('GET', url);
    if (res.statusCode >= 200 && res.statusCode < 300) {
      if (res.contentType && res.contentType.startsWith('image/') && res.buffer && res.buffer.length > 0) {
        return { base64: res.buffer.toString('base64'), mime: res.contentType.split(';')[0] };
      }
      if (res.json) {
        const b64 = res.json.data || res.json.base64 || res.json.mediaData || res.json.content;
        if (b64 && typeof b64 === 'string') {
          return { base64: b64, mime: res.json.mimetype || res.json.mimeType || defaultMime };
        }
      }
    }
  }

  // Last-resort fallback: thumbnail stored in msg.body on image messages
  const rawBody = typeof msg.body === 'string' ? msg.body.trim() : '';
  if (/^[A-Za-z0-9+/=\r\n]{120,}$/.test(rawBody)) {
    return { base64: rawBody, mime: defaultMime };
  }

  return null;
}

async function resolveSenderInfo(chat, msg) {
  const rawFrom = String(msg.from || chat.id || '');
  let contact = null;
  if (rawFrom.endsWith('@lid') || msg.isLidSender) {
    contact = await resolveContact(rawFrom);
  }

  let senderPhone = '';
  if (contact && contact.number) {
    senderPhone = String(contact.number).replace(/[^0-9]/g, '');
  } else if (contact && contact.id && !String(contact.id).endsWith('@lid')) {
    senderPhone = String(contact.id).replace(/@.*/, '').replace(/[^0-9]/g, '');
  } else if (!rawFrom.endsWith('@lid')) {
    senderPhone = rawFrom.replace(/@.*/, '').replace(/[^0-9]/g, '');
  } else if (chat.name) {
    // OpenWA often populates chat.name as "+91 863 942 0870" for unsaved @lid contacts
    const digitsFromName = String(chat.name).replace(/[^0-9]/g, '');
    if (digitsFromName.length >= 7) {
      senderPhone = digitsFromName;
    }
  }

  if (!senderPhone) {
    senderPhone = rawFrom.replace(/@.*/, '');
  }

  const senderName =
    (msg.contact && (msg.contact.pushName || msg.contact.name)) ||
    (contact && (contact.pushName || contact.name)) ||
    chat.name ||
    'WhatsApp User';

  return { senderPhone, senderName };
}

async function checkMessages() {
  if (isPolling) return; // Prevent concurrent overlapping polls
  isPolling = true;

  try {
    const chatsRes = await openwaRequest('GET', `${SESSION_BASE}/chats?limit=50`);
    if (chatsRes.statusCode < 200 || chatsRes.statusCode >= 300 || !Array.isArray(chatsRes.json)) {
      return;
    }

    for (const chat of chatsRes.json) {
      const chatId = String(chat.id || '');
      if (!chatId || chat.isGroup || (chat.kind && chat.kind !== 'individual')) continue;
      if (chatId === '0@c.us' || chatId.includes('status@broadcast') || chatId.includes('@newsletter')) continue;

      const chatTs = Number(chat.timestamp || 0);
      const prevTs = lastChatTimestamp.get(chatId) || 0;
      const hasNewActivity = chat.unreadCount > 0 || (chatTs >= START_CUTOFF_SEC && chatTs > prevTs);
      if (!hasNewActivity) continue;

      lastChatTimestamp.set(chatId, chatTs);

      const msgsRes = await openwaRequest(
        'GET',
        `${SESSION_BASE}/messages/${encodeURIComponent(chatId)}/history?limit=20`,
      );
      if (msgsRes.statusCode < 200 || msgsRes.statusCode >= 300 || !Array.isArray(msgsRes.json)) {
        continue;
      }

      for (const msg of msgsRes.json) {
        const msgId = String(msg.id || '');
        if (!msgId || processedMsgIds.has(msgId)) continue;

        // Mark processed right away (before network call) and skip old history
        processedMsgIds.add(msgId);
        saveProcessedIds(processedMsgIds);

        if (isIgnoredChatOrMessage(chat, msg)) continue;

        const msgTs = Number(msg.timestamp || msg.t || 0);
        if (msgTs && msgTs < START_CUTOFF_SEC) continue;

        const { senderPhone, senderName } = await resolveSenderInfo(chat, msg);
        const messageText = getMessageText(msg) || 'Found item photo sent via WhatsApp';
        const attachment = await fetchImageAttachment(msg);

        console.log(`\nNew WhatsApp Message from ${senderName} (${senderPhone}):`);
        console.log(`"${messageText}"${attachment ? ' [+Image attached]' : ''}`);

        const payload = {
          message_id: msgId,
          from: `${senderPhone}@c.us`,
          sender: { pushname: senderName },
          body: messageText,
          has_media: Boolean(attachment),
          photo_data: attachment ? attachment.base64 : '',
          photo_mime: attachment ? attachment.mime : '',
        };

        const snResponse = await postJsonUrl(config.serviceNowUrl, payload);
        console.log('ServiceNow Response:', snResponse);

        const snResult = snResponse && snResponse.result ? snResponse.result : snResponse;
        if (
          snResult &&
          snResult.success &&
          !snResult.duplicate &&
          !snResult.ignored &&
          snResult.reply_message &&
          !snResult.reply_sent_by_sn
        ) {
          const replyRes = await openwaRequest('POST', `${SESSION_BASE}/messages/send-text`, {
            chatId,
            text: snResult.reply_message,
          });
          console.log(
            `[Reply] ${snResult.record_number || 'report'} -> ${chatId} (HTTP ${replyRes.statusCode})`,
          );
        }

        await openwaRequest('POST', `${SESSION_BASE}/chats/read`, { chatId });
      }
    }
  } catch (err) {
    console.warn('Poll error:', err.message);
  } finally {
    isPolling = false;
  }
}

function normalizeRecipientJid(recipient) {
  const raw = String(recipient || '').trim();
  if (!raw) return '';
  if (raw.includes('@')) return raw;
  const digits = raw.replace(/[^0-9]/g, '');
  return digits ? `${digits}@c.us` : raw;
}

function readRequestBody(req) {
  return new Promise((resolve) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => resolve(raw));
    req.on('error', () => resolve(''));
  });
}

function constantTimeEquals(a, b) {
  const bufA = Buffer.from(String(a || ''), 'utf8');
  const bufB = Buffer.from(String(b || ''), 'utf8');
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function startOutboundBridgeServer() {
  if (!config.bridgeApiKey) {
    console.error(
      'Outbound bridge NOT started: set BRIDGE_API_KEY (or bridgeApiKey in .open-wa/config.json) to the same value as ' +
        'the ServiceNow property x_2334487_lost_and.openwa.api_key. Refusing to run an unauthenticated relay.',
    );
    return;
  }
  const server = http.createServer(async (req, res) => {
    const reqPath = (req.url || '/').split('?')[0];

    if (req.method === 'GET' && (reqPath === '/' || reqPath === '/health')) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ ok: true }));
      return;
    }

    if (req.method === 'POST' && (reqPath === '/api/messages/sendText' || reqPath === '/sendText')) {
      const providedKey = String(req.headers['api_key'] || req.headers['x-api-key'] || '');
      if (!constantTimeEquals(providedKey, config.bridgeApiKey)) {
        res.writeHead(401, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Unauthorized' }));
        return;
      }
      const rawBody = await readRequestBody(req);
      let body;
      try {
        body = rawBody ? JSON.parse(rawBody) : {};
      } catch (_e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Invalid JSON body' }));
        return;
      }

      const chatId = normalizeRecipientJid(body.chatId || body.to);
      const text = String(body.text || body.content || '').trim();

      if (!chatId || !text) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Both recipient (to/chatId) and message (content/text) are required' }));
        return;
      }

      console.log(`\n[Outbound] Forwarding reply to ${chatId}: "${text.slice(0, 80)}"`);
      const fwd = await openwaRequest('POST', `${SESSION_BASE}/messages/send-text`, { chatId, text });
      res.writeHead(fwd.statusCode || 502, { 'Content-Type': 'application/json' });
      res.end(fwd.raw || JSON.stringify(fwd.json || { error: 'Bad gateway' }));
      return;
    }

    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Not found', path: reqPath }));
  });

  server.listen(config.bridgePort, config.bridgeHost, () => {
    console.log(`Outbound compatibility bridge listening on http://${config.bridgeHost}:${config.bridgePort} (api_key required)`);
    console.log(`  - Forwarding /api/messages/sendText & /sendText -> ${SESSION_BASE}/messages/send-text`);
  });

  server.on('error', (err) => {
    console.error(`Failed to bind bridge on port ${config.bridgePort}:`, err.message);
  });
}

function openwaRequestRaw(method, url, bodyObj) {
  return new Promise((resolve) => {
    try {
      const urlObj = new URL(url);
      const dataStr = bodyObj !== undefined ? JSON.stringify(bodyObj) : null;
      const headers = {
        Accept: 'application/json, image/*, */*',
      };
      if (config.apiKey) {
        headers['X-Api-Key'] = config.apiKey;
      }
      if (dataStr !== null) {
        headers['Content-Type'] = 'application/json';
        headers['Content-Length'] = Buffer.byteLength(dataStr);
      }

      const client = urlObj.protocol === 'https:' ? https : http;
      const req = client.request(
        {
          hostname: urlObj.hostname,
          port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
          path: urlObj.pathname + urlObj.search,
          method,
          headers,
        },
        (res) => {
          const chunks = [];
          res.on('data', (chunk) => {
            chunks.push(chunk);
          });
          res.on('end', () => {
            const buffer = Buffer.concat(chunks);
            const contentType = String(res.headers['content-type'] || '').toLowerCase();
            let raw = '';
            let json = null;
            if (!contentType.startsWith('image/')) {
              raw = buffer.toString('utf8');
              try {
                json = raw ? JSON.parse(raw) : null;
              } catch (_e) {
                json = null;
              }
            }
            resolve({ statusCode: res.statusCode || 500, contentType, buffer, raw, json });
          });
        },
      );

      req.on('error', (err) => {
        resolve({ statusCode: 502, contentType: 'application/json', buffer: Buffer.alloc(0), raw: JSON.stringify({ error: err.message }), json: { error: err.message } });
      });

      if (dataStr !== null) {
        req.write(dataStr);
      }
      req.end();
    } catch (err) {
      resolve({ statusCode: 500, contentType: 'application/json', buffer: Buffer.alloc(0), raw: JSON.stringify({ error: err.message }), json: { error: err.message } });
    }
  });
}

function openwaRequest(method, url, bodyObj) {
  return openwaRequestRaw(method, url, bodyObj);
}

function postJsonUrl(targetUrl, payload) {
  return new Promise((resolve) => {
    try {
      const dataStr = JSON.stringify(payload);
      const urlObj = new URL(targetUrl);
      const client = urlObj.protocol === 'https:' ? https : http;
      const req = client.request(
        {
          hostname: urlObj.hostname,
          port: urlObj.port || (urlObj.protocol === 'https:' ? 443 : 80),
          path: urlObj.pathname + urlObj.search,
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(dataStr),
            ...(config.webhookSecret ? { 'X-Webhook-Secret': config.webhookSecret } : {}),
          },
        },
        (res) => {
          let resData = '';
          res.on('data', (chunk) => {
            resData += chunk;
          });
          res.on('end', () => {
            try {
              resolve(JSON.parse(resData));
            } catch (_e) {
              resolve(resData);
            }
          });
        },
      );
      req.on('error', (e) => resolve({ error: e.message }));
      req.write(dataStr);
      req.end();
    } catch (e) {
      resolve({ error: e.message });
    }
  });
}

console.log('WhatsApp to ServiceNow Live Sync Bridge started.');
console.log(`OpenWA Gateway: ${config.openwaUrl} (session: ${config.sessionName} / ${config.sessionId})`);
console.log(`ServiceNow Webhook: ${config.serviceNowUrl}`);

startOutboundBridgeServer();
setInterval(checkMessages, 3000);
checkMessages();
