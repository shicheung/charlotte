# Charlotte's Treehouse (`shicheung/charlotte`)

A safe, bilingual (English & Traditional Chinese / Cantonese & Mandarin), distraction-free YouTube learning hub crafted for an 8-year-old's whole-person development—optimized for iPad, phone, and desktop.

## Features
- **Six Whole-Person Worlds:** Science & Nature, Art & Music, Stories & World, Heart & Character, Move & Wellness, and Think & Make.
- **Bilingual Experience:** Instant `EN / 繁中` interface switch plus spoken-language filters (`English`, `Cantonese 粵語`, `Mandarin 國語`).
- **Distraction-Free Theater Player:** Privacy-enhanced `youtube-nocookie.com` embeds with no comments, no sidebar recommendations, and curated sibling videos inside the hub.
- **Charlotte's Explorer Passport:** Local-only favorites, watched history, and daily 6-pillar balance stamps encouraging healthy variety across topics.
- **Gentle 20-Minute Eye-Rest Reminder:** Tracks active watch time and invites Charlotte to do a playful 20-second `20-20-20` eye-rest & stretch break (configurable in Passport → Parent Corner).

## How to Add or Edit Videos
All pillars, trusted channels, and curated videos live in `data/catalog.json`. To add a new video, append an entry to the `videos` array with its 11-character YouTube `id`, `pillar`, `channelId`, `lang` (`en`, `yue`, or `cmn`), `duration`, `minutes`, bilingual `title`, and bilingual `summary`.
