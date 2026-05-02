const fs = require('fs');

console.log("1.Starting Sync COntent....");
fs.readFile('Demo.txt', 'utf-8', (err,data) => {
     if(err) throw err;
     console.log("2.Read content of file: ",data);
});
console.log("3.End Sync file read...");