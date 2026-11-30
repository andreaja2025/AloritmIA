// Ejercicio 7 - Puerta automática (IA basada en reglas)
// Ejemplo del video: "Si el sensor detecta a alguien cerca, abre la puerta.
// Si no detecta a nadie, mantenla cerrada."
// Hay una condición y una acción. La persona escribe la regla y el computador solo la sigue.
// Le agregué la distancia: el sensor detecta a alguien si está a 2 metros o menos.
//
// Cómo ejecutarlo: node 07-puerta-automatica.js

function puerta(distanciaEnMetros) {
  if (distanciaEnMetros < 0) {
    return "Error del sensor: la distancia no puede ser negativa";
  }

  if (distanciaEnMetros <= 2) {
    return "Hay alguien cerca -> ABRIR la puerta";
  } else {
    return "No hay nadie cerca -> mantener CERRADA";
  }
}

// Pruebas (justo 2 metros es un caso borde)
console.log("0.5 m:", puerta(0.5));
console.log("2 m:", puerta(2));
console.log("2.1 m:", puerta(2.1));
console.log("10 m:", puerta(10));
console.log("-1 m:", puerta(-1));
