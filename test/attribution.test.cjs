const assert = require('node:assert/strict')
const { readFileSync } = require('node:fs')
const { join } = require('node:path')
const test = require('node:test')

test('the mobile overlay passes taps through except on its attribution link', () => {
  const css = readFileSync(join(__dirname, '../src/app/page.module.css'), 'utf8')
  const mobile = css.match(/@media\s*\(max-width:\s*1023px\)\s*\{([\s\S]*?)\n\}/)
  assert.ok(mobile)
  assert.match(mobile[1], /\.description div\s*\{[^}]*pointer-events:\s*none/)
  assert.match(mobile[1], /\.description a\s*\{[^}]*pointer-events:\s*auto/)
})
