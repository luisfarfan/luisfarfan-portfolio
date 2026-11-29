---
lang: en
title: aigateway-local
order: 70
status: experimental
group: lab
category: "Local AI tooling"
description: "An experiment in sending text, audio, image, and video jobs to local models without everything competing for the GPU at once."
stack: [Python, FastAPI, Redis]
architecture:
- name: "One API for several job types"
  text: "FastAPI accepts text, audio, image, and video jobs through one interface."
- name: "Queuing and concurrency"
  text: "Jobs have priorities, and each modality can limit how many run at once."
- name: "Progress and artifacts"
  text: "Clients can subscribe to progress and retrieve generated files when a job finishes."
links:
- name: GitHub
  url: https://github.com/luisfarfan/aigateway-local
layout: essay
---

## One API, finite hardware

On a local machine, a transcription, an image generation job, and a language model can all want the same memory. I’m exploring what a shared API looks like when it has to decide when each job runs. Clients can submit a job and follow its progress without holding the request open until the model finishes.

A queue handles priorities and concurrency by modality. Model providers sit behind a shared interface, which keeps the choice of engine on the service side instead of in every caller. The [public repository](https://github.com/luisfarfan/aigateway-local) describes the architecture and how to run the experiment yourself.
