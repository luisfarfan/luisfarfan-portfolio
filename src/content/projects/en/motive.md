---
lang: en
title: MOTIVE
order: 50
area: creation
status: experimental
group: project
category: "Live production"
tagline: "A live streaming studio that is easy to run, and made for your AI agent to use too."
description: "MOTIVE is a Mac app for recording and live streaming. It brings scenes, audio, graphics and chat into one studio, and you can run it yourself or ask your AI agent to."
stack: [Rust, GPUI, GPUI Kit, libobs, VideoToolbox]
cover: motive-studio
media: [motive-program, motive-layouts]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/motive" }
- { name: "Verification history", url: "https://github.com/luisfarfan/motive/blob/main/docs/verification-history.md" }
facts:
- { label: Stage, value: "Developer preview" }
- { label: License, value: "GPL-3.0 or later" }
- { label: Platform, value: "macOS · Apple silicon" }
- { label: Video engine, value: "OBS Studio 33.0.1" }
origin:
- "I wanted to stream, and I found OBS very complicated to run. It also isn't designed to be controlled by an AI agent, which is how I work every day."
- "That is how MOTIVE started: a studio an agent can run just as I do. And I wanted it to do more. Chat from TikTok, YouTube and other platforms should arrive in the same app, and anyone should be able to create their own designs and share them."
problem:
- "To stream you need one program for the video, another to gather the chats and another for the alerts. You have to learn to set up each one and get them to work together."
- "And once you're live, you talk, switch scenes, watch the audio and read the comments all at once. An agent could help, but those programs aren't made for one."
solution:
- "MOTIVE puts it all in one app: you build your scenes, see what the audience writes and create your own alerts and titles."
- "In MOTIVE, you and the agent run the same production. Ask it to “switch to the interview scene” and you see the change in your window right away. It sees what you do, too."
- "The agent can't read your stream key. Going live to the outside always takes your confirmation in the app."
capabilities:
- name: "Build scenes"
  text: "Combine a window, your screen, the camera, text and images. Drag and arrange everything on the canvas."
- name: "Receive the chat"
  text: "Messages, follows, likes and gifts from TikTok reach the studio and can trigger an alert. Twitch and YouTube come next."
- name: "Create your designs"
  text: "Make your own titles, alerts and countdowns, and save them in a package to share."
- name: "Mix the audio"
  text: "Microphone and app sound kept separate, each with its own volume and meter."
- name: "Horizontal or vertical"
  text: "Each format has its own layout, up to 1080p and 60 frames per second."
- name: "Record and stream together"
  text: "Stop the stream and the recording carries on."
diagrams:
- id: "motive-live"
  title: "The audience enters the studio"
  text: "What happens in the chat reaches MOTIVE. You read it right there, it can trigger an on-screen alert, and your agent sees it too."
- id: "motive-engine"
  title: "Three ways to control it, one studio"
  text: "The app, the terminal and the agent change the same production. There are no separate versions to fall out of sync."
architecture:
- name: "OBS's engine inside"
  text: "Capture and mixing use libobs, the engine behind OBS Studio, which has years of use behind it. My part is the app and the controls on top."
- name: "Native to the Mac"
  text: "The interface is written in Rust, with no web page inside."
- name: "If something fails, it tells you"
  text: "When a microphone or camera disconnects, MOTIVE warns you and waits for your decision. It restarts nothing on its own."
verified:
- name: "An hour without cuts"
  text: "On November 20, 2026 I tested recording and streaming together for an hour, with a windowed game. Both files came out complete."
- name: "What is left to solve"
  text: "Sometimes the picture of a captured window freezes when you switch to another app. That is why there is no beta yet."
limits:
- "It is experimental: you have to compile it from source. I don't recommend it yet for a stream that matters."
- "Chat works with TikTok, unofficially, and that add-on isn't public yet. The Twitch connection is built, but I haven't tried it on a real channel. YouTube is still to be done."
- "Designs can already be packaged, but they can't be installed from the app yet."
- "It only works on Macs with Apple silicon."
---
