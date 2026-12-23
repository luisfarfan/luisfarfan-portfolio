---
lang: en
title: myDevDock
order: 110
area: lab
status: archived
group: lab
category: "Developer tools"
tagline: "Opens every repository for a task with one click."
description: "A single task can need the backend, the website and the docs. In myDevDock you group them and open them together. I no longer develop it, but you can still download it."
stack: [Tauri, Rust, React, Raycast]
cover: my-dev-dock
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/my-dev-dock" }
facts:
- { label: Version, value: "v1.3.0" }
problem:
- "You leave a task half done and the next day you have to remember which folders they were, which branch each one was on and where you had unsaved changes."
solution:
- "myDevDock finds the repositories in a folder and lets you make groups. You open the whole group with one click or from Raycast, and see each one's branch and pending changes right there."
architecture:
- "If you have a monorepo, it recognizes the main project and doesn't fill the list with every package."
- "You can search for repositories again and your groups stay as you made them."
limits:
- "It's archived and I no longer add anything to it."
---

In [this note](/en/writing/devhub-tauri/) I explain why groups are stored separately.
