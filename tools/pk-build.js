const fs = require('fs');
const rhg = require('./rhg-route.js');

const areas = [
  'twinleaf-town',
  'route-201',
  'verity-lakefront',
  'lake-verity',
  'sandgem-town',
  'route-219',
  'route-202',
  'route-204-south',
  'ravaged-path',
  'route-218',
  'route-203',
  'oreburgh-gate-1f',
  'oreburgh-gate-b1f',
  'oreburgh-city',
  'route-207',
  'oreburgh-mine',
  'jubilife-city',
  'poketch-company',
  'route-204-north',
  'floaroma-town',
  'valley-windworks',
  'route-205-south',
  'eterna-forest',
  'route-205-north',
  'eterna-city',
  'route-211-west',
  'route-206',
  'mt-coronet-south',
  'route-208',
  'hearthome-city',
  'amity-square',
  'route-209',
  'solaceon-town',
  'solaceon-ruins',
  'route-210',
  'route-215',
  'veilstone-city',
  'route-214',
  'maniac-tunnel',
  'valor-lakefront',
  'lost-tower-1f',
  'lost-tower-2f',
];

const title = a => a.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());

const normal = {
  'farfetch-d': "Farfetch'd",
  'mime-jr': 'Mime Jr.',
  'nidoran-m': 'Nidoran♂',
  'nidoran-f': 'Nidoran♀',
  'mr-mime': 'Mr. Mime',
  'type-null': 'Type: Null',
  'shin-x-scarlet': null,
  'shin-x-violet': null,
};

const name = slug => (normal[slug] || null) !== null ? normal[slug] : slug
  .split('-')
  .map(w => w.charAt(0).toUpperCase() + w.slice(1))
  .join(' ')
  .replace(/'/g, "'")
  .replace(/♂/g, '\u2642')
  .replace(/♀/g, '\u2640')
  .replace(/ x /g, ': ')
  .replace(/ scarlet/gi, '')
  .replace(/ violet/gi, '');

(async () => {
  const routes = [];
  for (const area of areas) {
    console.log('fetching', area);
    const slugs = await rhg(area);
    const names = slugs.map(name).filter(Boolean);
    if (names.length) {
      routes.push({ name: title(area), encounters: names });
    }
  }
  const list = list => list.map(n => `    "${n}"`).join(',\n');

  const data = `// gamedata-pk.js: Platinum Kaizo encounters
// Generated from public docs at romhackguides.com. Do not edit by hand.
// One entry per area with encounters from the public location pages.

Object.assign(GAME_DATA, {
"Platinum Kaizo": {
  badgeCount: 8,
  routes: [
${routes.map(r => `    { "name": "${r.name}", "encounters": [\n${list(r.encounters)}\n    ] }`).join(',\n')}
  ]
},
});
`;
  fs.writeFileSync('public/gamedata-pk.js', data);
  console.log('wrote', routes.length, 'areas');
})().catch(err => { console.error(err); process.exit(1); });
