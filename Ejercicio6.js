let minutos = parseInt(prompt("Ingrese la cantidad de minutos: "));

let horas = Math.floor(minutos / 60);
let minutosRestantes = minutos % 60;

console.log(minutos + " minutos son " + horas + " horas y " + minutosRestantes + " minutos.");