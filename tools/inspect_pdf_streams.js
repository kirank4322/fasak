const fs = require('fs');
const zlib = require('zlib');
const dir = 'C:/Users/kiran/.gemini/antigravity/brain/9a93cb74-b4d3-4a18-b6b5-faaa89d0bc8d/.user_uploaded/';

function inspectPdf(filename) {
  console.log('Inspecting', filename);
  const buf = fs.readFileSync(dir + filename);
  let idx = 0;
  let textStreams = [];
  while ((idx = buf.indexOf('stream', idx)) !== -1) {
    let start = idx + 6;
    while (buf[start] === 13 || buf[start] === 10 || buf[start] === 32) start++;
    let end = buf.indexOf('endstream', start);
    if (end === -1) break;
    let slice = buf.slice(start, end);
    // remove trailing CRLF if present
    while (slice.length && (slice[slice.length-1] === 13 || slice[slice.length-1] === 10 || slice[slice.length-1] === 32)) {
      slice = slice.slice(0, slice.length - 1);
    }
    try {
      let uncompressed = zlib.inflateSync(slice).toString('latin1');
      if (uncompressed.includes('BT') || uncompressed.includes('Tj') || uncompressed.includes('TJ') || uncompressed.includes('SIMPLIFICATION')) {
        textStreams.push(uncompressed);
      }
    } catch(e) {}
    idx = end + 9;
  }
  console.log('Found', textStreams.length, 'text streams in', filename);
  if (textStreams.length > 0) {
    console.log('Sample text stream (first 500 chars):');
    console.log(textStreams[0].substring(0, 500));
  }
}

inspectPdf('media_1795000083574_97324097.pdf');
inspectPdf('media_1795000083577_efa871ca.pdf');
