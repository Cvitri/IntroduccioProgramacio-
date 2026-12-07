const prompt = require('prompt-sync')();

let i

do {
    console.log("===== NETLLEVANT =====")
console.log("1. consultar ordinadors")
console.log("2. consultar perfiferics")
console.log("3. condultar serveis tecnics")
console.log("0. sortir")
i = Number(prompt(`Tria la teva opcio: `))

    switch (i) {
        case 1:
            console.log("has seleccionat ordinadors")
        break;
        case 2: 
            console.log("has seleccionat periferics")
        break;
        case 3:
            console.log("has seleccionat serveis tecnics")
        break;
        case 0:
            console.log("gracies per visitar NETLLEVANT")
        break;
        default:
            console.log("no valida")
    }

} while (i != 0) 