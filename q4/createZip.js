const fs = require("fs");
const zlib = require("zlib");

const input = fs.createReadStream("q4/sample.txt");
const output = fs.createWriteStream("q4/sample.txt.gz");

input.pipe(zlib.createGzip()).pipe(output);

console.log("Compressed Successfully");