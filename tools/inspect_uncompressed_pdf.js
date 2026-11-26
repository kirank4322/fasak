const fs = require('fs');
const dir = 'C:/Users/kiran/.gemini/antigravity/brain/9a93cb74-b4d3-4a18-b6b5-faaa89d0bc8d/.user_uploaded/';
const buf = fs.readFileSync(dir + 'media_1795000083574_97324097.pdf', 'latin1');
console.log('Stream matches:');
let idx = 0;
while ((idx = buf.indexOf('stream', idx)) !== -1) {
  let end = buf.indexOf('endstream', idx);
  console.log('--- STREAM ---');
  console.log(buf.substring(idx + 6, Math.min(idx + 300, end)).trim());
  idx = end + 9;
  if (idx > 5000) break;
}
