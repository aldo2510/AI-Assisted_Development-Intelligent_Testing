# Lab 03 — Kubernetes manifest review

**Time:** 15–20 minutes

## Scenario
A Deployment works in development but lacks production safeguards.

## Copilot prompt
```text
Review this Deployment for security and reliability. Propose requests/limits,
readiness/liveness probes, a non-root security context, readOnlyRootFilesystem if
compatible, dropped Linux capabilities and a safer image reference. Do not invent
a health endpoint: label it as an assumption or ask for the real path. Do not apply
this manifest to a cluster.
```

## Acceptance criteria
- Resource requests and limits are present and justified.
- Probe paths and ports are verified or explicitly marked assumptions.
- Security context avoids root where possible.
- Image reference avoids floating `latest`.
- No secret values are embedded.

## Optional validation
```bash
kubectl apply --dry-run=client -f labs/03-kubernetes/deployment.yaml
```
Client-side dry-run does not enforce all cluster policies or prove runtime health.
