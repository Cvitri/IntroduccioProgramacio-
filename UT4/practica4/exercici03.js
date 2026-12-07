const prompt = require('prompt-sync')();

let positivos = 0
let negativos = 0
let ceros = 0

for (let i = 0; i < 10; i++) {
    let numero = prompt("Introduce un numero: ")
    if (numero > 0) {
        positivos++
    } else if (numero < 0){
        negativos++
    } else {
        ceros++
    }
}

console.log(`Numeros positivos: ${positivos}`)
console.log(`Numeros negativos: ${negativos}`)
console.log(`Ceros: ${ceros}`)