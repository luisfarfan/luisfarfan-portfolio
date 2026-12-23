---
lang: en
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "Keeps everything my AI agents code in order, across all my repositories at once."
description: "It puts the same rules in every project, checks that no change leaves them worse and shares the computer between the agents. It keeps the history of all that, and the rules get better with that data."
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
- "On top of that it only worked for PROXIMA. For my personal projects and my job I had other rules, kept apart. So I took out everything that was general, put it in order and rebuilt it as a separate program. That is FORJEN. Afterwards I could delete about 11,000 lines from proxima-engineering, which kept only what belongs to PROXIMA."
solution:
- "When an agent opens one of my repositories, FORJEN has already left there the rules and skills it needs. The agent codes and, before running something heavy, asks for a turn. When it finishes, FORJEN compares its change with what was there before and, if it left things worse, stops it. If it passes, the exact code that was tested is recorded, so it isn’t tested again."
- "All of that leaves a history, and it shows what gets repeated, what breaks and where time is lost. With that data I try a change in the rules, and if it works I send it out to every repository again. Then the loop starts over."
powers:
- name: "It takes your rules to all your repositories"
  text: "You write the rules, skills and commands once, say which repository gets what, and FORJEN distributes them. Before touching anything it shows you what will change. If you edited a file by hand it isn’t overwritten, and if an update went wrong you undo it."
- name: "It sorts out what you already have"
  text: "You don’t have to start from scratch. FORJEN goes through your folders, finds the rules and skills you already use with Claude Code or Codex and helps you bring them together. Each organization is kept apart, so personal and work rules don’t mix."
- name: "It knows if the change made your code worse"
  text: "It compares each function with how it was before, even if it was moved, renamed or split up. If your project already had ugly code, it doesn’t block you for that, only for leaving it worse. It also catches repeated code and warnings someone silenced."
- name: "It checks that your tests test something"
  text: "A test can come out green without checking anything. FORJEN puts an error on purpose into a copy of your project and runs the tests there. If nothing notices the error, that result doesn’t count. For the most delicate functions it can plant many errors, one by one, and tell you which got away."
- name: "It doesn’t repeat what was already tested"
  text: "Every check that passes is saved together with the exact code it ran on. If another agent arrives with that same code, it uses the result instead of waiting again. If something that check covers has changed, it runs again."
- name: "It shares the computer between the agents"
  text: "It looks at how much memory, processor and disk are free and only lets through what fits. The rest wait in line, and you can give priority to what’s urgent. If you have other machines, you bring their history together and manage them from the same terminal."
- name: "It explains why something broke"
  text: "If a test failed, it says whether it was the code, the time limit or the machine running out of memory. If a process died halfway, it cleans up what that process left running."
- name: "It shows you everything live"
  text: "It has a desktop app where you see what each agent is doing, in which copy of the code, which tests it’s running and whether its change has reached production. You can also pause the line or cancel something from there."
- name: "It finds where the time goes"
  text: "It reads Claude Code and Codex sessions and the history of tests, and works out what gets repeated, what fails and what takes longest. It doesn’t keep what you wrote or what they answered."
- name: "It tries improvements before keeping them"
  text: "You write down what you want to improve and FORJEN compares before and after. At PROXIMA I already have 19 of those experiments: nine stayed, I dropped five and five are still open. It does something similar with skills: it can propose a change, but a person publishes it."
architecture:
- "It’s a single program written in Rust. It runs on your machine, needs no server, sends no data anywhere and uses no AI to check code. With the same rules, the same code always gets the same answer."
- "If an agent tries to raise a limit so its change gets through, FORJEN reports it and keeps using the old limit. It can’t approve the commands FORJEN is going to run either. A person does that."
verified:
- "I use it every day to build PROXIMA. By December 23, 2026, the history had more than 39,000 runs between my Mac and the servers where the tests run."
- "I also tried it on 20 sample repositories and it set them all up in 2.4 seconds."
limits:
- "It hasn't reached version 1.0 and only one organization uses it for now."
- "It works on Macs with Apple silicon and on Linux. There is nothing for Windows."
- "It checks Python, TypeScript, JavaScript and Rust."
---
