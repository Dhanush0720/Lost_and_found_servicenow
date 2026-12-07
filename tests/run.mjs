// Runs every *.test.ts file in its own Node process and fails if any test fails.
import { readdirSync } from 'node:fs'
import { spawnSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
const dir = fileURLToPath(new URL('.', import.meta.url))
let failed = 0
for (const f of readdirSync(dir).filter((n) => n.endsWith('.test.ts')).sort()) {
  console.log('\n== ' + f)
  const r = spawnSync(process.execPath, ['--import', './tests/register.mjs', '--experimental-strip-types', '--no-warnings', 'tests/' + f], { stdio: 'inherit' })
  if (r.status !== 0) failed++
}
process.exit(failed ? 1 : 0)
