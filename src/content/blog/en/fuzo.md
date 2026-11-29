---
lang: "en"
title: "FuZo and the history behind a score"
description: "A product-design exercise in how correcting a casual soccer score should flow through the standings and match history."
date: "2026-04-18"
tags: ["product", "architecture"]
archive: true
format: experiment
---

The invite lives in one chat and the score ends up in another. A month later, someone wants standings and has to figure out which games happened and which results everyone agreed on. That was one of the questions behind FuZo, an amateur soccer prototype.

## <span id="what-to-record"></span>What belongs in the record?

Say the invite is for Sunday at four, two teams show up, and someone enters 3–1. The invitation, the match that took place, and the score that counts toward standings each describe a different event. Changing the time, canceling the match, and correcting a goal all have different effects.

## <span id="what-to-test-first"></span>The first case I’d try

A score was confirmed at 3–1, then a team points out it was 2–1. The table needs to update, and someone looking back should be able to understand the change. Once the match records are dependable, attendance and season stats have something to build on. The original exploration also considered gamification, which depends on that history being right.

I keep this note for the design exercise. One everyday correction can tell you a surprising amount about what your application needs to remember.
