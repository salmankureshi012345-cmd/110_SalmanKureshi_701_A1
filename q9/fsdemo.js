const fs = require("fs");

const data = fs.readFileSync("q9/sample.txt", "utf8");
console.log("File Content:", data);

// Copy 
fs.copyFileSync("q9/sample.txt", "q9/copy.txt");
console.log("File Copied");

fs.renameSync("q9/copy.txt", "q9/newFile.txt");
console.log("File Renamed");

console.log("File Exists:", fs.existsSync("q9/newFile.txt"));