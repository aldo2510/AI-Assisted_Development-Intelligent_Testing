# Lab 05 — Convierte un script Bash en una herramienta más segura

**Duración:** 15–20 minutos · **Dificultad:** inicial/intermedia

## Objetivo
Practicar validación de argumentos, manejo de errores, quoting y modo dry-run para reducir acciones accidentales.

## Escenario
cleanup.sh es un starter que lista archivos. Por seguridad no implementa borrado real. No añadas operaciones destructivas.

## Paso 1 — Entiende el script (3 min)
Lee labs/05-scripting/cleanup.sh. Identifica cómo maneja argumentos ausentes, opciones desconocidas, rutas con espacios y el modo execute.

## Paso 2 — Pide un análisis (3 min)
Prompt:
> Revisa labs/05-scripting/cleanup.sh. Identifica riesgos con evidencia: argumentos, rutas con espacios, exit codes y comportamiento por defecto. No agregues comandos destructivos ni ejecutes operaciones sobre archivos reales.

## Paso 3 — Propón mejoras (5 min)
Prompt:
> Propón un diff mínimo para mejorar validación de entradas, quoting, mensajes accionables, manejo de errores y dry-run por defecto. Mantén explícito que execute no hace cambios en este laboratorio. Explica cada cambio.

## Paso 4 — Valida (4 min)
Ejecuta desde la raíz del repositorio:
- bash -n labs/05-scripting/cleanup.sh
- bash labs/05-scripting/cleanup.sh --help
- bash labs/05-scripting/cleanup.sh /directorio/de/prueba

Sustituye la ruta por un directorio de pruebas que controles. Comprueba también que una ruta inexistente devuelve un código distinto de cero.

## Criterios de aceptación
- Argumentos inválidos producen un error claro.
- Rutas y variables se manejan con quoting.
- Dry-run es el comportamiento predeterminado.
- Execute no realiza operaciones destructivas.
- La validación no modifica datos.

## Entrega
Comparte el diff, el resultado de bash -n, cómo probaste argumentos incorrectos y una mejora que no implementaste por seguridad.
