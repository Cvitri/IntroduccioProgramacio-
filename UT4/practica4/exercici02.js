const prompt = require('prompt-sync')();

let numero = Number(prompt(`Escribir un numero: `));
for (let i = numero; i <= 10; i++) {
    console.log(numero * i);
}