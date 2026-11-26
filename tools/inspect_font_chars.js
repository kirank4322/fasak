const fs = require('fs');
const testPages = JSON.parse(fs.readFileSync('d:/bp/tools/test_pages.json', 'utf8'));

// Check font mapping or font names in test page 1
console.log('Fonts used in test page 1:');
const fontMatches = testPages[0].match(/\/F[0-9]+\+[0-9]+/g);
console.log(Array.from(new Set(fontMatches)));

// Check all non-ascii characters in test page 1 tokens
const re = /\((?:\\\(|\\\)|[^()])*\)\s*(?:Tj|'|")/g;
let chars = new Set();
let match;
while ((match = re.exec(testPages[0])) !== null) {
  let raw = match[0];
  let strMatch = raw.match(/\(((?:\\\(|\\\)|[^()])*)\)/);
  if (strMatch) {
    for (let c of strMatch[1]) {
      if (c.charCodeAt(0) < 32 || c.charCodeAt(0) > 126) {
        chars.add(c.charCodeAt(0));
      }
    }
  }
}
console.log('Special char codes in test page 1:', Array.from(chars));
