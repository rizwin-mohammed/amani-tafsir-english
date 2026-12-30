# Check: Ibrahim part 01 (meta.json, intro, verses 1–3)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Ar-Ra'd part 01 check and the Yunus 05 check (letter-difference rule) for their decisions.

## What was compared

- **Source.** `/mnt/project-files/14. Ibrahim.pdf` (55 pages, 524×708 pt; PDF title "PAGE NO 2382 - 2436"), PDF pp. 2–16 = book pp. 2383–2397. I rendered every page myself at 150 dpi (gray) and compared every sentence of `intro.md` and `commentary.md` with the images, in order, footnotes included. I used 300–1200 dpi crops for the Arabic names on pp. 2383, 2384, 2385 (نَمْرُود), 2386 (كُوش بن حام, حَمُورَابِي, نينوى), 2389 (فره ادم), 2393 (the 62:2 quotation, اسْرَائِيل). Every `verses.json` `ml` was read against the panel and every `words.json` `ml` against the table, and every `en` against its Malayalam. The text layer (ml2uni) was used for spelling only.
- **Scope (translator's point 1).** PDF p. 1 (book 2382) is a divider page with no visible text; its text layer has only the running header. The intro runs from the cartouche سورة ابراهيم on p. 2383 to "… നൽകട്ടെ. آمين" on p. 2395; then the Bismillah and the v. 1–3 panel (p. 2395), the table and commentary (p. 2396), ending "… ഉപയോഗിച്ചു കാണുന്നത് الله اعلم" on p. 2397 directly above the v. 4 panel. No വിഭാഗം heading is printed, so none is added. Source range 2382–2436 in meta.json confirmed (p. 55 prints 2436). Confirmed.
- **Page markers.** [p. 2383]–[p. 2395] in the intro, [p. 2396]–[p. 2397] in the commentary, one per page, each at the start of the page's prose or the nearest word boundary when a word breaks across the page. Confirmed.
- **meta.json.** title_ml സൂറതു ഇബ്റാഹീം as printed; "Volume 4" not printed (as Ar-Ra'd). Status "draft". Accepted.
- **Quran Arabic (byte-exact check).** Script, plain `seg in verse`, no normalisation: 6:74, 14:37 (×2 segments), 2:127 (with the data file's pause mark, as Al-A'raf 16 / Yusuf 04), 2:128 (×2), 62:2, 22:78, 2:124, 37:112, 1:1, 14:1 ٱلنُّورِ and ٱلظُّلُمَٰتِ: 13 segments, each found in the verse the author cites. All 34 `ar` byte-exact in 14:1–3, in order (tables join). Bold non-Quran: cartouche سورة ابراهيم, الله اعلم ×2, آمين. No Malayalam letters inside Arabic.
- **Honorifics.** ﷺ 9 (p. 2389 ×3, 2391, 2392, 2393 ×2, 2396 ×2), (a) 64 (equal to the (അ) count of the text layer for these pages), (r) 0; "noble Prophet" 4 (തിരുമേനി, each with ﷺ). No (a) is added where the print has none (e.g. "the Prophet Lut", "the Prophet Yusha'").
- **Site text (aid only).** `/mnt/project-files/site-text/014/`; it has പടം 6 where the print has പടം 4 (p. 2384 footnote). The print is followed.

## Translator's points, decided

1. **Scope:** confirmed (above).
2. **Footnote ണ്ട dropouts** (pp. 2384–2385 footnotes): on the images the ണ്ട glyph is missing (രാജ്യമു്., പ്രസിദ്ധപ്പെടുത്തിക്ക രു, കുപിടിക്കാൻ, …കൊരിക്കുന്ന, കുകിട്ടിയിരിക്കുന്നു). Read by sense, no TN. Accepted.
3. **Pushpin footnote mark** (p. 2385) rendered "(†)". Accepted.
4. **Footnote placement:** each note after its paragraph; "പടം 4" as printed. One footnote was missing (correction 1).
5. **Mirrored run-ons:** "(هَاجر) if only …", "ماءزمزم" (no stop), "(الحَجَر الاسود) while …", "(**…ٱلۡعَلِيمُ**) when …", "(الكعبة) raised up … among the long prayers", the stray stop "indeed. is the position". All on the images. Accepted.
6. **Unclosed quotes and brackets:** Genesis bracket (p. 2388), the newspaper items, Ve.Pu.Ni. item 3, the (2) Bible quote, ‘uncivilised, … : on the images. Mirrored. Accepted.
7. **62:2 (p. 2393):** at 1200 dpi the print has هو الذى بعث فى الاميين رسولا . . . . with **two** ya (الاميين), unvowelled. The data file has ٱلۡأُمِّيِّـۧنَ (one ya plus the small high ya mark). Writing the small ya as a full ya is a spelling convention (like the full alif for a dagger alif, Yunus 05), as is ى for ي in الذى/فى; no letter of the word is added or dropped. No TN. Data-file words 1–6 bold. Reviewer point below.
8. **TN Al-Baqarah 127, 128:** verified on the data file: prayer (1) "make the two of us Muslims … accept our repentance … التواب الرحيم" is 2:128; prayer (2) "raise up among them a Rasul …" is 2:129; رَبَّنَا تَقَبَّلۡ مِنَّآۖ … is 2:127. TN kept.
9. **Panel/table quote forms:** v. 1 ‘അലിഫ്-ലാം -റാ’ (panel), അലിഫ്- ലാം-റാ’ (table) as printed. Accepted.
10. **Readings by sense / slips:** പുരാതവസ്തു "archaeological" (p. 2385 footnote) read by sense, no TN. Accepted.
11. **Renderings:** Ve.Pu.Ni. (വേ.പു.നി.), Ibrani/Ibri for അബ്രാനീ/അബ്‌രീ, "a Qibti woman", മറുകൈ "counter-move", തന്റേടം "boldness", പടം "figure", പു:/ല: "vol:/no:", മാർഗം "way"/പാത "path", പ്രതാപശാലി "the Majestic", സ്തുത്യർഹൻ "the Praiseworthy", വഴിപിഴവ് "error", വക്രത "crookedness", കഷ്ടം "woe": checked against earlier word tables (പ്രതാപശാലി "the Majestic" 9×, സ്തുത്യർഹൻ "Praiseworthy", വഴിപിഴവ് "error", വക്രത "crookedness", കഷ്ടം "woe"). Accepted.
12. **Long sentences in author's order:** accepted, one clause moved back (correction 3).
13. **Page markers:** confirmed.
14. **Arabic vowel marks of names:** crops confirm تَارح, سَام بن نوح, كُوفَى, حَارَان, نَمْرُود, كُوش بن حام, حَمُورَابِي, سَارَة, مَرْوَة, كَنْعَان. اسْرَائِيل has no kasra under the alif (correction 7).

## Corrections (before → after)

1. p. 2388 footnote (\*\*) was missing → added "> **Note:** (\*\*) See figures 1, 3." after its paragraph (the Palestine/Lut paragraph that ends on p. 2389).
2. p. 2383: "According to the reckoning of the Bible (the one in the Tawrat)" → "… (in the Tawrat)" ("the one" not printed).
3. p. 2384: "He used to stay changing place again and again, together with his father, and otherwise." → "Together with his father, and otherwise, he used to stay changing place again and again." (author's clause order).
4. p. 2388: "they were in fear … All who were in the land enemies." → "they are in fear … All who are in the land enemies." (ഭയന്നുകൊണ്ടിരിക്കുകയാണവർ, present as printed).
5. p. 2390: "Then in Makkah there was no human habitation" → "there is no human habitation" (ജനവാസമില്ല, present; the passage is in the historic present).
6. p. 2394 Genesis 22: "your son, your only-begotten Isaac whom you love indeed.....)" → "your son, whom you love- your only-begotten Yishaq indeed.....)" (printed order and dash; യിസ്ഹാക്ക് "Yishaq" as in the same paragraph).
7. p. 2393: (اِسْرَائِيل) → (اسْرَائِيل) (no kasra under the alif on the 1000 dpi crop).
8. p. 2389 line break inside the paragraph before "made the dwelling into two places" joined (formatting).
9. p. 2396 gist: "this is the Scripture that We have sent down to you (O Prophet,)." → "this is the Scripture that (O Prophet,) We have sent down to you." (printed position of (നബിയേ)).
10. `words.json` v. 3: يَسۡتَحِبُّونَ "അവർ സ്നേഹം കാണിക്കും" "they show love" → "they will show love"; وَيَصُدُّونَ "…വിടുകയും ചെയ്യും" "and they turn (push) away" → "and they will turn (push) away"; وَيَبۡغُونَهَا "…ആഗ്രഹിക്കുകയും ചെയ്യും" "(and they desire for it" → "(and they will desire for it" (-ും as "will", as earlier tables).
11. DOUBT wording widened (no claim made): p. 2384 nazhika — adds the option "mile" (നാഴികക്കല്ല് "milestone"); footnote Talbalat — adds the options Tell Balata / Shechem for തൽബലാത്ത് / ശിശംഗ.

## Open DOUBTs and TNs

- 5 DOUBTs: p. 2384 നാഴിക (unit of distance); p. 2384 footnote തൽബലാത്ത്; p. 2386 "ഭാഗം 201)." (no source named, bracket unopened); p. 2391 തിടുക്കം "straits"; p. 2393 ലക്ഷ്യങ്ങൾ "evidences" (standing DOUBT).
- 1 TN: p. 2393 Al-Baqarah 127, 128 = 2:128–129.

## New terms

- വേദപുസ്തക നിഘണ്ടു "Vedapusthaka Nighantu (Dictionary of the Scripture)", Ve.Pu.Ni.; മറുകൈ "counter-move"; തന്റേടം "boldness"; പടം "figure"; ഉമ്മറപ്പടി "threshold"; ക്വിബ്ത്തിക്കാരി "a Qibti woman"; ചേലാകർമം "circumcision"; ദുരാചാരം "evil practices".

## Points for the reviewer

- 62:2 (p. 2393): the print writes الاميين with two ya where the Uthmani text has one ya and a small high ya. Treated as a spelling convention (no TN). If you count the full ya as an added letter, a TN would be due.
- The book refers to maps (പടം 1–4) that are not in this part's pages; the notes keep "See figure N" as printed.
- Present tenses in the Makkah narrative (pp. 2388, 2390–2392) mirror the print's historic present.

## Script checks

- 3 of 3 verse `ml` and 34 of 34 table `ml` compared with the images.
- 13 bold Quran segments (incl. Bismillah) and all 34 `ar` byte-exact, tables join; الله اعلم ×2 and آمين bold.
- Honorifics: ﷺ 9, (a) 64, (r) 0, "noble Prophet" 4.
- `npm run check`: see the usage log row.
