# Check: Ar-Ra'd part 03 (verses 19–31; Sections 3 and 4)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I used the Ar-Ra'd part 01 and 02 checks and earlier glossary decisions for settled renderings.

## What was compared

- **Source.** `/mnt/project-files/13. Ar-Ra'd.pdf`, PDF pp. 22–34 = book pp. 2358–2370. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I used 200–500 dpi crops for the p. 2361 formula, the v. 25 table (p. 2363), the p. 2366 Arabic (يَهۡدِي … and ذِكۡرِ ٱللَّهِ), the v. 30 ഭരമേല്‌പിച്ചിരിക്കുന്നത് (p. 2367) and the line end after വരുകയില്ല (p. 2369). Every `verses.json` `ml` was read against its panel and every `words.json` `ml` against its table, and every `en` against its Malayalam. The text layer was used for spelling only.
- **Scope (point 1).** The part starts at "വിഭാഗം - 3" on p. 2358, below the end of the v. 18 commentary ("… എന്നാണുള്ളത്."). It ends at "… സൂചന." on p. 2370, directly above "വിഭാഗം - 5". The groups are [19], [20–22], [23–24], [25], [26] (Section 3) and [27–29], [30], [31] (Section 4). Confirmed.
- **Page markers (point 11).** [p. 2359]–[p. 2370], one per page. p. 2358 is carried by part 02. Each marker stands at the page's first prose or at the nearest word boundary: p. 2361 inside (8) (അനുസ|രിച്ച്), p. 2363 at സദ്വൃ|ത്തരായ, p. 2364 at "summary" (പ്രസ്താവിച്ചതിന്റെ ചുരുക്കം begins p. 2364), p. 2365 inside the hadith comparison, p. 2367 inside the tasbih bracket, p. 2368 inside the v. 30 paragraph (same paragraph on the image, so the line break before it is now a space), p. 2370 at മുട്ടി | അലക്കുന്ന. Confirmed.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, no normalisation. All 12 bold Quran segments occur byte for byte in their cited verses (13:19 ×2, 13:22, 13:24, 53:39, 13:23, 52:21, 13:27, 13:28 ×2, 13:31 ×2). All 177 `ar` are byte-exact in their verses, in order. No Malayalam letters inside Arabic. Formulas والله الموفق والمعين (p. 2361, 500 dpi) and الله اعلم (p. 2362) are bold.
- **Non-Quran Arabic.** Plain, as printed: (ذكر) (p. 2367), قُرْآن and القرآن (p. 2370).
- **Site text (aid only).** `/mnt/project-files/site-text/013/013_019-031.txt`. It has a stop after വരുകയില്ല (p. 2369), but the print does not. I followed the PDF.
- **Honorifics.** ﷺ 5 (p. 2362 നബി തിരുമേനിﷺ; p. 2365 നബിﷺ, റസൂൽﷺ; p. 2370 ×2). (r) 2 (Qatadah, Ibn Mas'ud). (a) 5 (Nuh, Ibrahim, Lut, Dawud ×2). "the noble Prophet" 3: p. 2362 with ﷺ, and p. 2365 ×2 bare തിരുമേനി, which get no ﷺ. These match the images.

## Translator's points, decided

1. **Scope:** confirmed (above).
2. **Quote marks:** the v. 29 and v. 30 closers are drawn ‘ on the image. The `ml` keeps ‘ as printed and the `en` uses ’, as in part 01 v. 2 (‘അർശി‘ൽ). These are mirrored with no TN: the unclosed ‘നിശ്ചയമായും (v. 27) and ‘അതായത് (v. 28), the unclosed ‘അവരിൽനിന്ന്… (p. 2362), and the unopened …നിരാശപ്പെട്ടിട്ടില്ലേ’ (p. 2370).
3. **ZWNJ and joins:** ഭരമേല്‌പിച്ചിരിക്കുന്നത് (v. 30) has a separated virama at 500 dpi, so the ZWNJ is kept. No other ZWNJ appears. The joins across line breaks are accepted (ഉറ്റാലോചിക്കുകയുള്ളൂ, ഉറപ്പിച്ചതിന്ശേഷം, ജീവിതംകൊണ്ട്, സദ്വൃത്ത).
4. **Image over text layer:** the `ml` follows the images (e.g. v. 22 അക്കൂട്ടർക്കത്രെ, where the text layer has ത്ര; ശ്രേഷ്ഠ on p. 2369).
5. **Slips and punctuation:** അൻ for അവൻ (p. 2366) is rendered by sense, no TN. The stop after "വരുകയില്ല" (p. 2369) is **not** printed (400 dpi, line end), so the supplied stop is removed and the run-on mirrored, as part 01 correction 3 and settled practice (correction 22). The p. 2366 comma run-on (…താണല്ലോ, പുതിയ …) is mirrored. Missing commas are mirrored ("hardship poverty", "fasting almsgiving", "war, famine"). Commas the print does not have are removed (corrections 3, 9, 12–14, 16, 23, 24). In v. 31 the print has one dash (നിമിത്തം-), so the English's added first dash is removed (correction 29).
6. **يَيْأَسِ:** the print has أَفَلَمۡ يَيۡأَسِ (commentary and table). The data file's يَاْيۡـَٔسِ is the same word in Uthmani spelling (extra alif and tatweel), not a different wording. Data form, no TN. 52:21 is the opening of the verse quoted without dots and with no change of wording, so no TN. 53:39 is the whole verse. **New:** p. 2366 prints (يَهۡدِي إِلَيۡهِ مَنۡ أَنَابَ) **without** the waw. The bold segment is now the data substring يَهۡدِيٓ إِلَيۡهِ مَنۡ أَنَابَ (correction 7). This is the opening of a quotation, not a change of wording, so no TN.
7. **ذِكۡرِ ٱللَّهِ (p. 2366):** I kept it bold as Quran. It follows "the remembrance of Allah" directly after the author has quoted بِذِكۡرِ ٱللَّهِ تَطۡمَئِنُّ ٱلۡقُلُوبُ. The image (300 dpi) shows the genitive kasra on the ra, so it is lifted from the verse. The unvowelled (ذكر) on p. 2367 is a plain word and stays plain.
8. **Renderings:**
   - ബുദ്ധിജീവികൾ is "intellectuals", as Ali 'Imran parts 09 and 14. The sense here is the same (researchers and theorists). Part 01's "intelligent beings" stands for a different sense (beings endowed with intelligence), so I did not change it.
   - ഭവനം is "abode", as earlier parts (പരലോക ഭവനം "the abode of the Hereafter"). താവളം does not occur in this part, so there is no collision inside it.
   - Kept: പര്യവസാനം "final outcome"; കരാർ "pact"; ഉറപ്പ് "assurance"; ഉടമ്പടി "covenant"; പ്രതിജ്ഞ "pledge"; പേടിക്കുക "dread" (beside ഭയപ്പെടുക "fear" in the same verse); മംഗളം "blessedness"; മടക്കസ്ഥാനം "place of return"; സത്യനിഷേധികൾ "deniers of the truth" (as earlier parts); നിശ്ചയം "determination" in the commentary and "appointment" for ٱلۡمِيعَادَ.
   - മഹാകാരുണികൻ is "the Supremely Compassionate", kept apart from the glossary's പരമകാരുണികൻ "the Most Compassionate". This follows മഹാപരിശുദ്ധൻ "Supremely Holy" in earlier parts.
9. **Supplied subjects:** accepted where the context gives them: "His describing", "He specially singles out" (p. 2362), "He has made statements", "we have already described" (p. 2366), "His sending down" (p. 2369), "we have described" (p. 2370).
10. **Re-ordered long sentences:** the author's clause order is restored on pp. 2360, 2362, 2364–65, 2368, 2369 and 2370 (corrections 1–2, 5–6, 8, 10–11, 17–21, 25–27).
11. **Page markers:** confirmed (above).
12. **Word tables:** I checked the v. 25 order on a 200 dpi crop. The lines read with each Arabic word before its gloss, and all 18 pairings are right. The v. 31 stop after …പ്പെട്ടു. is printed. The three v. 22 لَهُمۡ glosses are as printed. I compared all 177 pairings.
13. **v. 31 broken construction** (വല്ല ‘ക്വുർആനും’ …, അത്മൂലം …): mirrored. Accepted.

## Corrections (before → after)

1. p. 2360 (2): "Or, fulfilling all the assurances given, to Him, or to the people, on the basis of true faith, and of the pledges with Allah." → "Or, on the basis of true faith, and of the pledges with Allah, fulfilling all the assurances given to Him, or to the people."
2. p. 2360 (6): "Showing patience, desiring the pleasure of the Rabb." → "Desiring the pleasure of the Rabb, showing patience."
3. p. 2360 (6): "hardship poverty, are included" → "hardship poverty are included" (no comma printed).
4. p. 2361 (9): "… more tactful and lighter, all such things are of this kind." → "… more tactful and lighter and the like are all of this kind." (ആദിയായവയെല്ലാം, no comma).
5–6. p. 2362: "Allah has made clear in these verses that the intent … in rapid succession." → "That the intent … in rapid succession, Allah has made clear in these verses." (author's order).
7. p. 2366: bold **وَيَهۡدِيٓ إِلَيۡهِ مَنۡ أَنَابَ** → **يَهۡدِيٓ إِلَيۡهِ مَنۡ أَنَابَ** (no waw printed).
8. p. 2363–64: "The summary of what Allah has stated in this verse is that, therefore, while … Hell *[p. 2364]*." → "Therefore that while … the abode that is Hell is the *[p. 2364]* summary of what Allah has stated in this verse." (author's order; the marker is moved to where p. 2364 begins).
9. p. 2364: "patience and impatience, is known" → "patience and impatience is known" (no comma printed).
10. p. 2364: "… there is, moreover, no place beyond that to be assigned to the worldly life, other than that it is merely an insignificant, nominal thing." → "… other than the worldly life being merely an insignificant nominal thing, there is, moreover, no place beyond that to be assigned to it." (author's order; no comma printed).
11. p. 2365: "I am in this world only like a rider who … went away." → "Only like a rider who … went away, am I in this world." (author's order).
12. p. 2366: "no fears and anxieties, or confusions," → "no fears and anxieties or confusions,".
13. p. 2366: "tranquil, and without agitation, and contented, and along with that" → "tranquil and without agitation, and contented and along with that".
14. p. 2366: "thoughts and feelings, will all be controlled" → "thoughts and feelings will all be controlled".
15. p. 2367–68: the line break before *[p. 2368]* → a space (one paragraph on the image).
16. p. 2368: "in Allah, the Supremely Compassionate, and showing" → "in Allah the Supremely Compassionate and showing" (മഹാകാരുണികനായ അല്ലാഹുവിൽ, no commas).
17. p. 2368: "you stand firm indeed in tawhid, entrusting everything to Him." → "entrusting everything to Him, you stand firm indeed in tawhid." (author's order).
18. p. 2369: "… it has not happened that any mountains moved away, displaced from their position, or that the earth split … or that it became possible …" → "… any mountains moving away displaced from their position, or the earth splitting and tearing apart and going into pieces, or its becoming possible to hold conversation with people who had died has not happened." (author's order).
19. p. 2369: "there is no justification for the disbelievers going on saying such things as, if this Quran is true, why does he not show us such and such signs [DOUBT]." → "the saying, if this Quran is true, why does he not show us such and such signs [DOUBT], and the like, that the disbelievers keep on saying has no justification." (author's order: …എന്നും മറ്റും അവിശ്വാസികൾ പറഞ്ഞുകൊണ്ടിരിക്കുന്നതിന് ന്യായമില്ല). The DOUBT now also gives "you" as an option.
20. p. 2369: "He knows who are the ones who deserve …" → "Who are the ones who deserve … and who are willing for it, He knows."
21. p. 2369: "Either among themselves indeed, or in places near them in such a way that a life at ease is not possible for them, they will keep on …" → "Either among themselves indeed, or else in such a way that a life at ease is not possible for them in the places near them they will keep on …" (author's order; അല്ലെങ്കിൽ "or else").
22. p. 2369: "will never undergo change. All this is the gist" → "will never undergo change all this is the gist" (no stop printed; mirrored).
23. p. 2369: "befalling the mushriks, are well known" → "befalling the mushriks are well known".
24. p. 2369: "the sentence **…**, as seen in the translation-, the meaning" → "the sentence **…** as seen in the translation- the meaning" (no comma printed).
25. p. 2369–70: "The explanation seen above is one made by assigning to the sentence … the meaning ‘…’" → "It is by assigning to the sentence … the meaning ‘…’ that the explanation seen above has been made." (author's order).
26. p. 2370: "Then the purport of this will be that, until …, the Prophet ﷺ will keep on conquering, one by one, the lands in its surroundings." → "That until the victory of Islam is completed by way of the conquest of Makkah the Prophet ﷺ will keep on conquering the lands in its surroundings one by one will then be the purport of this." (author's order; no commas printed).
27. p. 2370: "It is clear that the saying ‘Quran’ … (the Zabur)." → "That the saying ‘Quran’ … (the Zabur) is clear."
28. `words.json` v. 26 بِٱلۡحَيَوٰةِ (ജീവിതംകൊണ്ട്, ജീവിതത്തിൽ): "in the life, in the life" → "with the life, in the life".
29. `verses.json` v. 31: "Those who disbelieved- because of what they did- some …" → "Those who disbelieved because of what they did- some …" (one dash printed).
30. `words.json` v. 27 لَوۡلَآ أُنزِلَ: "could not be brought down" → "could it not be brought down" (ഇറക്കപ്പെട്ടുകൂടേ).
31. `words.json` v. 25 مِيثَٰقِهِۦ (അതിനെ ഉറപ്പിച്ചതിന്റെ): "its having been made firm" → "of having made it firm" (active in the Malayalam).

## Open DOUBTs and TNs

- 1 DOUBT: p. 2369 കാണിച്ചുതരുന്നില്ല, subject not printed. "he" (the Prophet) is supplied; "He" (Allah) and "you" are possible.
- 0 TNs.

## New terms

- മഹാകാരുണികൻ "the Supremely Compassionate"; ബുദ്ധിജീവികൾ "intellectuals" (as Ali 'Imran 09, 14); ഭയപ്പാട് "fear"; പേടിക്കുക "dread"; മുട്ടി അലക്കുന്ന സംഭവം "knocking and pounding event"; കരാർനിശ്ചയം "the appointment of the pact"; നാമമാത്ര വസ്തു "nominal thing"; മനസാ- വാചാ-കർമണാ "in mind- in speech-and in deed".

## Points for the reviewer

- p. 2369: the run-on "… will never undergo change all this is the gist …" mirrors the missing stop, as settled practice says (the site text has a stop).
- In the v. 31 table وَعۡدُ ٱللَّهِ, വാഗ്ദാനം is "the pledge", as an earlier table's "His promise, His pledge". പ്രതിജ്ഞ is also "pledge" on p. 2360, while വാഗ്ദാനങ്ങൾ there is "promises". If you want separate words, say so.
- v. 31 table لَهَدَى: "(that) He would indeed have put on right guidance" for …ചെയ്തിരുന്നു (വെന്ന്). The Malayalam tense is past perfect in a counterfactual, so it is kept as "would have".
- Restoring the author's order leaves some long English sentences with the main verb at the end (pp. 2363–64, 2369–70).

## Script checks

- 13 of 13 verse `ml` and 177 of 177 table `ml` compared with the images.
- All 177 `ar` byte-exact in order; 12 bold Quran segments byte-exact in their cited verses; والله الموفق والمعين and الله اعلم bold; no Malayalam letters inside Arabic.
- Honorifics: ﷺ 5, (r) 2, (a) 5, "the noble Prophet" 3 (bare തിരുമേനി 2).
- `npm run check`: see the usage log row.
