// Runs the 20 pairs from the ATF test "matching accuracy on 40 records" through the scoring engine
// locally, so the ATF test is known to pass before it is deployed. The pairs are read from the ATF file
// itself, so the two cannot drift apart.
import { readFileSync } from 'node:fs'
import { GlideRecord } from './glide-mock.ts'
import { computeMatchScore, MATCH_THRESHOLD } from '../src/server/business-rules/scoring-engine.ts'

let pass = 0, fail = 0
const ok = (c: boolean, n: string, extra = '') => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n + (extra ? '  ' + extra : '')) }
const rec = (o: any) => { const g = new GlideRecord('t'); g.cur = o; return g }

const src = readFileSync(new URL('../src/fluent/tests/bulk-matching-test.now.ts', import.meta.url), 'utf8')
const pairs: string[][] = JSON.parse(src.match(/var pairs = (\[[\s\S]*?\n    \]);/)![1].replace(/'/g, '"'))
ok(pairs.length === 20, '20 pairs, so the ATF test inserts 40 records')

const lostOn = '2026-12-01 10:00:00', foundOn = '2026-12-01 14:00:00'
const lost = pairs.map((p) => ({ category: p[0], brand: p[1], colour: p[2], item_title: p[3], description: p[4], last_seen_date: lostOn }))
const found = pairs.map((p) => ({ category: p[0], brand: p[1], colour: p[2], item_title: p[5], description: p[6], found_date: foundOn, state: 'stored' }))

let correct = 0
for (let i = 0; i < lost.length; i++) {
    let best = -1, bestScore = -1, own = 0
    for (let j = 0; j < found.length; j++) {
        if (found[j].category !== lost[i].category) continue // the engine only compares within a category
        const s = computeMatchScore(rec(lost[i]), rec(found[j])).score
        if (j === i) own = s
        if (s > bestScore) { bestScore = s; best = j }
    }
    const good = best === i && own >= MATCH_THRESHOLD
    if (good) correct++
    ok(good, 'top match for "' + lost[i].item_title + '" is its own found item', 'own=' + own + ' best=' + found[best].item_title + ' ' + bestScore)
}
ok(correct === 20, 'all 20 lost reports get their own found item as the top suggestion', correct + '/20')

console.log(`\n${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
