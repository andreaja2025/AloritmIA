// Ejercicio 5 - Dividir la cuenta del restaurante
// Sumo la cuenta más la propina (un porcentaje de la cuenta)
// y lo divido entre las personas que van a pagar.
// Casos que reviso:
//  - Si no hay personas (0 o menos) no se puede dividir.
//  - La cuenta y la propina no pueden ser negativas.
//
// Cómo ejecutarlo: node 05-dividir-cuenta.js

function dividirCuenta(cuenta, porcentajePropina, personas) {
  if (personas <= 0) {
    return "Tiene que haber al menos una persona para pagar";
  }

  if (cuenta < 0 || porcentajePropina < 0) {
    return "La cuenta y la propina no pueden ser negativas";
  }

  let propina = cuenta * (porcentajePropina / 100);
  let total = cuenta + propina;
  let cadaUno = total / personas;

  // Math.round redondea para que no salgan pesos con muchos decimales
  return (
    "Total con propina: $" + Math.round(total) +
    " | Cada persona paga: $" + Math.round(cadaUno)
  );
}

// Pruebas
console.log(dividirCuenta(120000, 10, 4));
console.log(dividirCuenta(50000, 0, 1));
console.log(dividirCuenta(100000, 10, 3));
console.log(dividirCuenta(80000, 10, 0));
console.log(dividirCuenta(-5000, 10, 2));
