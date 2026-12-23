---
lang: en
title: REIN
order: 40
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "Takes a request all the way to a reviewed change, with one AI agent or several."
description: "You ask Claude Code or Codex for something, and REIN makes sure it understands the code first, makes a plan if one is needed, splits it between several agents and goes through a reviewer who didn’t write it."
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
  problem: "A single agent did the whole task dragging all the history along, and it spent a huge amount."
  gain: "A new agent started each part with no history on top. There was a plan before coding, and the reviewer wasn't the one who wrote the code."
  gap: "It went around in circles. Reviewers almost always got to the third attempt and a task could take almost two hours. It also relied on unit tests, which sometimes pass even when the real flow fails. I ended up talking straight to Claude, and that worked better."
- name: "REIN 2"
  date: "October 2026"
  problem: "Talking straight to Claude was faster, but I lost the plans, the documentation and the order. On top of that, Claude was at 77% of its weekly limit and Codex only at 15%, and the first version couldn’t use Codex."
  gain: "Codex came in, a task could be split between several agents and picked up where it stopped if something cut out. The review moved to the end, with the change complete."
  gap: "It grew too much. It had twice the code of the first one and a pile of commands and options nobody used."
- name: "REIN 3"
  date: "December 2026"
  problem: "I had made it complicated again, with more steps than it needed."
  gain: "I removed a fifth of the code. It no longer repeats tests that passed: in a small trial, the reviewer went from 36 to 12 seconds and found the same error."
  gap: "It still spends more than leaving the agent alone. In return there is a record of what was reviewed, and if someone changes the code afterwards, that approval no longer counts."
solution:
- "REIN has two parts. One is the instructions the agents read: how to investigate, how to plan, when to ask for help and how to review. The other is a program that checks what they say they did, because an agent can tell you “done” without having run a single test."
- "Most changes are made by one agent in the same conversation. When the work is big, REIN takes the plan, opens an agent for each part and keeps going until it finishes, even if I’m not watching. What it never does is ship. I decide that."
powers:
- name: "It understands the problem first"
  text: "Before writing, the agent looks at the code, the tests and what else uses the part it’s about to touch. If a question is left that could change the solution, it answers it before coding."
- name: "It makes a plan that can be checked"
  text: "Each task says what it has to meet, which one it depends on and which command tests it. REIN reads the plan before starting and stops it if a task isn’t clear or depends on one that doesn’t exist."
- name: "It splits the work between Claude Code and Codex"
  text: "Each part is done in its own copy of the code, so they don’t step on each other. The ones that depend on another wait their turn. REIN looks at how much you have left on each account and picks which one to go on with. If the terminal closes, it carries on later from where it was."
- name: "It asks you when it doesn’t know"
  text: "If an agent has a question, or a task keeps failing after several attempts, REIN stops there and waits for your answer. It doesn’t make one up."
- name: "It tells your mistake from the machine’s"
  text: "If the test failed because of the code, an agent fixes it. If it failed because the database was off, nobody is sent to fix code that was fine."
- name: "Someone who didn’t write it reviews it"
  text: "If the change touches money, permissions, security or data, another agent reads all of it and can ask for corrections. There is a limit on the rounds, because in the first version that never ended."
- name: "The approval is for that code"
  text: "It keeps which files were reviewed and how they were. If someone changes something afterwards, the approval stops counting and it has to be reviewed again."
- name: "It notices if someone cheated"
  text: "If an agent changed the settings it was going to be judged by, skipped the repository’s checks or wrote in another project, REIN doesn’t accept its task."
architecture:
- "It’s Python and installs nothing else. It works with projects in Python, JavaScript, TypeScript, Rust and Go."
- "It tells the agents where to get to and lets them decide how. What can’t be left to an AI’s judgment, like whether a test passed or an approval still counts, is decided by the program."
verified:
- "By December 9, 2026, I had finished 116 changes with REIN in six PROXIMA repositories. Along the way it kept 1,571 checks, the ones that passed and the ones that failed."
- "I also asked for the same thing, “add support for euros”, in three sample projects. In the first, it only took switching on an option. In the second it didn’t let it through, because the accounting only stored dollars. In the third it said it was missing information."
limits:
- "I still can’t show that it’s always better than working without REIN. On a small change, an agent alone gets there too."
- "The reviewer can be wrong too."
- "It detects an agent going out of bounds when the task ends, but doesn’t prevent it while it works."
- "To use several agents at once you need Orca."
---

## How to install it

In Claude Code, add it from the plugin marketplace. The terminal program installs with `brew install luisfarfan/tools/rein` or `uv tool install rein-agentic-kit`.
