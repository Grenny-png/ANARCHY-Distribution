import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../server.mjs';

let app;
let base;
before(async () => {
  app = createApp();
  await new Promise(resolve => app.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${app.address().port}`;
});
after(async () => { await new Promise(resolve => app.close(resolve)); });

test('Primary and compatibility feeds return the same checked identity', async () => {
  const first = await fetch(base + '/repo.json');
  const second = await fetch(base + '/plugin/repo.json?cache=1');
  assert.equal(first.status, 200);
  assert.match(first.headers.get('content-type'), /^application\/json/);
  const body = await first.text();
  assert.equal(await second.text(), body);
  const [plugin] = JSON.parse(body);
  assert.equal(plugin.InternalName, 'ANARCHY');
  assert.equal(plugin.AssemblyVersion, '0.1.330.0');
  assert.equal(plugin.DalamudApiLevel, 15);
  assert.equal(plugin.DownloadLinkInstall, 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.330.0/ANARCHY-anarch-buzz.zip');
});

test('HEAD returns metadata without a response body', async () => {
  for (const path of ['/', '/repo.json', '/healthz', '/README.md', '/release-manifest.json']) {
    const get = await fetch(base + path);
    const bytes = await get.arrayBuffer();
    const head = await fetch(base + path, { method: 'HEAD' });
    assert.equal(head.status, 200);
    assert.equal(Number(head.headers.get('content-length')), bytes.byteLength);
    assert.equal(await head.text(), '');
  }
});

test('Health reports only public service status and is not cached', async () => {
  for (const path of ['/health', '/healthz']) {
    const response = await fetch(base + path);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.deepEqual(await response.json(), { status: 'ok', service: 'anarchy-distribution', version: '0.1.330.0' });
  }
});

test('Download routes redirect only to fixed public release assets', async () => {
  for (const prefix of ['/releases/v0.1.330.0/', '/releases/download/v0.1.330.0/', '/releases/latest/']) {
    const response = await fetch(base + prefix + 'ANARCHY-anarch-buzz.zip?url=https://example.com', { redirect: 'manual' });
    assert.equal(response.status, 307);
    assert.equal(response.headers.get('location'), 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.330.0/ANARCHY-anarch-buzz.zip');
  }
});

test('Corrected buzz domain and historical download aliases use the new immutable asset', async () => {
  const page = await (await fetch(base + '/')).text();
  assert.match(page, /https:\/\/gith\.anarch\.buzz\/repo\.json/);
  assert.match(page, /https:\/\/anarch\.buzz/);
  assert.doesNotMatch(page, /anarch\.xyz/);
  for (const prefix of ['/releases/v0.1.330.0/', '/releases/download/v0.1.330.0/', '/releases/latest/']) {
    const response = await fetch(base + prefix + 'ANARCHY.zip', { redirect: 'manual' });
    assert.equal(response.status, 307);
    assert.equal(response.headers.get('location'), 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.330.0/ANARCHY-anarch-buzz.zip');
  }
});

test('Unknown paths, release assets and private directories are never served', async () => {
  for (const path of ['/unknown', '/.git/config', '/_release/ANARCHY-anarch-buzz.zip', '/_verification/Prepare-Distribution.py', '/server.mjs', '/releases/v9.9.9.9/ANARCHY-anarch-buzz.zip', '/releases/latest/private.zip', '/%2e%2e/%2e%2e/Windows/win.ini', '/?url=https://example.com/no-proxy']) {
    const response = await fetch(base + path, { redirect: 'manual' });
    assert.equal(response.status, path.startsWith('/?') ? 200 : 404);
    assert.equal(response.headers.get('location'), null);
  }
});

test('Write methods fail and public documents have safe response headers', async () => {
  const response = await fetch(base + '/repo.json', { method: 'POST', body: 'changed' });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get('allow'), 'GET, HEAD');
  const doc = await fetch(base + '/CREDITS.md');
  assert.equal(doc.status, 200);
  assert.equal(doc.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(doc.headers.get('x-frame-options'), 'DENY');
  assert.match(await doc.text(), /ShaalaXIV/);
});
