# Lab 06 — Asistencia de código: explicar, refactorizar y documentar

**Duración:** 15–20 minutos · **Modalidad:** individual o parejas

## Resultado de aprendizaje
Usar Copilot como compañero de programación sin perder control del contrato y del alcance del cambio.

## Escenario
El módulo `src/pricing.js` calcula totales y aplica descuentos. Antes de modificarlo, debes entender cómo se comporta y qué riesgos existen.

## Paso 1 — Explora sin IA (2 min)
Abre `src/pricing.js` y `tests/pricing.test.js`. Anota qué valida cada función y qué entradas podrían ser problemáticas.

**Checkpoint:** escribe una frase que describa el contrato público de cada función.

## Paso 2 — Pide una explicación (3 min)
Pega en Copilot Chat:

```text
Explica src/pricing.js para una persona que recién se incorpora al equipo.
Describe el contrato de cada función, invariantes, errores posibles y límites.
No cambies archivos. Distingue lo que se deduce del código de lo que sea una suposición.
```

Compara la explicación con el código. Señala una afirmación que necesite evidencia.

## Paso 3 — Solicita un cambio acotado (5 min)
Elige una mejora pequeña: por ejemplo, añadir documentación, mejorar un mensaje de error o extraer una regla repetida. Usa este prompt:

```text
Propón un refactor pequeño para src/pricing.js que mantenga el contrato público.
Antes de editar, muestra el diff esperado, los riesgos y las pruebas que deberían
proteger el comportamiento. No agregues dependencias.
```

No aceptes cambios todavía. Evalúa si la propuesta realmente mejora legibilidad o mantenibilidad.

## Paso 4 — Implementa y prueba (5 min)
Pide a Copilot que aplique solo la mejora elegida y actualice tests si cambia comportamiento. Revisa manualmente cada línea.

```bash
npm test
```

## Criterios de aceptación
- Puedes explicar el contrato usando evidencia del código.
- El diff es pequeño y conserva el comportamiento o documenta explícitamente el cambio.
- Las pruebas pasan y cubren la nueva conducta si corresponde.
- No se añadieron dependencias ni requisitos inventados.

## Entrega
En tu PR/nota: objetivo del refactor, diff aceptado, salida de tests, una sugerencia rechazada y por qué.
