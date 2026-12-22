import { before, after, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
  assert.equal(body, readFileSync(new URL('../repo.json', import.meta.url), 'utf8'));
  const [plugin] = JSON.parse(body);
  assert.equal(plugin.InternalName, 'ANARCHY');
  assert.equal(plugin.Author, 'ANARCHY');
  assert.equal(plugin.AssemblyVersion, '0.1.353.0');
  assert.equal(plugin.DalamudApiLevel, 15);
  assert.equal(plugin.Description, 'Bring your venue to life with games, music, cinema, lighting and shared activities. Manage your venue through the ANARCHY portal.');
  assert.equal(plugin.Punchline, 'Games, music and venue tools for FFXIV.');
  assert.equal(plugin.DownloadLinkInstall, 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.353.0/ANARCHY.zip');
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
    assert.deepEqual(await response.json(), { status: 'ok', service: 'anarchy-distribution', version: '0.1.353.0' });
  }
});

test('Download routes redirect only to fixed public release assets', async () => {
  for (const prefix of ['/releases/v0.1.353.0/', '/releases/download/v0.1.353.0/', '/releases/latest/']) {
    const response = await fetch(base + prefix + 'ANARCHY-grenny.zip?url=https://example.com', { redirect: 'manual' });
    assert.equal(response.status, 307);
    assert.equal(response.headers.get('location'), 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.353.0/ANARCHY.zip');
  }
});

test('Current grenny hosts and historical download aliases use the new immutable asset', async () => {
  const page = await (await fetch(base + '/')).text();
  assert.match(page, /https:\/\/anarchgith\.grenny\.lol\/repo\.json/);
  assert.match(page, /https:\/\/aportal\.grenny\.lol/);
  assert.doesNotMatch(page, /anarch\.xyz/);
  for (const prefix of ['/releases/v0.1.353.0/', '/releases/download/v0.1.353.0/', '/releases/latest/']) {
    const response = await fetch(base + prefix + 'ANARCHY-anarch-buzz.zip', { redirect: 'manual' });
    assert.equal(response.status, 307);
    assert.equal(response.headers.get('location'), 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.353.0/ANARCHY.zip');
  }
});

test('Historical release routes stay fixed aliases to the current version', async () => {
  for (const prefix of ['/releases/v0.1.352.0/', '/releases/download/v0.1.352.0/', '/releases/v0.1.351.0/', '/releases/download/v0.1.351.0/', '/releases/v0.1.350.0/', '/releases/download/v0.1.350.0/', '/releases/v0.1.349.0/', '/releases/download/v0.1.349.0/', '/releases/v0.1.348.0/', '/releases/download/v0.1.348.0/', '/releases/v0.1.347.0/', '/releases/download/v0.1.347.0/', '/releases/v0.1.346.0/', '/releases/download/v0.1.346.0/', '/releases/v0.1.345.0/', '/releases/download/v0.1.345.0/', '/releases/v0.1.344.0/', '/releases/download/v0.1.344.0/', '/releases/v0.1.343.0/', '/releases/download/v0.1.343.0/', '/releases/v0.1.342.0/', '/releases/download/v0.1.342.0/', '/releases/v0.1.341.0/', '/releases/download/v0.1.341.0/', '/releases/v0.1.340.0/', '/releases/download/v0.1.340.0/', '/releases/v0.1.339.0/', '/releases/download/v0.1.339.0/', '/releases/v0.1.338.0/', '/releases/download/v0.1.338.0/', '/releases/v0.1.337.0/', '/releases/download/v0.1.337.0/', '/releases/v0.1.336.0/', '/releases/download/v0.1.336.0/', '/releases/v0.1.335.0/', '/releases/download/v0.1.335.0/', '/releases/v0.1.334.0/', '/releases/download/v0.1.334.0/', '/releases/v0.1.333.0/', '/releases/download/v0.1.333.0/', '/releases/v0.1.332.0/', '/releases/download/v0.1.332.0/', '/releases/v0.1.331.0/', '/releases/download/v0.1.331.0/', '/releases/v0.1.330.0/', '/releases/download/v0.1.330.0/']) {
    for (const name of ['ANARCHY.zip', 'ANARCHY-grenny.zip', 'ANARCHY-anarch-buzz.zip']) {
      const response = await fetch(base + prefix + name, { redirect: 'manual' });
      assert.equal(response.status, 307);
      assert.equal(response.headers.get('location'), 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.353.0/ANARCHY.zip');
    }
    for (const name of ['SHA256SUMS.txt', 'SHA256SUMS-grenny.txt', 'SHA256SUMS-anarch-buzz.txt']) {
      const response = await fetch(base + prefix + name, { redirect: 'manual' });
      assert.equal(response.status, 307);
      assert.equal(response.headers.get('location'), 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.353.0/SHA256SUMS.txt');
    }
  }
});

test('Unknown paths, release assets and private directories are never served', async () => {
  for (const path of ['/unknown', '/.git/config', '/_release/ANARCHY-grenny.zip', '/_verification/Prepare-Distribution.py', '/server.mjs', '/releases/v9.9.9.9/ANARCHY-grenny.zip', '/releases/latest/private.zip', '/%2e%2e/%2e%2e/Windows/win.ini', '/?url=https://example.com/no-proxy']) {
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
  assert.match(await doc.text(), /original client remains proprietary/i);
});
