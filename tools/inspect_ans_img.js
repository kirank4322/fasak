const fs = require('fs');

function inspectSnippet(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const needle = 'q.ansImg || (S.t && S.t.isAnswerViewer && q.img)';
  const idx = content.indexOf(needle);
  console.log(filePath, 'needle index:', idx);
  if (idx !== -1) {
    console.log(JSON.stringify(content.substring(idx - 60, idx + 200)));
  }
}

inspectSnippet('d:/bp/app.js');
inspectSnippet('d:/bp/js/app.js');
