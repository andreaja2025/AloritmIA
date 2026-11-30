// Reto de clase 1 - ¿A quién le damos acompañamiento?
// Hay ocho estudiantes y solo tres cupos.
// La petición era "Selecciona a quienes más necesitan acompañamiento",
// pero no dice PARA QUÉ. Entonces hice la selección con dos propósitos distintos:
//
//   Programa A: repaso para el examen de MAÑANA
//     Criterio: los que tienen la nota más baja, porque es lo más urgente.
//
//   Programa B: acompañamiento de DOS MESES para que sigan estudiando
//     Criterio: sumo puntos por cada cosa que les puede hacer dejar de estudiar:
//       +1 si la nota es menor que 3
//       +1 si la asistencia es menor que 70%
//       +1 si tiene alguna dificultad anotada (trabajo, transporte, etc.)
//     Escojo los tres con más puntos.
//
// Los datos me los inventé yo para probar, no son los de la tabla de clase.
//
// Cómo ejecutarlo: node 01-acompanamiento.js

let estudiantes = [
  { nombre: "Camila", nota: 2.1, asistencia: 95, dificultad: "" },
  { nombre: "Mateo", nota: 2.8, asistencia: 60, dificultad: "trabaja en las tardes" },
  { nombre: "Sofía", nota: 3.9, asistencia: 50, dificultad: "vive lejos y a veces no tiene transporte" },
  { nombre: "Julián", nota: 1.8, asistencia: 90, dificultad: "" },
  { nombre: "Valentina", nota: 3.2, asistencia: 65, dificultad: "cuida a su hermano menor" },
  { nombre: "Samuel", nota: 2.9, asistencia: 98, dificultad: "" },
  { nombre: "Daniela", nota: 4.5, asistencia: 100, dificultad: "" },
  { nombre: "Tomás", nota: 2.5, asistencia: 55, dificultad: "no tiene computador en la casa" },
];

let cupos = 3;

// ------------------------------------------------------------
// Programa A: ordeno de la nota más baja a la más alta
// (el mismo ordenamiento de la semana 1: comparo de dos en dos e intercambio)
// ------------------------------------------------------------
function programaA(lista) {
  let copia = lista.slice();

  for (let vuelta = 0; vuelta < copia.length - 1; vuelta++) {
    for (let i = 0; i < copia.length - 1; i++) {
      if (copia[i].nota > copia[i + 1].nota) {
        let temporal = copia[i];
        copia[i] = copia[i + 1];
        copia[i + 1] = temporal;
      }
    }
  }

  return copia.slice(0, cupos); // me quedo con los 3 primeros
}

// ------------------------------------------------------------
// Programa B: calculo los puntos y ordeno de más puntos a menos
// ------------------------------------------------------------
function calcularPuntos(estudiante) {
  let puntos = 0;

  if (estudiante.nota < 3) {
    puntos = puntos + 1;
  }
  if (estudiante.asistencia < 70) {
    puntos = puntos + 1;
  }
  if (estudiante.dificultad !== "") {
    puntos = puntos + 1;
  }

  return puntos;
}

function programaB(lista) {
  let copia = lista.slice();

  for (let vuelta = 0; vuelta < copia.length - 1; vuelta++) {
    for (let i = 0; i < copia.length - 1; i++) {
      // solo cambio si el de la derecha tiene MÁS puntos,
      // así cuando empatan se quedan en el orden de la tabla
      if (calcularPuntos(copia[i]) < calcularPuntos(copia[i + 1])) {
        let temporal = copia[i];
        copia[i] = copia[i + 1];
        copia[i + 1] = temporal;
      }
    }
  }

  return copia.slice(0, cupos);
}

console.log("Programa A - Examen de mañana (nota más baja):");
let elegidosA = programaA(estudiantes);
for (let i = 0; i < elegidosA.length; i++) {
  console.log("  " + (i + 1) + ". " + elegidosA[i].nombre + " - nota " + elegidosA[i].nota);
}

console.log("");
console.log("Programa B - Dos meses para que sigan estudiando (puntos de riesgo):");
let elegidosB = programaB(estudiantes);
for (let i = 0; i < elegidosB.length; i++) {
  let e = elegidosB[i];
  console.log("  " + (i + 1) + ". " + e.nombre + " - " + calcularPuntos(e) + " puntos (nota " + e.nota + ", asistencia " + e.asistencia + "%)");
}

console.log("");
console.log("Puntos de todos (para revisar a mano):");
for (let i = 0; i < estudiantes.length; i++) {
  console.log("  " + estudiantes[i].nombre + ": " + calcularPuntos(estudiantes[i]));
}

// Lo que noté:
console.log("");
console.log("- Solo Tomás quedó en los dos programas. Con los mismos estudiantes, cambiar el propósito cambió a los elegidos.");
console.log("- Sofía tiene buena nota (3.9) pero en el programa B entra por la asistencia y el transporte.");
console.log("- Sofía y Valentina empataron con 2 puntos y quedó Sofía solo porque está primero en la tabla.");
console.log("  Eso no es un buen criterio, un empate así lo debería decidir una persona.");
console.log("- Información que falta: por qué tienen la nota baja, si quieren la tutoría y si tienen tiempo para ir.");
console.log("- Una nota baja no dice que alguien no se esfuerce, ni cuánto va a mejorar con la tutoría.");
