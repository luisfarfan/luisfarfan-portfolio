---
lang: "en"
title: "The last unit in stock"
description: "A storefront and a register both see one item left. Here’s how to decide who gets it and what to test when a request is retried."
date: "2026-11-28"
tags: ["commerce", "engineering", "architecture"]
featured: true
series: building-proxima
projects: [proxima]
---

There’s one keyboard left. An online shopper adds it to their cart just as someone brings it to the register. Both channels saw the same number. Only one sale can claim the unit. This is the kind of question that comes up at the intersection of product and database design while building [PROXIMA](/en/projects/proxima/).

## A read and a reservation are different operations

The catalog answers “What’s available?” Confirming an order answers “Can we promise it to this customer?” Time can pass between those questions. If the application reads the balance and decrements it in a separate operation, both orders can act on the same reading.

Here’s a simplified SQL example with one row per store and SKU. The availability check happens inside the write.

```sql
UPDATE inventory
SET available = available - 1
WHERE store_id = :store_id
  AND sku = :sku
  AND available > 0
RETURNING available;
```

A returned row means this operation claimed the unit. Zero rows means the channel needs to tell the customer that availability changed. The order and its reservation need a consistent outcome. If the order rolls back after the decrement was committed separately, the system can end up with a unit nobody bought and nobody else can buy.

## <span id="a-retry-needs-the-original-decision"></span>A retry should recover the original decision

Suppose the online order succeeds, but the connection drops before the browser gets a response. When the client resends that order, the system needs to recognize it and return the earlier decision. An operation identifier scoped to the business and order source helps tell that retry from a separate purchase.

A single unit makes the race easy to see. With several items in each order, two transactions can also try to reserve the same variants in opposite orders. PROXIMA’s tests cover walking reservations in warehouse and variant order and checking catalog visibility once for the batch. The SQL above illustrates the one-unit case.

## <span id="three-tests-with-one-unit-left"></span>Three tests for one unit

| Scenario | Expected outcome |
| --- | --- |
| The register and storefront confirm different orders at the same time | Exactly one operation claims the unit. The other channel gets a clear result. |
| The storefront loses the response and submits the same order again | The retry recovers the first decision and stock stays unchanged. |
| A failure rolls back the transaction | The unit is still available and the order stays unconfirmed. |

In the demo below, submit the web order twice, then try the in-store order. The three clicks come from two channels and represent two distinct purchases. That’s the distinction the system needs to remember.
