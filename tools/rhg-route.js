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

const slug = s => s.split('/').pop().replace(/[\u2019']/g, "'");

module.exports = async area => {
  const page = await get(`https://romhackguides.com/hacks/platinum-kaizo/routes/${area}/`);
  const slugs = [...page.matchAll(/pokemon\/([a-z0-9-]+)/g)].map(m => slug(m[1]));
  const seen = new Set();
  const out = [];
  for (const s of slugs) {
    if (seen.has(s)) continue;
    seen.add(s);
    out.push(s);
  }
  return out;
};
