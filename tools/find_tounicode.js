const fs = require('fs');
const dir = 'C:/Users/kiran/.gemini/antigravity/brain/9a93cb74-b4d3-4a18-b6b5-faaa89d0bc8d/.user_uploaded/';
const buf = fs.readFileSync(dir + 'media_1795000083574_97324097.pdf', 'latin1');

// Look for ToUnicode cmaps
let pos = 0;
while ((pos = buf.indexOf('/ToUnicode', pos)) !== -1) {
  let streamPos = buf.indexOf('stream', pos);
  let endStream = buf.indexOf('endstream', streamPos);
  console.log('ToUnicode stream at ' + streamPos);
  pos = endStream + 9;
}
