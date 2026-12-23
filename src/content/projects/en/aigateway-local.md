---
lang: en
title: aigateway-local
order: 90
area: lab
status: experimental
group: lab
category: "Local AI"
tagline: "A single door to every AI model my projects use."
description: "It’s like my own OpenRouter, installed on my machine. My programs ask it for text, images, voice or transcriptions, and aigateway-local decides which model answers and when."
stack: [Python, FastAPI, PostgreSQL, Redis]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/aigateway-local" }
facts:
- { label: API, value: "OpenAI-compatible" }
problem:
- "Each project ended up connected to a different model on its own. If one ran out of quota, that program stopped working, and there was nowhere to see how much each project was spending."
- "Models running on your own machine have another problem: they all want the same video memory. Transcribe audio while you generate an image and everything slows down or crashes."
solution:
- "Programs connect only to aigateway-local. They can ask for an exact model or say what they need, something fast, cheap or smarter, and it picks one. If that model ran out of quota or doesn’t answer, it tries the next one and tells you it switched."
- "Heavy jobs go into a queue with priorities. You can tell it to make only one image at a time, for example. Meanwhile you see the progress and pick up the result when it’s ready."
capabilities:
- "It records how much each project spent and on which model."
- "If there is no option left in the cloud, it can go on with a model on your computer."
- "If a provider starts failing, it lets it rest for a while and then tries it again."
- "It edits photos too, for example to place a product in a different setting."
architecture:
- "It’s compatible with the OpenAI API, so a program written for OpenAI can use it with few changes."
- "Adding another AI engine takes one piece of code, and the programs already using it don’t notice."
- "The files it generates are kept so you can pick them up later."
limits:
- "It's an experiment, and you have to install and maintain it yourself."
- "The repository has no license yet."
---
