// Demo records carry fixed numbers; the auto-number counter must start above all of them,
// otherwise new records get numbers a demo record already holds (duplicate LOST0001006).
import { readFileSync } from 'node:fs'
let pass = 0, fail = 0
const ok = (c: boolean, n: string) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + n) }

const demo = readFileSync('src/fluent/demo-data/sample-items.now.ts', 'utf8')
const tables = { lost_item: 'lost-item', found_item: 'found-item', claim: 'claim' }
for (const [table, file] of Object.entries(tables)) {
  const src = readFileSync(`src/fluent/tables/${file}.now.ts`, 'utf8')
  const m = src.match(/autoNumber:\s*\{\s*prefix:\s*'(\w+)',\s*number:\s*(\d+),\s*numberOfDigits:\s*(\d+)/)
  ok(!!m, `${table}: autoNumber is defined`)
  if (!m) continue
  const [, prefix, start, digits] = m
  const records = [...demo.matchAll(/table:\s*'x_2334487_lost_and_(\w+)',\s*data:\s*\{\s*number:\s*'([A-Z]+)(\d+)'/g)].filter((r) => r[1] === table)
  ok(records.length > 0, `${table}: demo records found`)
  ok(records.every((r) => r[2] === prefix && r[3].length === Number(digits)), `${table}: demo numbers use ${prefix} with ${digits} digits`)
  const highest = Math.max(...records.map((r) => Number(r[3])))
  ok(Number(start) >= highest, `${table}: counter start ${start} is at or above the highest demo number ${highest}`)
  const nums = records.map((r) => r[3])
  ok(new Set(nums).size === nums.length, `${table}: demo numbers are unique`)
}
console.log(`\n${pass} passed, ${fail} failed`)
process.exit(fail ? 1 : 0)
