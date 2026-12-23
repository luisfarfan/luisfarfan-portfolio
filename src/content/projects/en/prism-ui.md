---
lang: en
title: PRISM UI
order: 30
area: agents
status: open-source
group: project
category: "Design systems"
tagline: "Components for building Rust desktop apps that look like real Mac apps."
description: "PRISM UI is a component library for desktop applications in Rust: buttons, tables, menus, sidebars. On a Mac it uses the system's own glass effect, Liquid Glass, instead of imitating it."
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
- "I'm building several desktop apps in Rust. They all need buttons, tables, menus and sidebars, and I didn't want to design the same thing over and over, or have each app look like it came from a different person."
- "That is what PRISM UI is for: one base for all my apps. Whatever I improve there helps the rest."
problem:
- "The usual way to make a desktop app is to put a web page inside a window. It works, but it uses a lot of memory. The alternative is a native app in Rust, and there almost all the design is up to you."
- "In 2025 Apple changed how the Mac looks with Liquid Glass, a glass that bends whatever is behind it. Imitating it with a simple blur shows."
solution:
- "PRISM UI comes with the components already designed and asks macOS for the glass directly. If the system doesn't have it, or the person turned on “Reduce transparency”, it picks the best alternative and tells you which one it used."
- "It includes four complete visual styles. You can switch between them while the app is open, without losing what you were doing."
capabilities:
- name: "Real glass"
  text: "Sidebars, menus and floating windows use the system's material."
- name: "Four styles"
  text: "Liquid Glass, Material Expressive, Professional and Minimal, in light and dark."
- name: "Your brand color"
  text: "From one color it generates the whole palette and checks that text stays readable."
- name: "Accessible"
  text: "Works from the keyboard and follows the system's contrast, motion and transparency settings."
- name: "Components for serious apps"
  text: "Tables, trees, forms, terminals, logs and code views."
- name: "Checks itself"
  text: "A tool draws each screen and warns about cut-off text, overlapping buttons or low contrast."
diagrams:
- id: prism-materials
  title: "How it chooses the material"
  text: "You ask for “glass for this bar”. PRISM UI looks at the system version, accessibility and where the bar goes, and picks the best material available."
architecture:
- name: "No tricks with the system"
  text: "It only uses public macOS features and doesn't modify the libraries it is built on."
- name: "On a base that already exists"
  text: "The behavior of fields and tables comes from GPUI Kit. PRISM UI adds the design, materials and motion."
- name: "It says what it costs"
  text: "The most advanced glass uses more processor and memory. The measurements are published, including the ones that went badly."
verified:
- name: "Smooth"
  text: "In testing it held close to 120 frames per second, except while resizing the window."
- name: "Already in use"
  text: "The desktop apps for <a href=\"/en/projects/forjen/\">FORJEN</a> and <a href=\"/en/projects/aegis/\">AEGIS</a> are made with PRISM UI."
limits:
- "It hasn't reached version 1.0."
- "Its look is proven only on Macs with Apple silicon. It compiles on Windows and Linux, but I haven't validated how it looks there."
- "The measurements come from a single computer."
---
