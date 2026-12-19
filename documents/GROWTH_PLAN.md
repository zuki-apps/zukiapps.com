# Zuki Apps growth plan: get the site and the apps found

Written 2026-12-17, last updated 2026-12-19. We walk through it top to bottom and tick items off as they ship.

**Who does what:** **[C]** = Claude in this repo or the app repos · **[You]** = needs your accounts, your face or your voice · **[AI]** = bulk work for Gemini or another engine, checked by Claude.
**Effort:** S = under an hour · M = a session · L = several sessions.

---

## Where we are (last 90 days, measured 2026-12-17)

| Signal | Number | What it tells us |
|---|---|---|
| Site sessions | ~290 | Very small audience; every channel below is worth building |
| Store clicks from the site | ~71 (GA outbound clicks; corrected 2026-12-17) | About 1 in 4 visits clicks through to a store: the pages convert, the problem is too few visitors |
| Google clicks | ~140 | Almost all are people typing an app's name: zuslist, toldya, shushometer |
| Generic searches won | 1 | Korean "축구 퀴즈 게임" (football quiz game): Football Trivia, ko page, 32 clicks |
| ChatGPT referrals | 45 sessions | More than Google (28). AI engines already recommend us; feed them more |
| Facebook referrals | 70 sessions, 0–12% engaged | Visitors leave at once; the posts or the landing pages don't match |
| GEO Calc | 314 impressions at position 44 | Real demand (Italian, Spanish, Portuguese coordinate queries), but the page ranks too low |
| App Store ratings | 3 ratings across 26 iOS apps | The biggest single gap: ratings drive store ranking, clicks and AI recommendations |
| Smart App Banner | 4 of ~26 product pages → **all 26 (fixed 2026-12-17)** | iPhone visitors now get a one-tap install on every product page |
| App Store "website" links | Power Interval Timer → 404 → **fixed** | 4 iOS and 9 Play listings still point at a redirect or the home page (see 1.2) |
| Free web tools | 0 → **7 live (2026-12-18)**, hub at `/tools` | Coordinates, binary/hex, tap tempo, interval timer, decibel chart, days since, countdown; 12 languages each |
| AI answers (Gemini, no search) | **1 of 40** questions name a Zuki app (2026-12-18) | Gemini doesn't know the brand: it calls Zuki Apps an LLM proxy. Fix with facts on our pages (4.1–4.3) and mentions elsewhere (Phase 5) |

## What's left (2026-12-18)

**Done so far:** setup and quick wins (0.1, 0.4, 0.5, 1.1, 1.3, 1.6), all free tools except the ZTL checker (2.1–2.6, 2.8), internal links (3.7), the New Year page (3.6). All live on zukiapps.com.

**For you (accounts, your voice):**
1. **Search Console:** request indexing when the daily quota resets, in this order: `/tools`, `/tempo-lab-pro/tap-tempo`, `/power-interval-timer/interval-timer`, `/noise-meter-shusher/decibel-chart`, then any of `/geo-calc/coordinate-converter`, `/bit-scope/binary-hex-converter`, `/timesince/days-since-calculator`, `/eventtick/countdown-calculator` not requested yet. Resubmit `sitemap.xml` (no quota).
2. **Post the New Year posts** (3.6): Dec 26 – Jan 7, texts in `documents/NEW_YEAR_POSTS.md`. On Jan 8, ask Claude for the `new-year-2027` numbers.
3. **Store website URLs** (1.2): 4 in App Store Connect, 9 in Play Console.
4. **Play Console, legacy apps:** send the Whistle Camera – Legacy Data safety change for review (Tricky Rooms – Legacy is done); submit the Hush Gallery – Legacy trader declaration. The target-API and Billing Library policy issues need new builds; leave them unless you decide to rebuild.
5. ~~**GA4:** mark `store_click` as a key event~~ (done by you, 2026-12-18; counts from that day on).
6. **Honest first ratings** (1.5) and **Hush Gallery screenshots** (1.7), which unblock the Product Hunt launch (5.2).
7. **Bing Webmaster import** (0.3), the **Perplexity / Firecrawl connectors** (0.2) and the **Wikidata batch** (4.3, `documents/WIKIDATA.md`).
8. **Housekeeping:** remove zukiapps.com from the old Firebase Hosting project; optional minimum TLS 1.2; add "Account Analytics: Read" to `CF_TOKEN`; Gemini billing or quota if you want the AI check to use Google Search.
9. **In-App Event** for Time Since (6.3), deep link `timesince://editor`.

