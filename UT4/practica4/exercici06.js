const prompt = require('prompt-sync')();

let i
do {
     i = Number(prompt("Introduce tu edad: "))
    if (i < 16 || i > 100) {
        console.log("edad incorrecta")
    } else {
        console.log("Edad correcta")
    }
} while (i < 16 || i > 100)
