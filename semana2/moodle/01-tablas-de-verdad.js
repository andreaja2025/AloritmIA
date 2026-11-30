// Ejercicio 1 - De la regla a la condición: tablas de verdad
// Primero imprimo las tablas de Y (&&), O (||) y NO (!).
// Después paso una regla escrita en palabras a una condición y saco su tabla.
//
// La regla que escogí:
//   "Puede presentar el examen si pagó la matrícula Y tiene el carné,
//    O si tiene un permiso especial."
//
//   pago     = pagó la matrícula
//   carne    = tiene el carné
//   permiso  = tiene permiso especial
//   condición: (pago && carne) || permiso
//
// Los paréntesis importan: sin ellos se puede leer de otra forma.
//
// Cómo ejecutarlo: node 01-tablas-de-verdad.js

let valores = [true, false];

// Para que la tabla se vea más bonita cambio true/false por V/F
function vf(valor) {
  if (valor) {
    return "V";
  } else {
    return "F";
  }
}

console.log("Tabla de Y (&&) y O (||)");
console.log("A | B | A && B | A || B");
for (let i = 0; i < valores.length; i++) {
  for (let j = 0; j < valores.length; j++) {
    let a = valores[i];
    let b = valores[j];
    console.log(vf(a) + " | " + vf(b) + " |   " + vf(a && b) + "    |   " + vf(a || b));
  }
}

console.log("");
console.log("Tabla de NO (!)");
console.log("A | !A");
for (let i = 0; i < valores.length; i++) {
  console.log(vf(valores[i]) + " | " + vf(!valores[i]));
}

// ------------------------------------------------------------
// La regla del examen
// ------------------------------------------------------------
function puedePresentar(pago, carne, permiso) {
  return (pago && carne) || permiso;
}

console.log("");
console.log("Regla: (pagó Y carné) O permiso");
console.log("pagó | carné | permiso | ¿presenta?");
let cuantasSi = 0;
for (let i = 0; i < valores.length; i++) {
  for (let j = 0; j < valores.length; j++) {
    for (let k = 0; k < valores.length; k++) {
      let resultado = puedePresentar(valores[i], valores[j], valores[k]);
      if (resultado) {
        cuantasSi = cuantasSi + 1;
      }
      console.log("  " + vf(valores[i]) + "  |   " + vf(valores[j]) + "   |    " + vf(valores[k]) + "    |    " + vf(resultado));
    }
  }
}
console.log("Son 8 filas porque son 3 condiciones (2 x 2 x 2). En " + cuantasSi + " puede presentar.");

// ------------------------------------------------------------
// ¿Qué pasa si quito los paréntesis y los pongo en otro lado?
// pago && (carne || permiso) -> aquí el permiso no sirve si no ha pagado
// ------------------------------------------------------------
console.log("");
console.log("Filas donde las dos formas de leer la regla dan distinto:");
for (let i = 0; i < valores.length; i++) {
  for (let j = 0; j < valores.length; j++) {
    for (let k = 0; k < valores.length; k++) {
      let p = valores[i];
      let c = valores[j];
      let pe = valores[k];
      let forma1 = (p && c) || pe;
      let forma2 = p && (c || pe);
      if (forma1 !== forma2) {
        console.log("  pagó " + vf(p) + ", carné " + vf(c) + ", permiso " + vf(pe) + " -> forma 1: " + vf(forma1) + ", forma 2: " + vf(forma2));
      }
    }
  }
}
console.log("En esas filas alguien con permiso pero sin pagar queda por fuera con la forma 2.");
