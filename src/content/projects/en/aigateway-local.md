---
lang: en
title: aigateway-local
order: 90
area: lab
status: experimental
group: lab
category: "Local AI"
tagline: "Makes the AI models running on your computer wait their turn."
description: "Ask your computer for audio, an image and some text at once and it gets really slow or crashes. With aigateway-local each thing waits its turn."
stack: [Python, FastAPI, PostgreSQL, Redis]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/aigateway-local" }
facts:
- { label: API, value: "OpenAI-compatible" }
problem:
- "When you run several AI models on your own machine, they all want the same video memory. Transcribe audio while you generate an image and everything slows down or crashes."
solution:
- "Your programs send it the jobs and aigateway-local queues them by priority. You can tell it to make only one image at a time, for example. Meanwhile you see the progress and pick up the result when it's ready."
- "If you change models, you only change it here."
architecture:
- "It's compatible with the OpenAI API, so a program written for OpenAI can use it with few changes."
- "The files it generates are kept so you can pick them up later."
limits:
- "It's an experiment, and you have to install and maintain it yourself."
- "The repository has no license yet."
---
