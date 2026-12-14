import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
new vm.Script(script)
const analyze = vm.runInNewContext(script.split('const fields =')[0] + '\nanalyze', { TextEncoder })
const cases = [
  [
    [
      "cart.ts:10-14 | Missing rounding\napi.ts:7 | Empty response",
      "cart.ts:12 | Check currency units\nui.ts:8-9 | Missing label"
    ],
    "BOTH  cart.ts:12-12\n  Claude: Missing rounding\n  Codex: Check currency units\nCLAUDE  api.ts:7 | Empty response\nCODEX  ui.ts:8-9 | Missing label"
  ],
  [
    [
      "x:1 | a",
      "x:2 | b"
    ],
    "CODEX  x:2"
  ],
  [
    [
      "x:4-1 | a",
      ""
    ],
    "throws:Invalid"
  ],
  [
    [
      "x:1-2 | a",
      "x:2-4 | b"
    ],
    "BOTH  x:2-2"
  ]
]
for (const [inputs, expected] of cases) {
  test(expected.slice(0, 55), () => {
    if (expected.startsWith('throws:')) {
      assert.throws(() => analyze(...inputs), new RegExp(expected.slice(7)))
    } else {
      assert.ok(analyze(...inputs).includes(expected))
    }
  })
}
