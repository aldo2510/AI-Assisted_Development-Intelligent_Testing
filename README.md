# AI-Assisted Development & Intelligent Testing

Hands-on labs using GitHub Copilot in VS Code across DevOps, secure coding, testing, flaky-test diagnosis and CI quality gates.

## Learning format
- Platform: GitHub + GitHub Copilot + VS Code.
- Suggested duration: 15–20 minutes per lab.
- Workflow: understand the scenario, prompt Copilot, inspect the diff, validate, document accepted/rejected suggestions.
- AI output is a proposal. Human review remains mandatory.
- Infrastructure labs are static-review exercises; do not deploy or apply changes to real environments.

## Labs
| # | Lab | Focus |
|---|---|---|
| 01 | [Dockerfile hardening](labs/01-docker/README.md) | Multi-stage builds, non-root user, cache |
| 02 | [Terraform S3 security](labs/02-terraform/README.md) | Encryption, versioning, public access blocks |
| 03 | [Kubernetes manifest review](labs/03-kubernetes/README.md) | Probes, resources, security context |
| 04 | [Logs and postmortem](labs/04-logs-postmortem/README.md) | Evidence, hypotheses, timeline, actions |
| 05 | [Safer scripting](labs/05-scripting/README.md) | Strict mode, quoting, dry-run |
| 06 | [Code assistance](labs/06-code-assistance/README.md) | Generate, explain, refactor, document |
| 07 | [PR security review](labs/07-pr-review/README.md) | SQL injection, validation and test gaps |
| 08 | [Intelligent testing](labs/08-intelligent-testing/README.md) | Unit and contract-oriented tests |
| 09 | [Change impact analysis](labs/09-impact-analysis/README.md) | Changed code to relevant tests |
| 10 | [Flaky tests](labs/10-flaky-tests/README.md) | Repeatability and nondeterminism |
| 11 | [Quality gates](labs/11-quality-gates/README.md) | Actions, checks, coverage |
| 12 | [Capstone](labs/12-capstone/README.md) | Raise confidence with tests and CI |

## Getting started
1. Clone this repository and open it in VS Code.
2. Install Node.js 20+ for the runnable JavaScript examples.
3. Open GitHub Copilot Chat and follow each lab's README.
4. Inspect every proposed diff before accepting it.
5. Run validations and record the evidence.

```bash
npm ci
npm test
npm run test:coverage
```

## Structure
- `.github/copilot-instructions.md`: repository guidance for Copilot.
- `.github/workflows/quality.yml`: CI workflow.
- `src/`, `tests/`: runnable sample module and tests.
- `labs/`: scenarios, prompts, criteria and validation steps.
- `reference/INSTRUCTOR.md`: instructor reference notes.

## Safety
- Do not paste secrets, customer data or sensitive production logs into AI tools unless explicitly permitted by your organization.
- Do not run destructive commands or apply Terraform during the labs.
- A line-coverage target is a learning goal, not proof of test quality.
- Docker, Terraform, kubectl and Checkov checks are optional local validations, not executed by the Node CI workflow.
