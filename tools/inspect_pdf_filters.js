const fs = require('fs');
const dir = 'C:/Users/kiran/.gemini/antigravity/brain/9a93cb74-b4d3-4a18-b6b5-faaa89d0bc8d/.user_uploaded/';
const buf = fs.readFileSync(dir + 'media_1795000083574_97324097.pdf', 'latin1');
console.log('PDF Header:', buf.substring(0, 50));
console.log('PDF Trailer:', buf.substring(buf.length - 200));
const matches = buf.match(/\/Filter\s*\/([A-Za-z0-9]+)/g);
console.log('Filters used in PDF:', matches ? Array.from(new Set(matches)) : 'None');
