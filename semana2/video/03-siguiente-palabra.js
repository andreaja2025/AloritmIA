// Ejercicio 3 - Elegir la siguiente palabra con Softmax y temperatura
// Es como la demostración del video: un vocabulario chiquito y números inventados.
//
// Lo que entendí:
//   1. El modelo le da una puntuación a cada posible palabra siguiente.
//   2. Softmax convierte esas puntuaciones en probabilidades que suman 100%.
//      La fórmula es: e^(puntuación / temperatura) dividido la suma de todos.
//      Math.exp(x) en JavaScript es e^x.
//   3. La temperatura cambia el reparto:
//      - temperatura baja  -> casi todo se va a la palabra con más puntuación
//      - temperatura alta  -> se reparte más entre todas
//   4. Se escoge una palabra y se pega al texto para calcular la que sigue.
//
// Importante: el porcentaje NO es qué tan cierto es algo.
// Solo dice qué tan probable es que esa palabra siga en el texto.
//
// Cómo ejecutarlo: node 03-siguiente-palabra.js

let frase = "Necesito un banco para";

// Puntuaciones inventadas por mí
let opciones = ["sentarme", "retirar", "descansar", "nadar"];
let puntuaciones = [2.0, 1.5, 1.0, -1.0];

function softmax(puntos, temperatura) {
  if (temperatura <= 0) {
    return []; // con 0 se dividiría entre cero, entonces no lo dejo
  }

  let exponenciales = [];
  let suma = 0;

  for (let i = 0; i < puntos.length; i++) {
    let valor = Math.exp(puntos[i] / temperatura);
    exponenciales.push(valor);
    suma = suma + valor;
  }

  let probabilidades = [];
  for (let i = 0; i < exponenciales.length; i++) {
    probabilidades.push(exponenciales[i] / suma);
  }

  return probabilidades;
}

function mostrar(temperatura) {
  let probs = softmax(puntuaciones, temperatura);

  console.log("Temperatura " + temperatura + ":");
  if (probs.length === 0) {
    console.log("   la temperatura tiene que ser mayor que 0");
    return;
  }

  for (let i = 0; i < opciones.length; i++) {
    console.log("   " + opciones[i] + ": " + (probs[i] * 100).toFixed(1) + "%");
  }
}

console.log("Frase: \"" + frase + " ...\"");
console.log("");
mostrar(0.5);
mostrar(1);
mostrar(2);
mostrar(0);

// Muestreo: escoger una palabra al azar pero respetando las probabilidades.
// Saco un número al azar entre 0 y 1 y voy sumando las probabilidades
// hasta pasarme de ese número. La palabra donde me paso es la elegida.
function elegirPalabra(temperatura) {
  let probs = softmax(puntuaciones, temperatura);
  let azar = Math.random();
  let acumulado = 0;

  for (let i = 0; i < probs.length; i++) {
    acumulado = acumulado + probs[i];
    if (azar < acumulado) {
      return opciones[i];
    }
  }

  return opciones[opciones.length - 1]; // por si acaso los decimales no suman exacto 1
}

console.log("");
console.log("Escojo 5 veces con temperatura 0.5:");
for (let i = 0; i < 5; i++) {
  console.log("   " + frase + " " + elegirPalabra(0.5));
}

console.log("Escojo 5 veces con temperatura 2:");
for (let i = 0; i < 5; i++) {
  console.log("   " + frase + " " + elegirPalabra(2));
}

// Cada vez que lo ejecuto sale distinto por el Math.random.
// Con temperatura 2 "nadar" tiene 8.6% y puede salir, aunque no tiene sentido:
// subir la temperatura da más variedad, pero no hace la respuesta más correcta.
