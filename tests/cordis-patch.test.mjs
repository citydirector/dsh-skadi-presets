// Run: node --test tests/cordis-patch.test.mjs
// Line-based reader for the rows these presets use; no YAML dependency.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { test } from 'node:test'

const patch = readFileSync(new URL('../cordis.patch.yml', import.meta.url), 'utf8')

// Returns every `- id:` / `name:` row, ignoring comments and block scalar bodies
// so that persona or plan-mode prose cannot be read as a plugin row.
function readRows(text) {
  const rows = []
  let blockIndent = -1
  let last
  for (const line of text.split(/\r?\n/)) {
    const indent = line.search(/\S/)
    if (indent < 0) continue
    if (blockIndent >= 0 && indent > blockIndent) continue
    blockIndent = /:\s*[|>][-+]?\s*$/.test(line) ? indent : -1
    const id = /^\s*- id: (\S+)\s*$/.exec(line)
    if (id) {
      last = { id: id[1], indent }
      rows.push(last)
      continue
    }
    const name = /^\s*name: (.+?)\s*$/.exec(line)
    if (name && last && indent === last.indent + 2) last.name = name[1].replace(/^'(.*)'$/, '$1')
    const exposedTool = /^\s*exposedTool: (\S+)\s*$/.exec(line)
    if (exposedTool && last && indent === last.indent + 4) last.exposedTool = exposedTool[1]
    if (last && indent === last.indent + 2 && line.trim() === 'disabled: true') last.disabled = true
  }
  return rows
}

function presetPlugins(id) {
  const rows = readRows(patch)
  const start = rows.findIndex((row) => row.id === `preset-${id}`)
  assert.notEqual(start, -1, `missing preset row: ${id}`)
  const end = rows.findIndex((row, i) => i > start && row.indent <= rows[start].indent)
  return rows.slice(start + 1, end < 0 ? rows.length : end)
}

// `registries` lists what the preset mounts itself. An empty list means the preset
// inherits the native registry that the host composition provides.
const presets = [
  { id: 'skadi', exposedTool: 'cua_run_code', registries: [] },
  { id: 'skadi-ptc', exposedTool: 'cua', registries: ['@deepseek-ai/dsh-tool-registry-ptc'] },
]

for (const { id, exposedTool, registries } of presets) {
  test(`${id}: mounts the correct computer use interface once`, () => {
    const rows = presetPlugins(id)
    const cua = rows.filter((row) => row.name === '@deepseek-ai/dsh-tool-cua')
    assert.equal(cua.length, 1)
    assert.equal(cua[0].id, 'tool-cua')
    assert.equal(cua[0].exposedTool, exposedTool)
    assert.ok(!cua[0].disabled)
    const i = rows.indexOf(cua[0])
    assert.equal(rows[i - 1]?.id, 'tool-jobs')
    assert.equal(rows[i + 1]?.id, 'tool-schedule')
  })

  test(`${id}: loads Cordis inspection before present and keeps the market disabled`, () => {
    const rows = presetPlugins(id)
    const ids = rows.map((row) => row.id)
    assert.equal(new Set(ids).size, ids.length)
    const inspect = rows.filter((row) => row.name === '@deepseek-ai/dsh-tool-cordis')
    assert.equal(inspect.length, 1)
    assert.ok(!inspect[0].disabled)
    const i = rows.indexOf(inspect[0])
    assert.equal(ids[i + 1], 'present')
    if (id === 'skadi-ptc') assert.equal(ids[i - 1], 'tool-registry-ptc')
    assert.equal(rows.find((row) => row.id === 'tool-plugin-market')?.disabled, true)
  })

  test(`${id}: mounts progress-updates once`, () => {
    const names = presetPlugins(id).map((row) => row.name)
    assert.equal(names.filter((name) => name === '@deepseek-ai/dsh-progress-updates').length, 1)
  })

  test(`${id}: mounts the expected tool registry`, () => {
    const names = presetPlugins(id).map((row) => row.name)
    assert.deepEqual(names.filter((name) => name?.startsWith('@deepseek-ai/dsh-tool-registry')), registries)
  })
}
