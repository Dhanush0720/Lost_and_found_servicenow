// Photo describer: guards before and after the AI Lens call, and when a photo is (not) sent again.
import { DB, LOG, GlideRecord, OneExtendUtil } from './glide-mock.ts'
import {
    checkPhotoAttachment, parseLensResponse, describeItemPhoto, describePhotoOnInsert, describeNewPhotos,
    AI_LENS_CAPABILITY, SWEEP_MAX_CALLS, RETRY_MAX_CALLS,
} from '../src/server/ai/photo-describer.ts'
let pass = 0, fail = 0
const ok = (c: boolean, n: string) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n) }
const L = 'x_2334487_lost_and_lost_item', F = 'x_2334487_lost_and_found_item', A = 'sys_attachment', LOGT = 'sys_generative_ai_log'

// Fake AI Lens: records each call and replies with whatever `lensReply` returns
const calls: string[] = []
let lensReply: (attId: string) => any = () => ({})
OneExtendUtil.executeSecure = (body: any) => {
    const attId = body.executionRequests[0].payload.attachment[0]
    calls.push(attId)
    return { status: 'completed', capabilities: { [AI_LENS_CAPABILITY]: lensReply(attId) } }
}
const reply = (text: string, logId = '') => () => ({ status: 'success', response: text, logId })
const reset = () => { for (const k of Object.keys(DB)) DB[k] = []; LOG.length = 0; calls.length = 0 }
const now = (minsAgo = 0) => new Date(Date.now() - minsAgo * 6e4).toISOString().slice(0, 19).replace('T', ' ')
const item = (t: string, id: string, extra: any = {}) => { new GlideRecord(t); DB[t].push({ sys_id: id, ...extra }) }
const photo = (id: string, t: string, itemId: string, extra: any = {}) => {
    new GlideRecord(A)
    DB[A].push({ sys_id: id, table_name: t, table_sys_id: itemId, content_type: 'image/png', size_bytes: '141555', sys_created_on: now(), ...extra })
}
const att = (id: string) => { const g = new GlideRecord(A); g.get(id); return g }
const row = (t: string, id: string) => DB[t].find((r: any) => r.sys_id === id)
const BACKPACK = '{"description":"A tan leather backpack with gold zippers","tags":["Backpack","tan","leather"]}'

// ---- pre-call guard ----
ok(checkPhotoAttachment('image/png', 141555).ok, 'a normal png passes')
ok(checkPhotoAttachment('image/jpeg; charset=binary', 50000).ok, 'a jpeg with parameters passes')
ok(!checkPhotoAttachment('image/png', 282).ok, 'a 282-byte png is too small')
ok(!checkPhotoAttachment('image/webp', 50000).ok, 'webp is not supported by AI Lens')
ok(!checkPhotoAttachment('image/heic', 50000).ok, 'heic is not supported by AI Lens')
ok(!checkPhotoAttachment('image/png', 20 * 1024 * 1024).ok, 'a 20 MB file is too large')

// ---- post-call guard ----
let p = parseLensResponse('```json\n' + BACKPACK + '\n```')
ok(p.ok && p.description.startsWith('A tan leather backpack'), 'code fences are stripped')
ok(p.tags.join(',') === 'backpack,tan,leather', 'tags are lower-cased')
p = parseLensResponse(BACKPACK)
ok(p.ok, 'plain JSON parses')
p = parseLensResponse('{"description":"NO_IMAGE","tags":[]}')
ok(!p.ok && p.noImage, 'NO_IMAGE is not stored as a description')
ok(!parseLensResponse('I think this is a backpack').ok, 'text without JSON is rejected')
ok(!parseLensResponse('{"description": "a bag",').ok, 'broken JSON is rejected')
ok(!parseLensResponse('').ok, 'an empty reply is rejected')
ok(!parseLensResponse('{"description":"bag"}').ok, 'a description under 10 characters is rejected')
p = parseLensResponse('{"description":"A black phone with a cracked screen","tags":["a,b","phone","Phone"]}')
ok(p.tags.join('|') === 'a b|phone', 'commas inside tags are removed and duplicates dropped')

// ---- describing one photo ----
reset(); item(L, 'L1'); photo('A1', 'ZZ_YY' + L, 'L1'); lensReply = reply(BACKPACK)
ok(describeItemPhoto(L, 'L1', att('A1')) === 'done', 'a good photo is described')
ok(row(L, 'L1').ai_photo_description.startsWith('A tan leather backpack') && row(L, 'L1').ai_photo_tags === 'backpack, tan, leather', 'description and tags are stored')
ok(row(L, 'L1').ai_photo_source === 'A1', 'the source attachment is stored')
ok(describeItemPhoto(L, 'L1', att('A1')) === '' && calls.length === 1, 'the same photo is not described twice')

reset(); item(L, 'L2'); photo('A2', L, 'L2', { size_bytes: '282' }); lensReply = reply(BACKPACK)
ok(describeItemPhoto(L, 'L2', att('A2')) === 'no_image' && calls.length === 0, 'a tiny photo is skipped without calling AI Lens')
ok(!row(L, 'L2').ai_photo_description, 'nothing is stored for a tiny photo')

reset(); item(F, 'F1'); photo('A3', F, 'F1'); lensReply = reply('{"description":"NO_IMAGE","tags":[]}')
ok(describeItemPhoto(F, 'F1', att('A3')) === 'no_image', 'a NO_IMAGE reply sets No usable image')

