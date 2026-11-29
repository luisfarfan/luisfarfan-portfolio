---
lang: "en"
title: "What a second video render can reuse"
description: "How Auto-reel separates producing the script, audio, and captions from composing the MP4, and which work a retry can reuse."
date: "2026-04-26"
tags: ["architecture", "ai"]
archive: true
repositories: [{"name": "Auto-reel", "url": "https://github.com/luisfarfan/auto-reel"}]
series: deep-dives
---

Suppose a video is already scripted, narrated, and captioned. You try a template and the captions cover the code on screen. You want another render. In Auto-reel, an extension of [MoneyPrinterV2](https://github.com/FujiwaraChoki/MoneyPrinterV2), I split composition from the work that prepares those inputs.

## <span id="what-crosses-each-boundary"></span>What reaches the renderer

| Part | What it hands off |
| --- | --- |
| React dashboard | The job settings and a view of its progress. |
| FastAPI and background workers | The script, voice, images, and caption timing. |
| Remotion | The resulting MP4, composed from those inputs and a template. |

In the [published pipeline](https://github.com/luisfarfan/auto-reel#tech-video-pipeline), voice generation precedes word-level timing, which precedes rendering. A template change can reuse the audio and captions. A new read of the same script can change the pauses, so the timing needs to be generated again before the next render.

## <span id="what-the-repository-establishes"></span>What the experiment leaves open

Splitting services is the first step. An inexpensive retry also needs to know which files were saved, which script version they came from, and what has become stale. The repository shows the boundaries. Runtime and cost still depend on the models and machine you run it on.
