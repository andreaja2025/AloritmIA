// Ejercicio 6 - Una receta como algoritmo
// En la clase dijeron que una receta es como un algoritmo: pasos en orden.
// Yo escogí hacer una arepa con queso.
// Los pasos están en una lista y los muestro en orden con un ciclo.
// El paso del queso solo pasa si la persona quiere queso (una decisión "si... entonces").
//
// Cómo ejecutarlo: node 06-receta-arepa.js

function hacerArepa(conQueso) {
  let pasos = [
    "Poner la harina en un recipiente",
    "Agregar agua tibia y una pizca de sal",
    "Amasar hasta que la masa no se pegue en las manos",
    "Hacer una bolita y aplastarla",
  ];

  // Decisión: solo agrego este paso si quieren queso
  if (conQueso) {
    pasos.push("Poner queso en el centro y cerrar la arepa");
  }

  pasos.push("Asar la arepa por los dos lados");
  pasos.push("Servir");

  for (let i = 0; i < pasos.length; i++) {
    console.log((i + 1) + ". " + pasos[i]);
  }
}

console.log("--- Arepa con queso ---");
hacerArepa(true);

console.log("");
console.log("--- Arepa sin queso ---");
hacerArepa(false);
