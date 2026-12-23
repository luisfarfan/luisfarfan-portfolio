---
lang: en
title: cicd
order: 100
area: lab
status: open-source
group: lab
category: "Continuous integration"
tagline: "The GitHub Actions steps that kept repeating in my projects, in one place."
description: "When you fix something in one project, the others keep the old version. So I put those steps in one repository and the rest use them from there."
stack: [GitHub Actions, Rust, S3]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/cicd" }
facts:
- { label: Version, value: "v0.1.0" }
- { label: License, value: "Apache-2.0" }
problem:
- "The same steps end up copied into every project. You fix a bug in one and the others stay as they were."
solution:
- "I put them into five actions: they set up Rust, store files, check dependencies and relaunch jobs that never started. If I fix something, I fix it once."
- "The one that relaunches jobs exists because sometimes GitHub can't find a machine and the job never even starts. It only acts in that case. If a test ran and failed, it isn't repeated."
architecture:
- "Each project uses a fixed version, so when I change something here nobody's build breaks."
- "Before using a build file, it checks where it came from."
limits:
- "I tested file storage with MinIO. Cloudflare R2 and AWS S3 are still to be tested."
- "It's for private repositories. In public ones, GitHub already gives you that storage."
---
