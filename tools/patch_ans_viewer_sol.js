const fs = require('fs');

function patchAnswerViewer(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');

  const oldTarget = `          \${(q.ansImg || (S.t && S.t.isAnswerViewer && q.img)) ? \`
            <div class="q-image-container" style="margin-top:16px; background:#ffffff; border:1px solid var(--border-color); border-radius:var(--radius-md); padding:16px; text-align:center;">
              <div style="font-weight:700; color:var(--color-success); font-size:0.95rem; margin-bottom:10px; text-align:left; display:flex; align-items:center; gap:6px;">
                <span>💡</span> Step-by-Step Answer:
              </div>
              <img src="\${esc(q.ansImg || q.img)}" alt="Question \${esc(q.n)} Answer" class="q-question-img" style="max-width:100%; height:auto; box-shadow:0 2px 8px rgba(0,0,0,0.06); border-radius:6px;" loading="lazy" />
            </div>
          \` : ''}`;

  const newTarget = `          \${(q.ansImg || (S.t && S.t.isAnswerViewer && q.img)) ? \`
            <div class="q-image-container" style="margin-top:16px; background:#ffffff; border:1px solid var(--border-color); border-radius:var(--radius-md); padding:16px; text-align:center;">
              <div style="font-weight:700; color:var(--color-success); font-size:0.95rem; margin-bottom:10px; text-align:left; display:flex; align-items:center; gap:6px;">
                <span>💡</span> Step-by-Step Answer:
              </div>
              <img src="\${esc(q.ansImg || q.img)}" alt="Question \${esc(q.n)} Answer" class="q-question-img" style="max-width:100%; height:auto; box-shadow:0 2px 8px rgba(0,0,0,0.06); border-radius:6px;" loading="lazy" />
            </div>
          \` : (S.t && S.t.isAnswerViewer && (q.sol || q.ci != null)) ? \`
            <div class="q-answer-details-container" style="margin-top:16px; background:var(--bg-secondary); border:1px solid var(--border-color); border-radius:var(--radius-md); padding:18px;">
              \${q.ci != null ? \`
                <div style="margin-bottom:12px; display:flex; align-items:center; gap:8px;">
                  <span style="font-weight:700; color:var(--color-success); font-size:1rem;">✓ Correct Option:</span>
                  <span class="badge badge-success" style="font-size:0.95rem; padding:4px 10px;">(\${LET[q.ci]}) \${esc(q.opts[q.ci] || '')}</span>
                </div>
              \` : ''}
              \${q.sol ? \`
                <div style="font-weight:700; color:var(--text-primary); font-size:0.92rem; margin-bottom:8px; display:flex; align-items:center; gap:6px;">
                  <span>💡</span> Step-by-Step Solution:
                </div>
                <pre style="white-space:pre-wrap; font-family:var(--font-mono, monospace); font-size:0.9rem; line-height:1.6; margin:0; background:var(--bg-surface); padding:14px; border-radius:6px; border:1px solid var(--border-color);">\${esc(q.sol)}</pre>
              \` : ''}
            </div>
          \` : ''}`;

  if (content.includes(oldTarget)) {
    content = content.replace(oldTarget, newTarget);
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Direct replace SUCCESS for ' + filePath);
  } else {
    // Replace with LF
    const oldLF = oldTarget.replace(/\r\n/g, '\n');
    const newLF = newTarget.replace(/\r\n/g, '\n');
    if (content.includes(oldLF)) {
      content = content.replace(oldLF, newLF);
      fs.writeFileSync(filePath, content, 'utf8');
      console.log('LF replace SUCCESS for ' + filePath);
    } else {
      console.error('FAILED for ' + filePath);
    }
  }
}

patchAnswerViewer('d:/bp/app.js');
patchAnswerViewer('d:/bp/js/app.js');
