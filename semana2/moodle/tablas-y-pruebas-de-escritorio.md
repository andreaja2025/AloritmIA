# Tablas y pruebas de escritorio

Esta es la evidencia de la sesión: cada algoritmo con su tabla de decisión (o de verdad) y la prueba de escritorio con los casos borde. Las pruebas las hice a mano primero y después las comprobé con los archivos `.js`.

## Parqueadero ([03-parqueadero.js](03-parqueadero.js))

### Tabla de decisión

| Regla | ¿horas <= 0? | ¿horas cobradas > 6? | ¿factura? | Qué hace |
|-------|--------------|----------------------|-----------|----------|
| 1 | Sí | - | - | Error |
| 2 | No | Sí | - | Cobra $20.000 (tarifa plana) |
| 3 | No | No | Sí | (horas cobradas − 2) × $3.000, sin bajar de 0 |
| 4 | No | No | No | horas cobradas × $3.000 |

El guion (-) quiere decir que no importa. En la regla 2 decidí que la factura no cuenta (lo tengo que preguntar al TL).

### Prueba de escritorio

Horas cobradas = las horas subidas al siguiente entero si tienen decimales (hora o fracción).

| Horas | Factura | ¿<= 0? | Horas cobradas | ¿> 6? | Después de factura | Total |
|-------|---------|--------|----------------|-------|--------------------|-------|
| -2 | No | Sí | - | - | - | Error |
| 0 | No | Sí | - | - | - | Error |
| 0.5 | No | No | 1 | No | 1 | $3.000 |
| 1 | No | No | 1 | No | 1 | $3.000 |
| 1.5 | No | No | 2 | No | 2 | $6.000 |
| 1 | Sí | No | 1 | No | 1 − 2 = −1 → 0 | $0 |
| 2 | Sí | No | 2 | No | 0 | $0 |
| 2.5 | Sí | No | 3 | No | 1 | $3.000 |
| 6 | No | No | 6 | No | 6 | $18.000 |
| 6 | Sí | No | 6 | No | 4 | $12.000 |
| 6.1 | No | No | 7 | Sí | - | $20.000 |
| 7 | Sí | No | 7 | Sí | - | $20.000 |

## Año bisiesto ([04-bisiesto-y-semaforo.js](04-bisiesto-y-semaforo.js))

Condición: `(anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0`

### Tabla de verdad

| ¿÷4? | ¿÷100? | ¿÷400? | ¿Bisiesto? | Ejemplo |
|------|--------|--------|------------|---------|
| No | No | No | No | 2023 |
| Sí | No | No | Sí | 2024 |
| Sí | Sí | No | No | 1900 |
| Sí | Sí | Sí | Sí | 2000 |

Las otras combinaciones no pueden pasar (si se divide entre 400 también se divide entre 100 y entre 4).

### Prueba de escritorio

| Año | % 4 | % 100 | % 400 | Resultado |
|-----|-------|---------|---------|-----------|
| 2024 | 0 | 24 | 24 | Bisiesto |
| 2023 | 3 | 23 | 23 | No |
| 1900 | 0 | 0 | 300 | No |
| 2000 | 0 | 0 | 0 | Bisiesto |
| 2100 | 0 | 0 | 100 | No |
| 0 | - | - | - | Error |

## Semáforo de inventario ([04-bisiesto-y-semaforo.js](04-bisiesto-y-semaforo.js))

### Tabla de decisión

| Unidades | Color |
|----------|-------|
| menos de 0 | Error |
| 0 a 10 | Rojo |
| 11 a 30 | Amarillo |
| más de 30 | Verde |

### Prueba de escritorio

| Unidades | ¿< 0? | ¿<= 10? | ¿<= 30? | Resultado |
|----------|-------|---------|---------|-----------|
| -1 | Sí | - | - | Error |
| 0 | No | Sí | - | Rojo |
| 10 | No | Sí | - | Rojo |
| 11 | No | No | Sí | Amarillo |
| 30 | No | No | Sí | Amarillo |
| 31 | No | No | No | Verde |
