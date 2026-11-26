const fs = require('fs');

function patchRenderSubject(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  // Find renderSubject(sid)
  const target = `    let html = \`
      <nav class="crumb">
        <a href="#/">Dashboard</a> &rsaquo;
        <span><b>\${esc(subj.name)} Section</b></span>
      </nav>

      <div class="flex-between mb-4">
        <div>
          <a href="#/" class="btn sm alt mb-3" style="display:inline-flex; align-items:center; gap:6px;">
            &larr; Back to Dashboard
          </a>`;

  const replacement = `    const isDaksh = (subj.bookId === 'daksh' || subj.id.startsWith('daksh-'));
    const backHref = isDaksh ? '#/book/daksh' : '#/book/sreedhar';
    const backLabel = isDaksh ? 'Back to Daksh Book' : 'Back to Dashboard';

    let html = \`
      <nav class="crumb">
        <a href="#/">My Books</a> &rsaquo;
        <a href="\${backHref}">\${isDaksh ? 'Daksh Book' : 'Dashboard'}</a> &rsaquo;
        <span><b>\${esc(subj.name)} Section</b></span>
      </nav>

      <div class="flex-between mb-4">
        <div>
          <a href="\${backHref}" class="btn sm alt mb-3" style="display:inline-flex; align-items:center; gap:6px;">
            &larr; \${backLabel}
          </a>`;

  if (content.includes(target)) {
    content = content.replace(target, replacement);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Patched renderSubject back links in ' + filePath);
  } else {
    console.log('Target not found in ' + filePath + ', checking with regex or normalized whitespace');
    const normalizedTarget = target.replace(/\r\n/g, '\n');
    const normalizedContent = content.replace(/\r\n/g, '\n');
    if (normalizedContent.includes(normalizedTarget)) {
      content = normalizedContent.replace(normalizedTarget, replacement.replace(/\r\n/g, '\n'));
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('Patched (normalized) in ' + filePath);
    } else {
      console.error('Could not find target in ' + filePath);
    }
  }
}

patchRenderSubject('d:/bp/js/app.js');
patchRenderSubject('d:/bp/app.js');
