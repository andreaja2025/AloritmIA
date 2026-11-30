// Ejercicio 3 - Saludo con el nombre
// Recibo un nombre y devuelvo un saludo.
// trim() quita los espacios que sobran al inicio y al final.
// Si el nombre llega vacío, saludo de forma general en vez de decir "Hola, !".
//
// Cómo ejecutarlo: node 03-saludo.js

function saludar(nombre) {
  let nombreLimpio = nombre.trim();

  if (nombreLimpio === "") {
    return "¡Hola! No me dijiste tu nombre, pero igual bienvenida o bienvenido.";
  }

  return "¡Hola, " + nombreLimpio + "! Qué bueno tenerte por aquí.";
}

// Pruebas
console.log(saludar("Andrea"));
console.log(saludar("   Juan   "));
console.log(saludar(""));
console.log(saludar("    "));
