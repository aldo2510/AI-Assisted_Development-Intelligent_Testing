# Lab 07 — Revisión de PR asistida por IA y seguridad

**Duración:** 15–20 minutos · **Modalidad:** parejas

## Resultado de aprendizaje
Identificar defectos reales con Copilot y validar las correcciones con pruebas de regresión.

## Escenario
`vulnerable-order.js` contiene deliberadamente defectos. No lo uses en producción.

## Paso 1 — Revisión humana (3 min)
Lee el archivo y anota dos riesgos posibles antes de usar IA. No modifiques el archivo todavía.

## Paso 2 — Revisión con Copilot (4 min)
Selecciona el archivo y pregunta:

```text
Actúa como reviewer de seguridad. Revisa este cambio buscando bugs confirmables,
inyección SQL, validación insuficiente, casos límite y problemas de manejo de errores.
Para cada hallazgo indica evidencia, impacto, severidad y una prueba de regresión.
Separa hechos de sospechas. No cambies archivos todavía.
```

**Checkpoint:** compara los hallazgos con tu lista inicial. ¿Copilot encontró falsos positivos? ¿Qué pasó por alto?

## Paso 3 — Diseña la corrección (4 min)
```text
Propón un parche mínimo. Usa consultas parametrizadas según el contrato real de db.query;
valida userId y quantity de acuerdo con el dominio. Si el contrato de la base de datos
no está especificado, pregunta o deja claro el supuesto. Incluye tests negativos y límites.
Muestra el diff antes de aplicarlo.
```

No aceptes una solución que solo "escape" strings si la capa permite consultas parametrizadas.

## Paso 4 — Valida (5 min)
Implementa la corrección en una rama de práctica y agrega pruebas. Si el adaptador de BD no existe, crea un mock que permita comprobar que los valores se pasan como parámetros y no concatenados al SQL.

```bash
npm test
```

## Criterios de aceptación
- La consulta no concatena entrada no confiable.
- Se valida cantidad (entero positivo o regla de dominio definida).
- Las pruebas cubren valores válidos e inválidos.
- El reporte distingue defectos confirmados de hipótesis.

## Entrega
Incluye dos hallazgos con evidencia, test que los reproduce, prueba que valida la solución y un falso positivo o recomendación rechazada.
