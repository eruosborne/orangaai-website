# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack
Existing codebase: static HTML, CSS and vanilla JS pages with Vercel serverless functions in `api/`. Clean URLs and redirects live in `vercel.json`. Deploys to Vercel on push to `main`. Eru confirms before any push.

## Users
Every visitor is an owner-operator in Australia or New Zealand who is the bottleneck in their own business. Everything runs through them and stops when they stop. Most arrive on a phone from Instagram or Facebook. The site has two kinds of page. Each speaks to that owner differently.

**Public pages, kept broad:** home (`/`), how it works (`/how-it-works`), about (`/about`), results (`/results`), the Bottleneck Score quiz (`/admin-exposure`) and the Bottleneck Audit booking (`/bottleneck-audit`). These speak to owner-operators in general, in any industry.

**Landing pages, specific to the ad that sends people there:** `/watch`, `/time-back`, `/webinar`, `/workshop` and `/brain-booking`. Each one is the second half of an ad. It speaks to the audience the ad targeted, in the ad's own words. It keeps the ad's wording (including an older product name its video uses) until the ad is refreshed.

The decision every visitor makes is whether to book a free 30-minute call.

## Product Purpose
Oranga AI is an AI consultancy for owner-operators in Australia and New Zealand, run by Eru Osborne on the Gold Coast (repositioned 2026-11-28). It sets up an AI brain to handle the admin, then helps the owner build the systems that bring in more work. The site exists to get the right owner onto a call. Success is a booked call, then a signed agreement. It is a high-ticket, consultative sale and nothing is sold self-serve on the site.

There are two offers, named on the site without prices:
- **The AI brain.** Installed on the owner's laptop in less than a day and set up from day one to handle the admin: the inbox, follow-ups, quotes, invoices and paperwork. It prepares everything and the owner sends. 30 days of support.
- **The AI brain plus 90 days of growth.** The AI brain, then three monthly growth calls in which Eru builds or sets up the tools that bring in more work (finding clients, content, research, getting found by AI). Three months of support.

## Positioning
The fixed description, word for word on every page that describes the business and in every outside profile (Google Business Profile, Instagram, Facebook, LinkedIn):

> Oranga AI is an AI consultancy for owner-operators in Australia and New Zealand, run by Eru Osborne on the Gold Coast. It sets up an AI brain to handle the admin, then helps the owner build the systems that bring in more work.

Short form, used in footers and meta descriptions: "AI consultant for owner-operators in Australia and New Zealand. An AI brain for your admin, then the systems that bring in more work."

How it works, in three steps: we start with your admin, then we look at growth, then it keeps building on itself (the engine). Full wording and approved lines live in `01-knowledge/positioning.md` in the Oranga workspace, which wins over this file on copy.

## Operating Context
- Eru runs Oranga AI alone and approves every page before it goes live.
- Traffic comes from reels, Meta ads, organic posts and referrals. Visitors arrive mostly on a phone, inside a social app's browser.
- Conversion paths are the Bottleneck Audit booking, the Bottleneck Score quiz and `/watch`. Older addresses (`/admin-audit`, `/strategy-call`, `/oranga-core`) redirect permanently to the current ones. `/black-friday` and `/black-friday-booked` redirect temporarily to `/bottleneck-audit` until next November; their files stay in the repo.
- Meta Pixel `1601510988349512` tracks `PageView`, `ViewContent`, `Lead` and `Schedule`, alongside Google Analytics. The content security policy in `vercel.json` blocks new third-party scripts and frames other than YouTube's no-cookie player.
- The figure is sold on the call. Public copy gives only the shape: a one-off fee, not a subscription, paid in $2,500 steps as the work happens, with the exact figure on the free call.

