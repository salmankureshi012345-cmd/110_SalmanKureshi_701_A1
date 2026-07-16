function reply(question) {

    question = question.toLowerCase();

    if (question === "hello") {
        return "Hello! Welcome Salman.";
    }

    else if (question === "course") {
        return "B.Sc IT is a 3-year degree course.";
    }

    else if (question === "fees") {
        return "Please contact the college office for fee details.";
    }

    else if (question === "bye") {
        return "Good Bye!";
    }

    else {
        return "Sorry, I don't understand.";
    }

}

module.exports = reply;