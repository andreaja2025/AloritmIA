// Ejercicio 3 - Tarifas del parqueadero
// Corro todos los casos borde de una vez para
// comprobar que la prueba de escritorio que hice a mano está bien.
//
// Reglas:
//   - $3.000 por hora o fracción
//   - más de 6 horas: tarifa plana de $20.000
//   - con factura: las 2 primeras horas son gratis
//   - 0 horas o menos: error
// Mi decisión: si son más de 6 horas va la tarifa plana aunque tenga factura.
//
// Cómo ejecutarlo: node 03-parqueadero.js

function cobrar(horas, tieneFactura) {
  if (horas <= 0) {
    return "error";
  }

  // hora o fracción: Math.ceil sube al siguiente entero si hay decimales (1.2 -> 2)
  let horasCobradas = Math.ceil(horas);

  if (horasCobradas > 6) {
    return 20000;
  }

  if (tieneFactura) {
    horasCobradas = horasCobradas - 2;
    if (horasCobradas < 0) {
      horasCobradas = 0;
    }
  }

  return horasCobradas * 3000;
}

// Lo que yo calculé a mano en la prueba de escritorio
let pruebas = [
  { horas: -2, factura: false, esperado: "error" },
  { horas: 0, factura: false, esperado: "error" },
  { horas: 0.5, factura: false, esperado: 3000 },
  { horas: 1, factura: false, esperado: 3000 },
  { horas: 1.5, factura: false, esperado: 6000 },
  { horas: 1, factura: true, esperado: 0 },
  { horas: 2, factura: true, esperado: 0 },
  { horas: 2.5, factura: true, esperado: 3000 },
  { horas: 6, factura: false, esperado: 18000 },
  { horas: 6, factura: true, esperado: 12000 },
  { horas: 6.1, factura: false, esperado: 20000 },
  { horas: 7, factura: true, esperado: 20000 },
];

for (let i = 0; i < pruebas.length; i++) {
  let p = pruebas[i];
  let resultado = cobrar(p.horas, p.factura);
  let marca = "BIEN ";
  if (resultado !== p.esperado) {
    marca = "FALLA";
  }

  let textoFactura = "sin factura";
  if (p.factura) {
    textoFactura = "con factura";
  }

  console.log(marca + " " + p.horas + " h " + textoFactura + " -> " + resultado + " (esperaba " + p.esperado + ")");
}

// Algo raro que vi: 6 horas con factura cuesta $12.000 y 7 horas con factura $20.000.
// Por una hora más se pagan $8.000 más. Hay que preguntar si así es la regla.
