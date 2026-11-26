const fs = require('fs');

function parseStreamToRaw(streamText) {
  let tokens = [];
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
          if (code === 4) return '√';
          if (code === 5) return '∛';
          if (code === 6) return '≈';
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

// Test Bodmas: pages 0, 1 (index 0, 1)
console.log('Test Bodmas tokens:', parseStreamToRaw(testPages[0]).slice(0, 50));

// Sol Bodmas: pages 0, 1 (index 0, 1)
console.log('Sol Bodmas tokens:', parseStreamToRaw(solPages[0]).slice(0, 50));
