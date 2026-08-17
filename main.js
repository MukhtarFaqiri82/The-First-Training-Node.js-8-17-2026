const fileSystem = require("fs")

console.log('First Step')
fileSystem.writeFileSync('new.txt' , 'Second Step') ? console.log('Second Done') : console.log('Not Done') 
console.log('ThirdStep')