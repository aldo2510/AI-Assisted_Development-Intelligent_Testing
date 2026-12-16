# Lab 09 — Análisis de impacto y selección de pruebas

**Duración:** 15–20 minutos · **Modalidad:** parejas

## Resultado de aprendizaje
Predecir qué comportamiento puede verse afectado por un cambio y seleccionar un conjunto de pruebas proporcionado al riesgo.

## Escenario
El equipo quiere cambiar la lógica de redondeo de descuentos y necesita reducir el riesgo antes de abrir un PR.

## Paso 1 — Define el cambio (2 min)
No edites aún. Describe qué significa cambiar el redondeo, qué consumidores usan `applyDiscount` y qué comportamiento debe preservarse.

## Paso 2 — Consulta a Copilot (4 min)
```text
Analiza el cambio propuesto en applyDiscount y solamente los archivos disponibles en este
repositorio. Mapea funciones, contratos y tests afectados. Recomienda una lista de pruebas
ordenada por riesgo y explica qué regresión detecta cada una. Señala dependencias que no
puedes verificar; no inventes consumidores.
```

## Paso 3 — Contrasta el mapa (4 min)
Usa búsqueda global en VS Code para encontrar `applyDiscount` y revisa cada referencia. Corrige el plan de Copilot si ignora una llamada o incluye componentes inexistentes.

## Paso 4 — Ejecuta el conjunto de pruebas (5 min)
Añade o ajusta una prueba que haga explícita la nueva regla de negocio. Ejecuta:

```bash
npm test
npm run test:coverage
```

## Criterios de aceptación
- El análisis se apoya en referencias reales del repo.
- Distingue pruebas unitarias directas de regresión relacionada.
- Explica riesgos priorizados y dependencias desconocidas.
- La prueba nueva define el resultado esperado sin ambigüedad.

## Entrega
Presenta el mapa de impacto, conjunto mínimo de pruebas, salida de tests y una omisión detectada en el primer análisis de Copilot.
