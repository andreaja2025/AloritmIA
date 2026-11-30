// Ejercicio 8 - Recordatorio de pago
// Otro ejemplo de regla del video:
// "Si hoy es la fecha de pago y el pago todavía no aparece registrado, envía un mensaje."
// Para que se cumpla tienen que pasar las DOS cosas, por eso uso && (y).
// Le agregué un caso más: si ya pasó la fecha y no han pagado, el mensaje es de atraso.
//
// Cómo ejecutarlo: node 08-recordatorio-pago.js

function revisarPago(diaHoy, diaDePago, yaPago) {
  if (yaPago) {
    return "Pago registrado, no hay que enviar nada";
  }

  if (diaHoy === diaDePago) {
    return "Enviar mensaje: hoy es tu fecha de pago";
  }

  if (diaHoy > diaDePago) {
    return "Enviar mensaje: tu pago está atrasado";
  }

  return "Todavía no es la fecha, no se envía nada";
}

// Pruebas (los días son del mes, por ejemplo el día 15)
console.log("Día 15, paga el 15, no ha pagado ->", revisarPago(15, 15, false));
console.log("Día 15, paga el 15, ya pagó ->", revisarPago(15, 15, true));
console.log("Día 10, paga el 15, no ha pagado ->", revisarPago(10, 15, false));
console.log("Día 20, paga el 15, no ha pagado ->", revisarPago(20, 15, false));
