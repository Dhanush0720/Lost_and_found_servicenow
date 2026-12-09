// Lightweight in-memory stand-in for the ServiceNow Glide APIs used by the server scripts (tests only).
export const DB: Record<string, any[]> = {}
export const PROPS: Record<string, string> = {}
export const LOG: string[] = []
export const ROLES: string[] = []
export const EVENTS: any[] = []
export const ATT_B64: Record<string, string> = {}
export const HTTP: { calls: any[], reply: (body: any) => { status: number, body: string } } = { calls: [], reply: () => ({ status: 500, body: '' }) }
export const FLAGS = { interactive: true }
export const gs = {
  isInteractive() { return FLAGS.interactive },
  getProperty(k: string, d?: string) { return k in PROPS ? PROPS[k] : (d ?? '') },
  warn(m: string) { LOG.push('WARN ' + m) }, error(m: string) { LOG.push('ERR ' + m) }, info(m: string) { LOG.push('INFO ' + m) },
  addErrorMessage(m: string) { LOG.push('MSG ' + m) }, addInfoMessage(m: string) { LOG.push('INFO_MSG ' + m) }, hasRole(r: string) { return ROLES.includes(r) }, getUserID() { return 'ME' }, getUserName() { return 'me' },
  hoursAgoStart(n: number) { return new Date(Date.now() - n * 36e5).toISOString().slice(0, 19).replace('T', ' ') },
  daysAgoStart(n: number) { return new Date(Date.now() - n * 864e5).toISOString().slice(0, 10) + ' 00:00:00' },
  eventQueue(n: string, gr: any, p1: string, p2: string) { EVENTS.push({ n, p1 }) },
}
export class GlideDateTime { v: number; constructor(s?: string) { this.v = s ? Date.parse(String(s).replace(' ', 'T') + 'Z') : Date.now() } getNumericValue() { return this.v } addDaysUTC(d: number) { this.v += d * 864e5 } toString() { return new Date(this.v).toISOString() } getValue() { return new Date(this.v).toISOString().slice(0, 19).replace('T', ' ') } }
let seq = 0
const cmp = (r: any, [f, op, v]: any[]) => {
  const x = String(r[f] ?? '')
  if (op === '=') return x === String(v); if (op === '!=') return x !== String(v)
  if (op === '<') return x !== '' && x < String(v)
  if (op === 'IN') return String(v).split(',').includes(x); if (op === 'ENDSWITH') return x.endsWith(String(v))
  if (op === 'STARTSWITH') return x.startsWith(String(v)); if (op === '>=') return x !== '' && x >= String(v)
  throw new Error('op ' + op)
}
export class GlideRecord {
  t: string; q: any[][] = []; rows: any[] = []; i = -1; cur: any = null; limit = 1e9; aborted = false; isNew = false
  constructor(t: string) { this.t = t; DB[t] = DB[t] || [] }
  static wrap(t: string, row: any) { const g = new GlideRecord(t); g.cur = row; return g }
  getTableName() { return this.t }
  get(a: string, b?: string) { this.cur = (b === undefined ? DB[this.t].find(r => r.sys_id === a) : DB[this.t].find(r => r[a] === b)) || null; return !!this.cur }
  addQuery(f: string, a: any, b?: any) { const c = [b === undefined ? [f, '=', a] : [f, a, b]]; this.q.push(c); return { addOrCondition: (f2: string, a2: any, b2?: any) => c.push(b2 === undefined ? [f2, '=', a2] : [f2, a2, b2]) } }
  addActiveQuery() {}
  desc = ''
  orderBy() {} orderByDesc(f: string) { this.desc = f }
  setLimit(n: number) { this.limit = n }
  query() { let rows = DB[this.t].filter(r => this.q.every(g => g.some(c => cmp(r, c)))); if (this.desc) rows = rows.slice().sort((a, b) => String(b[this.desc] ?? '').localeCompare(String(a[this.desc] ?? ''))); this.rows = rows.slice(0, this.limit); this.i = -1 }
  next() { this.i++; this.cur = this.rows[this.i] || null; return !!this.cur }
  getValue(f: string) { return this.cur ? (this.cur[f] ?? null) : null }
  getDisplayValue(f: string) { const v = this.getValue(f); return v ? String(v).toUpperCase() : '' }
  setValue(f: string, v: any) { this.cur[f] = v instanceof GlideDateTime ? v.toString() : v }
  initialize() { this.cur = {}; this.isNew = true }
  insert() { this.cur.sys_id = this.t.slice(-4) + (++seq); DB[this.t].push(this.cur); return this.cur.sys_id }
  update() { return this.cur.sys_id }
  getUniqueValue() { return this.cur.sys_id }
  isNewRecord() { return this.isNew }
  setAbortAction(b: boolean) { this.aborted = b }
  setWorkflow() {}
}
// Same behaviour as GlideRecord in the mock; ACLs are not simulated
export class GlideRecordSecure extends GlideRecord {}
export class GlideSysAttachment { getContentBase64(att: any) { return ATT_B64[att.getUniqueValue()] || '' } }
// Imported by the WhatsApp handler; only its pure text helpers run under test
export class GlideAggregate {}
export class RESTMessageV2 {
  r: any = { headers: {} }
  setEndpoint(u: string) { this.r.url = u } setHttpMethod(m: string) { this.r.method = m } setHttpTimeout(t: number) { this.r.timeout = t }
  setRequestHeader(k: string, v: string) { this.r.headers[k] = v } setRequestBody(b: string) { this.r.body = b }
  execute() { HTTP.calls.push(this.r); const x = HTTP.reply(JSON.parse(this.r.body)); return { getStatusCode: () => x.status, getBody: () => x.body } }
}
// @servicenow/glide/sn_one_extend (AI Lens); tests replace executeSecure with a fake
export const OneExtendUtil: any = { executeSecure() { throw new Error('OneExtendUtil.executeSecure not faked') } }
