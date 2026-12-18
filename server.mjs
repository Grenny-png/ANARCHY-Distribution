import http from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const base = new URL('.', import.meta.url);
const release = 'https://github.com/Grenny-png/ANARCHY-Distribution/releases/download/v0.1.330.0/';
const assetNames = ['ANARCHY-grenny.zip', 'PsyDoom-native-source.zip', 'UnityDoorstop-v4.6.0-source.zip', 'SHA256SUMS-grenny.txt'];
const redirects = new Map(assetNames.flatMap(name => [
  [`/releases/v0.1.330.0/${name}`, release + name],
  [`/releases/download/v0.1.330.0/${name}`, release + name],
  [`/releases/latest/${name}`, release + name],
]));
for (const [alias, name] of [['ANARCHY.zip', 'ANARCHY-grenny.zip'], ['ANARCHY-anarch-buzz.zip', 'ANARCHY-grenny.zip'], ['SHA256SUMS.txt', 'SHA256SUMS-grenny.txt'], ['SHA256SUMS-anarch-buzz.txt', 'SHA256SUMS-grenny.txt']]) {
  for (const prefix of ['/releases/v0.1.330.0/', '/releases/download/v0.1.330.0/', '/releases/latest/']) redirects.set(prefix + alias, release + name);
}

export function createApp() {
  const feed = readFileSync(new URL('repo.json', base));
  const parsed = JSON.parse(feed);
  if (!Array.isArray(parsed) || parsed.length !== 1 || parsed[0].InternalName !== 'ANARCHY' ||
      parsed[0].DalamudApiLevel !== 15 || parsed[0].AssemblyVersion !== '0.1.330.0' ||
      ['DownloadLinkInstall', 'DownloadLinkUpdate', 'DownloadLinkTesting'].some(key => parsed[0][key] !== release + 'ANARCHY-grenny.zip')) {
    throw new Error('The checked-in ANARCHY feed has unexpected identity or download links.');
  }
  const documents = new Map([
    ['/repo.json', { body: feed, type: 'application/json; charset=utf-8' }],
    ['/plugin/repo.json', { body: feed, type: 'application/json; charset=utf-8' }],
    ...['README.md', 'DEPENDENCIES.md', 'CREDITS.md', 'SOURCES.md', 'PUBLIC-DISTRIBUTION.md', 'release-manifest.json'].map(name => [
      '/' + name, { body: readFileSync(new URL(name, base)), type: name.endsWith('.json') ? 'application/json; charset=utf-8' : 'text/plain; charset=utf-8' },
    ]),
  ]);
  const index = Buffer.from(`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ANARCHY / INSTALL</title><style>body{background:#080e0d;color:#d8ebe2;font:16px system-ui;margin:8vh auto;padding:24px;max-width:700px;border-top:2px solid #51bd91}h1{letter-spacing:.16em}a{color:#70d5ad}code{overflow-wrap:anywhere}li{margin:12px 0}</style><h1>ANARCHY / INSTALL</h1><p>Dalamud API 15 · Windows x64 · v0.1.330.0</p><p>Add this custom plugin repository in Dalamud settings:</p><p><a href="/repo.json"><code>https://anarchgith.grenny.lol/repo.json</code></a></p><ul><li><a href="/README.md">Installation</a></li><li><a href="/DEPENDENCIES.md">Backend and separate game assets</a></li><li><a href="https://github.com/Grenny-png/ANARCHY-Distribution/releases/tag/v0.1.330.0">Release downloads</a></li><li><a href="/CREDITS.md">Credits</a> · <a href="/SOURCES.md">Component source</a> · <a href="/release-manifest.json">Hashes</a></li><li><a href="https://aportal.grenny.lol">Venue portal</a></li></ul></html>`);
  const health = Buffer.from('{"status":"ok","service":"anarchy-distribution","version":"0.1.330.0"}\n');
  return http.createServer((request, response) => {
    const send = (status, body, type = 'text/plain; charset=utf-8', extra = {}) => {
      const bytes = Buffer.isBuffer(body) ? body : Buffer.from(body);
      response.writeHead(status, {
        'Content-Type': type, 'Content-Length': bytes.length,
        'Cache-Control': status === 200 && !request.url?.startsWith('/health') ? 'public, max-age=60' : 'no-store',
        'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY',
        'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
        ...extra,
      });
      response.end(request.method === 'HEAD' ? undefined : bytes);
    };
    if (request.method !== 'GET' && request.method !== 'HEAD') return send(405, 'Method not allowed.\n', undefined, { Allow: 'GET, HEAD' });
    if (!request.url?.startsWith('/') || request.url.startsWith('//')) return send(400, 'Invalid request target.\n');
    let path;
    try { path = new URL(request.url, 'http://localhost').pathname; }
    catch { return send(400, 'Invalid request target.\n'); }
    if (path === '/health' || path === '/healthz') return send(200, health, 'application/json; charset=utf-8', { 'Cache-Control': 'no-store' });
    if (path === '/') return send(200, index, 'text/html; charset=utf-8');
    if (documents.has(path)) {
      const document = documents.get(path);
      return send(200, document.body, document.type);
    }
    if (redirects.has(path)) return send(307, 'Download from GitHub Releases.\n', undefined, { Location: redirects.get(path) });
    return send(404, 'Not found.\n');
  });
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const value = process.env.PORT ?? '8080';
  if (!/^\d+$/.test(value) || Number(value) > 65535) throw new Error('PORT must be a valid TCP port.');
  const app = createApp();
  app.requestTimeout = 10000;
  app.headersTimeout = 5000;
  app.keepAliveTimeout = 5000;
  app.listen(Number(value), '0.0.0.0', () => process.stdout.write('ANARCHY distribution feed is listening.\n'));
  process.once('SIGTERM', () => app.close());
  process.once('SIGINT', () => app.close());
}
