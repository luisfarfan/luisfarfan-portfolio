---
lang: en
title: REIN
order: 20
status: open-source
group: project
featured: false
category: "Engineering with agents"
description: "Open-source tools for planning, coordinating, and reviewing software changes made with coding agents."
stack:
- Python
- Claude Code
- Codex
- Orca
architecture:
- name: "Planning"
  text: "REIN’s guides help uncover existing behavior and give each task a check it can pass or fail."
- name: "Repeatable checks"
  text: "The CLI resolves project commands and records what happened, including whether a test could start."
- name: "Delegation"
  text: "Orca can coordinate dependent tasks, preserve run state, and bring unresolved decisions back to the owner."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/rein-agentic-kit
layout: essay
---

## <span id="an-engineering-decision-you-can-review"></span>What remains after the agent finishes

A coding agent can hand over a diff and say the task is done. I’m building REIN so a reviewer can follow the work from the original request to a check they can repeat. Take a request to add support for euros. That could be a configuration change, or it could reach all the way down to how amounts are stored.

REIN gives Claude Code and Codex a set of project workflows, with a CLI for finding and running checks and recording their output. Orca comes in when there’s work worth delegating and dependencies to manage. When a change calls for independent review, REIN ties the decision to the files that were reviewed. An edit after approval makes that approval stale.

## <span id="the-scope-of-the-change-determines-the-checks"></span>A case you can look up

The [public REIN evaluation](https://github.com/luisfarfan/rein-agentic-kit#one-request-three-different-engineering-decisions) ran the same EUR request against three fixtures. In one, support was already present behind configuration. In another, the ledger only knew about dollars. The third lacked the provider contract that would settle the question. The interesting result is how much the right next step depends on what the code already does.

The CLI and workflows are open source. To try a small piece without starting an agent, follow the [tutorial on tests that never ran](/en/writing/rein-verification-outcomes/).
