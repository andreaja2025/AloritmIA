// Ejercicio 2 - Promedio de notas
// Recibo una lista de notas, las sumo todas y divido entre la cantidad de notas.
// Lo hice con una lista para que sirva con 3, 4 o las notas que sean.
// Si la lista está vacía no puedo dividir entre 0, entonces aviso.
//
// Cómo ejecutarlo: node 02-promedio-notas.js

function calcularPromedio(notas) {
  if (notas.length === 0) {
    return "No hay notas para promediar";
  }

  let suma = 0;
  for (let i = 0; i < notas.length; i++) {
    // Si alguna nota está por fuera de 0 a 5 aviso y no sigo
    if (notas[i] < 0 || notas[i] > 5) {
      return "La nota " + notas[i] + " no es válida (debe estar entre 0 y 5)";
    }
    suma = suma + notas[i];
  }

  let promedio = suma / notas.length;

  // toFixed(2) deja el resultado con 2 decimales
  return "Tu promedio es: " + promedio.toFixed(2);
}

// Pruebas
console.log(calcularPromedio([4.0, 3.5, 2.8, 4.2]));
console.log(calcularPromedio([5, 5, 5]));
console.log(calcularPromedio([3]));
console.log(calcularPromedio([]));
console.log(calcularPromedio([4, 6, 3]));
