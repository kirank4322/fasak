const fs = require('fs');

function parseStreamToTokens(streamText) {
  // Find all string tokens inside ( ... ) Tj or [ ... ] TJ
  let tokens = [];
  // Match `(...) Tj` or `(...) '` or `(...) "`
  const re = /\((?:\\\(|\\\)|[^()])*\)\s*(?:Tj|'|")/g;
  let match;
  while ((match = re.exec(streamText)) !== null) {
    let raw = match[0];
    let strMatch = raw.match(/\(((?:\\\(|\\\)|[^()])*)\)/);
    if (strMatch) {
      let unescaped = strMatch[1]
        .replace(/\\([0-7]{3})/g, (m, oct) => {
          let code = parseInt(oct, 8);
          // Common symbols in ReportLab encoding:
          // \001 is often hyphen/dash '-'
          if (code === 1) return '-';
          return String.fromCharCode(code);
        })
        .replace(/\\\(/g, '(')
        .replace(/\\\)/g, ')')
        .replace(/\\\\/g, '\\');
      tokens.push(unescaped);
    }
  }
  return tokens;
}

const testPages = JSON.parse(fs.readFileSync('d:/bp/tools/test_pages.json', 'utf8'));
const solPages = JSON.parse(fs.readFileSync('d:/bp/tools/sol_pages.json', 'utf8'));

console.log('--- TEST PAGE 1 TOKENS ---');
console.log(parseStreamToTokens(testPages[0]).slice(0, 30));

console.log('--- SOL PAGE 1 TOKENS ---');
console.log(parseStreamToTokens(solPages[0]).slice(0, 30));
