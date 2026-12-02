// Starter file — add your code here
import fs from "node:fs"
const data = fs.readFileSync("assets/poem.txt", "utf8")
console.log(data)