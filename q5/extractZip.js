const fs = require("fs");
const zlib = require("zlib");

const input = fs.createReadStream("q4/sample.txt.gz");
const output = fs.createWriteStream("q5/sample.txt");

input.pipe(zlib.createGunzip()).pipe(output);

console.log("File extracted successfully.");