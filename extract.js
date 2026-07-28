const fs = require('fs');
const html = fs.readFileSync('C:\\Users\\HP\\.gemini\\antigravity-ide\\brain\\ea73a835-f79e-45e9-919b-0f62eb327225\\.system_generated\\steps\\159\\content.md', 'utf8');
const headers = html.match(/<h[1-6][^>]*>(.*?)<\/h[1-6]>/gi) || [];
console.log(headers.map(h => h.replace(/<[^>]+>/g, '').trim()).filter(h => h));
