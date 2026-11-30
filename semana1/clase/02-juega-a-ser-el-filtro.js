// Reto de clase 2 - Entrena a un clasificador humano / Juega a ser el filtro
// Con los seis mensajes de entrenamiento sacamos las pistas de un mensaje no deseado:
//   - Promete premios o dinero: "ganaste", "premio", "doble", "oferta"
//   - Mete afán: "hoy", "será bloqueada"
//   - Pide hacer clic o dar datos: "clic", "enlace", "clave", "paga"
//
// Mi filtro cuenta cuántas pistas tiene el mensaje.
// Si tiene 2 pistas o más -> no deseado. Si no -> deseado.
// Paso todo a minúsculas para que "GANASTE" y "ganaste" cuenten igual.
//
// Ojo: esto es como lo hicimos en clase, con pistas escritas a mano.
// Un modelo de verdad aprendería las pistas solo a partir de muchos ejemplos.
//
// Cómo ejecutarlo: node 02-juega-a-ser-el-filtro.js

let pistas = [
  "ganaste", "premio", "reclamar", "oferta", "exclusiva", "doble",
  "paga", "hoy", "bloqueada", "enlace", "clic", "clave", "confirma",
];

function clasificar(mensaje) {
  let texto = mensaje.toLowerCase().trim();

  if (texto === "") {
    return "mensaje vacío, no se puede clasificar";
  }

  let encontradas = [];
  for (let i = 0; i < pistas.length; i++) {
    if (texto.includes(pistas[i])) {
      encontradas.push(pistas[i]);
    }
  }

  if (encontradas.length >= 2) {
    return "NO DESEADO (pistas: " + encontradas.join(", ") + ")";
  } else {
    return "deseado";
  }
}

// Mensajes de entrenamiento: reviso que mi filtro les atine
console.log("--- Mensajes de entrenamiento ---");
console.log(clasificar("Ganaste un premio. Haz clic para reclamarlo."));
console.log(clasificar("Oferta exclusiva: paga hoy y recibe el doble."));
console.log(clasificar("Tu cuenta será bloqueada. Entra a este enlace y confirma tu clave."));
console.log(clasificar("La clase de mañana comienza a las 10:00."));
console.log(clasificar("La entrega del proyecto será el viernes."));
console.log(clasificar("Adjunto el acta de la reunión del equipo."));

// Mensajes de prueba (nuevos, sin etiqueta)
console.log("");
console.log("--- Mensajes de prueba ---");
console.log(clasificar("Felicidades, GANASTE un celular. Entra al enlace hoy mismo."));
console.log(clasificar("Recuerda traer el portátil a la clase del lunes."));

// Casos difíciles: aquí se ve que las reglas se pueden equivocar
console.log("");
console.log("--- Casos difíciles ---");
console.log(clasificar("Hoy hay clase a las 10")); // tiene "hoy" pero es normal -> deseado (bien)
console.log(clasificar("Te mando el enlace de la clase de hoy")); // tiene 2 pistas pero es normal -> se equivoca
console.log(clasificar(""));

console.log("");
console.log("Conclusión: con 2 pistas el filtro atina casi siempre, pero un mensaje");
console.log("normal con 'enlace' y 'hoy' lo marca mal. Por eso es bueno que una persona revise los dudosos.");
