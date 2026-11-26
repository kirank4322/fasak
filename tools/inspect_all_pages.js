const fs = require('fs');

const testPages = JSON.parse(fs.readFileSync('d:/bp/tools/test_pages.json', 'utf8'));
const solPages = JSON.parse(fs.readFileSync('d:/bp/tools/sol_pages.json', 'utf8'));

function parseStreamToLines(streamText) {
  let lines = [];
  const re = /\((?:\\\(|\\\)|[^()])*\)\s*(?:Tj|'|")/g;
  let match;
  while ((match = re.exec(streamText)) !== null) {
    let raw = match[0];
    let strMatch = raw.match(/\(((?:\\\(|\\\)|[^()])*)\)/);
    if (strMatch) {
      let unescaped = strMatch[1]
        .replace(/\\([0-7]{3})/g, (m, oct) => {
          let code = parseInt(oct, 8);
          if (code === 1) return '-';
          if (code === 2) return '÷';
          if (code === 3) return '×';
          return String.fromCharCode(code);
        })
        .replace(/\\\(/g, '(')
        .replace(/\\\)/g, ')')
        .replace(/\\\\/g, '\\');
      lines.push(unescaped);
    }
  }
  return lines;
}

// Check lines across all test pages
testPages.forEach((p, idx) => {
  let tokens = parseStreamToLines(p);
  let headers = tokens.filter(t => t.includes('SIMPLIFICATION') || t.includes('APPROXIMATION'));
  console.log(`Test Page ${idx + 1}: ${tokens.length} tokens, headers:`, headers);
});

// Check lines across all solution pages
solPages.forEach((p, idx) => {
  let tokens = parseStreamToLines(p);
  let headers = tokens.filter(t => t.includes('SIMPLIFICATION') || t.includes('APPROXIMATION'));
  console.log(`Sol Page ${idx + 1}: ${tokens.length} tokens, headers:`, headers);
});
