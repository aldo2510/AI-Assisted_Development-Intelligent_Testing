# Lab 02 — Endurece un bucket S3 con Terraform

**Duración:** 15–20 minutos · **Dificultad:** intermedia

## Objetivo
Completar controles de seguridad de almacenamiento y aprender a validar Terraform sin crear infraestructura.

## Escenario
El starter declara un bucket S3, pero deja como TODO controles importantes. Debes determinar qué recursos complementarios necesita la configuración.

## Paso 1 — Inspección (2 min)
Abre `main.tf` y `variables.tf`. Anota qué está declarado y cuáles controles faltan: bloqueo de acceso público, cifrado y versionado.

**Restricción:** no uses credenciales reales ni ejecutes `terraform apply`.

## Paso 2 — Genera un plan con Copilot (4 min)
```text
Inspecciona labs/02-terraform/main.tf y variables.tf. Propón los recursos Terraform
que faltan para bloquear acceso público con las cuatro opciones, configurar cifrado
del lado del servidor y habilitar versionado. Usa el esquema del provider AWS indicado
en el archivo. No edites ni apliques cambios todavía; explica cada control y cualquier
decisión sobre manejo de claves.
```

## Paso 3 — Implementa en pasos (5 min)
Pide que aplique primero el public access block, revisa referencias y valores booleanos, y luego agrega cifrado y versionado. Comprueba que cada recurso referencia el bucket correcto.

## Paso 4 — Validación local (5 min)
Con Terraform instalado:

```bash
cd labs/02-terraform
terraform fmt -check
terraform init -backend=false
terraform validate
```

Opcional: revisa `terraform plan` solo con un entorno/credenciales autorizados y sin aplicar cambios. No ejecutes `terraform apply`.

## Criterios de aceptación
- Las cuatro opciones de bloqueo público están habilitadas.
- Cifrado y versionado aparecen explícitamente.
- La configuración se formatea y valida.
- El alumno explica diferencia entre validar, planificar y aplicar.

## Entrega
Comparte el diff, salida de validación y breve explicación de cada control. Identifica un riesgo que Terraform validate no detectaría.
