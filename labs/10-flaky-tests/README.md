# Lab 10 — Diagnóstico de pruebas flaky

**Duración:** 15–20 minutos · **Modalidad:** parejas

## Resultado de aprendizaje
Diseñar un experimento reproducible para investigar fallos intermitentes en lugar de aplicar sleeps arbitrarios.

## Escenario
No se entrega un test intermitente real porque la intermitencia depende del entorno. El reto es practicar un proceso de diagnóstico sobre un fallo o test que el instructor proporcione.

## Paso 1 — Reúne evidencia (3 min)
Registra el test, error exacto, entorno, frecuencia, si depende del orden y si hay acceso a red, reloj, aleatoriedad o estado compartido. No cambies el código aún.

## Paso 2 — Pide hipótesis (4 min)
```text
Con la evidencia que te compartiré, enumera hipótesis de flaky test ordenadas por
probabilidad y costo de verificación: estado compartido, concurrencia, reloj/timeout,
aleatoriedad, red/servicios externos y dependencia del orden. Para cada hipótesis indica
qué evidencia la respalda y un experimento que pueda descartarla. No afirmes causa raíz.
No propongas sleep como arreglo por defecto.
```

## Paso 3 — Prueba una hipótesis (5 min)
Escoge una sola hipótesis y define una comparación: aislado vs. suite, ejecución repetida, orden distinto o dependencia simulada. Evita ejecutar pruebas contra servicios sensibles.

## Paso 4 — Valida la solución (5 min)
Si el instructor te da un test, reprodúcelo en un bucle controlado. Para el ejemplo local del repo:

```bash
for i in $(seq 1 20); do npm test >/tmp/test-run.log 2>&1 || { echo "Falló la ejecución $i"; cat /tmp/test-run.log; exit 1; }; done
echo "20 ejecuciones completadas"
```

El suite actual no está diseñado para ser flaky; 20 pases no demuestran que un test nunca falle.

## Criterios de aceptación
- Hipótesis separadas de hechos.
- Experimento reproducible y seguro.
- La corrección elimina la causa cuando sea posible, no oculta el fallo.
- Se repite el test y el suite completo.

## Entrega
Comparte evidencia inicial, hipótesis, experimento, resultado antes/después y limitaciones.
