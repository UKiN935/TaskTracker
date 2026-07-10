const fs = require('fs');
const command = process.argv[2];
const Description = process.argv[3];
fs.readFileSync("data.json") => {
    
}
if(command == "add"){
    console.log(`Command: ${command}`);
    console.log(`Description: ${Description}`);
}