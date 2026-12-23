---
lang: en
title: Rumia
order: 80
area: lab
status: experimental
group: lab
category: "Personal knowledge"
tagline: "For finding all those things you save on social media and never watch."
description: "I'd see something good on TikTok or Instagram, send it to my own WhatsApp for another day and never watch it. You send it to Rumia on Telegram and search for it later in your own words."
stack: [Python, Next.js, PostgreSQL, Whisper]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/rumia" }
facts:
- { label: Input, value: "A Telegram bot" }
origin:
- "I'd see something good on TikTok, Instagram or wherever and send it to my own WhatsApp to watch another day. But I never did. The links piled up and after a while I didn't even remember what they were."
- "I made Rumia to organize everything I saved and forgot to watch."
solution:
- "You send it a link, a video, an image or a voice note on Telegram. From a video it gets what is said and what's written on screen. From an article, the text."
- "Later you search for something like “that recipe with avocado” and it comes up, even if the title doesn't say so. It always keeps the original link."
capabilities:
- "You can ask it a question and it answers from what you saved, telling you where it got it."
- "If you save news, an opinion or a tutorial, it checks on the web whether what it says is true."
- "It links what’s related. If two videos talk about the same tool, you see them connected."
- "When it couldn’t read something in full, it marks it and tells you why."
architecture:
- "It searches by meaning, so you don't have to remember the exact word. It works in Spanish and English."
- "For YouTube, TikTok and Vimeo it processes the video. For Instagram, X and Threads it only gets to read the preview. It never asks for your account."
- "An AI writes the summary and it can be wrong. If you're going to quote something, check the source."
limits:
- "To use it you have to install and set up several services."
- "It stores PDFs but can't read them yet. It doesn't work with Reddit."
---
