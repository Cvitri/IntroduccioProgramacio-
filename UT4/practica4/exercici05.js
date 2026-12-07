const prompt = require('prompt-sync')();

let i = Number(prompt("Introduce una nota (-1 para acabar): "))
let suma = 0
let contador = 0


while (i != -1) {
    suma += i
    contador++
    i = Number(prompt("Introduce una nota (-1 para acabar): "))
}
console.log(`numero de notas: ${contador}`)
console.log(`Suma total de notas: ${suma}`)

if (contador > 0) {
    let media
    media = suma / contador
    console.log(`Media: ${media}`)
} else {
    console.log("no se introdujo nota, no se puede cacular la media")
}