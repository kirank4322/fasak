const fs = require('fs');

let content = fs.readFileSync('d:/bp/data/config.js', 'utf8');

// Replace the specific sequence where data-interpretation is immediately closed by '    },\n    {\n      id: \'daksh-arithmetic\''
const badSnippet = "filePdf: '22.Data_Analysis_Sets_A-B-C-D_Combined.pdf' }\r\n    },\n    {\n      id: 'daksh-arithmetic'";
const goodSnippet = "filePdf: '22.Data_Analysis_Sets_A-B-C-D_Combined.pdf' }\r\n      ]\r\n    },\r\n    {\r\n      id: 'daksh-arithmetic'";

if (content.includes(badSnippet)) {
  content = content.replace(badSnippet, goodSnippet);
  fs.writeFileSync('d:/bp/data/config.js', content, 'utf8');
  console.log('SUCCESS: inserted missing bracket and fixed line endings!');
} else {
  console.log('Pattern not found directly, checking with regex');
  const regex = /(filePdf:\s*'22\.Data_Analysis_Sets_A-B-C-D_Combined\.pdf'\s*})\r?\n\s*},\r?\n\s*(\{\s*id:\s*'daksh-arithmetic')/;
  if (regex.test(content)) {
    content = content.replace(regex, '$1\r\n      ]\r\n    },\r\n    $2');
    fs.writeFileSync('d:/bp/data/config.js', content, 'utf8');
    console.log('SUCCESS via regex: inserted missing bracket!');
  } else {
    console.error('FAILED to match regex');
    process.exit(1);
  }
}
