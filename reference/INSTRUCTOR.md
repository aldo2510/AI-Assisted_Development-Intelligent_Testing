# Instructor reference

Keep these notes instructor-only if distributing a learner copy of the repository.

## Facilitation pattern
1. Ask the learner to state the risk before prompting Copilot.
2. Use the lab prompt, then ask Copilot to explain assumptions.
3. Inspect the diff and challenge at least one suggestion.
4. Run listed validations or explain which tool is missing.
5. Record accepted/rejected suggestions with evidence.

## Expected observations
- **Docker:** non-root runtime, restrictive `.dockerignore`, cache-aware layers; don't assume a generic build fits every app.
- **Terraform:** public access blocked, encryption explicit, versioning enabled; never apply.
- **Kubernetes:** least privilege, resources, probes with verified endpoints, no plaintext secrets.
- **Incident analysis:** facts are evidence-based; hypotheses are labeled; actions have owners and measurable outcomes.
- **Shell:** validated args, quoting, safe errors, dry-run by default; no destructive run in workshop.
- **Code assist:** preserve public behavior, small diff, tests for behavior changes.
- **PR review:** parameterized SQL, quantity validation, boundary tests; separate confirmed issues from speculation.
- **Testing:** normal, invalid, boundary and error cases; don't invent a live API if none exists.
- **Impact analysis:** map changed functions to tests and dependencies; identify unknowns.
- **Flaky tests:** reproduce and investigate shared state, timing, randomness and order dependence; avoid arbitrary sleeps.
- **Quality gates:** useful failures, least privilege, no silent skips or gate weakening. Required checks are separately configured in GitHub settings.
- **Capstone:** measure coverage and explain residual risks. The 80% target is not guaranteed and does not prove test quality.

## Run example
```bash
npm ci
npm test
npm run test:coverage
```
