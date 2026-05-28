const fs = require('fs');

const filename = 'data.txt';
// Create / Write
fs.writeFileSync(filename, 'Hello, this is the initial text.\n');
console.log("File Created.");
// Read
let content = fs.readFileSync(filename, 'utf8');
console.log("Read Data:", content);
// Update / Append
fs.appendFileSync(filename, 'This is appended text.');
console.log("File Updated.");
// Read Updated Data
let updatedData = fs.readFileSync(filename, 'utf8');
console.log("Updated Data:", updatedData);
// Delete
fs.unlinkSync(filename);
console.log("File Deleted.");