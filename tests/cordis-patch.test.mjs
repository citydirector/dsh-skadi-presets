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
  { id: 'skadi', registries: [] },
  { id: 'skadi-ptc', registries: ['@deepseek-ai/dsh-tool-registry-ptc'] },
]

for (const { id, registries } of presets) {
  test(`${id}: mounts progress-updates once`, () => {
    const names = presetPlugins(id).map((row) => row.name)
    assert.equal(names.filter((name) => name === '@deepseek-ai/dsh-progress-updates').length, 1)
  })

  test(`${id}: mounts the expected tool registry`, () => {
    const names = presetPlugins(id).map((row) => row.name)
    assert.deepEqual(names.filter((name) => name?.startsWith('@deepseek-ai/dsh-tool-registry')), registries)
  })
}
