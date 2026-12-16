# Lab 08 — Diseño inteligente de pruebas

**Duración:** 15–20 minutos · **Modalidad:** individual

## Resultado de aprendizaje
Convertir riesgos y contratos en casos de prueba observables, sin llenar el suite de casos redundantes.

## Paso 1 — Ejecuta lo que existe (2 min)
```bash
npm test
```
Abre `src/pricing.js` y `tests/pricing.test.js`. Observa qué entradas se prueban y cuáles faltan.

## Paso 2 — Diseña una tabla de casos (3 min)
Antes de usar Copilot, escribe al menos un caso normal, un límite, un valor inválido y un error esperado para cada función exportada.

## Paso 3 — Prompt por etapas (5 min)
```text
Examina src/pricing.js y tests/pricing.test.js. Primero propón una tabla de casos faltantes,
con entrada, resultado esperado y riesgo cubierto. No edites archivos hasta que revisemos
la tabla. Prioriza comportamiento observable y evita duplicados.
```
Revisa que los resultados esperados provengan del contrato del código y no de suposiciones.

## Paso 4 — Implementa las pruebas (5 min)
```text
Añade los casos acordados usando node:test y assert/strict. No cambies la implementación
para que las pruebas pasen. Explica cada test y señala los casos que requieren una decisión
de negocio en lugar de una suposición técnica.
```

## Paso 5 — Valida
```bash
npm test
npm run test:coverage
```

## Criterios de aceptación
- Casos normales, límites, entradas inválidas y errores están considerados.
- Los tests son deterministas y no dependen del orden.
- No se introducen pruebas que codifiquen accidentalmente un detalle interno.
- La salida real de cobertura queda registrada; no se inventa un porcentaje.

## Entrega
Adjunta tabla inicial, nuevos tests, salida de validación y un caso que decidiste no agregar con justificación.
