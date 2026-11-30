// Reto de clase 3 - Diseña el primer asistente: R, M o H
// Escogí una necesidad: repasar los temas de la clase.
// Este es el recorrido de una consulta y en cada paso marco quién lo hace:
//   R = Regla  (se describe con "si... entonces", siempre igual)
//   M = Modelo (encuentra patrones o crea contenido nuevo)
//   H = Humano (revisa lo dudoso o lo importante)
//
// Cómo ejecutarlo: node 03-regla-modelo-o-humano.js

let recorrido = [
  { paso: "La persona escribe su pregunta", tipo: "R", detalle: "Si la pregunta está vacía, se le pide que la escriba." },
  { paso: "Revisar si la pregunta es del tema del curso", tipo: "R", detalle: "Si no tiene palabras del curso, se muestra el mensaje de límite." },
  { paso: "Buscar la parte del material que sirve", tipo: "M", detalle: "Encuentra qué parte de la clase se parece más a la pregunta." },
  { paso: "Redactar la explicación con palabras sencillas", tipo: "M", detalle: "Crea un texto nuevo basado en el material." },
  { paso: "Si la pregunta es sobre notas o entregas", tipo: "H", detalle: "La profe o el TL revisan antes de responder." },
  { paso: "Mostrar la respuesta con el mensaje de límite", tipo: "R", detalle: "Siempre se muestra la misma frase al final." },
];

let nombres = { R: "Regla", M: "Modelo", H: "Humano" };

console.log("Recorrido de una consulta en mi asistente:");
for (let i = 0; i < recorrido.length; i++) {
  console.log((i + 1) + ". [" + recorrido[i].tipo + "] " + recorrido[i].paso);
  console.log("     " + nombres[recorrido[i].tipo] + ": " + recorrido[i].detalle);
}

// Cuento cuántos pasos hay de cada tipo
let conteo = { R: 0, M: 0, H: 0 };
for (let i = 0; i < recorrido.length; i++) {
  conteo[recorrido[i].tipo] = conteo[recorrido[i].tipo] + 1;
}

console.log("");
console.log("Reglas: " + conteo.R + " | Modelo: " + conteo.M + " | Humano: " + conteo.H);
console.log("");
console.log("Mensaje de límite: \"Solo respondo sobre los temas de Algoritmia.\"");
console.log("Nuestro asistente ayuda a repasar los temas de la clase,");
console.log("pero todavía no debe dar notas ni inventar respuestas que no estén en el material.");
