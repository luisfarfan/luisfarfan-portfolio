---
lang: en
title: AEGIS
order: 20
area: agents
status: open-source
group: project
category: "Engineering with agents"
tagline: "Brings your keys together and lets your AI agents use them without seeing them."
description: "AEGIS finds the keys scattered across your projects, stores them encrypted on your computer and lets your AI agents use them without showing them."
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
- "I had a huge number of <code>.env</code> files, keys and passwords scattered across my projects, with no place to see them together."
- "And my agents couldn't get to them. They could write the code to connect to a service, but not use it. I needed to give them access without handing over the keys, so I made AEGIS."
problem:
- "An agent without the key gets stuck halfway through the job. The easy way out is to paste it into the chat or let the agent open the <code>.env</code>. But then it is written in the conversation and you no longer control where it goes."
- "A password manager doesn't solve it either: it protects the key until someone asks for it, then hands it over."
solution:
- "First, AEGIS searches the folders you point it to and shows which keys you have, where they are and which are duplicated or unprotected."
- "After that, the agent no longer asks for the key, it asks for the action: “look up today's payments in this service”. AEGIS checks whether that is allowed, adds the key, makes the call and returns only the answer. If the key shows up there, it is removed."
capabilities:
- name: "Finds your keys"
  text: "Reads <code>.env</code> files, Docker Compose, GitHub Actions, Terraform and more. It records names and places, not values."
- name: "Points out problems"
  text: "The same key under different names, references that lead nowhere and passwords in plain sight."
- name: "Stores them encrypted"
  text: "On your computer. Importing them doesn't change your original files."
- name: "Asks for your permission"
  text: "Everything is blocked until you allow it. You can approve a single action and withdraw access at any time."
- name: "Keeps a record"
  text: "Every call is written to a history that shows if someone tampers with it."
- name: "Has a desktop app"
  text: "AEGIS Studio shows your keys, who uses them and what each agent asked for."
diagrams:
- id: aegis-gateway
  title: "How to use a key without seeing it"
  text: "The agent talks to AEGIS, not to the service. None of the tools it is given can read a key."
architecture:
- name: "Everything stays on your machine"
  text: "There is no AEGIS account or server. It also reads configuration from AWS, GitHub and Cloudflare, without writing keys to them."
- name: "It doesn't rely on the agent behaving"
  text: "The agent can't grant itself permission, approve its own request or choose the address a key is sent to."
- name: "Two levels of protection"
  text: "In the simple mode, an agent with a terminal could reach AEGIS's files. In the strict mode it runs as another user and the operating system stops it."
verified:
- name: "Looking for leaks"
  text: "For version 2.3.0 I planted 626 fake keys and searched for them in logs, backups and conversations. None turned up."
- name: "You barely notice it"
  text: "In the version 1.1.0 measurements it added about a millisecond to each call."
limits:
- "<strong>No outside company has audited its security.</strong> Until that happens, it shouldn't be the only protection for critical keys."
- "If a service returns the key in an altered form, AEGIS might not recognize it and wouldn't remove it."
- "The strict mode is proven on Linux. On Mac it is still pending."
- "Connections to AWS, GitHub and the like were tested with simulators, not real accounts."
---
