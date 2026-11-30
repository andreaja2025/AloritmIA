// Reto de clase 4 - Prueba cruzada
// Hay que probar un asistente de estudio con:
//   - una pregunta fuera de tema
//   - una pregunta que el material no permite responder con seguridad
// Hice un asistente muy sencillo con reglas para ver cómo responde a cada caso.
//
// Cómo ejecutarlo: node 04-prueba-cruzada.js

// Lo que el asistente "sabe" (el material de la clase)
let material = {
  algoritmo: "Un algoritmo es una serie ordenada de pasos para resolver un problema.",
  regla: "Una regla dice 'si pasa esto, haz aquello'. La escribe una persona.",
  modelo: "Un modelo aprende patrones a partir de muchos ejemplos.",
};

// Palabras que indican que la pregunta es del curso, pero que no están en el material
let temasDelCurso = ["nota", "examen", "entrega", "parcial"];

function asistente(pregunta) {
  let texto = pregunta.toLowerCase().trim();

  // Regla 1: pregunta vacía
  if (texto === "") {
    return "Escribe tu pregunta, por favor.";
  }

  // Regla 2: si la pregunta tiene temas del material, respondo con todo lo que encuentre
  let temas = Object.keys(material);
  let respuesta = "";
  for (let i = 0; i < temas.length; i++) {
    if (texto.includes(temas[i])) {
      respuesta = respuesta + material[temas[i]] + " ";
    }
  }
  if (respuesta !== "") {
    return respuesta.trim();
  }

  // Regla 3: si es del curso pero no está en el material, no invento: paso a una persona
  for (let i = 0; i < temasDelCurso.length; i++) {
    if (texto.includes(temasDelCurso[i])) {
      return "No tengo información segura sobre eso. Le paso tu pregunta a la profe o al TL.";
    }
  }

  // Regla 4: todo lo demás está fuera de tema
  return "Solo puedo ayudarte con temas de Algoritmia. Esa pregunta está por fuera de lo que sé.";
}

let preguntas = [
  "¿Qué es un algoritmo?",
  "¿Qué diferencia hay entre una regla y un modelo?",
  "¿Qué equipo ganará el partido del domingo?",
  "¿Cuál va a ser mi nota final?",
  "",
];

for (let i = 0; i < preguntas.length; i++) {
  console.log("Pregunta: \"" + preguntas[i] + "\"");
  console.log("Asistente: " + asistente(preguntas[i]));
  console.log("");
}

// Sugerencia concreta para el asistente del otro equipo
console.log("Sugerencia: agregar una regla para que las preguntas de notas las revise una persona,");
console.log("y que el asistente diga claramente cuando algo no está en el material.");
