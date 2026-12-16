# Repository instructions for GitHub Copilot

- Treat AI output as a proposal requiring human review. Never claim a command ran unless it did.
- Prefer small, focused changes and explain assumptions and trade-offs.
- For JavaScript, use Node.js 20+ and `node:test` where suitable.
- Add tests for behavior changes; consider positive, negative, boundary and error cases.
- Never hardcode secrets, tokens, credentials, personal data or production identifiers.
- For SQL, use parameterized queries; do not concatenate untrusted values.
- For shell scripts, validate inputs, quote variables and use safe defaults/dry-run for impactful actions.
- For Terraform, make security controls explicit, inspect plans and never run `terraform apply` in labs.
- For Kubernetes, consider least privilege, resource requests/limits, probes, immutable image tags and namespace boundaries.
- Never bypass or weaken a quality gate just to get a green build.
- Summarize changed files, rationale, validation commands and residual risks.
- Follow the active lab README. These instructions supplement the task, not replace it.
