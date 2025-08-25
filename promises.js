import fs from "fs/promises"

let a = await fs.readFile("first.txt");
console.log(a.toString());