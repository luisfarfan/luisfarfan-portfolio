---
lang: en
title: MOTIVE
order: 10
status: experimental
group: project
featured: false
category: "Recording and streaming"
description: "An open-source streaming and recording studio for Apple Silicon, with one local engine for the editor, terminal, and AI agents."
stack:
- Rust
- GPUI
- libobs
- MCP
architecture:
- name: "Capture and outputs"
  text: "libobs handles audiovisual capture and composition. Recording and streaming have separate output controls."
- name: "Native editor"
  text: "GPUI brings together the canvas, scenes, layers, and audio mixer."
- name: "Shared Rust engine"
  text: "The desktop interface, CLI, and MCP work on the same running session and use the same editing rules."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/motive
cover: motive
layout: split
---

## <span id="one-production-three-ways-to-control-it"></span>One production, three ways to run it

I’m building MOTIVE as a native studio for live production on Apple Silicon. It puts scene composition, audio mixing, recording, and streaming in one local app. The same session is available from the command line and to an agent over MCP, so automating part of a show uses the production already open on screen.

A camera or a window can be a source in more than one scene. Each scene places that source in its own layer, with its own position, size, and order. That makes it possible to lay out a vertical show and a widescreen recording around the same source.

## <span id="the-challenge-of-editing-during-a-stream"></span>Live changes are a reliability problem

If an agent sends a command after the operator has already edited the scene, the command may be working from an older revision. The engine checks the revision before applying the change. Recording and streaming are separate outputs, too. I can stop one without stopping the other. Rust owns the shared state, libobs handles the audiovisual work, and GPUI puts those controls on screen.

## What you can try

The developer preview supports composing scenes, capture, audio mixing, recording, and local loopback streaming. The [public repository](https://github.com/luisfarfan/motive) documents test sessions and the scenarios that still need more work. A packaged release and broader capture reliability are still in development.
