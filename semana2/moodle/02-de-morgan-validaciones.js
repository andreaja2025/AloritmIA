// Ejercicio 2 - Negar sin equivocarse: De Morgan en validaciones
// Un formulario de inscripción es VÁLIDO si:
//   el nombre no está vacío  Y  la edad es 14 o más  Y  el correo tiene "@"
//
// Para mostrar el error necesito lo contrario (la negación).
// Las leyes de De Morgan dicen:
//   !(A && B)  es lo mismo que  !A || !B
//   !(A || B)  es lo mismo que  !A && !B
// O sea: al negar, el Y se vuelve O (y al revés), y cada parte se niega.
//
// Entonces "hay error" es:
//   nombre vacío  O  edad menor que 14  O  correo sin "@"
//
// El error típico es negar cada parte pero dejar el && (eso está mal).
//
// Cómo ejecutarlo: node 02-de-morgan-validaciones.js

function esValido(nombre, edad, correo) {
  return nombre.trim() !== "" && edad >= 14 && correo.includes("@");
}

// Bien: con De Morgan
function hayError(nombre, edad, correo) {
  return nombre.trim() === "" || edad < 14 || !correo.includes("@");
}

// Mal: negué cada parte pero dejé el &&
function hayErrorMal(nombre, edad, correo) {
  return nombre.trim() === "" && edad < 14 && !correo.includes("@");
}

let casos = [
  { nombre: "Andrea", edad: 20, correo: "andrea@correo.com" }, // todo bien
  { nombre: "", edad: 20, correo: "sin@nombre.com" },          // falta el nombre
  { nombre: "Luis", edad: 13, correo: "luis@correo.com" },     // le falta un año
  { nombre: "Luis", edad: 14, correo: "luis@correo.com" },     // justo 14 (caso borde)
  { nombre: "Ana", edad: 30, correo: "anacorreo.com" },        // correo sin @
  { nombre: "   ", edad: 15, correo: "x@y.com" },              // solo espacios
  { nombre: "", edad: 10, correo: "malo" },                    // todo mal
];

for (let i = 0; i < casos.length; i++) {
  let c = casos[i];
  let valido = esValido(c.nombre, c.edad, c.correo);
  let error = hayError(c.nombre, c.edad, c.correo);
  let errorMal = hayErrorMal(c.nombre, c.edad, c.correo);

  console.log("Nombre '" + c.nombre + "', edad " + c.edad + ", correo '" + c.correo + "'");
  console.log("   válido: " + valido + " | error (bien): " + error + " | error (mal): " + errorMal);

  // Si De Morgan está bien, "hay error" siempre es lo contrario de "válido"
  if (error === !valido) {
    console.log("   De Morgan cumple");
  } else {
    console.log("   ¡No cumple!");
  }
  if (errorMal !== !valido) {
    console.log("   La versión mala se equivoca aquí: deja pasar un dato malo");
  }
}

// También lo reviso con todas las combinaciones de verdadero y falso (8 en total)
console.log("");
let valores = [true, false];
let todasBien = true;
for (let i = 0; i < 2; i++) {
  for (let j = 0; j < 2; j++) {
    for (let k = 0; k < 2; k++) {
      let a = valores[i];
      let b = valores[j];
      let c = valores[k];
      if (!(a && b && c) !== (!a || !b || !c)) {
        todasBien = false;
      }
    }
  }
}
console.log("¿!(A && B && C) es igual a !A || !B || !C en las 8 combinaciones? " + todasBien);