**For Claude (next, in order):**
1. **4.1–4.2 App facts for AI engines:** the brand answer and fact blocks for Power Interval Timer, Hush Gallery and Whistle Camera are done (2026-12-18); next, fact blocks for the other app pages, then answer-shaped FAQs from the 0.5 questions.
2. **1.4 Review-prompt fixes in the apps:** call the system review prompt after a success moment; needs your OK to write in the app repos.
3. **3.1 Keyword research → 3.2 ZTL Florence guide → 3.4 guides** (Noise Meter "how loud is too loud" can link the decibel chart; Power Interval Timer "Tabata vs HIIT" can link the interval timer).
4. **5.4 Press kit page** `/press`, and texts for **5.1 directories**.
5. **6.1 Store keyword sets** and **6.4 localized listings**.
6. **7.1 Store buttons above the fold** (13 older pages have no hero badges, only the floating button), **7.3 page speed**.
7. Monthly: `npm run report:growth -- --save` (Mondays) and `npm run report:ai -- --save` (4.5).

Not planned unless you ask: 2.7 ZTL zone checker (needs official city data), a metronome sound on the tap tempo page, a browser sound meter.

---

**Strategy in one line:** stop depending on people who already know the app names. Win **generic searches** (free web tools + guides), **AI answers** (facts + third-party mentions) and **store search** (ratings + keywords). Then make sure each visit ends in a download.

---

## Phase 0: Setup (do first, mostly once)

