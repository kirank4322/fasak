const fs = require('fs');

function formatQuestionText(qParts) {
  let text = '';
  for (let i = 0; i < qParts.length; i++) {
    let part = qParts[i].trim();
    if (!part) continue;
    // Check if part is a standalone superscript like '2' or '3' or '6' following a number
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

function formatSolText(solStr) {
  if (!solStr) return '';
  // Clean up any weird signs in solutions
  return solStr
    .replace(/\s+/g, ' ')
    .replace(/\n\s*/g, '\n')
    .trim();
}

module.exports = {
  formatQuestionText,
  formatSolText
};
