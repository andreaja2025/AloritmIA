// Reto en Moodle 2 - El negocio de libros de la abuela
// La abuela tiene una librería digital y me trae varios pedidos.
// Para cada pedido pienso si lo resuelve un algoritmo (regla), un modelo o una persona.
//
// Cómo ejecutarlo: node 03-libreria-de-la-abuela.js

let catalogo = [
  { titulo: "Cien años de soledad", genero: "novela", precio: 45000 },
  { titulo: "El principito", genero: "infantil", precio: 25000 },
  { titulo: "Cocina colombiana fácil", genero: "cocina", precio: 38000 },
  { titulo: "La vorágine", genero: "novela", precio: 30000 },
  { titulo: "Cuentos para dormir", genero: "infantil", precio: 25000 },
];

// ------------------------------------------------------------
// Pedido A: "Ordena el catálogo del precio más bajo al más alto"
// Esto se resuelve con un ALGORITMO: comparo precios de dos en dos
// y cambio de lugar los libros si están al revés. No hace falta IA.
// Si dos libros tienen el mismo precio no los cambio (se quedan como estaban).
// ------------------------------------------------------------
function ordenarPorPrecio(libros) {
  // Hago una copia para no dañar el catálogo original
  let lista = libros.slice();

  for (let vuelta = 0; vuelta < lista.length - 1; vuelta++) {
    for (let i = 0; i < lista.length - 1; i++) {
      if (lista[i].precio > lista[i + 1].precio) {
        let temporal = lista[i];
        lista[i] = lista[i + 1];
        lista[i + 1] = temporal;
      }
    }
  }
  return lista;
}

console.log("Pedido A - Catálogo ordenado por precio:");
let ordenado = ordenarPorPrecio(catalogo);
for (let i = 0; i < ordenado.length; i++) {
  console.log("  $" + ordenado[i].precio + " - " + ordenado[i].titulo);
}

// ------------------------------------------------------------
// Pedido B: "Muéstrame los libros que cuestan menos de cierto valor"
// También es una REGLA: si el precio es menor al límite, lo muestro.
// ------------------------------------------------------------
function librosBaratos(libros, limite) {
  let resultado = [];
  for (let i = 0; i < libros.length; i++) {
    if (libros[i].precio < limite) {
      resultado.push(libros[i].titulo);
    }
  }
  if (resultado.length === 0) {
    return "No hay libros por debajo de $" + limite;
  }
  return resultado.join(", ");
}

console.log("");
console.log("Pedido B - Libros de menos de $35000: " + librosBaratos(catalogo, 35000));
console.log("Pedido B - Libros de menos de $10000: " + librosBaratos(catalogo, 10000));

// ------------------------------------------------------------
// Pedido C: "Recomiéndale un libro a cada cliente según lo que ha comprado"
// Aquí sí ayudaría un MODELO, porque tendría que encontrar patrones en
// muchas compras. Como todavía no sé hacer eso, hago una versión sencilla
// con una regla: recomiendo un libro del mismo género que no haya comprado.
// ------------------------------------------------------------
function recomendar(libros, ultimoComprado) {
  let generoBuscado = "";

  for (let i = 0; i < libros.length; i++) {
    if (libros[i].titulo === ultimoComprado) {
      generoBuscado = libros[i].genero;
    }
  }

  if (generoBuscado === "") {
    return "No conozco ese libro, mejor que la abuela le recomiende en persona";
  }

  for (let i = 0; i < libros.length; i++) {
    if (libros[i].genero === generoBuscado && libros[i].titulo !== ultimoComprado) {
      return "Te puede gustar: " + libros[i].titulo;
    }
  }

  return "No tengo otro libro de " + generoBuscado + " por ahora";
}

console.log("");
console.log("Pedido C - Compró 'La vorágine': " + recomendar(catalogo, "La vorágine"));
console.log("Pedido C - Compró 'Cocina colombiana fácil': " + recomendar(catalogo, "Cocina colombiana fácil"));
console.log("Pedido C - Compró 'Harry Potter': " + recomendar(catalogo, "Harry Potter"));

// ------------------------------------------------------------
// La sorpresa: un cliente pide que le devuelvan la plata.
// Eso lo debe revisar una PERSONA (la abuela), porque hay dinero de por medio
// y cada caso puede ser distinto. El programa solo avisa.
// ------------------------------------------------------------
console.log("");
console.log("Sorpresa - Solicitud de devolución: se envía a la abuela para que ella decida.");

// ------------------------------------------------------------
// Tarjeta de decisión (5 líneas)
// ------------------------------------------------------------
console.log("");
console.log("TARJETA DE DECISIÓN");
console.log("Necesidad: que los clientes encuentren rápido libros que puedan pagar.");
console.log("Entrada: la lista de libros con título, género y precio.");
console.log("Solución elegida: un algoritmo que ordena por precio (pedido A).");
console.log("Razón: ordenar siempre se hace igual, no hay que adivinar nada.");
console.log("Riesgo: si un precio está mal escrito en el catálogo, el orden sale mal.");
