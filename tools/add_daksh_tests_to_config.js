const fs = require('fs');

let configContent = fs.readFileSync('d:/bp/data/config.js', 'utf8');

// The tests to add to APP_CONFIG.tests:
const newTests = [
  // 1. BODMAS Test
  {
    id: 'daksh-simp-bodmas',
    subject: 'daksh-arithmetic',
    topic: 'daksh-simplification-approximation',
    name: '1. Simplification - BODMAS (Practice Test)',
    source: 'Daksh Simplification & Approximation PDF',
    file: 'data/daksh/simplification-bodmas.js',
    count: 46,
    marking: { correct: 1, wrong: 0.25 }
  },
  // 1. BODMAS Answers
  {
    id: 'daksh-simp-bodmas-answers',
    subject: 'daksh-arithmetic',
    topic: 'daksh-simplification-approximation',
    name: '1. Simplification - BODMAS (Answers & Solutions)',
    source: 'Daksh Simplification & Approximation PDF',
    file: 'data/daksh/simplification-bodmas-answers.js',
    count: 46,
    marking: { correct: 1, wrong: 0 },
    isAnswerViewer: true
  },
  // 2. Fractions Test
  {
    id: 'daksh-simp-fraction',
    subject: 'daksh-arithmetic',
    topic: 'daksh-simplification-approximation',
    name: '2. Simplification - Fraction (Practice Test)',
    source: 'Daksh Simplification & Approximation PDF',
    file: 'data/daksh/simplification-fraction.js',
    count: 27,
    marking: { correct: 1, wrong: 0.25 }
  },
  // 2. Fractions Answers
  {
    id: 'daksh-simp-fraction-answers',
    subject: 'daksh-arithmetic',
    topic: 'daksh-simplification-approximation',
    name: '2. Simplification - Fraction (Answers & Solutions)',
    source: 'Daksh Simplification & Approximation PDF',
    file: 'data/daksh/simplification-fraction-answers.js',
    count: 27,
    marking: { correct: 1, wrong: 0 },
    isAnswerViewer: true
  },
  // 3. Percentages Test
  {
    id: 'daksh-simp-percentage',
    subject: 'daksh-arithmetic',
    topic: 'daksh-simplification-approximation',
    name: '3. Simplification - Percentages (Practice Test)',
    source: 'Daksh Simplification & Approximation PDF',
    file: 'data/daksh/simplification-percentage.js',
    count: 90,
    marking: { correct: 1, wrong: 0.25 }
  },
  // 3. Percentages Answers
  {
    id: 'daksh-simp-percentage-answers',
    subject: 'daksh-arithmetic',
    topic: 'daksh-simplification-approximation',
    name: '3. Simplification - Percentages (Answers & Solutions)',
    source: 'Daksh Simplification & Approximation PDF',
    file: 'data/daksh/simplification-percentage-answers.js',
    count: 90,
    marking: { correct: 1, wrong: 0 },
    isAnswerViewer: true
  },
  // 4. Surds & Indices Test
  {
    id: 'daksh-simp-surds-indices',
    subject: 'daksh-arithmetic',
    topic: 'daksh-simplification-approximation',
    name: '4. Simplification - Surds & Indices (Practice Test)',
    source: 'Daksh Simplification & Approximation PDF',
    file: 'data/daksh/simplification-surds-indices.js',
    count: 50,
    marking: { correct: 1, wrong: 0.25 }
  },
  // 4. Surds & Indices Answers
  {
    id: 'daksh-simp-surds-indices-answers',
    subject: 'daksh-arithmetic',
    topic: 'daksh-simplification-approximation',
    name: '4. Simplification - Surds & Indices (Answers & Solutions)',
    source: 'Daksh Simplification & Approximation PDF',
    file: 'data/daksh/simplification-surds-indices-answers.js',
    count: 50,
    marking: { correct: 1, wrong: 0 },
    isAnswerViewer: true
  }
];

// Append to tests array in config.js
// Find `tests: [`
const testsPos = configContent.indexOf('tests: [');
if (testsPos === -1) {
  console.error('Could not find tests: [ in config.js');
  process.exit(1);
}

const testsInsertPos = testsPos + 'tests: ['.length;
const isCRLF = configContent.includes('\r\n');
const nl = isCRLF ? '\r\n' : '\n';

const formattedNewTests = newTests.map(t => {
  return '    ' + JSON.stringify(t, null, 6).replace(/\n/g, nl + '    ');
}).join(',' + nl) + ',' + nl;

configContent = configContent.substring(0, testsInsertPos) + nl + formattedNewTests + configContent.substring(testsInsertPos);

fs.writeFileSync('d:/bp/data/config.js', configContent, 'utf8');
console.log('Successfully added 8 Daksh simplification tests to config.js!');
