const fs = require('fs');
const zlib = require('zlib');
const dir = 'C:/Users/kiran/.gemini/antigravity/brain/9a93cb74-b4d3-4a18-b6b5-faaa89d0bc8d/.user_uploaded/';
const buf = fs.readFileSync(dir + 'media_1795000083574_97324097.pdf');

function readStreamAt(startByte) {
  let streamTag = buf.indexOf(Buffer.from('stream'), startByte);
  let start = streamTag + 6;
  if (buf[start] === 13 && buf[start+1] === 10) start += 2;
  else if (buf[start] === 10) start += 1;
  let end = buf.indexOf(Buffer.from('endstream'), start);
  let slice = buf.slice(start, end);
  if (slice[slice.length-1] === 10) slice = slice.slice(0, -1);
  if (slice[slice.length-1] === 13) slice = slice.slice(0, -1);
  return zlib.inflateSync(slice).toString('utf8');
}

console.log('--- CMAP 1 ---');
console.log(readStreamAt(2742));

console.log('--- CMAP 2 ---');
console.log(readStreamAt(24302));
