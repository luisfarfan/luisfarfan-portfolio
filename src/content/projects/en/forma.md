---
lang: en
title: FORMA
order: 30
status: pre-alpha
group: project
featured: false
category: "Type design"
description: "An open-source font editor with a Rust core, built so a designer and an agent can work on the same typeface."
stack:
- Rust
- MCP
- OpenType
architecture:
- name: "Font document"
  text: "The model holds glyphs, curves, components, metrics, and edit history."
- name: "Shared operations"
  text: "The CLI and MCP use one engine. Revisions reveal whether a glyph changed between reading and writing it."
- name: "Font output"
  text: "The core validates geometry, renders specimens, and compiles TTF and WOFF2 files with fontc."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/forma
cover: forma
layout: essay
---

## <span id="from-outlines-to-a-font-file"></span>A letter has to work in a font

I’m building FORMA as an open-source type design tool. Drawing an O is the start. Its contours need to close, it needs space on either side, and it should feel right next to other letters. The specimen on this page comes from a small exercise: draw a handful of glyphs, fix their geometry, and export a TTF you can install.

The Rust engine owns the document. Through the command line or MCP, a client can edit outlines, adjust metrics, render a preview, and export the font. It edits against a particular revision, so the engine can identify a glyph that a person has changed in the meantime. Edits are attributed and reversible. Destructive operations ask for approval before they’re applied.

## <span id="starting-with-the-core"></span>Where the work stands

FORMA is in pre-alpha. The [repository](https://github.com/luisfarfan/forma#what-works-today) documents the core, CLI, and MCP tools, with TTF and WOFF2 output. Turning an image of an alphabet into a typeface is a current line of work. The full desktop editor and installers are on the roadmap.
