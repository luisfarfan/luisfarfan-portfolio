---
lang: en
title: REIN
order: 40
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "How I work with Claude Code and Codex, now on its third version."
description: "On long tasks, the agent kept rereading everything and spent a lot. With REIN it looks at the code first, then changes it, then checks that it works."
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
- "I'd give an agent a long task and at every step it would reread everything before it. The further it got, the more it spent. That's why I made the first version of REIN."
- "I didn't get it right the first time. I used it, found problems, made another one, and found problems with that one too. Here is what happened with each."
versions:
- name: "REIN 1"
  date: "July 2026"
  short: "A new agent did each part, but it went around in so many circles that one task could take almost two hours."
  problem: "A single agent did the whole task dragging all the history along, and it spent a huge amount."
  gain: "A new agent started each part with no history on top. There was a plan before coding, and the reviewer wasn't the one who wrote the code."
  gap: "It went around in circles. Reviewers almost always got to the third attempt and a task could take almost two hours. It also relied on unit tests, which sometimes pass even when the real flow fails. I ended up talking straight to Claude, and that worked better."
- name: "REIN 2"
  date: "October 2026"
  short: "I added Codex and several agents at once, but it grew too much."
  problem: "Talking straight to Claude was faster, but I lost the plans, the documentation and the order. I also wanted to be able to use other models."
  gain: "Codex came in, a task could be split between several agents and picked up where it stopped if something cut out. The review moved to the end, with the change complete."
  gap: "It grew too much. It had twice the code of the first one and a pile of commands and options nobody used."
- name: "REIN 3"
  date: "December 2026"
  short: "I took out what it didn't need, and it no longer repeats tests that passed."
  problem: "I had made it complicated again, with more steps than it needed."
  gain: "I removed a fifth of the code. It no longer repeats tests that passed: in a small trial, the reviewer went from 36 to 12 seconds and found the same error."
  gap: "It still spends more than leaving the agent alone. In return there is a record of what was reviewed, and if someone changes the code afterwards, that approval no longer counts."
solution:
- "You ask the agent for something and, before writing, it looks at the code, the tests and what else could break. If it's small, it just does it. If it's delicate, it makes a plan and says how it will check each task."
- "When the change touches money, permissions, security or data, another agent that didn't write it reviews it."
capabilities:
- "If a test never got to run, it tells you and doesn't count it as passed."
- "It can split the work between several agents and carry on where it stopped if something cuts out."
- "What was already checked on the same code isn't run again."
diagrams:
- id: rein-method
  title: "What happens when you ask for a change"
  text: "The same agent finishes a small change. The long way is only for delicate ones."
architecture:
- "It tells the agent what the result has to meet and lets it decide how to get there."
- "A program decides whether a test passed. The agent saying so isn't enough."
verified:
- "I asked for the same thing, “add support for euros”, in three sample projects. In the first, it only took switching on an option. In the second it didn't let it through, because the accounting only stored dollars. In the third it said it was missing information."
limits:
- "Those tests show how it behaves, but they don't prove it's always better than working without REIN."
- "A reviewer can also get it wrong."
- "You need Orca to use several agents."
---

## How to install it

In Claude Code, add it from the plugin marketplace. The terminal program installs with `brew install luisfarfan/tools/rein` or `uv tool install rein-agentic-kit`.
