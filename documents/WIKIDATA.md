# Wikidata entries (growth plan 4.3)

Prepared 2026-12-19. **[You]** submit; nothing here is live yet.

Facts come only from the site (`public/site-facts.json`, `public/llms.txt`, the app pages). Wikidata allows a neutral item for a company or app that public sources such as store listings can confirm. No Wikipedia article until there is independent press.

## How to submit

1. Sign in at wikidata.org, so the edits carry your account. On the Zuki Apps item, add a short note on its talk page that you are the developer: say who you are, don't hide it.
2. Open QuickStatements (quickstatements.toolforge.org) → New batch → paste **Step 1** → Run. Copy the new Q-number for Zuki Apps.
3. In **Step 2**, replace every `Q_ZUKI` with that Q-number, paste, Run.
4. Before each run, check that QuickStatements reads every property as expected: its preview names each property. If one shows a different name, stop and fix that line.
5. Add the Q-numbers below, then ask Claude to put the Zuki Apps item in `sameAs` (Organization markup, `site-facts.json`).

Properties used: P31 instance of · P17 country · P571 inception · P856 official website · P178 developer · P306 operating system · P3861 App Store app ID · P3418 Google Play Store app ID. Items: Q1058914 software company · Q801 Israel · Q620615 mobile app · Q48493 iOS · Q94 Android.

## Step 1: Zuki Apps (developer)

```
CREATE
LAST|Len|"Zuki Apps"
LAST|Den|"Israeli mobile app developer"
LAST|Aen|"DreamBit Apps"
LAST|P31|Q1058914
LAST|P17|Q801
LAST|P571|+2021-00-00T00:00:00Z/9
LAST|P856|"https://zukiapps.com"
```

"DreamBit Apps" is listed as an alias because the same developer published under that name from 2012 to 2016 (site-facts `formerName`).

## Step 2: the ten biggest apps (both stores live)

```
CREATE
LAST|Len|"Hush Gallery"
LAST|Den|"private photo and video gallery app for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6756169045"
LAST|P3418|"com.zuki.apps.hushGallery"
LAST|P856|"https://zukiapps.com/hush-gallery"
CREATE
LAST|Len|"Whistle Camera"
LAST|Den|"hands-free camera app triggered by a whistle, for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"1037716421"
LAST|P3418|"com.zuki.apps.whistlecamera"
LAST|P856|"https://zukiapps.com/whistle-camera"
CREATE
LAST|Len|"ZTLGuard"
LAST|Den|"Italy ZTL (limited traffic zone) alert app for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6816073300"
LAST|P3418|"com.zuki.apps.ztlguard"
LAST|P856|"https://zukiapps.com/ztl-guard"
CREATE
LAST|Len|"Noise Meter — Shusher"
LAST|Den|"decibel meter app for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6763019075"
LAST|P3418|"com.zuki.apps.noisemeter"
LAST|P856|"https://zukiapps.com/noise-meter-shusher"
CREATE
LAST|Len|"Power Interval Timer"
LAST|Den|"Tabata and HIIT interval timer app for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6758246007"
LAST|P3418|"com.zuki.apps.powerintervaltimer"
LAST|P856|"https://zukiapps.com/power-interval-timer"
CREATE
LAST|Len|"GEO Calc"
LAST|Den|"offline WGS84 coordinate converter app for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6787519144"
LAST|P3418|"com.zuki.apps.geocalc"
LAST|P856|"https://zukiapps.com/geo-calc"
CREATE
LAST|Len|"Football Trivia Master"
LAST|Den|"football quiz game for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6760652362"
LAST|P3418|"com.zuki.apps.footballtrivia"
LAST|P856|"https://zukiapps.com/football-trivia"
CREATE
LAST|Len|"ZuList"
LAST|Den|"shared shopping list app for iOS and Android"
LAST|Aen|"ZusList"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6753878439"
LAST|P3418|"com.zuki.apps.zulist"
LAST|P856|"https://zukiapps.com/zulist"
CREATE
LAST|Len|"Time Since"
LAST|Den|"streak tracker app for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6787023926"
LAST|P3418|"com.zuki.apps.timesince"
LAST|P856|"https://zukiapps.com/timesince"
CREATE
LAST|Len|"TempoLab Pro"
LAST|Den|"tempo and pitch practice app for musicians, for iOS and Android"
LAST|P31|Q620615
LAST|P178|Q_ZUKI
LAST|P306|Q48493
LAST|P306|Q94
LAST|P3861|"6760204327"
LAST|P3418|"com.zuki.apps.tempolabpro"
LAST|P856|"https://zukiapps.com/tempo-lab-pro"
```

## Q-numbers (fill in after submitting)

| Item | Q-number |
|---|---|
| Zuki Apps | |
