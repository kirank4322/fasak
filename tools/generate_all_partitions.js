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

function decodeSolStreamTokens(streamText) {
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
          if (code === 2) return '×';
          if (code === 3) return '÷';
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

function formatQuestionText(qParts) {
  let text = '';
  for (let i = 0; i < qParts.length; i++) {
    let part = qParts[i].trim();
    if (!part) continue;
    if (/^\d+$/.test(part) && text.length > 0 && /[\d\)]$/.test(text)) {
      text += '^' + part;
    } else {
      if (text.length > 0 && !text.endsWith(' ') && !part.startsWith(' ') && !part.startsWith('^')) {
        text += ' ';
      }
      text += part;
    }
  }
  return text.trim();
}

function parseTestQuestions(testPages, pageIndices) {
  let tokens = [];
  pageIndices.forEach(idx => {
    tokens = tokens.concat(decodeStreamTokens(testPages[idx]));
  });

  let questions = [];
  let curQ = null;

  for (let i = 0; i < tokens.length; i++) {
    let t = tokens[i].trim();
    if (!t) continue;
    let qNumMatch = t.match(/^(\d+)\.$/);
    if (qNumMatch) {
      if (curQ) questions.push(curQ);
      curQ = {
        n: qNumMatch[1],
        qParts: [],
        opts: ['', '', '', '', '']
      };
      continue;
    }

    if (!curQ) continue;

    let optMatch = t.match(/^\(([a-eA-E])\)\s*(.*)$/);
    if (optMatch) {
      let optIdx = optMatch[1].toLowerCase().charCodeAt(0) - 97;
      curQ.opts[optIdx] = optMatch[2].trim();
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

    let optInline = t.match(/^\(([a-eA-E])\)/);
    if (optInline) {
      let optIdx = optInline[1].toLowerCase().charCodeAt(0) - 97;
      let text = t.replace(/^\(([a-eA-E])\)\s*/, '').trim();
      curQ.opts[optIdx] = text;
      continue;
    }

    if (t.includes('Simplification & Approximation') || t.includes('SIMPLIFICATION') || t.includes('APPROXIMATION') || t.includes('Directions')) {
      continue;
    }

    curQ.qParts.push(t);
  }
  if (curQ) questions.push(curQ);
  return questions;
}

function parseSolutions(solPages, pageIndices) {
  let tokens = [];
  pageIndices.forEach(idx => {
    tokens = tokens.concat(decodeSolStreamTokens(solPages[idx]));
  });

  let solutions = {};
  let curQNum = null;
  let state = 'idle';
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

    let ansMatch = t.match(/Ans:\s*\(([a-eA-E])\)\s*(.*)/i);
    if (ansMatch) {
      ansLetter = ansMatch[1].toLowerCase();
      solutions[curQNum] = {
        ans: ansLetter,
        sol: solLines.join('\n').trim()
      };
      curQNum = null;
      state = 'idle';
      continue;
    }

    if (t.match(/^\([a-eA-E]\)/)) {
      state = 'options';
      continue;
    }

    if (t.includes('Questions & Solutions') || t.includes('SIMPLIFICATION') || t.includes('APPROXIMATION') || t.includes('Directions')) {
      continue;
    }

    if (state === 'options') {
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

const testPages = JSON.parse(fs.readFileSync('d:/bp/tools/test_pages.json', 'utf8'));
const solPages = JSON.parse(fs.readFileSync('d:/bp/tools/sol_pages.json', 'utf8'));

// Build 4 partitions
const partitions = [
  {
    key: 'daksh-simp-bodmas',
    fileBase: 'bodmas',
    testPages: [0, 1],
    solPages: [0, 1]
  },
  {
    key: 'daksh-simp-fraction',
    fileBase: 'fraction',
    testPages: [2],
    solPages: [2, 3]
  },
  {
    key: 'daksh-simp-percentage',
    fileBase: 'percentage',
    testPages: [3, 4, 5],
    solPages: [4, 5, 6, 7]
  },
  {
    key: 'daksh-simp-surds-indices',
    fileBase: 'surds-indices',
    testPages: [6, 7],
    solPages: [8, 9, 10]
  }
];

const letterToIdx = { a: 0, b: 1, c: 2, d: 3, e: 4 };

partitions.forEach(part => {
  const qs = parseTestQuestions(testPages, part.testPages);
  const sols = parseSolutions(solPages, part.solPages);

  const testList = qs.map(q => {
    const qNum = q.n;
    const solObj = sols[qNum] || { ans: null, sol: '' };
    const ansIdx = solObj.ans ? letterToIdx[solObj.ans] : null;
    return {
      n: qNum,
      q: formatQuestionText(q.qParts),
      o: q.opts.map(o => o.trim()),
      a: ansIdx,
      sol: solObj.sol || ''
    };
  });

  const ansList = qs.map(q => {
    const qNum = q.n;
    const solObj = sols[qNum] || { ans: null, sol: '' };
    const ansIdx = solObj.ans ? letterToIdx[solObj.ans] : null;
    return {
      n: qNum,
      q: formatQuestionText(q.qParts),
      o: q.opts.map(o => o.trim()),
      a: ansIdx,
      sol: solObj.sol || ''
    };
  });

  // Write question file
  const testJs = `window.QBANK = window.QBANK || {};\nQBANK["${part.key}"] = ${JSON.stringify(testList, null, 2)};\n`;
  fs.writeFileSync(`d:/bp/data/daksh/simplification-${part.fileBase}.js`, testJs, 'utf8');

  // Write answer file
  const ansJs = `window.QBANK = window.QBANK || {};\nQBANK["${part.key}-answers"] = ${JSON.stringify(ansList, null, 2)};\n`;
  fs.writeFileSync(`d:/bp/data/daksh/simplification-${part.fileBase}-answers.js`, ansJs, 'utf8');

  console.log(`Generated ${part.fileBase}: ${testList.length} items`);
});
