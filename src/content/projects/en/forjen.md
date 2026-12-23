---
lang: en
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "So your AI agents don't overload your computer."
description: "I had five agents on the same task and each one ran every test on its own. My MacBook couldn't keep up. With FORJEN they wait their turn, and what was already tested isn't tested again."
stack: [Rust, GPUI, PRISM UI]
cover: forjen-live
media: [forjen-overview, forjen-certification, forjen-flow, forjen-runs]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/forjen" }
- { name: Releases, url: "https://github.com/luisfarfan/forjen/releases" }
facts:
- { label: Version, value: "v0.13.0" }
- { label: Desktop, value: "0.7.0" }
- { label: License, value: "Apache-2.0" }
- { label: Platforms, value: "macOS · Linux" }
origin:
- "I had been programming with AI agents for eight months and already had about twenty projects. The projects were fine, but everything else was a mess: CI/CD all over the place, skills badly organized, one set of rules for personal work and another for my job."
- "The worst part was putting five agents on one task. Each ran the full CI without knowing the others were doing the same, and my MacBook couldn't keep up. I was going too fast to keep working like that, so I made FORJEN."
solution:
- "Now agents ask FORJEN for a turn before running anything heavy. If the machine can take it, they go. If not, they wait. And if another agent already tested that same code, they don't test it again."
- "I write the rules and skills once and FORJEN takes them to every repository. I can keep the personal ones and the work ones apart."
capabilities:
- "It compares the code with the previous version and tells you which function got worse and how to fix it, so the same agent can correct it."
- "It recognizes a function even if you moved or renamed it."
- "If you don't like an update to the rules, you can undo it."
- "It has a desktop app where you see what each agent is doing and where the time goes."
diagrams:
- id: forjen-queue
  title: "How agents take turns"
  text: "FORJEN looks at how much capacity the machine has left before letting the next one through."
- id: forjen-verify
  title: "How it checks a change"
  text: "<code>forjen verify</code> tells you whether the change is fine or made something worse. If it couldn't check it, it says so and doesn't approve it."
architecture:
- "It's written in Rust and all it needs is Git. It runs on your machine, sends no data anywhere and uses no AI models to check code."
- "If an agent tries to raise a limit so its change gets through, FORJEN reports it and keeps using the old limit."
verified:
- "I use it every day on PROXIMA. By December 9, 2026 more than 9,400 runs had gone through it."
- "I also tried it on 20 sample repositories and it set them all up in 2.4 seconds."
limits:
- "It hasn't reached version 1.0 and only one organization uses it for now."
- "It works on Macs with Apple silicon and on Linux. There is nothing for Windows."
- "It checks Python, TypeScript, JavaScript and Rust."
---
