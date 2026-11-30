// Ejercicio 1 - Quitar nombres repetidos sin dañar el orden
// Es el ejemplo de código del video.
// Recorro la lista de nombres y miro si cada nombre ya está en el resultado.
// Si no está, lo agrego. Si ya está, lo salto.
// Así el primero que aparece se queda en su puesto y el orden no cambia.
//
// La duda del video: ¿"Ana" y "ana" cuentan como el mismo nombre?
// Eso no lo decide el código, lo decido yo. Hice dos versiones:
//   - quitarRepetidos: "Ana" y "ana" son distintos (compara exacto)
//   - quitarRepetidosSinMayusculas: "Ana", "ana" y " ANA " son el mismo
//     (comparo en minúsculas y sin espacios, pero guardo el nombre como llegó la primera vez)
//
// Cómo ejecutarlo: node 01-quitar-repetidos.js

function quitarRepetidos(nombres) {
  let resultado = [];

  for (let i = 0; i < nombres.length; i++) {
    if (!resultado.includes(nombres[i])) {
      resultado.push(nombres[i]);
    }
  }

  return resultado;
}

function quitarRepetidosSinMayusculas(nombres) {
  let resultado = [];
  let vistos = []; // aquí guardo los nombres ya "limpios" para comparar

  for (let i = 0; i < nombres.length; i++) {
    let limpio = nombres[i].trim().toLowerCase();

    if (!vistos.includes(limpio)) {
      vistos.push(limpio);
      resultado.push(nombres[i].trim());
    }
  }

  return resultado;
}

// Para no revisar a ojo, comparo lo que salió con lo que yo esperaba.
// Uso join para convertir las listas en texto y así poder compararlas con ===
function probar(descripcion, obtenido, esperado) {
  if (obtenido.join(",") === esperado.join(",")) {
    console.log("BIEN  - " + descripcion + " -> [" + obtenido.join(", ") + "]");
  } else {
    console.log("FALLA - " + descripcion + " -> salió [" + obtenido.join(", ") + "] y esperaba [" + esperado.join(", ") + "]");
  }
}

console.log("--- Versión exacta ---");
probar("Ana, Bruno, Ana", quitarRepetidos(["Ana", "Bruno", "Ana"]), ["Ana", "Bruno"]);
probar("lista vacía", quitarRepetidos([]), []);
probar("sin repetidos", quitarRepetidos(["Ana", "Bruno", "Carla"]), ["Ana", "Bruno", "Carla"]);
probar("todos iguales", quitarRepetidos(["Ana", "Ana", "Ana"]), ["Ana"]);
probar("Ana y ana", quitarRepetidos(["Ana", "ana"]), ["Ana", "ana"]); // aquí los deja a los dos

console.log("");
console.log("--- Versión sin mayúsculas ---");
probar("Ana y ana", quitarRepetidosSinMayusculas(["Ana", "ana"]), ["Ana"]);
probar("con espacios", quitarRepetidosSinMayusculas([" ANA ", "Bruno", "ana"]), ["ANA", "Bruno"]);
probar("lista vacía", quitarRepetidosSinMayusculas([]), []);

// Lo que aprendí: que las pruebas pasen no quiere decir que el programa
// sirva para todo. Por ejemplo, "Ána" con tilde todavía cuenta como otro nombre.
