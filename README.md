# AI-Assisted Development & Intelligent Testing

**Repositorio de prácticas guiadas para alumnos.** Aquí vas a trabajar en VS Code con GitHub Copilot: entenderás un problema, pedirás ayuda por etapas, revisarás el código propuesto y demostrarás con validaciones si tu solución funciona.

## Cómo seguir las prácticas

1. **Prepara tu entorno.** Clona este repositorio, abre la carpeta en VS Code y confirma que GitHub Copilot Chat funciona.
2. **Elige un laboratorio.** Lee el escenario, objetivo, archivos de trabajo y restricciones.
3. **Piensa antes de preguntar.** Dedica unos minutos a inspeccionar el código o los logs y escribir tu hipótesis.
4. **Usa los prompts guiados.** Cada ejercicio proporciona prompts en etapas; no pidas a Copilot que resuelva todo el laboratorio de una vez.
5. **Revisa el diff.** Verifica que la respuesta use archivos y APIs que realmente existen. Rechaza sugerencias sin evidencia.
6. **Valida.** Ejecuta los comandos indicados y guarda su salida real.
7. **Entrega.** Completa la sección de entrega y explica al menos una sugerencia aceptada y otra rechazada.

> **Regla de oro:** Copilot propone; tú eres responsable de revisar, probar y explicar el resultado.

## Laboratorios

| # | Laboratorio | Qué practicarás |
|---|---|---|
| 01 | [Dockerfile más seguro](labs/01-docker/README.md) | Capas, usuario no root, build y supuestos |
| 02 | [Terraform y seguridad de S3](labs/02-terraform/README.md) | Cifrado, versionado, acceso público y validación |
| 03 | [Hardening de Kubernetes](labs/03-kubernetes/README.md) | Probes, recursos, seguridad y rollout |
| 04 | [Análisis de logs y postmortem](labs/04-logs-postmortem/README.md) | Evidencia, hipótesis y acciones |
| 05 | [Scripts Bash seguros](labs/05-scripting/README.md) | Validación de argumentos, errores y dry-run |
| 06 | [Asistencia de código](labs/06-code-assistance/README.md) | Explicar, refactorizar y documentar |
| 07 | [Code review de seguridad](labs/07-pr-review/README.md) | SQL injection, validación y regresión |
| 08 | [Testing inteligente](labs/08-intelligent-testing/README.md) | Casos normales, negativos y límites |
| 09 | [Análisis de impacto](labs/09-impact-analysis/README.md) | Relacionar cambios con pruebas |
| 10 | [Diagnóstico de flaky tests](labs/10-flaky-tests/README.md) | Hipótesis y experimentos reproducibles |
| 11 | [Quality gates](labs/11-quality-gates/README.md) | GitHub Actions y checks requeridos |
| 12 | [Capstone](labs/12-capstone/README.md) | Integrar pruebas, cobertura y revisión humana |

## Requisitos

- Git y una cuenta de GitHub.
- VS Code y GitHub Copilot habilitado.
- Node.js 20+ y npm para las prácticas de JavaScript.
- Docker, Terraform, kubectl y Checkov son opcionales y se usan solo donde el laboratorio lo indica.

## Preparación rápida

```bash
git clone https://github.com/aldo2510/AI-Assisted_Development_-_Intelligent_Testing.git
cd AI-Assisted_Development_-_Intelligent_Testing
npm ci
npm test
```

## Estructura del repo

- `.github/copilot-instructions.md`: contexto persistente para Copilot en este repositorio.
- `.github/workflows/quality.yml`: valida las pruebas en push y pull requests.
- `src/` y `tests/`: módulo de precios/descuentos para prácticas de testing.
- `labs/`: escenarios paso a paso, prompts, checkpoints, criterios y entregables.
- `reference/INSTRUCTOR.md`: orientación para quien imparte el taller; retirar o mover a un repo privado antes de compartir el repositorio completo si no deben mostrarse estas notas.

## Seguridad y responsabilidad

- No pegues secretos, tokens, datos personales ni logs reales de producción en un asistente de IA.
- Los laboratorios de Terraform y Kubernetes son ejercicios de revisión. No ejecutes `terraform apply` ni despliegues manifiestos en clústeres reales.
- No afirmes una causa raíz, un porcentaje de cobertura o una validación si no tienes evidencia.
- La cobertura es una señal, no una prueba completa de calidad.
