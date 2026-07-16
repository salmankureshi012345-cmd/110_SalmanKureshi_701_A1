function task1() {
    return new Promise((resolve) => {
        console.log("Task 1 Completed");
        resolve();
    });
}

function task2() {
    return new Promise((resolve) => {
        console.log("Task 2 Completed");
        resolve();
    });
}

function task3() {
    return new Promise((resolve) => {
        console.log("Task 3 Completed");
        resolve();
    });
}

task1()
    .then(task2)
    .then(task3)
    .catch((err) => {
        console.log(err);
    });