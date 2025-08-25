const fs = require("fs");


console.log("Starting");

fs.writeFile("first.txt", "This is the first file operation", () => {
    fs.readFile("first.txt", (error, data) => {
        console.log(error, data.toString())
    });
    console.log("done");
})

console.log("end");

fs.appendFile("first.txt", "Here We have appended", (error, data) => {
    console.log(data);
});