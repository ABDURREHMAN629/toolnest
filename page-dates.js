// Real change dates for sitemap.xml. A page gets a new <lastmod> only when its own content changes, not on every build:
// search engines stop trusting <lastmod> when every page claims to have changed today.
// page-dates.json (committed) keeps, for each page in the sitemap, the day its current content went live and a fingerprint of it.
// Cloudflare builds the site again on every push, so commit page-dates.json together with the change that moved a date.
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const FILE = path.join(__dirname, 'page-dates.json');

// What counts as a page's content: title, heading, intro line, the guide (or the whole <main> on pages without one) and where its
// links go. Header, footer, sidebar, "keep exploring" cards, styling, a printed "Last updated" date and the meta description
// (build.js pads and trims it to fit; the intro line is the same text as written) don't count.
function fingerprint(html) {
  const pick = re => (html.match(re) || ['', ''])[1];
  const text = [
    pick(/<title>([\s\S]*?)<\/title>/),
    pick(/<h1[^>]*>([\s\S]*?)<\/h1>/),
    pick(/<p class="lead">([\s\S]*?)<\/p>/),
    pick(/<article class="prose">([\s\S]*?)<\/article>/) || pick(/<main[^>]*>([\s\S]*?)<\/main>/),
  ].join('\n')
    .replace(/<(script|style)\b[\s\S]*?<\/\1>/g, ' ')
    .replace(/<a\b[^>]*?href="([^"]*)"[^>]*>/g, ' [$1] ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/Last updated: \d{4}-\d\d-\d\d/g, 'Last updated:')
    .replace(/\s+/g, ' ').trim();
  return crypto.createHash('sha1').update(text).digest('hex').slice(0, 12);
}

// Compare with the last commit rather than the last build, so test builds and undone edits never move a date.
function saved() {
  try { return JSON.parse(execFileSync('git', ['show', 'HEAD:./page-dates.json'], { cwd: __dirname, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })); } catch (e) { /* not committed yet, or no git */ }
  return fs.existsSync(FILE) ? JSON.parse(fs.readFileSync(FILE, 'utf8')) : {};
}

// One page per line, sorted, so a commit shows exactly which dates moved.
function save(dates) {
  fs.writeFileSync(FILE, '{\n' + Object.keys(dates).sort().map(f => `  ${JSON.stringify(f)}: ${JSON.stringify(dates[f])}`).join(',\n') + '\n}\n');
}

module.exports = { FILE, fingerprint, saved, save };
