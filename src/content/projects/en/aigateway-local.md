---
lang: en
title: aigateway-local
order: 90
area: lab
status: experimental
group: lab
category: "Local AI"
tagline: "Lines up the AI jobs on your computer so they don't overload it."
description: "aigateway-local is a service for using AI models installed on your own machine. Your programs send it text, audio, image or video jobs, and it decides when each one runs."
stack: [Python, FastAPI, PostgreSQL, Redis]
media: []
links:
- { name: GitHub, url: "https://github.com/luisfarfan/aigateway-local" }
facts:
- { label: API, value: "OpenAI-compatible" }
problem:
- "Ask your computer to transcribe audio, generate an image and answer a question at the same time, and the three models fight over the same video memory. Everything slows down or crashes."
solution:
- "aigateway-local takes every job and queues it by priority. It can allow only one image at a time, for example. Your program isn't left waiting: it sees live progress and picks up the result when it is ready."
- "When you swap one model for another, you do it here once. Your programs don't notice."
architecture:
- name: "Compatible with OpenAI"
  text: "A program written for the OpenAI API can point at your machine with few changes."
- name: "Results are kept"
  text: "Generated files stay available to collect later."
limits:
- "It is an experiment you have to install and maintain yourself."
- "The repository doesn't declare a license yet."
---
