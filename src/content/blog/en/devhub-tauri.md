---
lang: "en"
title: "A project can mean more than one folder"
description: "How myDevDock separates finding repositories from deciding which ones belong together, with a monorepo and Raycast example."
date: "2026-04-22"
tags: ["engineering", "developer-tools"]
archive: true
repositories: [{"name": "myDevDock", "url": "https://github.com/luisfarfan/my-dev-dock"}]
media: ["my-dev-dock"]
series: open-source
projects: [my-dev-dock]
---

If I’m changing an API and its frontend, I want to come back tomorrow and open the backend, frontend, and docs together. That group is the work for me. In [myDevDock](/en/projects/my-dev-dock/), I made it a saved set of folders that one action can open in the editor.

## <span id="discovery-and-opening-are-separate-tasks"></span>Finding folders is a different job from opening them

Imagine a parent folder containing `store-web/`, `sales-api/`, and `tooling/`, a monorepo marked by `pnpm-workspace.yaml`. The scanner recognizes the monorepo root and avoids filling the list with each package. I can then save a group with the first two folders. A rescan may find a new `docs/` repo. The group still opens the two folders I picked.

## <span id="the-group-as-a-local-command"></span>Launching the same group from Raycast

The Tauri and React desktop app can open those paths in the chosen editor. It can also generate a Raycast Script Command for the same group. I make the decision about what belongs together once, then launch it from whichever interface I’m already using.

The [README shows both workflows](https://github.com/luisfarfan/my-dev-dock#in-practice). The repo is archived. The design distinction still holds up: discovery can change every time you scan, while a group represents a deliberate choice.
