const prompt = require('prompt-sync')();

let numero = Number(prompt(`Escribe un numero: `));

for (let i = numero; i >= 0; i--) {
    console.log(i);
}
console.log(`La clase comienza ahora!!!`);