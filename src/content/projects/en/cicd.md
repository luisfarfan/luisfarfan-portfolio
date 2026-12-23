---
lang: en
title: cicd
order: 100
area: lab
status: open-source
group: lab
category: "Continuous integration"
tagline: "The GitHub Actions steps my projects kept repeating, now in one place."
description: "cicd is a set of GitHub Actions I share across my repositories: setting up Rust, storing build files, checking dependencies and retrying jobs that never started."
stack: [GitHub Actions, Rust, S3]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/cicd" }
facts:
- { label: Version, value: "v0.1.0" }
- { label: License, value: "Apache-2.0" }
problem:
- "The same steps end up copied into every project. When you fix a bug in one, the rest keep the old version."
solution:
- "I gathered those steps into five actions that all my repositories use. A fix is made once."
- "One of them handles an annoying case: sometimes GitHub can't find a machine and the job never starts. The action launches it again, but only then. If a test ran and failed, it isn't repeated to hide the error."
architecture:
- name: "Fixed versions"
  text: "Each project points to an exact version, so a change here breaks nobody by surprise."
- name: "Files with a proven origin"
  text: "Before a build file is used, the process that created it is verified."
limits:
- "File storage was tested with MinIO. Cloudflare R2 and AWS S3 are still to be tested."
- "It is meant for private repositories. In a public one, GitHub already includes that storage."
---
