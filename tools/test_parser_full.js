const fs = require('fs');

function decodeStreamTokens(streamText) {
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

// Test sections:
// BODMAS: Test pages 0, 1 (46 Qs)
// FRACTION: Test page 2 (27 Qs)
// PERCENTAGE: Test pages 3, 4, 5 (90 Qs)
// SURDS & INDICES: Test pages 6, 7 (50 Qs)
// APPROXIMATION: Test pages 8, 9, 10, 11 (150 Qs)

function parseTestQuestions(pageIndices) {
  let tokens = [];
  pageIndices.forEach(idx => {
    tokens = tokens.concat(decodeStreamTokens(testPages[idx]));
  });

  let questions = [];
  let curQ = null;

  for (let i = 0; i < tokens.length; i++) {
    let t = tokens[i].trim();
    if (!t) continue;
    // Check if token is a question number: "1.", "2.", etc.
    let qNumMatch = t.match(/^(\d+)\.$/);
    if (qNumMatch) {
      if (curQ) questions.push(curQ);
      curQ = {
        n: qNumMatch[1],
        qParts: [],
        opts: ['', '', '', '', ''],
        ansLetter: null,
        solParts: []
      };
      continue;
    }

    if (!curQ) continue;

    // Check for options like "(a) 5714", " (b) 6897", etc.
    let optMatch = t.match(/^\(([a-eA-E])\)\s*(.*)$/);
    if (optMatch) {
      let optIdx = optMatch[1].toLowerCase().charCodeAt(0) - 97;
      curQ.opts[optIdx] = optMatch[2].trim();
      // Sometimes multiple options on same line: (a) 54 (b) 32 ...
      let rem = optMatch[2].trim();
      let parts = rem.split(/\s*\(([a-eA-E])\)\s*/);
      if (parts.length > 1) {
        curQ.opts[optIdx] = parts[0].trim();
        for (let k = 1; k < parts.length; k += 2) {
          let letter = parts[k].toLowerCase().charCodeAt(0) - 97;
          curQ.opts[letter] = parts[k+1].trim();
        }
      }
      continue;
    }

    // Secondary options token like "  (b) 6897"
    let optInline = t.match(/^\(([a-eA-E])\)/);
    if (optInline) {
      let optIdx = optInline[1].toLowerCase().charCodeAt(0) - 97;
      let text = t.replace(/^\(([a-eA-E])\)\s*/, '').trim();
      curQ.opts[optIdx] = text;
      continue;
    }

    // Otherwise, it belongs to the question text
    // Ignore header strings
    if (t.includes('Simplification & Approximation') || t.includes('SIMPLIFICATION') || t.includes('APPROXIMATION') || t.includes('Directions')) {
      continue;
    }

    curQ.qParts.push(t);
  }
  if (curQ) questions.push(curQ);
  return questions;
}

const bodmasQs = parseTestQuestions([0, 1]);
console.log('Parsed BODMAS Qs:', bodmasQs.length);
console.log('Sample Q1:', bodmasQs[0]);
console.log('Sample Q2:', bodmasQs[1]);

const fracQs = parseTestQuestions([2]);
console.log('Parsed FRACTION Qs:', fracQs.length);
console.log('Sample Frac Q1:', fracQs[0]);

const pctQs = parseTestQuestions([3, 4, 5]);
console.log('Parsed PERCENTAGE Qs:', pctQs.length);
console.log('Sample Pct Q1:', pctQs[0]);

const surdQs = parseTestQuestions([6, 7]);
console.log('Parsed SURDS Qs:', surdQs.length);
console.log('Sample Surd Q1:', surdQs[0]);
