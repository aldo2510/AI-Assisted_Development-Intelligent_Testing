# Lab 01 — Mejora un Dockerfile con Copilot

**Duración:** 15–20 minutos · **Dificultad:** inicial/intermedia

## Objetivo
Proponer mejoras de seguridad y eficiencia en una imagen Docker, evaluando qué supuestos son válidos para la aplicación.

## Escenario
El equipo sospecha que su imagen de contenedor es demasiado grande y que el proceso corre con privilegios innecesarios. El archivo `Dockerfile` es un ejemplo didáctico; las rutas y comandos se deben adaptar al servicio real.

## Paso 1 — Inspección humana (3 min)
Abre `Dockerfile` y `.dockerignore`. Identifica:
- Cuántas etapas hay y qué archivos se copian.
- Con qué usuario se ejecuta el proceso.
- Si se copiarían archivos locales innecesarios o secretos.

**Checkpoint:** escribe dos riesgos antes de usar Copilot.

## Paso 2 — Pide diagnóstico, no código (3 min)
```text
Revisa labs/01-docker/Dockerfile y .dockerignore. Primero enumera riesgos concretos
de seguridad, tamaño, caché y mantenibilidad con evidencia de línea. No edites todavía.
Separa problemas confirmados de supuestos sobre la aplicación.
```

Contrasta cada hallazgo con los archivos. Rechaza todo lo que presuponga un comando de build no presente.

## Paso 3 — Solicita una propuesta (5 min)
```text
Propón un diff mínimo para endurecer el Dockerfile: multi-stage si aporta valor,
usuario no root, orden de capas favorable a caché y .dockerignore restrictivo.
No agregues comandos ni rutas de la aplicación sin evidencia. Explica los trade-offs
y muestra el diff antes de aplicarlo.
```

## Paso 4 — Evalúa y valida (5 min)
Acepta solo lo que puedas justificar. Ejecuta:

```bash
test -s labs/01-docker/Dockerfile
grep -nE 'FROM|USER|COPY|RUN' labs/01-docker/Dockerfile
```

Si Docker está instalado, puedes usar `docker build -f labs/01-docker/Dockerfile .` solo después de revisar si el ejemplo coincide con el contexto de build; el build no es obligatorio.

## Criterios de aceptación
- Usuario no root en runtime o explicación de por qué no aplica.
- Secretos y artefactos locales excluidos.
- Capas y etapas justificadas, no añadidas solo por moda.
- Supuestos sobre runtime/rutas señalados.
- Diff revisado y validaciones reportadas honestamente.

## Entrega
Incluye dos riesgos detectados, diff final, validaciones y una recomendación de Copilot que rechazaste.
