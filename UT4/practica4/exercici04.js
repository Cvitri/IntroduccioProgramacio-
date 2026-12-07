const prompt = require('prompt-sync')();

let i = 1
let suma = 0
let numero = Number(prompt("Introduce un numero:"))

while (i <= numero) {
    suma += i
    i++
}
console.log(`La suma de los numeros de 1'1 al ${numero} es: ${suma}`)