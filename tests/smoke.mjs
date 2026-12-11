import assert from 'node:assert/strict';
import fs from 'node:fs';
import { IMAGES, SPICE_LOGO_SRC, TIP_QR_SRC } from '../src/assets/media.js';
import { catalog, navs, roles, winLines } from '../src/data/catalog.js';

// Verify embedded assets
assert.equal(Object.keys(IMAGES).length, 14, 'Expected 14 dish images');
for (const [k, v] of Object.entries(IMAGES)) {
  assert.ok(v.startsWith('data:image/'), `Expected data URI for image ${k}`);
}
assert.ok(SPICE_LOGO_SRC.startsWith('data:image/webp;base64,'), 'Expected valid logo data URI');
assert.ok(TIP_QR_SRC.startsWith('data:image/png;base64,'), 'Expected valid tip QR PNG data URI');

// Verify catalog & roles
assert.equal(catalog.length, 14, 'Expected 14 catalog dishes');
assert.deepEqual(roles, ['Owner', 'Customer', 'Waiter', 'Kitchen', 'Cashier']);
for (const r of roles) {
  assert.ok(Array.isArray(navs[r]) && navs[r].length > 0, `Expected navigation items for role ${r}`);
}
assert.equal(winLines.length, 8);

// Verify main.js does not have syntax errors via module URL check in build step and has window bindings
const mainSrc = fs.readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
assert.ok(mainSrc.includes('Object.assign(window,'), 'Expected window bindings for inline handlers');
assert.ok(fs.existsSync(new URL('../src/styles/main.css', import.meta.url)), 'Expected main.css');

console.log('All Spice Arena smoke checks passed.');
