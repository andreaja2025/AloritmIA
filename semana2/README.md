# Semana 2 · El recorrido de una respuesta y las decisiones lógicas

Esta semana tuvo dos partes: en el video vimos qué pasa por dentro de un modelo de lenguaje (tokens, atención, Softmax, temperatura) y en Moodle trabajamos condiciones lógicas, tablas de verdad y pruebas de escritorio.

Todos los ejercicios están en **JavaScript**. Cada archivo explica la lógica en los comentarios del inicio y trae pruebas con casos borde.

## Cómo ejecutar

Desde la carpeta `semana2`:

```bash
node video/01-quitar-repetidos.js
```

## Ejercicios del video

| # | Ejercicio | Archivo | Qué hace |
|---|-----------|---------|----------|
| 1 | Quitar nombres repetidos | [01-quitar-repetidos.js](video/01-quitar-repetidos.js) | Quita repetidos sin cambiar el orden. Dos versiones: "Ana" y "ana" distintos o iguales |
| 2 | Tokens | [02-tokens.js](video/02-tokens.js) | Le pone un número a cada palabra (versión sencilla, un tokenizador real parte en pedazos) |
| 3 | Siguiente palabra | [03-siguiente-palabra.js](video/03-siguiente-palabra.js) | Softmax con temperatura y escoger la palabra al azar según las probabilidades |

## Ejercicios de Moodle

| # | Ejercicio | Archivo | Qué hace |
|---|-----------|---------|----------|
| 1 | De la regla a la condición | [01-tablas-de-verdad.js](moodle/01-tablas-de-verdad.js) | Tablas de Y, O, NO y de la regla "(pagó Y carné) O permiso" |
| 2 | De Morgan en validaciones | [02-de-morgan-validaciones.js](moodle/02-de-morgan-validaciones.js) | Valida un formulario y muestra el error de negar sin cambiar el Y por O |
| 3 | Tarifas del parqueadero | [03-parqueadero.js](moodle/03-parqueadero.js) | Cobra por hora o fracción, tarifa plana y factura |
| 4 | Año bisiesto y semáforo de inventario | [04-bisiesto-y-semaforo.js](moodle/04-bisiesto-y-semaforo.js) | Bisiesto (÷4 y no ÷100, o ÷400) y semáforo rojo, amarillo o verde según las unidades |
| Evidencia | Tablas y pruebas de escritorio | [tablas-y-pruebas-de-escritorio.md](moodle/tablas-y-pruebas-de-escritorio.md) | Tabla de decisión o de verdad y prueba de escritorio de cada algoritmo |

## Retos de la sesión con el clan

| # | Reto | Archivo | Qué hace |
|---|------|---------|----------|
| 1 | ¿A quién le damos acompañamiento? | [01-acompanamiento.js](clase/01-acompanamiento.js) | 8 estudiantes, 3 cupos, dos propósitos distintos y dos selecciones distintas |
| 2 | Comparar servicios de IA | [02-comparar-servicios.md](clase/02-comparar-servicios.md) | Notas para llenar en clase: servicio, modelo y comparación de respuestas |

## Dudas para el TL

- Parqueadero: si estuvo más de 6 horas y tiene factura, ¿se cobra la tarifa plana o se descuentan las 2 horas? Yo puse la tarifa plana.
- Semáforo: los límites 10 y 30 los escogí yo.

## Lo que me llevo de esta semana

- El **servicio** es la app y el **modelo** es lo que procesa. Un servicio puede tener varios modelos y herramientas.
- El modelo no lee palabras sino **tokens**, y una palabra no siempre es un token.
- Las probabilidades dicen qué palabra puede seguir, **no si algo es verdad**. La temperatura cambia la variedad, no la exactitud.
- Que un código se vea bien no quiere decir que funcione: hay que **probarlo**, y aun así las pruebas no cubren todo.
- Si no digo **para qué** es algo, la respuesta puede usar cualquier criterio.
- Al negar una condición con Y, se vuelve O (**De Morgan**).
- Los **casos borde** (justo 6 horas, justo 10 unidades, el año 1900) son donde más fácil uno se equivoca.
