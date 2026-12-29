// node tools/saves/check.js <a Black or White save>
// Reads a real save, then damages copies of it: every damaged copy must be refused.
const fs = require('fs'), path = require('path'), vm = require('vm');
const pub = f => fs.readFileSync(path.join(__dirname, '../../public', f), 'utf8');
const box = vm.createContext({ console, FAMILY: {}, familyOf: s => s });
vm.runInContext(pub('savedata.js') + pub('savefile.js') + '\nthis.readSave = readSave; this.crc16 = crc16; this.placeInRun = placeInRun;', box);
const good = new Uint8Array(fs.readFileSync(process.argv[2]));
const read = bytes => { try { return box.readSave(new Uint8Array(bytes).buffer); } catch (e) { if (!e.save) throw e; return e.message; } };
const save = read(good);
if (typeof save === 'string') { console.log('Refused:', save); process.exit(1); }
save.mons.forEach(m => console.log(m.where, m.species, m.nickname, m.level, m.place));
console.log(save.games.join(' or '), '| badges', save.badges, '| eggs', save.eggs, '| levels differ', save.levelsDiffer);

let failed = 0;
const refuse = (name, bytes) => { const r = read(bytes); if (typeof r !== 'string') failed++; console.log(typeof r === 'string' ? 'ok  ' : 'BAD ', name, '->', typeof r === 'string' ? r.slice(0, 70) : 'was read'); };
const change = (at, to) => { const c = good.slice(); c[at] = to === undefined ? c[at] ^ 1 : to; return c; };
refuse('one bit in the party', change(0x18E50));
refuse('one bit in box 1', change(0x420));
refuse('one bit in box 24', change(0x17500));
refuse('one bit in the checksum table', change(0x23F05));
refuse('one bit in the trainer', change(0x19410));
refuse('cut short', good.slice(0, 300000));
refuse('empty file', new Uint8Array(0));
refuse('never saved', new Uint8Array(0x80000).fill(0xFF));
refuse('noise', new Uint8Array(0x80000).map((_, i) => (i * 7919 >> 3) & 255));
let leaks = 0;
for (let i = 0; i < 300; i++) if (typeof read(change(0x400 + Math.floor(Math.random() * 0x18000 / 0x1000) * 0x1000 + Math.floor(Math.random() * 0xFF0))) !== 'string') leaks++;
console.log(leaks ? 'BAD ' : 'ok  ', '300 random bits in the boxes,', leaks, 'got through');

// The same Pokémon laid out as a Black 2 save. Stands in until there is a real one.
const b2 = good.slice(), v = new DataView(b2.buffer), put = (i, start, size) => { const c = box.crc16(b2.subarray(start, start + size)); v.setUint16(start + size + 2, c, true); v.setUint16(0x25F00 + i * 2, c, true); };
b2.fill(0, 0x23C00, 0x26000); b2[0x1941F] = 23;
for (let i = 0; i < 24; i++) put(1 + i, 0x400 + i * 0x1000, 0xFF0);
put(26, 0x18E00, 0x534); put(27, 0x19400, 0xB0); b2[0x21104] = 1; put(52, 0x21100, 0xF0);
v.setUint16(0x25FA2, box.crc16(b2.subarray(0x25F00, 0x25F94)), true);
const two = read(b2);
const same = typeof two !== 'string' && JSON.stringify(two.mons) === JSON.stringify(save.mons) && two.games[0] === 'Pokémon Black 2';
console.log(same ? 'ok  ' : 'BAD ', 'Black 2 layout', same ? '' : two);
process.exit(failed || leaks || !same ? 1 : 0);
