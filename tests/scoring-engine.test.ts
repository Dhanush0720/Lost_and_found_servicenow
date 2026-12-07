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
console.log(`\n${pass} passed, ${fail} failed`)
if (fail) process.exitCode = 1
