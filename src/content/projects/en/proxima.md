---
lang: en
title: PROXIMA
order: 0
area: commerce
status: launch
group: project
featured: true
category: "Software for businesses"
tagline: "A sales system that explains itself, with an online store made like the expensive ones."
description: "PROXIMA gives a Peruvian business its online store, register, inventory and electronic receipts in one system. It is designed to be used without training, and to do as much of the owner's work as it can."
stack: [FastAPI, PostgreSQL, Astro, TypeScript, Tauri]
cover: proxima-catalog
media: [proxima-pos, proxima-store, proxima-receipt, proxima-today, proxima-ask, proxima-whatsapp]
links:
- { name: proxima.pe, url: "https://proxima.pe/" }
- { name: "Example store", url: "https://celulares.proxima.pe/" }
facts:
- { label: Role, value: "Founder · engineering and product" }
- { label: For, value: "Businesses in Peru" }
- { label: Plans, value: "Free · Emprende S/ 69 per month" }
- { label: Register, value: "Windows and Mac" }
origin:
- "The sales systems I know are very hard to understand. They have thousands of options and depend on training and support. In the end, businesses use them to sell and to file receipts with SUNAT, Peru's tax authority, and hardly anything else."
- "I wanted the opposite: for PROXIMA to be like a friend who sorts things out for you. A business should be able to start on its own, without calling anyone to explain it, and the system should do the heavy lifting."
- "And it should also leave them with a well-made online store, as if they had paid thousands of dollars for it."
problem:
- "Picture a computer shop in a Lima shopping arcade. It takes orders over WhatsApp, charges at the counter, tracks stock in a spreadsheet and issues receipts in another program. Every sale is written down several times, by hand."
- "The online store is always left for later. A good one costs a lot, and it means loading hundreds of products one by one, with photos and descriptions."
solution:
- "The owner pastes a list of products, even if it is only names. PROXIMA suggests a photo and specifications for each one, and the owner reviews them before publishing the store."
- "From there everything is connected. When a keyboard sells in the shop, it stops being available online, and the receipt comes out of that same sale."
- "There are no menus to memorize. The owner writes what they need in their own words and PROXIMA takes them to the right screen. And “Today” shows what needs attention and what to restock."
capabilities:
- name: "Online store"
  text: "Ready to sell at <code>yourbusiness.proxima.pe</code> or on your own domain, with a design that suits the trade."
- name: "In-store register"
  text: "Installs on Windows or Mac and keeps taking payments when the internet goes down."
- name: "Electronic receipts and invoices"
  text: "Filed with SUNAT, Peru's tax authority, from the same sale. Delivery notes too."
- name: "The business from WhatsApp"
  text: "From a menu in their own WhatsApp, the owner checks sales, stock and orders, and can add stock too."
- name: "Inventory across warehouses"
  text: "Orders from the website, WhatsApp and the shop all land in one inbox."
- name: "A daily summary"
  text: "The “Today” screen shows what sold, what is pending and what to restock."
diagrams:
- id: proxima-platform
  title: "Everything goes to the same place"
  text: "The website, the register and WhatsApp don't keep their own copies of the stock. They read and write to one system, so the numbers match."
- id: proxima-offline
  title: "What happens when the internet drops"
  text: "The register saves the sale on the computer and can print a slip for the customer. When the connection returns, the sale is sent on its own and the receipt is issued."
architecture:
- name: "One backend for every channel"
  text: "Reserving a unit or closing an order is written once. When I change a rule, it changes on the website, at the register and on WhatsApp at the same time."
- name: "Each business's data, kept apart"
  text: "Every business uses the same platform, built with FastAPI and PostgreSQL, but each one sees only its own data."
- name: "AI suggests, the owner decides"
  text: "AI fills in product pages and understands questions. The figures come from recorded sales, and over WhatsApp nothing changes until the owner taps “Confirm”."
verified:
- name: "You can use it today"
  text: "Sign-up is open at <a href=\"https://proxima.pe/\">proxima.pe</a>. There is a free plan and one at S/ 69 a month, with no commission on sales."
- name: "You can browse a store"
  text: "<a href=\"https://celulares.proxima.pe/\">celulares.proxima.pe</a> is an example store with demo orders."
limits:
- "It is made only for Peru: soles, SUNAT and selling over WhatsApp."
- "The mobile app is still in development."
- "The screenshots show a fictional business, Cómputo Andino."
---

In [The last unit in stock](/en/writing/shared-inventory/) I show, with code, what happens when two people try to buy the last item at the same time.
