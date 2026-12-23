---
lang: en
title: myDevDock
order: 110
area: lab
status: archived
group: lab
category: "Developer tools"
tagline: "Open every repository a task needs with one click."
description: "myDevDock is a desktop app that finds your repositories, shows what state they are in and lets you group them to open together. I no longer develop it, but you can still download it."
stack: [Tauri, Rust, React, Raycast]
cover: my-dev-dock
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/my-dev-dock" }
facts:
- { label: Version, value: "v1.3.0" }
problem:
- "A single task can touch the backend, the website and the docs. The next day you have to remember which folders they were, which branch each one was on and where there were unsaved changes."
solution:
- "myDevDock scans a folder, finds every repository and lets you build groups. A whole group opens with one click or from Raycast, and you see each one's branch and pending changes along the way."
architecture:
- name: "Understands monorepos"
  text: "It recognizes the main project instead of listing each package as another repository."
- name: "Your groups are safe"
  text: "Scanning the folders again doesn't touch the groups you made."
limits:
- "The project is archived and gets no improvements."
---

In [this note](/en/writing/devhub-tauri/) I explain why groups are stored separately.
