// Starter file — add your code here
//fs (short for file system) is Node’s built-in module for working with files and folders on your computer. 
//JavaScript in a browser can’t touch your files, but in Node, fs lets your code read, write and manage them directly.
import fs from "node:fs"
const data = fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!")

console.log(data)