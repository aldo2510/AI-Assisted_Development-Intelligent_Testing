# Lab 04 — Logs and postmortem

**Time:** 15–20 minutes

## Scenario
A deployment failed. Produce an evidence-based initial analysis without presenting guesses as facts.

## Copilot prompt
```text
Analyze the supplied synthetic logs. Return (1) observed facts with exact evidence,
(2) a timeline only where timestamps exist, (3) hypotheses with confidence and
missing evidence, (4) mitigations with risks, and (5) follow-up actions with owner
role and measurable outcome. Do not invent log lines, timestamps, root cause or impact.
```

## Acceptance criteria
- Each factual claim maps to supplied evidence.
- Hypotheses are clearly distinguished from confirmed cause.
- Missing telemetry and unknown impact are called out.
- Actions are specific and measurable.

## Exercise
Read `fixtures/ci-failure.log` and `fixtures/postmortem-logs.txt`, draft an incident note, then challenge one unsupported claim.
