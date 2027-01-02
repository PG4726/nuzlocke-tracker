const https = require('https');
const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

function get(url) {
  return new Promise((ok, no) => {
    const req = https.get({ hostname: new URL(url).hostname, path: new URL(url).pathname + new URL(url).search, headers: { 'User-Agent': ua } }, res => {
      let buf = '';
      res.setEncoding('utf8');
      res.on('data', chunk => buf += chunk);
      res.on('end', () => ok(buf));
    });
    req.on('error', no);
  });
}

module.exports = async name => {
  const page = await get(`https://platinumkaizotracker.com/locations/${name}`);
  const seen = new Set();
  const encounters = [];
  for (const m of page.matchAll(/<a[^>]*href="\/pokemon\/([^"]+)"[^>]*>\s*<img[^>]*alt="([^"]+)"[^>]*\/>/g)) {
    const label = m[2];
    const key = label.toLowerCase().replace(/[\u2019']/g, "'");
    if (seen.has(key)) continue;
    seen.add(key);
    encounters.push(label.replace(/[\u2019']/g, "'"));
  }
  return encounters;
};
