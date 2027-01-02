// Did the last push work, and is the live site showing it?
//   node tools/check-live.js
const { execFileSync } = require('child_process'), crypto = require('crypto');
const SITE = 'https://lockebook.vercel.app/';
const git  = (...a) => execFileSync('git', a, { encoding: 'utf8', cwd: __dirname, maxBuffer: 1e8 });
const sum  = text => crypto.createHash('md5').update(text.replace(/\r/g, '')).digest('hex');

(async () => {
  const last = git('reflog', 'show', '--date=format:%d %b %Y, %H:%M:%S', 'origin/main').split('\n').find(l => l.includes('update by push'));
  console.log('Last push:', last ? last.match(/@\{(.+?)\}/)[1] : 'none from this computer');
  console.log('Commit:   ', git('log', '-1', '--format=%h %s', 'origin/main').trim());
  const waiting = git('log', '--oneline', 'origin/main..HEAD').trim();
  if (waiting) console.log('NOT PUSHED YET:\n' + waiting);
  const files = git('ls-tree', '-r', '--name-only', '--full-tree', 'origin/main', 'public').split('\n').filter(f => /^public\/[\w.-]+\.(js|css)$/.test(f));
  const old = (await Promise.all(files.map(async f => {
    const page = await fetch(SITE + f.slice(7), { cache: 'no-store' });
    return page.ok && sum(await page.text()) === sum(git('show', 'origin/main:' + f)) ? '' : f;
  }))).filter(Boolean);
  console.log(old.length ? `Live site: NOT showing it yet (${old.length} of ${files.length} files differ, such as ${old[0]}). Wait a minute and try again.`
    : `Live site: showing it (all ${files.length} files match)`);
  process.exitCode = old.length ? 1 : 0;
})().catch(e => { console.error('Could not check:', e.message); process.exitCode = 1; });
