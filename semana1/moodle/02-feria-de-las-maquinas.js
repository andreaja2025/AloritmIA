// Reto en Moodle 1 - La feria de las máquinas
// Cinco máquinas llegan a la feria y hay que ponerlas en la mesa que mejor
// describe cómo obtienen su resultado.
//
// Las mesas se relacionan entre sí (como cajas una dentro de otra):
//   Inteligencia artificial
//     └─ Aprendizaje automático (aprende de ejemplos)
//          └─ Aprendizaje profundo (redes neuronales con muchas capas)
//               └─ IA generativa (crea contenido nuevo)
// Y por fuera está el algoritmo normal: pasos fijos que siempre dan lo mismo.
//
// Cómo ejecutarlo: node 02-feria-de-las-maquinas.js

let maquinas = [
  {
    nombre: "Calculadora",
    mesa: "Algoritmo",
    porque: "Sigue pasos fijos: 2 + 2 siempre da 4, no aprende nada.",
  },
  {
    nombre: "Puerta automática con sensor",
    mesa: "IA basada en reglas",
    porque: "Una persona escribió la regla 'si detecta a alguien, abre'.",
  },
  {
    nombre: "App que recomienda música",
    mesa: "Aprendizaje automático",
    porque: "Mira lo que escuchas y encuentra patrones para recomendarte más.",
  },
  {
    nombre: "Celular que reconoce tu voz",
    mesa: "Aprendizaje profundo",
    porque: "Usa redes neuronales de varias capas para procesar el sonido.",
  },
  {
    nombre: "Asistente que escribe textos",
    mesa: "IA generativa",
    porque: "Produce contenido nuevo a partir de lo que le pides.",
  },
];

for (let i = 0; i < maquinas.length; i++) {
  console.log(maquinas[i].nombre + " -> " + maquinas[i].mesa);
  console.log("   Por qué: " + maquinas[i].porque);
}

// Bitácora: lo que aprendí con este reto
console.log("");
console.log("Bitácora: la IA generativa también es aprendizaje profundo,");
console.log("y el aprendizaje profundo también es aprendizaje automático.");
console.log("Por eso una máquina puede estar en varias mesas, pero la puse en la más específica.");
