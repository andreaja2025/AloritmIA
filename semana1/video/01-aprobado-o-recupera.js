// Ejercicio 1 - ¿Aprobó o debe recuperar?
// Ejemplo de la clase: el computador revisa la nota y la compara con 3.
// Si la nota es 3 o más -> "Aprobado". Si es menor que 3 -> "Debe recuperar".
// También reviso que la nota esté entre 0 y 5, porque una nota como 7 o -1 no existe.
//
// Cómo ejecutarlo: node 01-aprobado-o-recupera.js

function revisarNota(nota) {
  // Primero miro que sí sea un número
  if (typeof nota !== "number" || isNaN(nota)) {
    return "Eso no es una nota válida";
  }

  // Luego miro que esté dentro de la escala de 0 a 5
  if (nota < 0 || nota > 5) {
    return "La nota debe estar entre 0 y 5";
  }

  // Aquí está la regla de la clase
  if (nota >= 3) {
    return "Aprobado";
  } else {
    return "Debe recuperar";
  }
}

// Pruebas (incluyo los casos borde: justo 3, 2.99, 0, 5 y valores raros)
console.log("Nota 4.5 ->", revisarNota(4.5));
console.log("Nota 3 ->", revisarNota(3));
console.log("Nota 2.99 ->", revisarNota(2.99));
console.log("Nota 0 ->", revisarNota(0));
console.log("Nota 5 ->", revisarNota(5));
console.log("Nota 7 ->", revisarNota(7));
console.log("Nota -1 ->", revisarNota(-1));
console.log("Nota 'hola' ->", revisarNota("hola"));
