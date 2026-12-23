---
lang: en
title: PRISM UI
order: 30
area: agents
status: open-source
group: project
category: "Design systems"
tagline: "Buttons, tables and menus for making Mac apps in Rust."
description: "I'm making several desktop apps in Rust and didn't want to design the same things in each one. PRISM UI is what they share, with the same glass effect the Mac has."
stack: [Rust, GPUI, GPUI Kit, AppKit]
cover: prism-hero
media: [prism-refraction, prism-languages, prism-workspace, prism-palette, prism-material, prism-minimal]
links:
- { name: GitHub, url: "https://github.com/luisfarfan/prism-ui" }
- { name: crates.io, url: "https://crates.io/crates/prism-ui" }
facts:
- { label: Version, value: "0.4.0" }
- { label: License, value: "MIT or Apache-2.0" }
- { label: Platform, value: "macOS 26 or later" }
origin:
- "I have several apps in Rust and they all need buttons, tables, menus and sidebars. I didn't want to make them again for each one, or have every app look like a different person made it."
- "So I put them in one place. If I improve something there, all of them get it."
solution:
- "The components come already designed, and the glass is requested straight from macOS. It's the real Liquid Glass, the one that bends what's behind it. When it's imitated with a blur, you can tell."
- "If your Mac doesn't have it, or you turned on “Reduce transparency”, it uses something else and tells you what."
capabilities:
- "It comes with four styles: Liquid Glass, Material Expressive, Professional and Minimal. You can switch between them with the app open."
- "Give it your brand color and it works out the whole palette, keeping text readable."
- "It works from the keyboard and follows the Mac's accessibility settings."
- "It has tables, trees, forms, terminals and code views."
- "It includes a tool that draws each screen and warns about cut-off text or overlapping buttons."
diagrams:
- id: prism-materials
  title: "How it picks the glass"
  text: "You tell it “I want glass on this bar”. PRISM UI looks at your macOS version and your settings, and uses the best there is."
architecture:
- "It only uses public macOS features."
- "Fields and tables run on GPUI Kit. The design, glass and animations come from PRISM UI."
- "The fanciest glass uses more processor and memory. I published the measurements, including the ones that went badly."
verified:
- "The desktop apps for <a href=\"/en/projects/forjen/\">FORJEN</a> and <a href=\"/en/projects/aegis/\">AEGIS</a> are already made with PRISM UI."
- "In my tests it runs close to 120 frames per second, except when you resize the window."
limits:
- "It hasn't reached version 1.0."
- "I've only seen it work well on Macs with Apple silicon. It compiles on Windows and Linux, but I haven't checked how it looks."
- "I measured everything on a single computer."
---