reset(); item(F, 'F2'); photo('A4', F, 'F2'); new GlideRecord(LOGT); DB[LOGT].push({ sys_id: 'LOG1', prompt_token_count: '77' }); lensReply = reply(BACKPACK, 'LOG1')
ok(describeItemPhoto(F, 'F2', att('A4')) === 'no_image' && !row(F, 'F2').ai_photo_description, 'a call with too few prompt tokens is not trusted')
reset(); item(F, 'F3'); photo('A5', F, 'F3'); new GlideRecord(LOGT); DB[LOGT].push({ sys_id: 'LOG2', prompt_token_count: '340' }); lensReply = reply(BACKPACK, 'LOG2')
ok(describeItemPhoto(F, 'F3', att('A5')) === 'done', 'a call that included the image is trusted')

reset(); item(F, 'F4'); photo('A6', F, 'F4'); lensReply = () => ({ status: 'error', error: 'provider down' })
ok(describeItemPhoto(F, 'F4', att('A6')) === 'error' && row(F, 'F4').ai_photo_status === 'error', 'an AI Lens failure sets Error')
lensReply = reply(BACKPACK)
ok(describeItemPhoto(F, 'F4', att('A6')) === 'done', 'a photo that hit an error is tried again')
lensReply = () => { throw new Error('boom') }
item(F, 'F5'); photo('A7', F, 'F5')
ok(describeItemPhoto(F, 'F5', att('A7')) === 'error', 'an exception from AI Lens is caught')

reset(); item(L, 'L3', { ai_photo_status: 'done', ai_photo_source: 'OLD', ai_photo_description: 'old' }); photo('A8', L, 'L3'); lensReply = reply(BACKPACK)
ok(describeItemPhoto(L, 'L3', att('A8')) === 'done' && row(L, 'L3').ai_photo_source === 'A8', 'a new photo replaces the old description')
ok(describeItemPhoto('x_2334487_lost_and_claim', 'C1', att('A8')) === '', 'other tables are ignored')

// ---- insert rule ----
reset(); item(L, 'L4'); photo('OLDER', 'ZZ_YY' + L, 'L4', { sys_created_on: now(5) }); photo('NEWER', 'ZZ_YY' + L, 'L4'); lensReply = reply(BACKPACK)
describePhotoOnInsert(GlideRecord.wrap(L, row(L, 'L4')))
ok(calls.join() === 'NEWER' && row(L, 'L4').ai_photo_source === 'NEWER', 'the insert rule describes the newest catalog photo')
reset(); item(L, 'L5'); lensReply = reply(BACKPACK)
describePhotoOnInsert(GlideRecord.wrap(L, row(L, 'L5')))
ok(calls.length === 0 && !row(L, 'L5').ai_photo_status, 'a report without a photo is left alone')

// ---- 10-minute job ----
reset(); lensReply = reply(BACKPACK)
item(L, 'L6'); photo('P1', L, 'L6')                                  // desk paperclip photo, new
item(F, 'F6'); photo('P2', 'ZZ_YY' + F, 'F6')                        // catalog photo, new
item(F, 'F7', { ai_photo_status: 'done', ai_photo_source: 'P3' }); photo('P3', F, 'F7')   // already described
item(L, 'L7'); photo('P4', L, 'L7', { sys_created_on: now(300) })    // older than 2 hours
photo('P5', 'x_2334487_lost_and_claim', 'C1')                        // not a lost or found item
ok(describeNewPhotos() === 2 && calls.sort().join() === 'P1,P2', 'the job describes only new, undescribed photos on lost and found items')
ok(describeNewPhotos() === 0, 'a second run does nothing')
reset(); lensReply = reply(BACKPACK)
for (let i = 0; i < SWEEP_MAX_CALLS + 5; i++) { item(F, 'FX' + i); photo('PX' + i, F, 'FX' + i) }
ok(describeNewPhotos() === SWEEP_MAX_CALLS, 'the job stops at ' + SWEEP_MAX_CALLS + ' AI calls per run')

// ---- retrying photos in Error, whatever their age ----
reset(); lensReply = reply(BACKPACK)
item(L, 'E1', { ai_photo_status: 'error', ai_photo_source: 'OLD1', sys_updated_on: now(120) }); photo('OLD1', 'ZZ_YY' + L, 'E1', { sys_created_on: now(12 * 60) })
item(F, 'E2', { ai_photo_status: 'error', ai_photo_source: 'OLD2', sys_updated_on: now(10) }); photo('OLD2', F, 'E2', { sys_created_on: now(12 * 60) })
ok(describeNewPhotos() === 1 && calls.join() === 'OLD1' && row(L, 'E1').ai_photo_status === 'done', 'an old photo in Error is retried once its last try is over an hour old')
ok(row(F, 'E2').ai_photo_status === 'error', 'a photo that failed less than an hour ago waits')
reset(); lensReply = reply(BACKPACK)
for (let i = 0; i < RETRY_MAX_CALLS + 3; i++) { item(F, 'EX' + i, { ai_photo_status: 'error', sys_updated_on: now(120) }); photo('PE' + i, F, 'EX' + i, { sys_created_on: now(600) }) }
ok(describeNewPhotos() === RETRY_MAX_CALLS, 'at most ' + RETRY_MAX_CALLS + ' retries per run')

console.log(`\n${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
