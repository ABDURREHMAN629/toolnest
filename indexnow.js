// Tells Bing, Yandex, Seznam and Naver about pages that are new or changed, via IndexNow (https://www.indexnow.org).
// Run after a deploy:  npm run indexnow
//   --all   submit every page in the sitemap (only if something went wrong)
//   --init  record the current pages as already submitted, without sending anything
//   --only <path> [<path> …]  send just these pages and record every page as submitted: use it when a
//           footer or template change touched every page but only a few have real content changes
// Bing asks sites not to batch-submit unchanged URLs, so each page's content fingerprint is kept in
// .indexnow-state.json and only pages whose fingerprint changed (or that are new) are sent.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const config = require('./site.config');

const SITE = path.join(__dirname, 'site');
const STATE = path.join(__dirname, '.indexnow-state.json');
const site = new URL(config.url);
const keyFile = fs.readdirSync(SITE).find(f => /^[0-9a-f]{32}\.txt$/.test(f));
if (!keyFile) throw new Error('IndexNow key file (site/<32 hex>.txt) not found');
const key = keyFile.slice(0, -4);

const urls = [...fs.readFileSync(path.join(SITE, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
const fileOf = u => {
  const p = decodeURIComponent(new URL(u).pathname).replace(/^\/|\/$/g, '');
  for (const f of [p ? `${p}.html` : 'index.html', path.join(p, 'index.html')]) if (fs.existsSync(path.join(SITE, f))) return path.join(SITE, f);
  return null;
};
// The ?v= cache-busting tag changes on every build, so leave it out of the fingerprint.
const fingerprint = u => {
  const f = fileOf(u);
  return f ? crypto.createHash('sha1').update(fs.readFileSync(f, 'utf8').replace(/\?v=[a-z0-9]+/g, '')).digest('hex') : 'missing';
};

const all = process.argv.includes('--all'), init = process.argv.includes('--init');
const old = fs.existsSync(STATE) ? JSON.parse(fs.readFileSync(STATE, 'utf8')) : {};
const now = Object.fromEntries(urls.map(u => [u, fingerprint(u)]));
const noSlash = u => u.replace(/\/$/, '');
const onlyAt = process.argv.indexOf('--only');
const only = onlyAt > -1 ? process.argv.slice(onlyAt + 1).map(p => noSlash(new URL(p, site.origin).href)) : null;
if (only) {
  const missing = only.filter(u => !urls.some(x => noSlash(x) === u));
  if (!only.length || missing.length) throw new Error('--only: give paths that are in the sitemap. Not found: ' + (missing.join(' ') || '(none given)'));
}
const urlList = only ? urls.filter(u => only.includes(noSlash(u))) : all ? urls : urls.filter(u => old[u] !== now[u]);
const save = () => fs.writeFileSync(STATE, JSON.stringify(now, null, 1));

if (init) { save(); console.log(`IndexNow: recorded ${urls.length} pages as submitted (nothing sent)`); }
else if (!urlList.length) console.log('IndexNow: no new or changed pages, nothing to send');
else {
  fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: site.host, key, keyLocation: `${site.origin}/${keyFile}`, urlList }),
  }).then(r => {
    console.log(`IndexNow: HTTP ${r.status} for ${urlList.length} new or changed URL${urlList.length > 1 ? 's' : ''}`);
    urlList.slice(0, 20).forEach(u => console.log('  ' + u));
    if (r.ok) save(); else console.log('Not recorded as submitted, so these pages will be sent again next time.');
  });
}
