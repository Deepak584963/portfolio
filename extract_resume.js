import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const fs = require('fs');
const pdf = require('pdf-parse');

console.log('Type of pdf:', typeof pdf);
console.log('pdf keys:', Object.keys(pdf));

try {
    const dataBuffer = fs.readFileSync('../resume/DeepakTetarwalResume (4).pdf');
    // If pdf is an object with a default property, use that
    const parse = typeof pdf === 'function' ? pdf : pdf.default;
    
    if (typeof parse === 'function') {
        parse(dataBuffer).then(function(data) {
            console.log(data.text);
        });
    } else {
        console.error('Could not find parse function');
    }
} catch (e) {
    console.error(e);
}
