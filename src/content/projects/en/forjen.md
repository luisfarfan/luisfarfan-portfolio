---
lang: en
title: FORJEN
order: 10
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "Keeps things in order when several AI agents work on your projects at once."
description: "FORJEN is a command-line tool for people who program with several AI agents at once. It queues the tests so they don't overload your machine, gives all your projects the same rules and checks that no change makes the code worse."
stack: [Rust, GPUI, PRISM UI]
cover: forjen-overview
media: [forjen-live, forjen-certification, forjen-flow, forjen-runs]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/forjen" }
- { name: Releases, url: "https://github.com/luisfarfan/forjen/releases" }
facts:
- { label: Version, value: "v0.13.0" }
- { label: Desktop, value: "0.7.0" }
- { label: License, value: "Apache-2.0" }
- { label: Platforms, value: "macOS · Linux" }
origin:
- "I had spent eight months building with AI agents and had about twenty projects. Each one was well made. The mess was in everything around them."
- "Five agents would work on a single task, and each one ran the full CI on its own. My MacBook couldn't keep up. I had one set of rules for my personal projects and another for work, the agents' skills were badly organized, and CI/CD was scattered across every repository. Shipping became complicated."
- "I was moving too fast for that way of working. That is where FORJEN came from."
problem:
- "An agent doesn't know there are four others on the same machine. It starts every test even if another agent just passed them on the same code, and the computer is overloaded."
- "It doesn't know the rules you follow in your other projects either. And when it says it is done, you still have to find out whether it left the code better or worse."
solution:
- "With FORJEN, agents take turns. Heavy tests queue according to what the machine can handle, and anything already tested on the same code isn't run again."
- "Rules and skills are written once and shared with all your repositories. Personal projects and work can be kept apart."
- "At the end it compares each change with the previous version. If something got worse, it tells you which function and how to fix it, and the same agent can repair it."
capabilities:
- name: "Keeps agents in line"
  text: "When several agents share a machine, they queue for the heavy tests instead of overloading it."
- name: "Remembers what already passed"
  text: "If the code didn't change, tests don't run again. If one line changed, they do."
- name: "The same rules in every repository"
  text: "Define a standard once and share it. Any update can be undone."
- name: "Compares before and after"
  text: "It recognizes a function even if you moved, renamed or split it."
- name: "Explains the fix"
  text: "Each finding names the function, what it measured before, what it measures now and what to do."
- name: "Has a desktop app"
  text: "FORJEN Desktop shows what is being checked, what failed and where the time goes."
diagrams:
- id: forjen-queue
  title: "Five agents, one machine"
  text: "Before, every agent ran the full CI on its own. Now they all ask FORJEN for a turn. It looks at the capacity left and lets through only what the machine can handle."
- id: forjen-verify
  title: "From a change to an answer"
  text: "<code>forjen verify</code> is one command with three possible answers: the change is fine, the change made something worse, or it could not be checked. The third one matters: “I couldn't check it” never counts as “it's fine”."
architecture:
- name: "One program, nothing else"
  text: "It is made in Rust and only needs Git. It uses no servers, sends no data and calls no AI model."
- name: "No scores"
  text: "“78 out of 100” doesn't tell you what to do. FORJEN points at specific problems, one by one."
- name: "Nobody rewrites the rules to pass"
  text: "If a change tries to raise a limit so it can get through, FORJEN reports it. The rule that was already approved wins."
verified:
- name: "Daily use"
  text: "By December 9, 2026 it had supervised more than 9,400 runs at the first organization to adopt it."
- name: "Quick to set up across repositories"
  text: "In a test with 20 sample repositories, configuring all of them took 2.4 seconds."
limits:
- "It hasn't reached version 1.0, and a single organization uses it."
- "It runs on Macs with Apple silicon and on Linux. There is no Windows version."
- "It analyzes Python, TypeScript, JavaScript and Rust."
---
