# Lab 12 — Capstone: mejora un servicio con pruebas y CI

**Duración:** 15–20 minutos (extensible) · **Modalidad:** individual o equipos de 2–3

## Objetivo
Aplicar el flujo completo: entender el problema, usar Copilot por etapas, verificar el código y explicar las decisiones tomadas.

## Escenario
Has heredado `src/pricing.js`. Debes elevar la confianza en sus funciones de precio y descuento, sin modificar comportamiento por accidente.

## Paso 1 — Línea base (3 min)
```bash
npm ci
npm test
npm run test:coverage
```
Guarda la salida inicial. No declares un objetivo alcanzado sin medirlo.

## Paso 2 — Diagnóstico con IA (3 min)
```text
Actúa como ingeniero de calidad. Inspecciona el código y los tests reales. Lista los riesgos
de mayor a menor y propone casos de prueba faltantes con entradas y resultados esperados.
No edites todavía. No asumas reglas comerciales que no estén documentadas.
```

## Paso 3 — Implementa iterativamente (7 min)
Acuerda la tabla de pruebas, pide implementar solo un grupo por vez y revisa cada diff. Si detectas un bug, agrega primero un test que lo demuestre y luego corrige la implementación.

## Paso 4 — Quality check (3 min)
```bash
npm test
npm run test:coverage
```
Meta orientativa: 80% de cobertura de líneas, siempre que las mediciones lo hagan significativo. La cobertura no equivale a calidad ni es una garantía.

## Paso 5 — Revisión final (4 min)
Pregúntale a Copilot qué riesgos permanecen, pero verifica las respuestas con el código y tests. Resume qué cambia y qué no cambia.

## Criterios de aceptación
- La suite pasa localmente y en CI.
- La cobertura se midió y se adjunta su salida real.
- Casos de límites y entradas inválidas se prueban.
- No se introducen secretos, infraestructura externa ni dependencias innecesarias.
- Se documentan riesgos residuales y decisiones humanas.

## Entrega final
Abre un PR en una rama de práctica. Incluye:
1. Problema y alcance.
2. Tabla de casos de prueba y justificación.
3. Evidencia de tests/cobertura.
4. Una sugerencia de Copilot aceptada y una rechazada.
5. Riesgo residual y siguiente mejora recomendada.
