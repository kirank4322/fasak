const fs = require('fs');
const zlib = require('zlib');
const dir = 'C:/Users/kiran/.gemini/antigravity/brain/9a93cb74-b4d3-4a18-b6b5-faaa89d0bc8d/.user_uploaded/';
const buf = fs.readFileSync(dir + 'media_1795000083574_97324097.pdf');

let idx = 0;
let streams = [];
while ((idx = buf.indexOf('stream', idx)) !== -1) {
  let start = idx + 6;
  if (buf[start] === 13 && buf[start+1] === 10) start += 2;
  else if (buf[start] === 10) start += 1;
  else if (buf[start] === 13) start += 1;
  let end = buf.indexOf('endstream', start);
  if (end === -1) break;
  let slice = buf.slice(start, end);
  if (slice[slice.length - 1] === 10) slice = slice.slice(0, -1);
  if (slice[slice.length - 1] === 13) slice = slice.slice(0, -1);
  try {
    let uncompressed = zlib.inflateSync(slice).toString('latin1');
    streams.push(uncompressed);
  } catch(e) {}
  idx = end + 9;
}

console.log('Successfully decompressed streams:', streams.length);
let allText = '';
for (let s of streams) {
  // Extract text within parentheses in Tj or TJ operators
  // e.g. (Hello) Tj or [(Hello) -10 (World)] TJ
  let matches = s.match(/\((.*?)\)\s*Tj/g) || [];
  for (let m of matches) {
    let inner = m.match(/\((.*?)\)\s*Tj/)[1];
    allText += inner + ' ';
  }
}
console.log('Extracted text sample (first 1000 chars):');
console.log(allText.substring(0, 1000));
