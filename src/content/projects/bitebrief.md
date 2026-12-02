---
title: BiteBrief
summary: "A web app that explains packaged food labels in plain English and lets you compare two products side by side. It explains and never judges: no scores, no grades, no health claims."
status: Shipped
dates: Nov 2026 to present
role: Solo builder · PRD, wireframes, user testing, and build (with Lovable)
stack: [Lovable, React, TypeScript, Claude, Open Food Facts API]
outcome: 3 of 3 testers completed every task · 4.7 out of 5 ease
links:
  - label: Live app
    href: https://bitebrief.lovable.app
  - label: GitHub
    href: https://github.com/arndiddi/BiteBrief
featured: true
order: 1
---

## The problem

Ingredient lists are full of words most people can't place, like tripotassium phosphate or mixed tocopherols. Comparing two products is harder than it looks, too, because each label uses its own serving size. Popular food apps answer both problems with a score that says whether a food is good or bad. I wanted to test a different idea: give people plain facts and let them decide.

## Who it's for

Shoppers comparing packaged foods who want to understand what's on the label without being told what to eat.

## Key product decisions

1. **No scores or health claims.** The app stays factual and never tells people what to eat.
2. **Per 100 g by default.** Different serving sizes make labels hard to compare, so both products are shown on the same basis.
3. **Highlight only, with no arrows or red and green.** Arrows and colors read as better or worse. The larger value in each row is highlighted, with a note that it means more of this nutrient.
4. **A hand written glossary of 30 ingredients.** Every explanation is sourced and reviewed, never generated.
5. **Missing data says "Not available".** The app never invents or estimates a number.
6. **US products only for version 1.** That keeps the data and the explanations consistent.

## User testing

- 3 people, about 5 minutes each, on their own phones. All 3 finished all 4 tasks.
- All 3 read the comparison highlight as "more of this nutrient", not better or worse. That was the riskiest assumption in the PRD.
- Average ease was 4.7 out of 5.
- The main issue was failed searches from an outdated endpoint, which I fixed.

## What I'd watch

I'm targeting a 30% reduction in the time shoppers spend comparing products. That's a target, not a result yet.

## What's next

Barcode scanning, search as you type, USDA data as a second source, and history and favorites with folders such as Gym.

## How I ran it

I treated BiteBrief like a real product: a PRD, wireframes, a scoped MVP, user testing, launch, iteration on what testers found, and this case study.
