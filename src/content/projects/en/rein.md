---
lang: en
title: REIN
order: 40
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "A method that gets AI agents to understand code before changing it, without going in circles."
description: "REIN gives Claude Code and Codex an orderly way to work: look at the code before touching it, plan if the change calls for it, check the result and go through a reviewer when there is risk."
stack: [Python, Claude Code, Codex, Orca]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/rein-agentic-kit" }
- { name: PyPI, url: "https://pypi.org/project/rein-agentic-kit/" }
facts:
- { label: Version, value: "3.3.1" }
- { label: License, value: MIT }
- { label: Dependencies, value: "None" }
- { label: Works with, value: "Claude Code · Codex" }
origin:
- "I would give an agent a long task and it would reread everything before it at every step. The further it got, the more it spent. I made REIN to put reins on that."
- "I didn't get it right the first time. This is the third version, and each one was born from a problem the last one left behind."
versions:
- name: "REIN 1"
  date: "July 2026"
  problem: "A single agent did the whole task and dragged all its history along. It spent a huge amount."
  gain: "Each part was started by a new agent, with no history on top. There was a plan before any code, and a reviewer who wasn't the one who wrote it."
  gap: "It went in circles. Reviewers almost always reached the third attempt and one task could take close to two hours. It also trusted unit tests, which can pass even when the real flow fails. I ended up talking to the agent directly, and that worked better."
- name: "REIN 2"
  date: "October 2026"
  problem: "Talking directly was faster, but I lost the plans, the documentation and the trail of what was done. And REIN only worked with Claude."
  gain: "I added Codex. It could split a task between several agents and pick it up again after an interruption. The review moved to the end, when the change is complete."
  gap: "It grew too much. It reached twice the code of the first version, with commands and options nobody used."
- name: "REIN 3"
  date: "December 2026"
  problem: "REIN had become complicated again. It had more steps, commands and options than it needed."
  gain: "I removed a fifth of the code and kept what prevents real errors. Tests that already passed aren't repeated: in a small trial, the reviewer went from 36 to 12 seconds and found the same error."
  gap: "It still spends more than leaving the agent alone. In return, what was reviewed is on record, and the approval is void if someone changes the code afterwards."
problem:
- "You ask an agent to “add support for euros”. In one project that means switching on an option. In another, the accounting only stores dollars and the change would corrupt the numbers. An agent that starts writing without looking won't notice the difference."
- "And when it finishes it says “done”. But “done” sometimes means the tests failed, or never ran at all."
solution:
- "With REIN, the agent first looks at the code, the tests and what else depends on the part it will change. If the change is simple, it makes it. If it is delicate, it writes a plan where every task has a way to be checked."
- "Changes that touch money, permissions, security or data go through a second agent that had no part in writing them. If someone edits one of those files afterwards, the approval no longer counts."
capabilities:
- name: "Looks before touching"
  text: "It finds what already exists and what would break before proposing a solution."
- name: "Concrete plans"
  text: "Each task says what it must achieve, what it depends on and which command proves it."
- name: "Three answers, not two"
  text: "Passed, failed or could not be checked. A test that never ran is never counted as a pass."
- name: "A different reviewer"
  text: "Whoever reviews the code is not whoever wrote it."
- name: "Shares out the work"
  text: "It can coordinate several agents in parallel and pick up where it left off after an interruption."
- name: "Doesn't repeat work"
  text: "What was already checked on the same code isn't run again."
diagrams:
- id: rein-method
  title: "The path of a change"
  text: "Not every change goes through everything. A small one is settled in the current conversation. A delicate one ends with an independent review."
architecture:
- name: "As little process as possible"
  text: "Every step has to earn its place. If it doesn't prevent a real error, I remove it."
- name: "Goals, not scripts"
  text: "It tells the agent what must be true and lets it decide how to get there."
- name: "What matters isn't left to opinion"
  text: "A program decides whether a test passed, not the agent."
verified:
- name: "The same request, three projects"
  text: "I tried “add support for euros” on three sample projects. In one, switching on an option was enough. In another it kept euros blocked, because the accounting only stored dollars. In the third it said there wasn't enough information to know."
limits:
- "Those cases show how it behaves. They don't prove it is always better than working without REIN."
- "A reviewer can also miss an error."
- "It needs Orca to coordinate several agents."
---

## How to install it

In Claude Code, add it from the plugin marketplace. The terminal program installs with `brew install luisfarfan/tools/rein` or `uv tool install rein-agentic-kit`.
