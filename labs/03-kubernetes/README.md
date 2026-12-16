# Lab 03 — Revisión de seguridad y confiabilidad de Kubernetes

**Duración:** 15–20 minutos · **Dificultad:** intermedia

## Objetivo
Evaluar un Deployment para que sea más observable, limitado y seguro sin aplicar manifiestos en ningún clúster.

## Paso 1 — Revisa el manifiesto (3 min)
Abre `deployment.yaml`. Identifica lo que está especificado y lo que falta: recursos, probes, contexto de seguridad y referencias de imagen.

**Checkpoint:** anota qué información de la aplicación necesitas confirmar antes de definir una probe.

## Paso 2 — Solicita una revisión (4 min)
```text
Revisa labs/03-kubernetes/deployment.yaml para confiabilidad y seguridad.
Clasifica los hallazgos y propón cambios para requests/limits, readiness/liveness,
contexto de seguridad no root y capacidades mínimas. No inventes un health endpoint:
marca esa parte como supuesto. No apliques el manifiesto.
```

## Paso 3 — Revisa supuestos (4 min)
Verifica el puerto y la imagen con los datos del escenario. Si no existe ruta de health confirmada, deja una nota TODO en vez de inventar una ruta real.

## Paso 4 — Valida sin desplegar (4 min)
Si tienes kubectl:

```bash
kubectl apply --dry-run=client -f labs/03-kubernetes/deployment.yaml
```

No se requiere conectar a un clúster. El dry-run cliente no demuestra que las probes funcionen ni que se cumplan todas las políticas del clúster.

## Criterios de aceptación
- Recursos definidos con valores razonables y justificados.
- Probes basadas en información confirmada o claramente marcadas como pendiente.
- Contexto de seguridad reduce privilegios.
- No hay secretos en texto plano ni etiqueta de imagen `latest`.
- Ningún despliegue se realiza.

## Entrega
Enumera hallazgos, cambios aceptados, lo que necesita confirmación del equipo de desarrollo y las validaciones realizadas.
