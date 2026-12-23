---
lang: en
title: AEGIS
order: 20
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "So your AI agents can use your keys without ever seeing them."
description: "I had a pile of passwords and keys scattered across my projects, and my agents couldn't use them. AEGIS gathers them, keeps them encrypted on your computer and makes the call for the agent."
stack: [Rust, GPUI, PRISM UI, MCP, age]
cover: aegis-overview
media: [aegis-secrets, aegis-graph, aegis-agents, aegis-audit]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/aegis" }
- { name: "Threat model", url: "https://github.com/luisfarfan/aegis/blob/main/THREAT_MODEL.md" }
facts:
- { label: Version, value: "2.3.0" }
- { label: License, value: "Apache-2.0" }
- { label: Platforms, value: "macOS · Linux" }
- { label: External audit, value: "Not yet" }
origin:
- "I had loads of <code>.env</code> files, keys and passwords all over the place, and nowhere to see them together."
- "On top of that, my agents couldn't use them. They would write the code to connect to a service and get stuck there, because they didn't have the key. And if you paste it into the chat, it stays written in the conversation and you no longer know where it ends up. So I made AEGIS."
solution:
- "First you tell it which folders to search, and it shows you which keys you have, where they are and which ones are repeated."
- "Then, when an agent needs something, it asks AEGIS. For example: “look up today's payments”. AEGIS checks that you gave permission, adds the key, makes the call and passes on the answer. If the key is in the answer, it gets removed first."
capabilities:
- "It searches <code>.env</code> files, Docker Compose, GitHub Actions, Terraform and more."
- "It tells you which project uses each key, which ones are the same under another name and which no longer lead anywhere."
- "You can start your project with <code>aegis run</code> and it gets its keys without a <code>.env</code> on disk. It doesn't touch your original files."
- "Everything starts out blocked. You decide what each agent can do and for how long. If it needs something else, it asks you and you approve only that operation."
- "Every call is written down, and if someone changes that history, it shows."
- "It makes encrypted backups and can move the keys you choose to another of your computers."
- "It has a desktop app to see your keys and what each agent asked for."
diagrams:
- id: aegis-gateway
  title: "How the agent uses a key"
  text: "The agent only talks to AEGIS, and AEGIS has no function for showing it a key."
architecture:
- "Everything stays on your computer. There is no account to create and no AEGIS server."
- "It can read configuration from AWS, GitHub and Cloudflare, but it doesn't write keys there."
- "There are two modes. In the simple one, an agent with terminal access could reach AEGIS's files. In the strict one, AEGIS runs as another user and the operating system won't let the agent in."
verified:
- "For version 2.3.0 I planted 626 fake keys and then looked for them in logs, backups and conversations. None leaked."
- "When I measured version 1.1.0, it added about a millisecond to each call."
limits:
- "<strong>No outside company has audited its security.</strong> If you have very sensitive keys, don't use it as your only protection."
- "If a service returns the key changed in some way, AEGIS may not recognize it or remove it."
- "The strict mode is proven on Linux. On Mac it's still missing."
- "I tested AWS, GitHub and the others with simulators, not with real accounts yet."
---
