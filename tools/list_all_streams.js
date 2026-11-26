const fs = require('fs');
const dir = 'C:/Users/kiran/.gemini/antigravity/brain/9a93cb74-b4d3-4a18-b6b5-faaa89d0bc8d/.user_uploaded/';
const buf = fs.readFileSync(dir + 'media_1795000083574_97324097.pdf', 'latin1');

let pos = 0;
while ((pos = buf.indexOf('stream', pos)) !== -1) {
  let prevDictStart = buf.lastIndexOf('<<', pos);
  let dict = buf.substring(prevDictStart, pos);
  console.log('DICT before stream at ' + pos + ':', dict.replace(/\s+/g, ' '));
  pos = buf.indexOf('endstream', pos) + 9;
}
