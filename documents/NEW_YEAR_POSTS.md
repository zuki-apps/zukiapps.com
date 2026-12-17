# New Year 2027 posts: ready to paste

For the Zuki Apps social accounts. Goal: send people to https://zukiapps.com/new-year-resolutions before January 1.
Facts match the page (checked 2026-12-17). Each link carries a campaign tag, so GA4 shows which post brought visits (Reports → Acquisition → Traffic acquisition, filter campaign `new-year-2027`).

## Schedule

| When | Where | Post |
|---|---|---|
| Fri Dec 26 | Facebook, Instagram | 1. The plan (English) |
| Sun Dec 28 | Facebook (Hebrew audience) | 2. Hebrew post |
| Tue Dec 30 | Facebook, Instagram, X/Threads | 3. One app per resolution |
| Thu Jan 1 | Facebook, Instagram stories | 4. "Day 1" |
| Wed Jan 7 | Facebook, Instagram | 5. "Still going?" |

Do not post the same link to Reddit or forums as an ad. If someone there asks how to keep a resolution, answer the question and mention the page only if it helps, saying you made the apps.

---

## 1. The plan (English): Dec 26

**Image:** `public/images/timesince/promo-google-1200x628.png` (Facebook) · `public/images/timesince/promo-mascot.png` (Instagram, square)

> Most New Year's resolutions fade by February. Not because people lack willpower, but because the goal is too big and nobody keeps score.
>
> A plan that works:
> 1. One resolution, not five, and make it specific: "walk 20 minutes a day", not "get fit".
> 2. Decide how you'll measure it: days in a row, a daily count, a workout, or a date to reach.
> 3. Track it every day, somewhere you'll see it.
> 4. Miss a day? Start again the next morning.
> 5. Set milestones: 30, 66 and 100 days.
>
> We put the plan, and the free app for each kind of resolution, on one page:
> https://zukiapps.com/new-year-resolutions?utm_source=facebook&utm_medium=social&utm_campaign=new-year-2027&utm_content=plan

Instagram: links in captions don't click. Use "Link in bio" and put the link (with `utm_source=instagram`) in the bio until Jan 7.

---

## 2. Hebrew post: Dec 28

**Image:** `public/images/timesince/promo-google-1200x628.png`

The New Year page is in English, so this post links to the Hebrew app pages.

> ההחלטות לשנה החדשה נגמרות בדרך כלל עד פברואר. לא בגלל חוסר כוח רצון, אלא כי המטרה גדולה מדי ואף אחד לא סופר.
>
> מה עובד:
> • החלטה אחת, ספציפית: "הליכה של 20 דקות ביום", לא "להיות בכושר".
> • לבחור איך מודדים: ימים ברצף, ספירה יומית, אימון או תאריך יעד.
> • לעקוב כל יום, במקום שרואים.
> • פספסתם יום? מתחילים שוב למחרת.
>
> ארבע אפליקציות חינמיות שלנו, אחת לכל סוג החלטה:
> ⏱️ להפסיק הרגל או לבנות רצף: Time Since
> https://zukiapps.com/he/timesince?utm_source=facebook&utm_medium=social&utm_campaign=new-year-2027&utm_content=he
> 🔢 לספור כל יום (מים, שכיבות סמיכה): TallyNudge
> https://zukiapps.com/he/tally-nudge?utm_source=facebook&utm_medium=social&utm_campaign=new-year-2027&utm_content=he
> 💪 אימונים קצרים (טבטה של 4 דקות): Power Interval Timer
> https://zukiapps.com/he/power-interval-timer?utm_source=facebook&utm_medium=social&utm_campaign=new-year-2027&utm_content=he
> 📅 ספירה לאחור ליעד: EventTick
> https://zukiapps.com/he/eventtick?utm_source=facebook&utm_medium=social&utm_campaign=new-year-2027&utm_content=he

---

## 3. One app per resolution (English): Dec 30

**Images:** a carousel of 4:
- `public/images/timesince/promo-google-1200x628.png`
- `public/images/tally-nudge/og.webp`
- `public/images/power-interval-timer/promo-google-1200x628.png`
- `public/images/eventtick/og.webp`

> Pick your 2027 resolution, then pick the app:
>
> 🚭 Quit something, or keep a daily streak → Time Since. Counts the days, with goal rings and Home Screen widgets.
> 💧 Count it every day (water, push-ups, pages) → TallyNudge. One giant button.
> 💪 Exercise more → Power Interval Timer. A Tabata is 20 s work, 10 s rest, 8 rounds: 4 minutes.
> 📅 Give the goal a date → EventTick. Count down to day 100, a first 5K, a trip.
>
> All free on iPhone and Android. Premium is a one-time purchase, never a subscription.
> https://zukiapps.com/new-year-resolutions?utm_source=facebook&utm_medium=social&utm_campaign=new-year-2027&utm_content=apps

**X / Threads** (under 280 characters):

> 2027 resolution? Pick one, measure it, track it daily.
> Quit or streak → Time Since
> Count it → TallyNudge
> Train → Power Interval Timer
> Give it a date → EventTick
> Free on iPhone & Android:
> https://zukiapps.com/new-year-resolutions?utm_source=x&utm_medium=social&utm_campaign=new-year-2027

---

## 4. "Day 1": Jan 1

**Image:** `public/images/timesince/promo-mascot-9x16.png` (story, 9:16)

> Day 1. 🎆
> Start the streak today, and let your phone keep count.
> https://zukiapps.com/new-year-resolutions?utm_source=facebook&utm_medium=social&utm_campaign=new-year-2027&utm_content=day1

Instagram story: add a link sticker with the same URL (`utm_source=instagram`).

---

## 5. "Still going?": Jan 7

**Image:** `public/images/power-interval-timer/promo-mascot-9x16.png` (story) or `promo-google-1200x628.png` (feed)

> One week in. Still going? 👏
> Missed a day? That's normal. A 2009 study on habits found that missing one day did not noticeably set people back. Start again today.
> https://zukiapps.com/new-year-resolutions?utm_source=facebook&utm_medium=social&utm_campaign=new-year-2027&utm_content=week1

---

## After the campaign

- **Jan 8:** Claude pulls the campaign numbers: visits and store clicks by `utm_content`, and which app got the most clicks.
- **December 2027:** update the year in the page copy (`messages/shared/en.json` → `newYear`) and reuse these posts.
