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

const solPages = JSON.parse(fs.readFileSync('d:/bp/tools/sol_pages.json', 'utf8'));

// Section solution pages:
// BODMAS: Sol pages 0, 1 (46 Qs)
// FRACTION: Sol pages 2, 3 (27 Qs)
// PERCENTAGE: Sol pages 4, 5, 6, 7 (90 Qs)
// SURDS & INDICES: Sol pages 8, 9, 10 (50 Qs)

function parseSolutions(pageIndices) {
  let tokens = [];
  pageIndices.forEach(idx => {
    tokens = tokens.concat(decodeStreamTokens(solPages[idx]));
  });

  let solutions = {};
  let curQNum = null;
  let state = 'idle'; // idle | options | sol
  let solLines = [];
  let ansLetter = null;

  for (let i = 0; i < tokens.length; i++) {
    let t = tokens[i].trim();
    if (!t) continue;

    let qNumMatch = t.match(/^(\d+)\.$/);
    if (qNumMatch) {
      if (curQNum) {
        solutions[curQNum] = {
          ans: ansLetter,
          sol: solLines.join('\n').trim()
        };
      }
      curQNum = qNumMatch[1];
      state = 'question';
      solLines = [];
      ansLetter = null;
      continue;
    }

    if (!curQNum) continue;

    // Check for "Ans: (x) ..."
    let ansMatch = t.match(/Ans:\s*\(([a-eA-E])\)\s*(.*)/i);
    if (ansMatch) {
      ansLetter = ansMatch[1].toLowerCase();
      if (ansMatch[2]) {
        // e.g. Ans: (d) 8059
        // can keep or append
      }
      solutions[curQNum] = {
        ans: ansLetter,
        sol: solLines.join('\n').trim()
      };
      curQNum = null;
      state = 'idle';
      continue;
    }

    // Check for options lines
    if (t.match(/^\([a-eA-E]\)/)) {
      state = 'options';
      continue;
    }

    if (t.includes('Questions & Solutions') || t.includes('SIMPLIFICATION') || t.includes('APPROXIMATION')) {
      continue;
    }

    if (state === 'options') {
      // After options, everything before Ans is solution steps
      state = 'sol';
      solLines.push(t);
    } else if (state === 'sol') {
      solLines.push(t);
    }
  }

  if (curQNum) {
    solutions[curQNum] = {
      ans: ansLetter,
      sol: solLines.join('\n').trim()
    };
  }

  return solutions;
}

const bodmasSols = parseSolutions([0, 1]);
console.log('Parsed BODMAS Solutions count:', Object.keys(bodmasSols).length);
console.log('Sample Q1 Sol:', bodmasSols['1']);
console.log('Sample Q2 Sol:', bodmasSols['2']);

const fracSols = parseSolutions([2, 3]);
console.log('Parsed FRACTION Solutions count:', Object.keys(fracSols).length);
console.log('Sample Frac Q1 Sol:', fracSols['1']);

const pctSols = parseSolutions([4, 5, 6, 7]);
console.log('Parsed PERCENTAGE Solutions count:', Object.keys(pctSols).length);
console.log('Sample Pct Q1 Sol:', pctSols['1']);

const surdSols = parseSolutions([8, 9, 10]);
console.log('Parsed SURDS Solutions count:', Object.keys(surdSols).length);
console.log('Sample Surd Q1 Sol:', surdSols['1']);
