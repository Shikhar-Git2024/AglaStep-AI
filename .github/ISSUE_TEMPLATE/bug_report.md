name: Bug Report
description: Report a bug or error in AglaStep AI
labels: ['bug']
body:
  - type: textarea
    id: bug-description
    attributes:
      label: Bug Description
      description: Describe what happened vs expected behavior.
    validations:
      required: true
  - type: textarea
    id: reproduction-steps
    attributes:
      label: Steps to Reproduce
      description: Provide step-by-step instructions to reproduce the issue.
    validations:
      required: true
