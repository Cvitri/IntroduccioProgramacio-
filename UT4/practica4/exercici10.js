const prompt = require('prompt-sync')();

let contador = 1
let i 

while (i != "LLEVANT") {
    console.log(`Intento ${contador} de 5`)
    i = prompt("Introduce la contraseña: ")
    contador++

    if (i === "LLEVANT") {
        console.log("Acceso autorizado")
        break;
    }else {
            console.log("contraseña incorrecta")
    }

    if (contador > 5) {
        console.log("Acceso bloqueado")
        break;
    }

}
