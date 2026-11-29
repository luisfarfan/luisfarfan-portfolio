---
lang: "en"
title: "Read the repository before asking the model"
description: "What CodeReborn learns from a local stack scan, and which questions still need someone to trace how the system works."
date: "2026-04-20"
tags: ["engineering", "ai", "architecture"]
archive: true
repositories: [{"name": "CodeReborn Engine", "url": "https://github.com/luisfarfan/codereborn-engine"}]
series: deep-dives
---

If a repository declares React in `package.json`, I can find it without asking a model to read the whole tree. Finding a dependency and explaining its role in the system are two separate tasks. CodeReborn Engine started with the first.

## <span id="separating-detection-from-interpretation"></span>Separate detection from interpretation

```mermaid
flowchart TD
  accTitle: Repository inspection before model analysis
  accDescr: The revision goes through local inspection. The resulting evidence narrows the questions for the model.
  A[Revision] --> B[Local scan]
  B --> C[Evidence]
  C --> D[Model query]
```

The detector wraps `@specfy/stack-analyser` to find languages and frameworks. The Python engine normalizes the result, estimates the project’s scope, and saves a report in PostgreSQL. The report gives you something concrete to compare with the files that produced it.

Suppose the scanner finds React and FastAPI in a monorepo. That tells me where to start. It doesn’t establish that the React app calls that API. I’d look at the entry points, client calls, and tests around the contract before drawing that connection.

## <span id="status"></span>Where the work stopped

The [archived repository](https://github.com/luisfarfan/codereborn-engine#-pipeline-status) contains the working detector. System mapping and debt analysis were planned as later stages. The part I’d carry into another tool is the order of operations. A cheap, repeatable scan gives the deeper investigation a place to begin.
