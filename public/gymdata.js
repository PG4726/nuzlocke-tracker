// gymdata.js — Base file for gym/boss guide data
// Must load before gymdata-gen*.js files
// Structure per boss:
// { name, title, badge, location, type, recommend: [], team: [{species, level, ability, held, moves:[]}] }

//
// Games with difficulties, starter-dependent rivals or random teams use "teams" instead of "team":
// { ..., optional, teams: [{ modes: ["easy","normal","challenge"], shift: { easy: -1 }, starter, rival, label,
//                            format, reward, notes: [], team: [{ ..., nature, side, note }] }] }

var GYM_DATA = {};

function getBosses(gameName) {
  return GYM_DATA[gameName] || [];
}
