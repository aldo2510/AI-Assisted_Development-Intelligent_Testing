#!/usr/bin/env bash
set -Eeuo pipefail

usage() {
  cat <<'USAGE'
Uso: cleanup.sh [--dry-run] [--execute] DIRECTORIO
Por seguridad, --dry-run es el modo predeterminado.
Este ejercicio no implementa borrado real.
USAGE
}

mode="dry-run"
directory=""

while (($#)); do
  case "$1" in
    -h|--help) usage; exit 0 ;;
    --dry-run) mode="dry-run"; shift ;;
    --execute) mode="execute"; shift ;;
    --*) echo "Opción desconocida: $1" >&2; usage >&2; exit 2 ;;
    *)
      if [[ -n "$directory" ]]; then
        echo "Solo se admite un directorio." >&2
        exit 2
      fi
      directory="$1"
      shift
      ;;
  esac
done

if [[ -z "$directory" || ! -d "$directory" ]]; then
  echo "Debes indicar un directorio existente." >&2
  usage >&2
  exit 2
fi

printf 'Modo: %s\nDirectorio: %s\n' "$mode" "$directory"
if [[ "$mode" == "execute" ]]; then
  echo "La mutación no está implementada en este starter de entrenamiento." >&2
  exit 3
fi

find "$directory" -maxdepth 1 -type f -print
