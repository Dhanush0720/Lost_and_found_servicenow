import { DB, PROPS, GlideRecord } from './glide-mock.ts'
import { findCandidateFoundItems, saveMatchVerdict, sanitizeForAi } from '../src/server/ai-agent/match-tools.ts'
import { blendScore } from '../src/server/business-rules/scoring-engine.ts'
import { rescoreFoundItemOnUpdate } from '../src/server/business-rules/process-found-item.ts'
import { rescoreLostItemOnUpdate } from '../src/server/business-rules/score-lost-item.ts'
let pass = 0, fail = 0
function ok(c: boolean, name: string) { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + name) }
const L = 'x_2334487_lost_and_lost_item', F = 'x_2334487_lost_and_found_item', M = 'x_2334487_lost_and_match'
function reset() {
  DB[L] = [{ sys_id: 'L1', number: 'LOST0001', state: 'open', category: 'electronics', item_title: 'AirPods', brand: 'Apple', colour: 'white', description: 'white AirPods case with a scratch. call me 9876543210 or a@b.com', last_seen_location: 'lib', last_seen_date: '2026-12-01 10:00:00', reporter: 'U1' }]
  DB[F] = [
    { sys_id: 'F1', number: 'FOUND0001', state: 'stored', category: 'electronics', item_title: 'Earbuds', brand: 'Apple', colour: 'white', description: 'wireless earbuds in a small case, scratched', found_location: 'lib', found_date: '2026-12-01 15:00:00' },
    { sys_id: 'F2', number: 'FOUND0002', state: 'stored', category: 'book', item_title: 'Textbook', colour: 'blue', found_location: 'canteen', found_date: '2026-11-01 10:00:00' },
    { sys_id: 'F3', number: 'FOUND0003', state: 'returned', category: 'electronics', item_title: 'AirPods', brand: 'Apple', colour: 'white', found_location: 'lib', found_date: '2026-12-01 10:00:00' },
  ]
  DB[M] = []
  for (const k of Object.keys(PROPS)) delete PROPS[k]
}

// Find Candidate Found Items
reset()
let r = findCandidateFoundItems({ lost_number: 'LOST0001' })
ok(r.status === 'success' && r.lost_item.number === 'LOST0001', 'finds the lost report by number')
ok(r.candidates.length === 1 && r.candidates[0].number === 'FOUND0001', 'only stored items in the same category are candidates')
ok(typeof r.candidates[0].rule_score === 'number', 'each candidate carries its rule score')
const text = JSON.stringify(r)
ok(!text.includes('9876543210') && !text.includes('a@b.com') && !text.includes('U1'), 'no phone, email or user id given to the agent')
ok(findCandidateFoundItems({ lost_number: 'LOST9999' }).status === 'error', 'unknown lost report: error message')
ok(findCandidateFoundItems({}).status === 'error', 'missing lost number: error message')

// Photo descriptions reach the agent only when AI Lens produced one
reset()
Object.assign(DB[F][0], { ai_photo_status: 'done', ai_photo_description: 'White wireless earbuds case, scratched lid', ai_photo_tags: 'earbuds, white' })
Object.assign(DB[L][0], { ai_photo_status: 'no_image', ai_photo_description: '' })
r = findCandidateFoundItems({ lost_number: 'LOST0001' })
ok(r.candidates[0].photo_description.startsWith('White wireless earbuds case') && r.candidates[0].photo_description.includes('Tags: earbuds, white'), 'the photo description and tags are given to the agent')
ok(r.lost_item.photo_description === '', 'no photo description when the photo was not usable')

// Save Match Verdict
reset()
r = saveMatchVerdict({ lost_number: 'LOST0001', found_number: 'FOUND0001', ai_score: '90', reason: 'Same earbuds' })
const m = DB[M][0]
ok(r.status === 'success' && DB[M].length === 1, 'saves one match suggestion')
ok(m.status === 'suggested' && m.scoring_method === 'rules_ai' && m.ai_score === 90 && m.ai_reason === 'Same earbuds', 'suggestion keeps the agent score and reason for staff review')
ok(m.confidence_score === blendScore(m.rule_score, 90, 40), 'final score blends rule and agent scores (default weight 40)')
reset(); PROPS['x_2334487_lost_and.ai.weight'] = '100'
r = saveMatchVerdict({ lost_number: 'LOST0001', found_number: 'FOUND0001', ai_score: 70, reason: 'x' })
ok(r.final_score === 70, 'weight property is used')
reset()
r = saveMatchVerdict({ lost_number: 'LOST0001', found_number: 'FOUND0002', ai_score: 0, reason: 'different' })
ok(r.status === 'skipped' && DB[M].length === 0, 'low combined score with no existing match: nothing saved')
reset(); DB[M].push({ sys_id: 'X', lost_item: 'L1', found_item: 'F1', confidence_score: 40, status: 'accepted' })
saveMatchVerdict({ lost_number: 'LOST0001', found_number: 'FOUND0001', ai_score: 10, reason: 'x' })
ok(DB[M][0].confidence_score === 40 && DB[M][0].status === 'accepted', 'accepted match never overwritten')
ok(saveMatchVerdict({ lost_number: 'LOST0001', found_number: 'FOUND0001', ai_score: 'abc' }).status === 'error', 'bad score: error message')

// A photo description that arrives after the agent ran must not wipe the agent's opinion
const PHOTO = { ai_photo_status: 'done', ai_photo_description: 'White wireless earbuds case, scratched lid', ai_photo_tags: 'earbuds, white' }
function update(table: string, row: any, changes: any, rule: any) {
  const before = { ...row }
  Object.assign(row, changes)
  rule(GlideRecord.wrap(table, row), GlideRecord.wrap(table, before))
}
reset()
saveMatchVerdict({ lost_number: 'LOST0001', found_number: 'FOUND0001', ai_score: 90, reason: 'Same earbuds' })
update(L, DB[L][0], PHOTO, rescoreLostItemOnUpdate)
ok(DB[M][0].ai_score === 90 && DB[M][0].ai_reason === 'Same earbuds' && DB[M][0].scoring_method === 'rules_ai', 'lost photo described later: AI score and reason kept')
update(F, DB[F][0], PHOTO, rescoreFoundItemOnUpdate)
ok(DB[M][0].ai_score === 90 && DB[M][0].ai_reason === 'Same earbuds', 'found photo described later: AI score and reason kept')
ok(JSON.parse(DB[M][0].score_breakdown).photo > 0 && DB[M][0].confidence_score === blendScore(DB[M][0].rule_score, 90, 40), 'the new rule score with photo points is blended with the kept AI score')
update(F, DB[F][0], { brand: 'Sony' }, rescoreFoundItemOnUpdate)
ok(DB[M][0].ai_score === '' && DB[M][0].ai_reason === '' && DB[M][0].scoring_method === 'rules' && DB[M][0].confidence_score === DB[M][0].rule_score, 'brand changed: the outdated AI opinion is cleared')
update(L, DB[L][0], { ai_photo_description: 'White case' }, rescoreLostItemOnUpdate)
ok(DB[M][0].scoring_method === 'rules' && DB[M][0].ai_score === '', 'photo change on a rule-only match stays rule-only')

// Helpers
ok(sanitizeForAi('[WA_PHONE:+919876543210] Reported via WhatsApp from Ravi (+91 98765 43210)\nblue bottle') === 'blue bottle', 'sanitizer strips WhatsApp header')
ok(blendScore(80, 20, 50) === 50 && blendScore(80, 20, 0) === 80, 'blend formula')
console.log(`\n${pass} passed, ${fail} failed`)
if (fail) process.exitCode = 1
