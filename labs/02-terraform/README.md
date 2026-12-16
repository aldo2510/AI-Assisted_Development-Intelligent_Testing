# Lab 02 — Terraform S3 security

**Time:** 15–20 minutes

## Scenario
An S3 bucket needs private access, encryption and versioning. Complete the starter and explain how to validate safely.

## Copilot prompt
```text
Review this Terraform S3 bucket configuration against secure defaults. Add explicit
public access blocking, server-side encryption and versioning. Follow the provider
schema, explain settings, and state provider/version assumptions. Do not run
terraform apply. Mention relevant cost and key-management trade-offs.
```

## Acceptance criteria
- All four S3 public-access controls are enabled.
- Server-side encryption is explicit.
- Versioning is enabled.
- References and names are consistent.
- Plan is reviewed but not applied.

## Validate (Terraform installed)
```bash
cd labs/02-terraform
terraform fmt -check
terraform init -backend=false
terraform validate
```
Do not run `terraform apply`. Provider download or credentials may be required for optional plans.
