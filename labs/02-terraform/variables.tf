variable "aws_region" {
  description = "AWS region used for static planning."
  type        = string
  default     = "us-east-1"
}

variable "bucket_prefix" {
  description = "Unique prefix for the artifact bucket."
  type        = string
  default     = "ai-assisted-lab-artifacts-"
}
