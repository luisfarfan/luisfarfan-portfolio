---
lang: en
title: PROXIMA
order: 0
status: launch
group: project
featured: true
category: "Commerce software"
description: "The platform I’m building to help businesses in Peru sell over WhatsApp, online, and at the counter, with one place to run the operation."
stack:
- FastAPI
- PostgreSQL
- Astro
- TypeScript
architecture:
- name: "Shared commerce records"
  text: "The storefront, WhatsApp, register, and admin use shared catalog, customer, order, and inventory records."
- name: "Multi-tenant backend"
  text: "FastAPI and PostgreSQL support multiple businesses on one platform. Each business works with its own data and permissions."
- name: "Purpose-built clients"
  text: "The storefront uses Astro, the desktop register uses Tauri, and the mobile app is built with Flutter. Shared infrastructure runs on AWS."
- name: "Invoicing and AI"
  text: "Electronic invoicing starts from the order. Catalog assistance and WhatsApp tools use the business’s own records."
media: []
links:
- name: proxima.pe
  url: https://proxima.pe/
cover: proxima
layout: feature
---

## <span id="inventory-across-sales-channels"></span>What happens around a sale

I founded PROXIMA to build commerce software for small and midsize businesses in Peru. Picture a shop with orders coming in over WhatsApp, a register at the counter, and part of the catalog still in a spreadsheet. A storefront adds another place to buy. The harder job is keeping track of what sold, what’s still available, and what the customer received.

A merchant can start with a product list, turn it into a catalog with a cart and online checkout, and handle orders and customer records from the same platform. The owner can check sales or low stock over WhatsApp. The desktop register is built for shop-floor work and supports offline flows. When a sale needs an electronic receipt or invoice, it starts from the order. Soles and SUNAT are part of building for Peru.

## Where AI helps

A list of product names is enough to start suggesting catalog entries the merchant can review before publishing. Sales and stock figures come from the business’s records. WhatsApp actions that change those records ask for confirmation. Filling out a draft product description and changing stock carry different consequences.

## <span id="a-product-decision"></span>Shared rules, different clients

The storefront, register, and mobile app are built for different contexts. They share a backend for catalog, inventory, and orders, with each business’s data kept separate. The register also has to handle a dropped connection, which makes reconciliation part of the product. I wrote about one of the underlying questions in [the last unit in stock](/en/writing/shared-inventory/): what happens when two orders compete for the same item?

## <span id="what-im-working-on"></span>Where it stands

Sign-ups are open. The [PROXIMA plans page](https://proxima.pe/precios/) explains which features are included and which are sold as modules. The mobile app is a separate line of development. You can browse [214store](https://214store.proxima.pe/), a demo storefront, to see the customer-facing side.
