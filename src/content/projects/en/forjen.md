---
lang: en
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "Checks every change your AI agents make and tells you if it damaged your code."
description: "An agent tells you “done, the tests passed”, but you don’t know if it left the code worse or if those tests check anything. FORJEN finds out. It also makes agents take turns so they don’t overload your machine, and takes the same rules to all your repositories."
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
- "FORJEN is a program you install on your computer. It doesn’t write code or use AI: it measures what changed, compares it with what was there and runs the tests. When an agent finishes, it runs <code>forjen verify</code> and gets something like this:"
demo: |
  $ forjen verify
  forjen verify: FAIL
    - 1 finding(s) the change introduced

  Findings this change introduced:
    x src/pricing.py:4  apply_pricing
      cyclomatic 19 (limit 15), was 2 and within the limit

  Checks:
    ok   test   passed in 0.3s, output shows 84 unit(s) of work

  How to fix:
    return early for the cases that end the function…
demoText: "In this example the tests passed, but the function got badly tangled: it had 2 possible paths before and now it has 19. That’s why the change doesn’t pass. The agent reads the answer, fixes it and only then hands it to you."
powers:
- name: "It knows if the change made your code worse"
  text: "It compares each function with how it was before, even if it was moved, renamed or split up. If your project already had ugly code, it doesn’t block you for that, only for leaving it worse. It also catches repeated code and warnings someone silenced."
- name: "It checks that your tests test something"
  text: "A test can come out green without checking anything. FORJEN puts an error on purpose into a copy of your project and runs the tests there. If nothing notices the error, that result doesn’t count. Output that shows how many tests really ran is also accepted."
- name: "It doesn’t repeat what was already tested"
  text: "Every check that passes is saved together with the exact code it ran on. If another agent arrives with that same code, it uses the result instead of waiting again. If something that check covers has changed, it runs again."
- name: "It makes agents take turns"
  text: "You can have several agents working on the same computer. Before running something heavy they ask for a turn, and FORJEN lets them through depending on what the machine can take at that moment. It all stays in a history: what ran, how long it took and how it ended."
- name: "It takes your rules to all your repositories"
  text: "You write the rules, skills and commands once and FORJEN distributes them. At PROXIMA I use them that way in about twenty repositories. If you edited a file by hand it isn’t overwritten, and if an update went wrong you undo it. Personal and work rules stay apart."
- name: "It shows you where the time goes"
  text: "It reads Claude Code and Codex sessions and works out what gets repeated, what fails and what takes longest. It doesn’t keep what you wrote or what they answered. With that data it can propose changes to your skills, but a person approves them."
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
- "I use it every day to build PROXIMA. By December 23, 2026, the history had more than 39,000 runs between my Mac and the servers where the tests run."
- "I also tried it on 20 sample repositories and it set them all up in 2.4 seconds."
limits:
- "It hasn't reached version 1.0 and only one organization uses it for now."
- "It works on Macs with Apple silicon and on Linux. There is nothing for Windows."
- "It checks Python, TypeScript, JavaScript and Rust."
---
