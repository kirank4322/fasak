const fs = require('fs');
const s = fs.readFileSync('data/config.js', 'utf8');
const idx = s.indexOf("id: 'reasoning'");
console.log(JSON.stringify(s.slice(idx-30, idx+150)));
