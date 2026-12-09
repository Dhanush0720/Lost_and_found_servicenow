import { GlideRecord } from './glide-mock.ts'
import { computeMatchScore, getBand, tokenizeCleanText } from '../src/server/business-rules/scoring-engine.ts'
let pass = 0, fail = 0
const ok = (c: boolean, n: string, extra = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (extra ? '  ' + extra : '')) }
const rec = (o: any) => { const g = new GlideRecord('t'); g.cur = o; return g }
const base = { category: 'phone', last_seen_location: 'lib', last_seen_date: '2026-12-01 10:00:00' }
const fbase = { category: 'phone', found_location: 'lib', found_date: '2026-12-01 14:00:00' }
const s = (l: any, f: any) => computeMatchScore(rec({ ...base, ...l }), rec({ ...fbase, ...f }))

let r = s({ item_title: 'Samsung phone', brand: 'Samsung', colour: 'black', description: 'cracked screen blue cover' }, { item_title: 'Samsung mobile', brand: 'samsung', colour: 'Black', description: 'blue cover, screen cracked' })
ok(r.score >= 75, 'full agreement is High', JSON.stringify(r))
r = s({ brand: 'Samsung', colour: 'black', item_title: 'phone' }, { brand: 'Apple', colour: 'black', item_title: 'phone' })
ok(r.score <= 49 && r.breakdown.brand === -15, 'brand contradiction penalised and capped in Low', JSON.stringify(r))
r = s({ colour: 'black', item_title: 'phone' }, { colour: 'white', item_title: 'phone' })
ok(r.breakdown.colour === -15 && r.score < 75, 'colour contradiction penalised')
r = s({ colour: 'navy blue', item_title: 'phone' }, { colour: 'blue', item_title: 'phone' })
ok(r.breakdown.colour === 10, 'colour family partial credit')
r = s({ item_title: 'phone' }, { item_title: 'phone' })
ok(r.breakdown.brand === 0 && r.breakdown.colour === 0 && r.score <= 74, 'blank brand/colour: no bonus, no penalty, not High', JSON.stringify(r))
r = computeMatchScore(rec({ category: 'phone' }), rec({ category: 'phone' }))
ok(r.score <= 34, 'category-only data cannot score high (min denominator)', JSON.stringify(r))
r = s({ item_title: 'phone' }, { item_title: 'phone', found_date: '2026-11-28 10:00:00' })
ok(r.breakdown.date_conflict === 1 && r.score <= 49, 'found before last seen: date 0, flagged, capped', JSON.stringify(r))
ok(tokenizeCleanText('My AirPods with the case').join(',') === 'earphone,case' && tokenizeCleanText('wireless earbuds').includes('earphone'), 'synonyms + stop words', tokenizeCleanText('My AirPods with the case').join(','))
ok(tokenizeCleanText('[WA_PHONE:+9198] Reported via WhatsApp from X\nkeys').join(',') === 'key', 'WhatsApp boilerplate stripped, stemming')
ok(getBand(80) === 'high' && getBand(60) === 'medium' && getBand(30) === 'low', 'bands unchanged')
// ---- Photo part (AI Lens descriptions) ----
const PL = { ai_photo_status: 'done', ai_photo_description: 'A tan leather backpack with gold zippers and two front pockets', ai_photo_tags: 'backpack, tan, leather, gold zipper' }
const PF = { ai_photo_status: 'done', ai_photo_description: 'Brown leather rucksack, gold zipper pulls, two zipped front pockets', ai_photo_tags: 'bag, brown, leather, zipper' }
const PX = { ai_photo_status: 'done', ai_photo_description: 'A black smartphone with a cracked screen protector', ai_photo_tags: 'phone, black, cracked screen' }
const bag = { item_title: 'bag', colour: 'brown', description: 'leather bag' }
const plain = s(bag, bag)
const withPhoto = s({ ...bag, ...PL }, { ...bag, ...PF })
ok(withPhoto.breakdown.photo > 0, 'similar photos earn photo points', JSON.stringify(withPhoto))
const vagueL = { item_title: 'bag', colour: 'brown', description: 'left it after class' }, vagueF = { item_title: 'backpack', colour: 'tan', description: 'handed in by a cleaner' }
const vague = s(vagueL, vagueF), vaguePhoto = s({ ...vagueL, ...PL }, { ...vagueF, ...PF })
ok(vague.score < 100 && vaguePhoto.score > vague.score, 'similar photos raise a score that is not already full', vague.score + ' -> ' + vaguePhoto.score)
const diff = s({ ...bag, ...PL }, { ...bag, ...PX })
ok(diff.score === plain.score && !diff.breakdown.contradiction, 'different photos never lower the score or count as a contradiction', JSON.stringify(diff))
ok(diff.breakdown.photo >= 0 && diff.breakdown.photo < withPhoto.breakdown.photo, 'different photos earn fewer photo points')
const oneSide = s({ ...bag, ...PL }, bag)
ok(oneSide.breakdown.photo === undefined && oneSide.score === plain.score && oneSide.breakdown.available === plain.breakdown.available, 'a photo on one side only is left out')
const notDone = s({ ...bag, ...PL, ai_photo_status: 'no_image' }, { ...bag, ...PF })
ok(notDone.breakdown.photo === undefined, 'a description without status Done is ignored')
const nb = { item_title: 'bag', description: 'leather bag' }
const noBrandColour = s({ ...nb, ...PL }, { ...nb, ...PL })
ok(noBrandColour.score <= 74, 'identical photos alone cannot make a match High without brand or colour', JSON.stringify(noBrandColour))
const brandClash = s({ ...bag, brand: 'Wildcraft', ...PL }, { ...bag, brand: 'Skybags', ...PL })
ok(brandClash.score <= 49, 'a brand contradiction still caps the score in Low with identical photos', JSON.stringify(brandClash))
const dateClash = s({ ...bag, ...PL }, { ...bag, ...PL, found_date: '2026-11-28 10:00:00' })
ok(dateClash.score <= 49, 'a found-before-lost date still caps the score in Low with identical photos')

console.log(`\n${pass} passed, ${fail} failed`)
if (fail) process.exitCode = 1
