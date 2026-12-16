# Lab 01 — Dockerfile hardening

**Time:** 15–20 minutes

## Scenario
An image is large and runs with excessive privilege. Improve build efficiency and runtime safety without changing the app contract.

## Copilot prompt
```text
Review this Dockerfile as a DevSecOps engineer. Propose a minimal improvement using
multi-stage builds where appropriate, a non-root runtime user, cache-friendly layer
ordering and a restrictive .dockerignore. Explain assumptions. Do not invent build
commands or app paths that are not present. Do not build or publish an image.
```

## Acceptance criteria
- Multi-stage build is used when appropriate.
- Runtime runs as non-root.
- Dependencies are installed before frequently changing source when appropriate.
- Credentials and local build output are excluded.
- Assumptions and trade-offs are stated.

## Validate
```bash
test -s labs/01-docker/Dockerfile
grep -nE 'USER|FROM|COPY|RUN' labs/01-docker/Dockerfile
```
These checks are review aids, not a complete scanner. Docker build is optional and not run by CI.
