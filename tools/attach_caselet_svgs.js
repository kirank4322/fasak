// tools/attach_caselet_svgs.js
// Attaches svgFile properties to sec21 - sec25 in di_data_sec21_25.js
const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'di_data_sec21_25.js');
let content = fs.readFileSync(filePath, 'utf8');

const svgMapping = {
  sec21: {
    setA: 'images/questions/di/caselet_employees_set_a.svg',
    setB: 'images/questions/di/caselet_employees_set_b.svg',
    setC: 'images/questions/di/caselet_employees_set_c.svg',
    setD: 'images/questions/di/caselet_employees_set_d.svg'
  },
  sec22: {
    setA: 'images/questions/di/caselet_workforce_set_a.svg',
    setB: 'images/questions/di/caselet_workforce_set_b.svg',
    setC: 'images/questions/di/caselet_workforce_set_c.svg',
    setD: 'images/questions/di/caselet_workforce_set_d.svg'
  },
  sec23: {
    setA: 'images/questions/di/caselet_sports_set_a.svg',
    setB: 'images/questions/di/caselet_sports_set_b.svg',
    setC: 'images/questions/di/caselet_sports_set_c.svg',
    setD: 'images/questions/di/caselet_sports_set_d.svg'
  },
  sec24: {
    setA: 'images/questions/di/caselet_grades_set_a.svg',
    setB: 'images/questions/di/caselet_grades_set_b.svg',
    setC: 'images/questions/di/caselet_grades_set_c.svg',
    setD: 'images/questions/di/caselet_grades_set_d.svg'
  },
  sec25: {
    setA: 'images/questions/di/caselet_bread_set_a.svg',
    setB: 'images/questions/di/caselet_bread_set_b.svg',
    setC: 'images/questions/di/caselet_bread_set_c.svg',
    setD: 'images/questions/di/caselet_bread_set_d.svg'
  }
};

Object.keys(svgMapping).forEach(secKey => {
  const sets = svgMapping[secKey];
  Object.keys(sets).forEach(setKey => {
    const svgPath = sets[setKey];
    // Find pattern: secKey: { ... setKey: {
    // We can do regex replacement in section blocks
  });
});

// Since di_data_sec21_25.js is clean CommonJS, let's load it, assign svgFile to each set, and write back!
const data = require('./di_data_sec21_25.js');
Object.keys(svgMapping).forEach(secKey => {
  Object.keys(svgMapping[secKey]).forEach(setKey => {
    if (data[secKey] && data[secKey][setKey]) {
      data[secKey][setKey].svgFile = svgMapping[secKey][setKey];
    }
  });
});

const outJs = `// BankPrep Pro - DI Data Sections 21-25 (Caselets with Modern Visual Data Tables)
module.exports = ${JSON.stringify(data, null, 2)};
`;

fs.writeFileSync(filePath, outJs, 'utf8');
console.log('Successfully updated di_data_sec21_25.js with all 20 Caselet SVG paths!');
