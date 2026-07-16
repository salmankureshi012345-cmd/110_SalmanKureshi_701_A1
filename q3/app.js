const readline = require("readline");
const reply = require("./chatbot");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("Ask a question: ", (question) => {

    console.log(reply(question));

    rl.close();

});