// Ejercicio 2 - Convertir un texto en tokens (versión muy sencilla)
// En el video dicen que el modelo no lee letras: parte el texto en tokens
// y a cada token le pone un número (un identificador).
//
// Mi versión corta el texto por los espacios, o sea que cada palabra es un token.
// Si la palabra es nueva le doy el siguiente número; si ya la había visto, uso el mismo.
//
// OJO: un tokenizador de verdad no funciona así. Puede partir una palabra
// en pedazos ("programando" -> "program" + "ando"), por eso una palabra
// no siempre es un token. Esto es solo para entender la idea.
//
// Cómo ejecutarlo: node 02-tokens.js

let vocabulario = {}; // palabra -> número
let siguienteId = 0;

function tokenizar(texto) {
  let palabras = texto.trim().split(" ");
  let ids = [];

  if (texto.trim() === "") {
    return ids; // texto vacío, no hay tokens
  }

  for (let i = 0; i < palabras.length; i++) {
    let palabra = palabras[i];

    if (palabra === "") {
      continue; // pasa cuando hay dos espacios seguidos
    }

    if (vocabulario[palabra] === undefined) {
      vocabulario[palabra] = siguienteId;
      siguienteId = siguienteId + 1;
    }

    ids.push(vocabulario[palabra]);
  }

  return ids;
}

console.log("necesito un banco para sentarme");
console.log("  -> " + tokenizar("necesito un banco para sentarme").join(" "));

console.log("necesito un banco para retirar dinero");
console.log("  -> " + tokenizar("necesito un banco para retirar dinero").join(" "));
// "banco" tiene el mismo número en las dos frases, aunque signifique otra cosa.
// En el modelo es la atención la que mezcla la palabra con las de alrededor
// para saber de qué banco se habla. Mi programa no hace eso.

console.log("");
console.log("Problemas que encontré:");
console.log("Hola hola Hola,  -> " + tokenizar("Hola hola Hola,").join(" "));
console.log("  'Hola', 'hola' y 'Hola,' quedaron como tres tokens distintos");
console.log("Texto vacío -> [" + tokenizar("").join(" ") + "]");
console.log("Con dos  espacios -> " + tokenizar("un  banco").join(" "));

console.log("");
console.log("Vocabulario que se armó:");
console.log(vocabulario);
