# Lab 04 — Análisis de logs y postmortem con IA

**Duración:** 15–20 minutos · **Dificultad:** inicial/intermedia

## Objetivo
Usar IA para organizar evidencia sin inventar causa raíz, impacto ni eventos.

## Escenario
Los archivos de fixtures son logs sintéticos. Uno refleja un error de instalación de dependencias y otro un rollback de despliegue. No asumas que son el mismo incidente.

## Paso 1 — Lectura humana (3 min)
Lee ambos archivos. Crea tres listas: hechos demostrados, hipótesis y preguntas abiertas.

**Checkpoint:** ¿puedes afirmar que ambos logs describen el mismo incidente? ¿Qué evidencia faltaría?

## Paso 2 — Análisis con Copilot (4 min)
Prompt:
> Analiza los logs de labs/04-logs-postmortem/fixtures. Devuelve hechos con evidencia literal, timeline solo si existen timestamps, hipótesis claramente marcadas, datos faltantes, mitigaciones con riesgo y acciones preventivas medibles. No unas ambos logs en un único incidente sin evidencia y no inventes impacto en clientes ni causa raíz.

## Paso 3 — Contrasta resultados (5 min)
Verifica cada hora y mensaje contra los archivos originales. Clasifica hipótesis como confirmadas, descartadas o pendientes. Elimina conclusiones que no tengan respaldo.

## Paso 4 — Redacta el postmortem (5 min)
Incluye impacto conocido/desconocido, detección, timeline, causa raíz solo si está probada y acciones correctivas con responsable por rol y resultado verificable.

## Criterios de aceptación
- Cada hecho apunta a un mensaje real del log.
- Hechos e hipótesis están diferenciados.
- No se mezclan incidentes sin evidencia.
- Las acciones son concretas y medibles.

## Entrega
Entrega un informe de una página y señala una afirmación sugerida por Copilot que eliminaste por falta de evidencia.
