name: Feature Request
description: Propose a new feature or improvement for AglaStep AI
labels: ['enhancement']
body:
  - type: textarea
    id: feature-description
    attributes:
      label: Feature Description
      description: A clear and concise description of what the feature is.
    validations:
      required: true
  - type: textarea
    id: problem-statement
    attributes:
      label: Problem Statement
      description: What candidate preparation problem does this feature solve?
    validations:
      required: true
