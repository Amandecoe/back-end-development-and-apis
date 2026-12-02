// Starter file — add your code here
import fs from "node:fs" //fs (short for file system) is Node’s built-in module for working with files and folders on your computer. 
//JavaScript in a browser can’t touch your files, but in Node, fs lets your code read, write and manage them directly.
const data = fs.readFileSync("assets/poem.txt",{encoding:"utf8"} )
console.log(data)