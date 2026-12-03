---
title: SatisTractory
summary: "1st place at the Lovable Hackathon x Startup Trek. Type any U.S. address and get a plain language report comparing that neighborhood's health to the state average, with nearby care and a county explorer."
status: Shipped
dates: Nov 2026
role: Team of 6 · proposed and shipped the Explore an area feature
stack: [Lovable, React, TypeScript, TanStack Start, Postgres, CDC PLACES data, Google Maps]
outcome: 1st place, Lovable Hackathon x Startup Trek
links:
  - label: Live app
    href: https://satistractory1.lovable.app
  - label: GitHub
    href: https://github.com/arndiddi/SatisTractory
featured: true
order: 2
---

**🥇 1st place at the Lovable Hackathon x Startup Trek (November 2026),** built by a team of 6.

## The problem

Back Bay and Roxbury are about ten minutes apart by car in Boston. In one Back Bay census tract, life expectancy is 92. In one Roxbury tract, it's 69 ([Boston Public Health Commission, 2025](https://www.boston.gov/sites/default/files/file/2025/02/Live%20Long%20and%20Well%20Report_Final_Feb2025.pdf)). Much of that gap comes down to place: whether there's a grocery store nearby, whether you can get to a doctor, whether you have someone to call.

The data to show this already exists. The CDC's PLACES project publishes health estimates for about 79,000 U.S. census tracts (small neighborhood areas averaging about 4,000 people). But it sits in government data portals behind FIPS codes and measure IDs, and public tools are disappearing: the EPA took EJScreen offline in early 2025. We asked a simple question: what if anyone could type an address and understand their neighborhood's health in plain language?

## Who it's for

- **Residents and homeowners** who want to know what their block is at higher or lower risk for, compared with the rest of their state.
- **Community organizers** looking for where outreach, food programs, or mental health support would matter most.
- **Planners and policymakers** who need a county wide view that ranks tracts on any measure, with the uncertainty shown instead of hidden.

## What it does

- **A neighborhood report.** Type any U.S. address and the app finds its census tract and shows 19 health measures in four groups: mental health and social connection, chronic disease, social needs, and access to care. Each card shows the tract's value, the state average, a likely range (the 95% confidence interval), and a simple worse, similar, or better label. A short AI written summary at the top explains the biggest differences without blame, guesses about causes, or medical advice.
- **What's nearby.** A map of hospitals, clinics, pharmacies, and schools within 1, 3, or 5 km. Hospital cards show Google user ratings and CMS federal quality ratings side by side, because a hospital can be popular online and still score poorly on safety.
- **Explore an area.** Pick a state, a county, and a measure to get a shaded map of every tract and a ranked list of the tracts with the heaviest burden. Click any tract to open its full report.

## My part

A teammate came up with the app idea, and the six of us brainstormed it together. I proposed **Explore an area**, the county view above. It answers a different question from the neighborhood report: not "how is my block doing?" but "where in this county is help needed most?" Planners can rank every census tract in a county on any of the 19 measures, with confidence ranges, so outreach targets the highest need areas. Lovable generated the code.

## Reading the numbers honestly

Estimates for small areas are noisy, and ranking neighbors by raw numbers can turn noise into headlines and stigmatize communities. So every comparison is built around the uncertainty:

- A measure is only labeled worse or better when the state average falls outside the tract's 95% range. Otherwise it's similar.
- In Explore an area, a tract is flagged as clearly above the county average only when its entire range sits above it.
- Each measure knows which way is good: more routine checkups is better, more uninsured adults is worse.
- Map colors use five equal sized groups worked out for that county and measure, and the caveats stay on screen.

## The demo

We walked the judges through two addresses. Near Harvard, the tract shows lower chronic disease than the Massachusetts average but higher loneliness. Near Northeastern, depression and frequent mental distress both come in above the state average. Then we opened Explore an area for Suffolk County to show which tracts carry the heaviest burden.

## What we'd build next

Comparing two addresses side by side, food access data from the USDA, air quality and heat alerts, trends across PLACES releases, and age adjusted comparisons so student heavy tracts like the ones near Harvard and Northeastern compare fairly.

## The team

Arnav Diddi, Dong Hyuk Shin, Jonathon Tseng, Catherine Li, Franco Miguel, and Zach Derhake.
