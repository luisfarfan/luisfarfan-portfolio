---
lang: en
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "Keeps order when you work with many AI agents and many repositories at once."
description: "It came out of proxima-engineering, the repository where I kept PROXIMA’s rules, skills and scripts. It grew so much that it became a monster. FORJEN turned all that into a single program, and now it works for other projects too."
stack: [Rust, GPUI, PRISM UI]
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
- "I had been programming with AI agents for eight months and already had about twenty projects. To make them all follow the same rules I used proxima-engineering, a repository with PROXIMA’s rules, skills and scripts."
- "In August it had 12 scripts. But every new problem ended in more scripts: to distribute skills, to check quality, to stop five agents from running the full CI at once on my MacBook, which couldn’t keep up. By December there were 163, and just checking whether everything was up to date took almost a minute and a half. It was a monster."
- "On top of that it only worked for PROXIMA. For my personal projects and my job I had other rules, kept apart. So I took out everything that was general and rebuilt it as a separate program. That is FORJEN."
solution:
- "FORJEN does in one program what those scripts used to do. It distributes the rules, checks every change, gives agents their turn and keeps the history of everything. That let me delete about 11,000 lines from proxima-engineering, which kept only what belongs to PROXIMA."
- "And since it no longer depends on PROXIMA, another organization can bring its own rules and use the same program."
powers:
- name: "It takes your rules to all your repositories"
  text: "You write the rules, skills and commands once and FORJEN distributes them. At PROXIMA I use them that way in about twenty repositories. If you edited a file by hand it isn’t overwritten, and if an update went wrong you undo it. Personal and work rules stay apart."
- name: "It knows if the change made your code worse"
  text: "It compares each function with how it was before, even if it was moved, renamed or split up. If your project already had ugly code, it doesn’t block you for that, only for leaving it worse. It also catches repeated code and warnings someone silenced."
- name: "It checks that your tests test something"
  text: "A test can come out green without checking anything. FORJEN puts an error on purpose into a copy of your project and runs the tests there. If nothing notices the error, that result doesn’t count. Output that shows how many tests really ran is also accepted."
- name: "It doesn’t repeat what was already tested"
  text: "Every check that passes is saved together with the exact code it ran on. If another agent arrives with that same code, it uses the result instead of waiting again. If something that check covers has changed, it runs again."
- name: "It makes agents take turns"
  text: "You can have several agents working on the same computer. Before running something heavy they ask for a turn, and FORJEN lets them through depending on what the machine can take at that moment. It all stays in a history: what ran, how long it took and how it ended."
- name: "It shows you where the time goes"
  text: "It reads Claude Code and Codex sessions and works out what gets repeated, what fails and what takes longest. It doesn’t keep what you wrote or what they answered. With that data it can propose changes to your skills, but a person approves them."
architecture:
- "It's written in Rust and all it needs is Git. It runs on your machine, sends no data anywhere and uses no AI models to check code."
- "If an agent tries to raise a limit so its change gets through, FORJEN reports it and keeps using the old limit."
verified:
- "I use it every day to build PROXIMA. By December 23, 2026, the history had more than 39,000 runs between my Mac and the servers where the tests run."
- "I also tried it on 20 sample repositories and it set them all up in 2.4 seconds."
limits:
- "It hasn't reached version 1.0 and only one organization uses it for now."
- "It works on Macs with Apple silicon and on Linux. There is nothing for Windows."
- "It checks Python, TypeScript, JavaScript and Rust."
---
