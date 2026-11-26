const fs = require('fs');
const zlib = require('zlib');

function ascii85Decode(str) {
  // Strip whitespace and optional delimiters <~ ~>
  str = str.replace(/<~|~>/g, '').replace(/\s+/g, '');
  let out = [];
  let i = 0;
  while (i < str.length) {
    let c = str[i];
    if (c === 'z') {
      out.push(0, 0, 0, 0);
      i++;
      continue;
    }
    let chunk = [];
    while (chunk.length < 5 && i < str.length) {
      let char = str[i++];
      if (char === 'z') {
        // illegal inside group, but handle if needed
        continue;
      }
      chunk.push(char.charCodeAt(0) - 33);
    }
    let padding = 0;
    while (chunk.length < 5) {
      chunk.push(84); // 'u' - 33 = 84
      padding++;
    }
    let val = chunk[0] * 52200625 + chunk[1] * 614125 + chunk[2] * 7225 + chunk[3] * 85 + chunk[4];
    let b0 = (val >>> 24) & 255;
    let b1 = (val >>> 16) & 255;
    let b2 = (val >>> 8) & 255;
    let b3 = val & 255;
    let bytes = [b0, b1, b2, b3];
    for (let p = 0; p < 4 - padding; p++) {
      out.push(bytes[p]);
    }
  }
  return Buffer.from(out);
}

const dir = 'C:/Users/kiran/.gemini/antigravity/brain/9a93cb74-b4d3-4a18-b6b5-faaa89d0bc8d/.user_uploaded/';
const buf = fs.readFileSync(dir + 'media_1795000083574_97324097.pdf', 'latin1');

let pos = 0;
let pageStreams = [];
while ((pos = buf.indexOf('stream', pos)) !== -1) {
  let prevDictStart = buf.lastIndexOf('<<', pos);
  let dict = buf.substring(prevDictStart, pos);
  let end = buf.indexOf('endstream', pos);
  let raw = buf.substring(pos + 6, end).trim();
  if (dict.includes('ASCII85Decode')) {
    try {
      let step1 = ascii85Decode(raw);
      let step2 = zlib.inflateSync(step1).toString('latin1');
      pageStreams.push(step2);
    } catch(e) {
      console.error('Decode error for stream at ' + pos, e.message);
    }
  }
  pos = end + 9;
}

console.log('Decoded content streams:', pageStreams.length);
if (pageStreams.length > 0) {
  console.log('Sample stream text (first 600 chars):');
  console.log(pageStreams[0].substring(0, 600));
}

fs.writeFileSync('d:/bp/tools/decoded_pdf_streams.json', JSON.stringify(pageStreams, null, 2));