## Capabilities and Constraints
- The product is **an AI brain** (lower case "a", except at the start of a sentence). Eru is **an AI consultant for owner-operators**. "The Core" and "Oranga Core" were retired on 2026-11-28 and never appear on a public page. The ad landing pages keep their ad's wording until the ad is refreshed.
- It runs on the owner's laptop only. The morning brief runs when the laptop is opened, or overnight if it is left on. Never write "never sleeps", "working through the night" or "from your phone".
- All of the admin is the foundation, set up from the install day. A growth example is never an admin job done faster.
- No AI jargon about the technology, such as agents, prompts, automations or workflows.
- Never write that the AI brain sends, pays or signs anything. It prepares and the owner sends.
- No comparisons to chatbots or other tools, no "who it's not for" lists and no "10x".
- Never claim hours saved for crane or civil clients. Never claim the AI won contracts.
- Guarantee on the site and in ads: "More done in 14 days, or your deposit back."

## AI visibility (search and AI answers)
Set 2026-11-29. Google's AI features use the normal search index, so ordinary SEO is the base for the rest. Every page should:
- Open with a plain answer to who, what, for whom and where.
- Use headings phrased as the questions owners ask, with answers of 40 to 60 words that make sense on their own.
- Carry structured data that matches the visible text word for word: the business, Eru as a person, the two offers and a FAQPage wherever there is an FAQ. `lang="en-AU"` on every page.
- Keep all important text as real text, never only inside an image, video or canvas. The brain-to-engine diagram (`assets/brain-engine/`) is decoration; its steps are real text beside it.
- Update `sitemap.xml` `lastmod` when a page changes.
No llms.txt: almost no crawler reads it. Off the site, the Google Business Profile (category Consultant, the fixed description) and its reviews matter more than anything on these pages.

## Brand Commitments
- Voice: premium but human. Calm, confident, direct and warm. Sell freedom of choice rather than features, in plain first-person words that read like Eru talking.
- Writing rules: no exclamation marks, no em dashes, no comma before "and", no comma splices and no stacks of five-word sentences.
- Tagline "Freedom of choice." Key lines include "Everything runs through you. It doesn't have to." and "Grow more without doing more." (the About page closing, 2026-11-29).
- The orb "O" is the brand mark.
- The visual identity is set in `01-knowledge/positioning.md` in the Oranga workspace and is not restated here.
- Testimonials keep the customer's exact words with only the product name swapped. Customers are named by sector only unless they agreed to a name.

## Evidence on Hand
Real, used in this order:
1. Chanse Perham, Ventas Capital: "I don't need an admin at all now... triple the work done in the same hours."
2. A crane company, by email: "Since using this we have successfully been awarded over $5m in contracts". The biggest change was "speed from thought to execution". Never named.
3. A civil construction owner: "It's fast tracked me about 2 years in 2 months, I reckon." Sector only.
4. Caleb Morehu, Ventas Capital: "The AI brain's amazing." Never his comment about his admin person.
5. Next to the admin step, a civil construction business (sector only), told as a story, never as a quote: "A warranty clause buried in a contract in a civil construction business's emails was going to cost them $20,000 if it wasn't found. The AI brain found it and drafted the documents for them to send." Never say they didn't know they were owed the money. Never say they "recovered" it.

Held: the hospitality lodge result (a booking mess sorted in 15 minutes instead of half a day) until the owner agrees to be named.

Absent: no proof yet for the 90 days of growth, no customer video, no logos and no measured time saved. Do not invent any of these. Until a growth result exists, Eru's own business is the proof.

## Product Principles
1. Sell the outcome (freedom of choice) and show the AI brain as the way there.
2. The owner stays in control. Any page that shows the product keeps that visible.
3. Proof comes only from what exists. Demo numbers are labelled as demos.
4. A landing page finishes its ad. It matches the ad's audience and words and has one job, the call.
5. Honest over polished. A page should sound like the founder, not a brochure.

## Accessibility & Inclusion
No formal standard has been set. Visitors are mostly on phones, often between jobs or on site, so every page has to work one-handed at small sizes and in an in-app browser. Motion respects the reduced-motion setting.
