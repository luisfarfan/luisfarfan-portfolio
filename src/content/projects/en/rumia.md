---
lang: en
title: Rumia
order: 60
status: experimental
group: lab
featured: false
category: "Personal knowledge tools"
description: "A personal knowledge base for finding ideas you saved in links, videos, images, and voice notes."
stack:
- Python
- Next.js
- PostgreSQL
architecture:
- name: "Format-aware ingestion"
  text: "Articles provide text. For accessible videos, Rumia combines transcription with a reading of selected frames."
- name: "Search with a source"
  text: "Extracted material becomes searchable. Entries retain the original link so you can check the source."
media: []
links:
- name: GitHub
  url: https://github.com/luisfarfan/rumia
layout: essay
---

## <span id="finding-what-you-saved"></span><span id="keeping-the-connection-to-the-source"></span>Saving a link is the easy part

Rumia is an experiment in finding an idea when all you remember is a fragment. It might have been in an article, something someone said in a video, or a line of text on an image. You send the material through Telegram, and Rumia makes an entry you can look up on the web.

What comes back depends on the source. An article can yield its text. An accessible video can yield a transcript and selected frames. For some networks, the preview image and accompanying text are all that’s available. Keeping the original link lets you check whether the generated entry did the source justice.

The [prototype is public](https://github.com/luisfarfan/rumia#límites-conocidos) and needs several services to run. PDFs are stored as files and text extraction for them is still out of scope. The generated entries can add context of their own, so the source is the place to check before quoting them.
