// Ejercicio 4 - Año bisiesto y semáforo de inventario (casos borde)
// Bisiesto: divisible entre 4 y no entre 100, o divisible entre 400.
// Semáforo: según las unidades que quedan. Los límites 10 y 30 los escogí yo.
// El % da el residuo de la división (2024 % 4 da 0 porque se divide exacto).
//
// Cómo ejecutarlo: node 04-bisiesto-y-semaforo.js

// Bisiesto: divisible entre 4 y no entre 100, o divisible entre 400
function esBisiesto(anio) {
  if (anio <= 0) {
    return "error";
  }
  return (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0;
}

// Semáforo: 0 a 10 rojo, 11 a 30 amarillo, más de 30 verde
function semaforoInventario(unidades) {
  if (unidades < 0) {
    return "error";
  }

  if (unidades <= 10) {
    return "rojo";
  } else if (unidades <= 30) {
    return "amarillo";
  } else {
    return "verde";
  }
}

console.log("--- Año bisiesto ---");
console.log("2024 ->", esBisiesto(2024)); // true, se divide entre 4
console.log("2023 ->", esBisiesto(2023)); // false
console.log("1900 ->", esBisiesto(1900)); // false, se divide entre 100 pero no entre 400
console.log("2000 ->", esBisiesto(2000)); // true, se divide entre 400
console.log("2100 ->", esBisiesto(2100)); // false
console.log("0 ->", esBisiesto(0));       // error

console.log("");
console.log("--- Semáforo de inventario ---");
console.log("-1 ->", semaforoInventario(-1)); // error
console.log("0 ->", semaforoInventario(0));   // rojo
console.log("10 ->", semaforoInventario(10)); // rojo (el límite)
console.log("11 ->", semaforoInventario(11)); // amarillo
console.log("30 ->", semaforoInventario(30)); // amarillo (el límite)
console.log("31 ->", semaforoInventario(31)); // verde
console.log("500 ->", semaforoInventario(500)); // verde