- [x] **0.1 Sign in to Gemini** (done: works through `GEMINI_API_KEY` in .env.local and `npm run translate:gemini -- <app>`; used for the converters' translations) [You, S]: run `gemini` in a terminal → Login with Google. Unlocks cheap bulk translation for every later phase.
- [ ] **0.2 Authorize connectors** [You, S]: in claude.ai connector settings, authorize **Perplexity** (AI-answer checks and competitor research) and **Firecrawl** (reading competitor pages and store listings at scale).
- [ ] **0.3 Bing Webmaster Tools** [You, S]: sign in at bing.com/webmasters → "Import from Google Search Console". Bing feeds ChatGPT search and Copilot, and ChatGPT is already our #2 source. IndexNow is already live.
- [x] **0.4 Weekly growth report** (built 2026-12-17: `npm run report:growth`, `-- --save` keeps a copy in `documents/growth-reports/`) [C, M]: `scripts/growth-report.mjs` pulls Search Console, GA4, store ratings (iTunes lookup) and AI referrals into one table. Run it every Monday to tell what works.
  - First run (week of Dec 8–14 vs the week before): Google clicks 23 (was 11), generic clicks 4 (was 2); GA sessions 84 (was 19, mostly Facebook); store clicks 7 (was 3); ChatGPT 2 sessions.
  - Gaps: App Store ratings are skipped when Apple's lookup doesn't answer (retry); real-visitor counts from Cloudflare Web Analytics need "Account Analytics: Read" added to `CF_TOKEN`.
- [x] **0.5 AI visibility tracker** [C + AI, M]: 40 real questions people ask, such as "best app to hide photos iPhone", "ZTL fine app Italy", "free BPM tap tempo app" and "noise meter app for classroom". Ask ChatGPT, Perplexity, Gemini and Claude once a month and record whether a Zuki app is named. Start with a sheet in `documents/`. *Built 2026-12-18:* `npm run report:ai -- --save` asks Gemini the 40 questions in `documents/ai-visibility/questions.json` and writes `documents/ai-visibility/YYYY-MM.{md,json}`, with empty columns for ChatGPT, Perplexity and Claude to fill in by hand. Google Search grounding is out of quota on the current key, so the first run (2026-12) used `--no-search` (model knowledge only): **1 of 40** (Whistle Camera named for whistle-1). **Finding:** asked "What is Zuki Apps?", Gemini describes a free LLM proxy; asked about zukiapps.com, it invents word counters. Gemini doesn't know the brand yet: see 4.2/4.5.

- [ ] **0.6 Data health check** [C + You, M]: make sure the numbers we steer by are right.
  - **Done 2026-12-17 (Search Console + GA4):**
    - Sitemap has 0 errors, but Google last read it on Dec 13 (989 URLs; it now has 1,518).
    - 6 pages are unknown to Google: /eventtick, /contacts-toolbox, /questivo, /hush-gallery/guides, /new-year-resolutions, /it/ztl-guard.
    - 2 still show an old noindex: /coloring-my-photo, /trickyrooms. Both are indexable today.
    - All indexed pages pass the rich-results check.
    - GA4 key events are `ads_conversion_Sign_up_1` and `purchase`; `store_click` is not one.
    - `store_click` exists only since Dec 11; it matches GA's own outbound clicks since then.
    - The stray `/en/` paths stopped in early December.
    - About 60 sessions (~20%) come from Meta data centers (Prineville, Luleå, Forest City, Fort Worth, Dublin): Facebook's link-preview crawler, 0% engaged.
    - GA4 already groups ChatGPT under "AI Assistant".
  - **Done 2026-12-17 (Cloudflare, read-only token `CF_TOKEN` in .env.local):**
    - All bot blocking is off (AI bots, Bot Fight Mode, managed robots.txt), so AI crawlers are allowed.
    - Crawler requests in 24 h:
      - Search: Googlebot 216, Bingbot 62
      - OpenAI: OAI-SearchBot 175, GPTBot 37, ChatGPT-User 20
      - Others: ClaudeBot 129, Amazonbot 51, Applebot 27
    - 30-day totals:
      - Traffic: 332k requests, 99k "page views", ~2,150 uniques a day. Mostly bots: Play Store and Firebase checkers, Facebook previews, headless browsers, scanners.
      - Errors: 21% of requests are 404s. These are vulnerability scanners (.env, .git), the RSC `.txt` files removed on purpose for legal pages, and Firebase Hosting.
      - Firebase Hosting still tries to renew a certificate for zukiapps.com (~400 `/.well-known/acme-challenge` hits a day). No real broken page found.
    - Settings: min TLS is 1.0; the cache hit rate (18%) is not meaningful for a Pages site.
  - **For you:**
    - Remove zukiapps.com from the old Firebase Hosting project's custom domains.
    - ~~Turn on Cloudflare Web Analytics~~ (done 2026-12-17; the CSP fix shipped the same day).
    - Optional: set minimum TLS to 1.2.
    - Resubmit the sitemap in Search Console.
    - ~~Request indexing for the 8 pages above~~ (done by you, 2026-12-17).
    - Request indexing for the new free tools (quota was full on 2026-12-18; order in "What's left" above).
    - ~~Mark `store_click` as a key event in GA4 Admin → Events~~ (done 2026-12-18).
  - **Search Console** [C]: which pages are indexed and why others are not; sitemap status; Core Web Vitals; FAQ and breadcrumb markup errors; manual actions.
  - **GA4** [C]: `store_click` set as a key event; no double page views (stray `/en/` paths); bot traffic; AI referrals (ChatGPT, Perplexity, Gemini, Copilot) as their own channel group.
  - **Cloudflare** [C, needs `wrangler login`]: share of bot traffic; 404 and 5xx by URL; AI crawlers (GPTBot, ClaudeBot, PerplexityBot) allowed; cache hit rate.
  - **App Store Connect / Play Console** [You, C says where to look]: store visits and installs from zukiapps.com, by campaign (`pt=128208738`, `utm_source=zukiapps`).

## Phase 1: Quick wins (this week)

- [x] **1.1 Fix the Power Interval Timer 404** (site redirect done 2026-12-17; App Store URL fixed by you, checked 2026-12-17) [C, S]: add a redirect /power-interval-time → /power-interval-timer. [You] change the website URL in App Store Connect.
- [ ] **1.2 Clean up store "website" URLs** [You, S]: point them at the canonical page, not a redirect. Every live listing checked 2026-12-17; these are left:
  - App Store Connect: Hush Gallery /hushgallery → /hush-gallery; Tempo Lab Pro /tempoLabPro → /tempo-lab-pro; EventTick /en/eventtick → /eventtick; Coloring My Photo /coloring-my-photo/ → /coloring-my-photo.
  - Play Console (Store settings → Website): Whistle Camera, Football Trivia and Tempo Lab Pro link to the home page → their own pages; EventTick /en/eventtick, Photo Stamp /en/photo-stamp, Time Since /en/timesince → without /en; Zuli Collage, Contacts Toolbox, GEO Calc → drop the trailing slash.
- [x] **1.3 Smart App Banner on every iOS product page** (22 layouts, IDs checked against Apple, 2026-12-17) [C, S]: only 4 pages have `apple-itunes-app`. Add the App Store ID to the other ~22 layouts (IDs already in `lib/appStructuredData.ts`).
- [ ] **1.4 Ratings, part 1: audit review prompts** (audit done 2026-12-17, fixes pending)
  - Findings:
    - Hush Gallery and Track Ledger never prompt on their own; they ask only from About or Settings.
    - The other 20 show a custom "Enjoying the app? Rate / Send feedback / Not now" popup first.
    - That adds a step, and Google Play's in-app review rules say not to ask an opinion question before the review card.
    - Some apps fall back to opening the store page, which takes the user out of the app.
  - Fix:
    - Call the system prompt directly after a success moment.
    - Keep "Rate app" and "Send feedback" in Settings.
  - Original note: [C, M per app]:
  - 23 apps include `in_app_review`, yet 26 iOS apps have 3 ratings between them, so the prompt probably never fires.
  - Check each app's trigger: after a success moment (list shared, workout done, streak day 3, photo saved), not on first launch, and not stuck behind too many conditions.
  - Add it to Power Interval Timer, Sudoku, Whistle Camera and GEO Calc, which don't have it.
- [ ] **1.5 Ratings, part 2: honest first ratings** [You, S]: ask friends, family and testers who really use an app to rate it. Never pay for ratings or offer rewards for them, and never write them yourself: Apple and Google remove those and can ban the account.
- [x] **1.6 Facebook traffic check** [C, S] (2026-12-17: Dec 9–10 mobile visits hit the query-string 404, fixed Dec 15; Dec 11 was one person opening every post's link, ~10 s each. No page fix needed. Add `utm_source=facebook` to future posts): look at GA landing pages for facebook.com and m.facebook.com, then fix the mismatch, whether that's the wrong page, a slow page in the in-app browser, or a post promising something else.
- [ ] **1.7 Hush Gallery screenshots** [You, S]: real screenshots with sample photos, plus the 10–15 second share recording. They unblock both the Product Hunt launch and better store screenshots.

## Phase 2: Free web tools (the strongest lever for Google)

A free web tool ranks for searches with high volume ("coordinate converter", "tap tempo", "decibel chart") and earns links on its own. Each tool page then says: *want this on your phone, offline, with history? Get the app.* Everything runs in the browser and fits the static export.

- [x] **2.1 Coordinate converter** (GEO Calc; built 2026-12-17 at /geo-calc/coordinate-converter, DD/DMS/DDM/UTM, 12 languages; map pin and MGRS left to the app) [C, M]: decimal ↔ DMS ↔ UTM, with a map pin, in it/es/pt/en first, since that's where the impressions are. Target queries: *calcolo coordinate wgs84*, *conversor de coordenadas*, *calculadora de coordenadas*.
- [x] **2.2 Tap tempo / BPM finder + metronome** (TempoLab Pro) [C, M] *Built 2026-12-18:* `/tempo-lab-pro/tap-tempo` (tap tempo, tempo marking, half/double time, delay times per note value), 12 languages, on `/tools`. Metronome sound not built.
- [x] **2.3 Binary / hex / decimal converter** (Bit Scope; built 2026-12-17 at /bit-scope/binary-hex-converter: 8–64 bit, signed/unsigned, bit grid, byte order, 12 languages. Matches what the app does; a KB/MB data-size converter would not) [C, S]
- [x] **2.4 Interval timer: Tabata, HIIT, EMOM presets** (Power Interval Timer) [C, M] *Built 2026-12-18:* `/power-interval-timer/interval-timer`: presets + custom get-ready/work/rest/rounds/cool-down, beeps, tap or Space to pause, skip, screen kept on (Wake Lock); 12 languages, on `/tools`.
- [x] **2.5 "How many days since…" calculator** (Time Since) and **countdown to a date** (EventTick) [C, S] (built 2026-12-17: /timesince/days-since-calculator and /eventtick/countdown-calculator, one shared calculator; live counter, next milestone, opens on New Year; 12 languages)
- [x] **2.6 Decibel reference chart + browser sound meter** (Noise Meter) [C, M]: honest note that phone readings are estimates. *Built 2026-12-18:* `/noise-meter-shusher/decibel-chart`: interactive chart 0–140 dB, comparison with conversation, NIOSH safe time per day; 12 languages, on `/tools`. Browser sound meter not built: a browser mic level can't be turned into real dB without per-device calibration, so it would show false precision.
- [ ] **2.7 ZTL zone checker for Italian cities** (ZTL Guard) [C, L]: only with official municipal data; otherwise the guides (3.2) cover it.
- [x] **2.8 Tools hub** `/tools` [C, S]: links all tools, in the sitemap, llms.txt and the home page. *Built 2026-12-18:* lists all 7 tools in 12 languages, with CollectionPage + FAQ markup; linked from the site-wide footer strip (every page, home included). New tools: add one line to `FREE_TOOLS` in `lib/freeTools.ts` (feeds `/tools` and each tool's "More free tools").
- Each tool needs: a clear H1, a short "how it works" section, an FAQ (JSON-LD), `WebApplication` schema, a link to the app, and translations [AI].

## Phase 3: Guides that answer real questions

Same model as the Hush Gallery guides. Each guide answers one question people search for, then shows the app as the easy way.

- [ ] **3.1 Keyword research per app** [C + AI, M]: Search Console queries + Google autocomplete + Perplexity "what do people ask about X" → 5–10 guide topics per app, ranked by demand. Output: `documents/KEYWORDS.md`.
- [ ] **3.2 ZTL Guard city guides** [C, L]: Florence pilot, then Rome, Milan, Bologna, Pisa, Siena. Facts from `~/GIT/ZTLGuard` and official city sites only: hours, fines, how to check a permit, how to pay. High intent: people search this after getting a fine.
- [ ] **3.3 Football Trivia in Korean** [C + AI, M]: our one generic-search win. Add Korean quiz content (sample questions, "football quiz for kids", league quizzes), then copy the model to es/pt.
- [ ] **3.4 Guides for the next apps** [C + AI, L], in order of demand:
  - Noise Meter: how loud is too loud, classroom noise
  - Power Interval Timer: Tabata vs HIIT
  - Time Since: quit-habit tracking
  - Photo Stamp: add date to photos on iPhone
  - Whistle Camera: hands-free selfies and group photos
  - ZuList: shared shopping lists for families
- [ ] **3.5 Honest comparison pages** [C, M]: "Hush Gallery vs. the iPhone Hidden album" and "free alternatives to X". Facts only, no attacks on competitors.
- [ ] **3.6 Season hooks, now** [C, S] (page /new-year-resolutions built 2026-12-17, English; 5 social posts ready in `documents/NEW_YEAR_POSTS.md`, Dec 26 – Jan 7, campaign `new-year-2027`; 2026-12-19: page translated into all 12 languages (Gemini, checked), card on the four app pages now shows in every language; to do: you post them, pull the campaign numbers from GA on Jan 8): January resolutions → Time Since (quit habits), TallyNudge (habit counting), Power Interval Timer (workouts). A New Year landing section and social posts before Jan 1.
- [x] **3.7 Internal links** (2026-12-17: "More from Zuki Apps" now shows 4 apps on a related topic on all 26 product pages, `RELATED_APPS` in `lib/homeApps.ts`; duplicate section removed from GEO Calc, Time Since and Zuli Collage. 2026-12-18: every tool page has "More free tools" linking the other tools and `/tools`, from one list in `lib/freeTools.ts`. Guides ↔ tools skipped: the only guides are Hush Gallery's, and no tool matches their topic.) [C, S]: "Related apps" on every product page; guides link to tools and tools to guides.

## Phase 4: AI engines (ChatGPT, Perplexity, Gemini, Claude, AI Overviews)

AI engines repeat what they find in two places: the site's own clear facts, and what other sites say about it.

- [ ] **4.1 Fact blocks on every app page** [C, M]: *Brand part done 2026-12-18:* "What is Zuki Apps?" on About in 12 languages (studio in Israel, founded 2021, roots in DreamBit Apps; 2026-12-19: no founder name for now, owner's decision), plus founding year in the Organization markup, `llms.txt`, `ai.txt` and `site-facts.json`. *App fact blocks done 2026-12-18:* Power Interval Timer, Hush Gallery, Whistle Camera (an "at a glance" section after the hero, 12 languages, facts only from existing site copy; `faq.md` and `llms.txt` updated). Still to do, for the other apps: one paragraph an AI can quote, covering what the app is, who it's for, price model, platforms and what makes it different. Keep `faq.md`, `llms.txt` and `site-facts.json` in sync (already the pattern).
- [ ] **4.2 Answer-shaped FAQs** [C + AI, M]: from the questions in 0.5, write a direct 1–2 sentence answer to each on the matching page.
- [ ] **4.3 Wikidata entries** [C + You, S] (*prepared 2026-12-19:* QuickStatements for Zuki Apps + 10 apps in `documents/WIKIDATA.md`; you submit): an item for Zuki Apps (developer) and the bigger apps, linked to the store IDs. A neutral, factual entry is allowed; Wikipedia articles are not, until there is independent press.
- [ ] **4.4 Third-party mentions** → Phase 5. These matter more than anything on our own site.
- [ ] **4.5 Monthly re-test** [C]: rerun the 0.5 tracker and add facts where an engine got something wrong or left us out.

## Phase 5: Off-site presence and links

- [ ] **5.1 Directories** [C writes, You submit, S each]:
  - AlternativeTo (registered: one listing per app, set as an alternative to the big names)
  - SaaSHub and Slant
  - AppAgg; for Android, Uptodown and APKPure "developer" profiles
  - BetaList for new apps (Questivo, ToldYa, Tricky Rooms)
  - Claude writes every text and a Chrome-extension prompt to fill the forms.
- [ ] **5.2 Product Hunt, one launch a month** [You + C]:
  - Order: Hush Gallery (text ready, waiting on screenshots), then ZTL Guard (before the spring travel season), Whistle Camera, Noise Meter.
  - A week of real activity on Product Hunt before each launch.
- [ ] **5.3 Communities, written by a person** [You, ongoing; C drafts]:
  - Answer real questions on Reddit (r/ItalyTravel and r/travel for ZTL, r/iphone, r/HIIT, r/drums and r/WeAreTheMusicMakers for TempoLab), Travel Stack Exchange, GIS Stack Exchange (coordinates) and Quora.
  - Help first, mention the app only when it fits, and always say you made it.
  - Never automate posts or votes.
- [ ] **5.4 Press kit page** `/press` [C, S]: logos, icons, screenshots and a one-page fact sheet per app, plus a contact address. Makes it easy for bloggers to write about us.
- [ ] **5.5 Outreach** [C drafts, You send, M]:
  - Travel bloggers who write about Italy driving and ZTL fines
  - Privacy and iPhone-tips sites (Hush Gallery)
  - Fitness bloggers (Power Interval Timer)
  - Israeli tech press and groups (Geektime, Facebook groups), where you are local
- [ ] **5.6 Video** [You post, C prepares, M]:
  - The marketing folders already hold ready videos, such as Hush Gallery reels and YouTube 16:9 cuts.
  - Upload them as YouTube Shorts with descriptions and UTM links. YouTube is indexed by Google and quoted by AI.
  - Repost to TikTok, Instagram and the Facebook page.

## Phase 6: Store search (ASO)

- [ ] **6.1 Keyword sets per app** [C + AI, M]: iOS subtitle + 100-character keyword field + Play short description, researched with store autocomplete and Search Console queries. Claude gives a ready-to-paste sheet per app and language.
- [ ] **6.2 Store screenshots** [C, M per app]: captions that sell the benefit, in the 12 languages. The appstore-screenshots skill can automate this from the marketing folders.
- [ ] **6.3 App Store In-App Events** [You + C, S each]: free featured placement in search and Today. Status 2026-12-17: event text drafted; Time Since can deep-link with `timesince://editor` (opens a new streak); Power Interval Timer has no deep links, so its event opens the app's main screen unless App Store Connect requires a link. Ideas:
  - "New Year: start a streak" (Time Since)
  - "Countdown to New Year" (EventTick)
  - "January workout challenge" (Power Interval Timer)
- [ ] **6.4 Localized store listings** [AI, M]: every live app in the 12 site languages; today many listings are English only.
- [ ] **6.5 Cross-promotion inside the apps** [C, M]: a "More apps by Zuki Apps" screen in each app, linking to the store pages with campaign tags. Free traffic from users we already have.

## Phase 7: Turn visits into downloads

- [ ] **7.1 Store buttons above the fold** [C, S]: on every product page and on the home page (72 of the sessions start there), plus a QR code on desktop.
- [ ] **7.2 Smart App Banner** → 1.3.
- [ ] **7.3 Page speed** [C, M]: Lighthouse on the 10 most visited pages; cut page weight (images, JavaScript) where it hurts mobile.
- [ ] **7.4 Real ratings on the pages** [C, S]: once an app has real ratings, show them and add `aggregateRating` schema. Never before, and never invented.
- [x] **7.5 Store-click funnel** [C, S] (2026-12-19: "Store-click funnel" section in `npm run report:growth`, last 28 days by landing page and by source; first run: home 16%, /timesince 22%, Facebook and ChatGPT 0 clicks): a GA4 exploration from landing page → store_click, by source, to see which pages convert and which only collect visits.

## Phase 8: Keep it running

- [ ] **8.1 Monday** [C]: growth report (0.4); pick the next 3 items from this list.
- [ ] **8.2 Monthly** [C + You]: AI visibility re-test (4.5), one Product Hunt launch, one new tool or guide set, ratings check.
- [ ] **8.3 Every app release** [C]: sync features from the app repo to the site (as with the decoy PIN), update faq.md and llms.txt, deploy. IndexNow then tells Bing.

---

## Suggested order

1. ~~Phase 0 + Phase 1 setup~~ (mostly done; your items are in "What's left").
2. 3.6 New Year posts: time-sensitive, Dec 26 – Jan 7.
3. 4.1–4.2 brand facts for AI engines: Gemini describes Zuki Apps wrongly today.
4. 1.4 ratings fixes in the apps: unlocks store ranking for all 26 apps.
5. 3.2 ZTL Florence guide: proven demand, before the spring travel season.
6. Then Phases 3–6 in parallel: one guide set + one launch a month.

**Rules for every item:** no invented ratings, reviews, store IDs or facts; no automated posting or voting; disclose that you made the app wherever you mention it; commit only when you say so.
