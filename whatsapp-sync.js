/**
 * Auto-Sync Bridge: Listens for incoming WhatsApp messages on Open-WA
 * and forwards each new incoming message ONCE to ServiceNow Inbound Webhook.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const OPENWA_URL = 'http://localhost:8080';
const SERVICENOW_URL = 'https://dev502183.service-now.com/api/x_2334487_lost_and/whatsapp/inbound';
const STATE_FILE = path.join(__dirname, '.open-wa', 'processed-msgs.json');

// Ignore ancient messages older than 15 minutes when first discovered without saved state
const START_CUTOFF_SEC = Math.floor(Date.now() / 1000) - (15 * 60);

console.log('WhatsApp to ServiceNow Live Sync Bridge started.');
console.log('Watching for incoming messages on ' + OPENWA_URL + '...');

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

function isIgnoredChatOrMessage(chat, msg) {
    if (!msg || !msg.id) return true;
    if (msg.fromMe) return true;
    if (!msg.body || typeof msg.body !== 'string' || !msg.body.trim()) return true;

    const chatId = String(chat.id || msg.from || '').toLowerCase();
    if (chatId === '0@c.us' || chatId.includes('status@broadcast') || chatId.includes('@newsletter') || chatId.includes('@g.us')) {
        return true;
    }

    const lowerBody = msg.body.trim().toLowerCase();
    if (
        lowerBody.startsWith('you said :') ||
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
let isPolling = false;

async function checkMessages() {
    if (isPolling) return; // Prevent concurrent overlapping polls
    isPolling = true;

    try {
        const chatsRes = await httpGetJson(`${OPENWA_URL}/api/chats/getAll`);
        if (!chatsRes || !Array.isArray(chatsRes.data)) return;

        for (const chat of chatsRes.data) {
            const chatId = String(chat.id || '');
            if (!chatId || chatId === '0@c.us' || chatId.includes('status@broadcast')) continue;

            // Only inspect chats with unread messages or unseen latest message key
            const lastKey = chat.lastReceivedKey;
            const lastId = lastKey ? (lastKey.$1 || lastKey._serialized || lastKey.id) : null;
            const hasNewLastKey = Boolean(lastKey && !lastKey.fromMe && lastId && !processedMsgIds.has(lastId));
            if (!(chat.unreadCount > 0 || hasNewLastKey)) continue;

            const msgsRes = await httpGetJson(`${OPENWA_URL}/api/messages/getAll?chatId=${encodeURIComponent(chatId)}`);
            if (!msgsRes || !Array.isArray(msgsRes.data)) continue;

            for (const msg of msgsRes.data) {
                const msgId = String(msg.id || '');
                if (!msgId || processedMsgIds.has(msgId)) continue;

                // Mark processed right away (before network call) and skip old history
                processedMsgIds.add(msgId);
                saveProcessedIds(processedMsgIds);

                if (isIgnoredChatOrMessage(chat, msg)) continue;
                if (msg.t && msg.t < START_CUTOFF_SEC) continue;

                const senderPhone = (chat.contact && chat.contact.phoneNumber) ? chat.contact.phoneNumber : (msg.sender && msg.sender.id) || msg.from;
                const senderName = (chat.contact && chat.contact.pushname) ? chat.contact.pushname : (chat.formattedTitle || 'WhatsApp User');

                console.log(`\nNew WhatsApp Message from ${senderName} (${senderPhone}):`);
                console.log(`"${msg.body}"`);

                const payload = {
                    message_id: msgId,
                    from: senderPhone,
                    sender: { pushname: senderName },
                    body: msg.body,
                };

                const snResponse = await postToServiceNow(payload);
                console.log('ServiceNow Response:', snResponse);

                // Mark chat read via POST (Open-WA v5 API)
                await httpPostJson(`${OPENWA_URL}/api/chats/markAsRead`, { chatId });
            }
        }
    } catch (err) {
        // Silently retry on next interval
    } finally {
        isPolling = false;
    }
}

function httpGetJson(url) {
    return new Promise((resolve) => {
        http.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(data)); } catch (e) { resolve(null); }
            });
        }).on('error', () => resolve(null));
    });
}

function httpPostJson(url, bodyObj) {
    return new Promise((resolve) => {
        try {
            const dataStr = JSON.stringify(bodyObj);
            const urlObj = new URL(url);
            const req = http.request({
                hostname: urlObj.hostname,
                port: urlObj.port || 80,
                path: urlObj.pathname,
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Content-Length': Buffer.byteLength(dataStr),
                },
            }, (res) => {
                let out = '';
                res.on('data', chunk => out += chunk);
                res.on('end', () => resolve(out));
            });
            req.on('error', () => resolve(null));
            req.write(dataStr);
            req.end();
        } catch (e) {
            resolve(null);
        }
    });
}

function postToServiceNow(payload) {
    return new Promise((resolve) => {
        const dataStr = JSON.stringify(payload);
        const urlObj = new URL(SERVICENOW_URL);
        const options = {
            hostname: urlObj.hostname,
            port: 443,
            path: urlObj.pathname,
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(dataStr),
            },
        };

        const req = https.request(options, (res) => {
            let resData = '';
            res.on('data', chunk => resData += chunk);
            res.on('end', () => {
                try { resolve(JSON.parse(resData)); } catch (e) { resolve(resData); }
            });
        });
        req.on('error', (e) => resolve({ error: e.message }));
        req.write(dataStr);
        req.end();
    });
}

setInterval(checkMessages, 3000);
checkMessages();
