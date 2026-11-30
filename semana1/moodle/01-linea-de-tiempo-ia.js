// Práctica - La línea de tiempo de la IA
// Hay que ordenar los hitos del más antiguo al más reciente.
// Guardo cada hito con su año y los ordeno comparando de dos en dos:
// si el de la izquierda es más nuevo que el de la derecha, los cambio de lugar.
// Repito eso hasta que ya no haya que cambiar nada (así se ordenan solos).
//
// Cómo ejecutarlo: node 01-linea-de-tiempo-ia.js

let hitos = [
  { anio: 2022, nombre: "Sale ChatGPT y la IA generativa se vuelve popular" },
  { anio: 1956, nombre: "Conferencia de Dartmouth: nace el nombre 'inteligencia artificial'" },
  { anio: 1997, nombre: "Deep Blue le gana al campeón mundial de ajedrez" },
  { anio: 1950, nombre: "Alan Turing propone la prueba de Turing" },
  { anio: 2012, nombre: "Las redes neuronales profundas ganan el concurso ImageNet" },
  { anio: 1966, nombre: "ELIZA, uno de los primeros programas que conversan" },
  { anio: 2016, nombre: "AlphaGo le gana a un campeón del juego Go" },
];

let huboCambio = true;

while (huboCambio) {
  huboCambio = false;
  for (let i = 0; i < hitos.length - 1; i++) {
    if (hitos[i].anio > hitos[i + 1].anio) {
      // Intercambio usando una variable temporal
      let temporal = hitos[i];
      hitos[i] = hitos[i + 1];
      hitos[i + 1] = temporal;
      huboCambio = true;
    }
  }
}

console.log("Línea de tiempo (de la más antigua a la más reciente):");
for (let i = 0; i < hitos.length; i++) {
  console.log(hitos[i].anio + " - " + hitos[i].nombre);
}
