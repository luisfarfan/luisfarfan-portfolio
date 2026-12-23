---
lang: en
title: "Did the test fail, or did it never run?"
description: "A test that fails is not the same as one that never ran. A short tutorial on telling them apart, with examples you can run."
date: "2026-11-28"
tags: [engineering, developer-tools, ai]
format: tutorial
series: agentic-engineering
projects: [rein]
repositories: [{name: "REIN on GitHub", url: "https://github.com/luisfarfan/rein-agentic-kit"}]
---

A failed assertion tells you something about the code. A missing executable tells you something about the environment. If those two outcomes get merged into “tests failed,” the person reviewing an agent’s change may start rewriting an implementation that has never been tested. In [REIN](/en/projects/rein/), I keep the outcomes separate before reporting them.

## Run the repository’s checks

This example pins a public revision and runs the tests for its verification module. It uses Python’s `unittest`.

```sh
git clone https://github.com/luisfarfan/rein-agentic-kit.git
cd rein-agentic-kit
git checkout 1406c03bab627ff7a5ba8e07dc64c144048189ae
python3 -m unittest tests.test_verify_commands -v
```

The [verifier at this revision](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/plugins/rein/lib/verify.py) treats exit codes 126 and 127 as commands that couldn’t be invoked. A timeout gets its own outcome. For a process that starts and exits, the output can tell you more than the number alone.

## Read the signals from the command

```mermaid
flowchart LR
  accTitle: Signals collected during command verification
  accDescr: The runner reports whether the command started, whether it completed, and what failure evidence it produced.
  A["Configured command"] --> B["Runner"]
  B --> C["Exit code"]
  B --> D["First lines of output"]
  B --> E["Timeout"]
  C --> F["Verification outcome"]
  D --> F
  E --> F
```

Imagine running `npm run` with a script name that’s missing from the project. npm starts and returns an error, but the test runner never gets a turn. REIN looks for known wrapper output such as `missing script:`. That catches this particular failure mode. Other wrappers can word it differently, which leaves some cases where the output still needs a human to interpret it.

## What each command establishes

Use `rein verify` to check whether the project’s commands can run. Use `rein gate` for the outcome of the checks on a change. The [README for the pinned revision](https://github.com/luisfarfan/rein-agentic-kit/blob/1406c03bab627ff7a5ba8e07dc64c144048189ae/README.md) documents 0 for a pass, 1 for a failure, and 126 when the result can’t be verified.

When a handoff says “tests failed,” start with the command and its output. That can tell you whether to investigate the test, fix setup, or give a process that ran out of time another run.
