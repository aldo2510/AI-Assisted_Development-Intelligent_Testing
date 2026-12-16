# Lab 05 — Safer shell scripting

**Time:** 15–20 minutes

## Scenario
A maintenance script processes paths. Improve safety without running destructive operations.

## Copilot prompt
```text
Review this Bash script for unsafe behavior. Add robust argument validation, quoted
variables, clear exit codes and a dry-run default. Do not execute destructive actions
and do not assume GNU-only options unless documented. Explain portability trade-offs.
```

## Acceptance criteria
- Inputs are validated with useful errors.
- Paths and variables are quoted.
- Dry-run is default; mutation requires explicit opt-in.
- Errors return non-zero codes.
- No destructive command is run during validation.

## Validate
```bash
bash -n labs/05-scripting/cleanup.sh
bash labs/05-scripting/cleanup.sh --help
```
