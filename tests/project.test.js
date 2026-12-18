// Run: npm.cmd test
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createServer } from '../server.js';

const read = (file) => fs.readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');

test('package.json has the dev, check and test scripts', () => {
  const pkg = JSON.parse(read('package.json'));
  for (const name of ['dev', 'check', 'test']) assert.ok(pkg.scripts[name], `missing script: ${name}`);
});

test('app.js finds the #message element with document.querySelector', () => {
  assert.match(read('public/app.js'), /document\.querySelector\('#message'\)/);
});

test('app.js has no merge conflict markers', () => {
  assert.doesNotMatch(read('public/app.js'), /^(<{7}|={7}|>{7})/m);
});

test('the dev server sends the page', async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, resolve));
  const { port } = server.address();
  try {
    const response = await fetch(`http://localhost:${port}/`);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /<p id="message">/);
  } finally {
    server.close();
  }
});
