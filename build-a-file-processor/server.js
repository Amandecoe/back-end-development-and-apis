// Starter file — add your code here
//fs (short for file system) is Node’s built-in module for working with files and folders on your computer. 
//JavaScript in a browser can’t touch your files, but in Node, fs lets your code read, write and manage them directly.
const fsPromises = require('fs').promises

async function main(){
    const data = await fsPromises.readFile("assets/poem.txt", {encoding: "utf8"})
    console.log(data)
}
main()