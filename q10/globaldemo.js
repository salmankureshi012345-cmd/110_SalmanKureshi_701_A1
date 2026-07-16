console.log("Current Directory:", __dirname);
console.log("Current File:", __filename);

console.log("\nCommand Line Arguments:");

process.argv.forEach((arg, index) => {
    console.log(index + ":", arg);
});