terraform {
  required_version = ">= 1.5.0"
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 5.0" }
  }
}

provider "aws" { region = var.aws_region }

resource "aws_s3_bucket" "artifacts" {
  bucket_prefix = var.bucket_prefix
  # TODO: ask Copilot to add security controls as separate resources.
}

# TODO: aws_s3_bucket_public_access_block (all four controls).
# TODO: aws_s3_bucket_server_side_encryption_configuration.
# TODO: aws_s3_bucket_versioning with status = Enabled.
