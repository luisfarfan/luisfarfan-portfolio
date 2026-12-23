---
lang: en
title: Rumia
order: 80
area: lab
status: experimental
group: lab
category: "Personal knowledge"
tagline: "For finding all those things you save on social media and never look at again."
description: "Rumia is a personal memory. You send it links, videos, images or voice notes on Telegram, it pulls out what they say and lets you search for them later in your own words."
stack: [Python, Next.js, PostgreSQL, Whisper]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/rumia" }
facts:
- { label: Input, value: "A Telegram bot" }
origin:
- "I would see something good on TikTok, Instagram or another network and send it to my own WhatsApp to watch another day. That other day never came."
- "The links kept piling up until I no longer remembered them. Rumia was born to organize everything I saved and forgot to watch."
problem:
- "Saving is easy. Going back is hard. Weeks later you remember the idea but not where you saw it, and your chat holds a hundred links that don't say what is inside."
solution:
- "Rumia reads the content for you. From a video it transcribes the audio and the text on screen, and from an article it takes the clean text. Later you can search for “that recipe with avocado” and find it even if the title never says so."
- "Each result keeps the original link. An AI writes the summary, so check the source before quoting it."
architecture:
- name: "A treatment for each kind of link"
  text: "For YouTube, TikTok and Vimeo it processes the video. For Instagram, X and Threads it can only read the preview. It never asks you to log in."
- name: "Searches by meaning"
  text: "It compares ideas rather than exact words, in Spanish and English."
limits:
- "Using it means installing and configuring several services."
- "It stores PDFs but can't read them yet. Reddit doesn't work."
---
