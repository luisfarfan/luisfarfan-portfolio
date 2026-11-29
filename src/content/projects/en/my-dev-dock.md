---
lang: en
title: myDevDock
order: 50
status: archived
group: project
featured: false
category: "Developer tools"
description: "A desktop app for finding local repositories, checking their Git status, and opening the ones you work on together."
stack:
- Tauri
- Rust
- React
- Raycast
architecture:
- name: "Local discovery"
  text: "The scanner identifies repos and treats a recognized monorepo root as one project."
- name: "Desktop app"
  text: "Tauri connects a Rust scanner to a React interface with branches, changes, and stack hints."
- name: "Groups and Raycast"
  text: "A group saves selected paths and opens them through the app or a generated Raycast command."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/my-dev-dock
cover: my-dev-dock
layout: split
---

## <span id="returning-to-the-same-context"></span><span id="local-discovery-and-repeatable-commands"></span>Pick up where you left off

A task can take you from the API to the frontend and straight into the docs. I built myDevDock to open that set of folders in one go and see which branch I’m on or where I still have local changes.

The Rust scanner walks a folder of your choice. When it recognizes a monorepo, it registers the root as one project. Groups are stored separately, so rescanning leaves your chosen set intact. You can open a group from the Tauri app or generate a Raycast command. The [post on groups](/en/writing/devhub-tauri/) shows how that split works in practice.

Published versions are still available from the [archived repository](https://github.com/luisfarfan/my-dev-dock/releases). Version 1.3 added a terminal to the workspace.
