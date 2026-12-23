---
lang: en
title: PROXIMA
order: 0
area: commerce
status: launch
group: project
featured: true
category: "Software for businesses"
tagline: "So a shop in Peru can sell at the counter and online with one system."
description: "The sales systems I know have thousands of options nobody understands. In PROXIMA you paste your product list, it suggests photos and specs, you check them and publish your online store."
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
- "I've seen several sales systems and almost all of them are hard to understand. They have thousands of options, you need someone to train you and, in the end, the business only uses them to sell and to send receipts to SUNAT, Peru's tax authority."
- "I wanted PROXIMA to be like a friend who helps you with the business. You open it, you use it, and you don't have to call anyone to explain it. And you end up with a good online store too, as if you had paid thousands of dollars for it."
solution:
- "You start by pasting your product list, even if all you have is names. PROXIMA finds a photo and specs for each one and you check them before publishing."
- "After that, whatever you sell in the shop also comes off the website's stock, and the receipt comes from that same sale. If you can't find something, type it in your own words and it takes you to the screen."
capabilities:
- "Your store lives at <code>yourbusiness.proxima.pe</code> or on your own domain."
- "The register installs on Windows or Mac and keeps charging when the internet goes down."
- "It files receipts, invoices and delivery notes with SUNAT."
- "From your own WhatsApp you can see what you sold, which orders you have and how much stock is left. You can add stock too."
- "You can run several warehouses, and every order lands in one inbox."
- "When you log in you see today's sales, what still needs attention and what to restock."
diagrams:
- id: proxima-platform
  title: "The website, register and WhatsApp share the same stock"
  text: "Sell something in the shop and the website already knows. There is nothing to update anywhere else."
- id: proxima-offline
  title: "What happens when the internet goes down"
  text: "The sale is saved on the computer and you can give the customer a slip. When the connection is back, the sale is sent on its own, and that is when the receipt is issued."
architecture:
- "It's built with FastAPI and PostgreSQL. The website, register and WhatsApp go through the same backend, so when I change a rule it changes for all three."
- "Every business uses the same platform but only sees its own data."
- "AI fills in the product specs and understands your questions. The numbers come from your recorded sales, and on WhatsApp nothing moves until you tap “Confirm”."
verified:
- "Sign-up is open at <a href=\"https://proxima.pe/\">proxima.pe</a>. There is a free plan and one for S/ 69 a month, and we take no commission on sales."
- "To see what a store looks like, go to <a href=\"https://celulares.proxima.pe/\">celulares.proxima.pe</a>. It's an example and its orders are test orders."
limits:
- "It's only for Peru for now."
- "We are still working on the mobile app."
- "Cómputo Andino, the business in the screenshots, doesn't exist. We use it as an example."
---

In [The last unit in stock](/en/writing/shared-inventory/) I show, with code, what happens when two people want the last item at once.
