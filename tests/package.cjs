// SPDX-License-Identifier: GPL-3.0-only
const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const root = path.join(__dirname, '../extension')
const manifest = require('../extension/manifest.json')

test('only the documented permissions are requested', () => {
  assert.deepEqual(manifest.permissions.slice().sort(),
    ['activeTab', 'debugger', 'scripting', 'storage', 'tabCapture'])
  assert.equal(manifest.host_permissions, undefined)
})

test('the package contains valid scripts and icon sizes', () => {
  const html = fs.readFileSync(path.join(root, 'compare.html'), 'utf8')
  const scripts = [...html.matchAll(/<script src="([^"]+)"/g)].map(match => match[1])
  assert.deepEqual(scripts, ['compare.js', 'coordinates.js', 'control.js'])
  for (const file of [manifest.background.service_worker, ...scripts]) {
    require('node:child_process').execFileSync(process.execPath, ['--check', path.join(root, file)])
  }
  for (const [size, file] of Object.entries(manifest.icons)) {
    const data = fs.readFileSync(path.join(root, file))
    assert.equal(data.readUInt32BE(16), Number(size))
    assert.equal(data.readUInt32BE(20), Number(size))
  }
})
