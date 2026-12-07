const prompt = require('prompt-sync')();

const CONTRSEÑA = "SMX2026"
 let i 
while (i != CONTRSEÑA) {
    i = prompt("introduce contraseña: ")
    console.log ("contraseña incorrecta")

    if (i === CONTRSEÑA) {
        console.log("acceso autorizado")
        break;
    }
}