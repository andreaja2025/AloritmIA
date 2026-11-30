// Reto de clase 1 - Eres el computador (programa a una persona)
// Hay que ordenar tres tarjetas de menor a mayor.
// Solo se puede comparar dos tarjetas e intercambiarlas, no vale decir "ordénalas".
//
// Los pasos son:
//   1. Compara la 1.ª y la 2.ª: si la 1.ª es mayor, intercámbialas.
//   2. Compara la 2.ª y la 3.ª: si la 2.ª es mayor, intercámbialas.
//   3. Compara otra vez la 1.ª y la 2.ª: si la 1.ª es mayor, intercámbialas.
//
// Después del paso 2 el número más grande ya quedó al final,
// y el paso 3 arregla las dos primeras. Por eso sirve con cualquier número.
// Si dos tarjetas son iguales no se cambian (solo se cambian si es MAYOR).
//
// Cómo ejecutarlo: node 01-eres-el-computador.js

function ordenarTarjetas(a, b, c) {
  let tarjetas = [a, b, c];
  let temporal;

  // Paso 1
  if (tarjetas[0] > tarjetas[1]) {
    temporal = tarjetas[0];
    tarjetas[0] = tarjetas[1];
    tarjetas[1] = temporal;
  }
  console.log("   después del paso 1: " + tarjetas.join(", "));

  // Paso 2
  if (tarjetas[1] > tarjetas[2]) {
    temporal = tarjetas[1];
    tarjetas[1] = tarjetas[2];
    tarjetas[2] = temporal;
  }
  console.log("   después del paso 2: " + tarjetas.join(", "));

  // Paso 3
  if (tarjetas[0] > tarjetas[1]) {
    temporal = tarjetas[0];
    tarjetas[0] = tarjetas[1];
    tarjetas[1] = temporal;
  }
  console.log("   después del paso 3: " + tarjetas.join(", "));

  return tarjetas;
}

// Los dos casos de la clase
console.log("Tarjetas 7, 2, 5:");
console.log("Resultado: " + ordenarTarjetas(7, 2, 5).join(", "));

console.log("Tarjetas 2, 2, 9 (hay dos iguales):");
console.log("Resultado: " + ordenarTarjetas(2, 2, 9).join(", "));

// Casos borde que probé yo
console.log("Tarjetas 9, 5, 1 (al revés):");
console.log("Resultado: " + ordenarTarjetas(9, 5, 1).join(", "));

console.log("Tarjetas 1, 2, 3 (ya ordenadas):");
console.log("Resultado: " + ordenarTarjetas(1, 2, 3).join(", "));

console.log("Tarjetas 4, 4, 4 (todas iguales):");
console.log("Resultado: " + ordenarTarjetas(4, 4, 4).join(", "));

console.log("Tarjetas -3, 0, -8 (negativos):");
console.log("Resultado: " + ordenarTarjetas(-3, 0, -8).join(", "));
