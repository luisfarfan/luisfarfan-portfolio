---
lang: en
title: MOTIVE
order: 50
area: creation
status: experimental
group: project
category: "Live production"
tagline: "A Mac app for recording and going live."
description: "I found OBS very complicated to run, and it isn't made for an AI agent to use. In MOTIVE you build your scenes, see the TikTok chat and can ask your agent to switch scenes."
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
- "OBS was very complicated to run. And I work with AI agents every day, so I wanted a program they could use too."
- "I also wanted the TikTok and YouTube chat in the same app, and for people to be able to create their own designs and share them. That's what I'm putting together with MOTIVE."
solution:
- "You and the agent run the same stream. You say “go to the interview” and watch the scene change on your screen. If you move something, it sees that too."
- "What it can't do is see your stream key or put you live on its own. You always confirm that."
capabilities:
- "You build scenes by dragging in your screen, a window, the camera, text or images."
- "You get TikTok messages, likes and gifts, and can use them to trigger an alert."
- "You can make your own titles, alerts and countdowns."
- "The microphone and each app's sound have their own volume."
- "It works for horizontal and vertical video, up to 1080p and 60 frames per second."
- "If you stop the stream, the recording carries on."
- "It can send the same video to several destinations at once, and if one drops, the others go on."
- "If a camera or a window is lost, it can switch by itself to a backup scene you chose."
diagrams:
- id: motive-live
  title: "What happens with the chat"
  text: "What people write reaches MOTIVE. You read it there, it can bring up an alert on screen, and your agent sees it too."
- id: motive-engine
  title: "How you control it"
  text: "You can use the app, the terminal or your agent. All three move the same thing."
architecture:
- "Inside it uses libobs, the same engine as OBS Studio, to capture and mix. I make the app and the controls."
- "The app is written in Rust. It isn't a web page inside a window."
- "If the microphone or camera disconnects, it tells you and waits for you to decide what to do."
verified:
- "On November 20, 2026 I recorded and streamed at the same time for an hour, with a game in a window. Both files came out complete."
- "What I still have to fix is that a window's picture sometimes freezes when you switch to another app. That's why the beta isn't out yet."
limits:
- "It's experimental and you have to compile it yourself. I wouldn't use it yet for a stream that matters."
- "Chat works with TikTok, but not officially, and that part isn't public yet. Twitch is connected, though I haven't tried it on a real channel. YouTube is missing."
- "I tested streaming to several destinations on my own machine. I haven't used it with real platforms yet."
- "Designs can already be packaged, but not installed from the app yet."
- "It only works on Macs with Apple silicon."
---
