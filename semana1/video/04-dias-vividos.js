// Ejercicio 4 - ¿Cuántos días he vivido?
// Multiplico la edad en años por 365.
// Además sumo un día por cada año bisiesto (más o menos uno cada 4 años),
// por eso uso Math.floor(edad / 4).
// Una edad negativa no tiene sentido, así que la reviso antes.
//
// Cómo ejecutarlo: node 04-dias-vividos.js

function calcularDias(edad) {
  if (edad < 0) {
    return "La edad no puede ser negativa";
  }

  let bisiestos = Math.floor(edad / 4);
  let dias = edad * 365 + bisiestos;

  return "Con " + edad + " años has vivido aproximadamente " + dias + " días";
}

// Pruebas
console.log(calcularDias(25));
console.log(calcularDias(1));
console.log(calcularDias(0));
console.log(calcularDias(-3));
