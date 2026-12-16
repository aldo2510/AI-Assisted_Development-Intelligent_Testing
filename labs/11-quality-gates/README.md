# Lab 11 — Quality gates en GitHub Actions

**Duración:** 15–20 minutos · **Modalidad:** individual

## Resultado de aprendizaje
Entender qué valida el workflow, qué deja fuera y cómo impedir merges inseguros mediante checks requeridos.

## Paso 1 — Lee el pipeline (3 min)
Abre `.github/workflows/quality.yml`. Anota triggers, permisos, versión de Node, comandos y qué sucede si una prueba falla.

## Paso 2 — Pide revisión a Copilot (4 min)
```text
Revisa .github/workflows/quality.yml como mantenedor de CI. Señala problemas concretos
de seguridad, confiabilidad y mantenibilidad. Mantén permisos mínimos, no omitas pruebas
en pull_request y no debilites checks para lograr verde. Distingue mejoras opcionales de
defectos importantes. No edites todavía.
```

## Paso 3 — Evalúa los hallazgos (4 min)
Comprueba cada hallazgo contra YAML real y los requisitos del taller. Rechaza recomendaciones que no tengan fundamento y explica por qué.

## Paso 4 — Valida (4 min)
```bash
npm test
npm run test:coverage
```
Revisa también una ejecución de Actions cuando abras un PR.

## Paso 5 — Configura la gobernanza (3 min)
En GitHub, localiza la configuración de Rulesets/branch protection y describe cómo harías requerido el check de test. No configures cambios de protección sin autorización del dueño del repo del alumno.

## Criterios de aceptación
- El workflow corre en PR y falla si falla un test.
- Los permisos son mínimos y los errores resultan útiles.
- Se entiende que el YAML no convierte automáticamente el check en requisito de merge.
- No se propone ignorar fallos ni saltarse quality gates.

## Entrega
Adjunta el diagrama o lista de pasos del pipeline, findings confirmados/rechazados y cómo configurarías un check requerido.
