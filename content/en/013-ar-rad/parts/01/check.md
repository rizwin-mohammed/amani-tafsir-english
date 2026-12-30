# Check: Ar-Ra'd part 01 (meta.json, intro, verses 1–11; Section 1 and Section 2 up to v. 11)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Yusuf part 01 and Hud part 01 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/13. Ar-Ra'd.pdf` (45 pages, 524×708 pt), PDF pp. 1–13 = book pp. 2337–2349. I rendered every page myself at 150 dpi (gray) and compared every sentence of `intro.md` and `commentary.md` with the images, in order. I used 300–900 dpi crops for ‘അർശി‘ൽ and അവധി വ|രേക്കും (p. 2337), the stop in the v. 2 table and القُدَرة (p. 2338), യാതൊരുവനുമത്രേ (v. 3 table, p. 2340), കല്‌പനയാൽ (v. 11 panel, p. 2346) and the page number on PDF p. 45. Every `verses.json` `ml` was read against its panel and every `words.json` `ml` against its table, and every `en` against its Malayalam. The text layer (ml2uni) was used for spelling only.
- **Scope (translator's point 1).** The part runs from the cartouche سورة الرعد on p. 2337 to the end of the v. 11 commentary at the top of p. 2349 ("… അല്ലാഹുവിന് മാത്രമേയുള്ളൂ."), directly above the v. 12 panel. The groups are [1–2], [3–4], [5], [6–7] (Section 1) and, after "വിഭാഗം - 2" on p. 2344, [8–10], [11]. Confirmed.
- **Page markers.** [p. 2337] in the intro; [p. 2338]–[p. 2349] in the commentary, one per page. Each stands where the page's prose starts, or at the nearest word boundary (p. 2339 after the sentence that ends അർത്ഥമായിരിക്കും; p. 2341 at "that is not because"; p. 2342 inside the (10) list; p. 2343 inside the v. 5 commentary; p. 2348 inside the Mujahid report; p. 2349 inside item 3). Every page has prose. Confirmed.
- **meta.json.** title_ml സൂറതു റഅ്ദ് as printed; the last page, 2381, is confirmed on the image of PDF p. 45. "Volume 4" is not printed; it is derived the same way as Yusuf's and Hud's meta.json (both "Volume 4", not printed). Status "draft". Accepted.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, no normalisation. The Bismillah (1:1), 13:2 (×4 segments), 7:54/10:3/13:2 ٱسۡتَوَىٰ عَلَى ٱلۡعَرۡشِ, 30:41, 13:11 (×7 segments) and 8:25 all occur byte for byte. All 156 `ar` are byte-exact in their verses, in order. None needed re-copying. The other bold Arabic is الله اعلم (p. 2343) and the cartouche سورة الرعد.
- **References.** 7:54, 10:3 and 57:4 contain ٱسۡتَوَىٰ عَلَى ٱلۡعَرۡشِ (checked in the data file). 32:4 contains it; 32:14 does not (see correction 1).
- **Non-Quran Arabic.** Plain, as printed: الرعد (intro), القُدَرة, صفة, the Bukhari gloss ملائكة حفظة تعقب الاولى منها الاخرى. No Malayalam letters inside Arabic.
- **Site text (aid only).** `/mnt/project-files/site-text/013/013_001-018.txt`. It has സജദഃ 4, القدرة (unvowelled), ഈന്ത്, and ഭൗതിക ദൃഷ്ടികൾ on p. 2347. The PDF image is followed throughout.
- **Honorifics.** ﷺ 5 (pp. 2344 ×3, 2346, 2347), (r) 6 (Ibn 'Umar, Bukhari, Ibn 'Abbas, Mujahid, 'Ali, Abu Bakr Siddiq), (a) 0. These match the images. The "saying of the Prophet" (നബിവചനം, p. 2348) has no printed honorific and none is added.

## Translator's points, decided

1. **Scope:** confirmed (above).
2. **v. 1 hyphens** ‘അലിഫ്-ലാം-മീം-റാ’: printed with hyphens in the panel; the table has commas. Kept.
3. **v. 2 ml:** ‘അർശി‘ൽ (both marks drawn as opening quotes, 400 dpi) kept as printed. അവധിവരേക്കും: the line breaks after വ; the panel is letter-spaced in justification and the text layer marks the gap as a justification joint (അവധി- -വരേക്കും); the commentary prints അവധിവരെ joined. Joined form kept. "(നിറുത്തി) യവൻ" with the space, as printed.
4. **القُدَرة:** 900 dpi crop shows damma on the qaf and **fatha** on the dal. Kept as printed, with a TN (correction 2), as Yusuf's رُأيَا.
5. **Stop after "…ചെയ്യുന്നത്" (p. 2338):** the image has no stop before عَمَد. Settled practice and the An'am p. 1546 precedent mirror a missing stop even where it makes a run-on, so the added stop is removed (correction 3). Unopened/unclosed quotes and brackets (p. 2338 "…അല്ലാഹു’", p. 2347 Bukhari gloss, p. 2348 Mujahid and 'Ali reports, 30:41 and 8:25 brackets closed only by the reference) are mirrored, no TN.
6. **v. 8 stray ’ and stray stop:** both on the image (അറിയുന്നു;’ … വരുത്തുന്നതും.). The ’ was mirrored; the stop now is too (correction 5).
7. **Image over text layer:** the text layer's ത്ര for ത്രെ, ശ്രഷ്ഠ for ശ്രേഷ്ഠ, അഗ്ഗുത for അത്ഭുത, and spurious ZWNJs (ദൃഷ്‌ടാന്ത, ഖണ്‌ഡ) are converter errors; the `ml` follows the images. v. 3 table യാതൊരുവനുമത്രേ (long ē) confirmed at 400 dpi.
8. **Joined forms across line breaks:** accepted (ഈത്തപ്പനകളും, കണ്ടുമുട്ടുന്നതിനെപ്പറ്റി, തുടർന്നുവരുന്നചില as printed, ബുദ്ധി കൊടു (ത്തു ഗ്രഹി) ക്കുന്ന with the space the translator gave; the line breaks inside the bracket and either is possible). **ZWNJ in കല്പനയാൽ:** the 600 dpi crop shows a separated virama on ല് before പ, so the ZWNJ is restored (correction 6), as Al-A'raf's കല്‌പിച്ച. The table's കൽപനയാൽ has a chillu ൽ, as printed.
9. **Slips by sense, no TN:** നൽകുവാനമുള്ള (p. 2349, for …നുമുള്ള), സംഭവിക്കുയുള്ളു (p. 2346), അല്ലാഹ് (p. 2346). Accepted.
10. **Renderings:** ഇണ "mate" — now also in v. 3 and its table, as Hud 11:40 "mates, two (each)" / "two mates" (correction 4). ഇണച്ചം "offshoot", ആകർഷണശക്തി "force of attraction", വിശേഷണം "adjective", കുഴപ്പം "disorder", വിധി നിശ്ചയം "decreed determination", ‘Qada'qadr’ (no hyphen printed here; An-Nisa 16 'qada'qadr', An'am 10 ‘Qada'-Qadr’ where a hyphen is printed), വേണ്ടാ "Never mind", ബുദ്ധിജീവികൾ "intelligent beings", ലക്ഷ്യദൃഷ്ടാന്തം in the panel "evidence and sign" (word-table gloss, no DOUBT needed), യുക്തമായ ലക്ഷ്യം "a fitting aim", reference short forms "(Bu.Mu.)", "(Da; Ti; Na)", "Su:" for സൂഃ. Kept.
11. **Supplied subjects:** "we have explained" (p. 2339), "He states", "He gives", "When He does take" (p. 2344), "she gives birth" (p. 2345): each verb is active with the subject clear from context. Accepted.
12. **p. 2343 ഞങ്ങൾ in the reported question:** mirrored as "whether we …", as Yusuf p. 2250. No TN.
13. **Page markers:** confirmed (above).
14. **meta.json "Volume 4":** confirmed (above).

## Corrections (before → after)

1. p. 2339: "Sajdah 14 *[DOUBT: … not in As-Sajdah 14 (amanithafseer.com has 4).]*" → "Sajdah 14 *[TN: the print has സജദഃ 14; the ascent upon the 'Arsh is in As-Sajdah 4 (32:4); 32:14 does not mention it (amanithafseer.com has സജദഃ 4).]*". Verified in the data file, so it is a printed slip (TN), not a doubt.
2. p. 2338: added after (القُدَرة) "*[TN: the print has القُدَرة, with a fatha on the dal; the usual form of the word for power is القُدْرَة (amanithafseer.com has القدرة).]*".
3. p. 2338: "… is all that science in reality does. The interpretation of …" → "… is all that science in reality does the interpretation of …" (no stop printed).
4. `verses.json` v. 3: "placed in it pairs, two each" → "placed in it mates, two each"; `words.json` v. 3 زَوۡجَيۡنِ (രണ്ട് ഇണകളെ) "two pairs" → "two mates" ("two pairs" would mean four).
5. `verses.json` v. 8: "… causing decrease, and their (getting) increase …" → "… causing decrease. And their (getting) increase …" (the stray stop mirrored).
6. `verses.json` v. 11 `ml`: കല്പനയാൽ → കല്‌പനയാൽ (ZWNJ, separated virama on the image).
7. `words.json` v. 2 ٱللَّهُ ٱلَّذِي: "അല്ലാഹു യാതൊരുവനാകുന്നു" → "അല്ലാഹു യാതൊരുവനാകുന്നു." and "Allah is the one who" → "Allah is the one who." (stop printed, 500 dpi).
8. `words.json` v. 3 ٱثۡنَيۡنِ (രണ്ടു (വീതം) , (ഈ) രണ്ട്): "two (each) , two (each)" → "two (each) , (these) two".
9. `words.json` v. 6 مِن قَبۡلِهِمُ (അ (ഇ) വർക്ക് മുമ്പ്): "before th (es)e people" → "before them (these)" (as the earlier "they (these)" for അ(ഇ)വർ).
10. `words.json` v. 8 مَا تَحۡمِلُ (ഗർഭം ധരിക്കുന്നതിനെ): "what conceives" → "the conceiving" (the draft made the conceived thing the subject).
11. p. 2348 വാക്യങ്ങളിൽതന്നെയും: "in the sentences that follow themselves." → "in the sentences that follow themselves too."

## Open DOUBTs and TNs

- 2 DOUBTs: p. 2341 ഈന്ത് "cycad" (the print's word, beside ഈന്തത്തോട്ടങ്ങൾ "date-palm groves" in (7)); p. 2347 അഭൗമിക ദൃഷ്ടികൾ (print, image clear) vs the site's ഭൗതിക ദൃഷ്ടികൾ.
- 2 TNs: p. 2339 സജദഃ 14; p. 2338 القُدَرة.

## New terms

- ആകർഷണശക്തി "force of attraction"; അഖിലാണ്ഡലോകങ്ങൾ "the worlds of the entire universe"; സ്ഥാനവലയങ്ങൾ "positional orbits"; ഇണച്ചം "offshoot", ചിനപ്പ് "shoot"; ഈന്ത് "cycad" (DOUBT); ബുദ്ധിജീവികൾ "intelligent beings"; അഭൗമിക "non-earthly" (DOUBT); ദിവ്യന്മാർ "holy men", പുണ്യാത്മാക്കൾ "saints"; വിധി നിശ്ചയം "decreed determination"; യുക്തമായ ലക്ഷ്യം "a fitting aim".

## Points for the reviewer

- p. 2338 run-on "… science in reality does the interpretation …" mirrors the missing stop (settled practice). If you prefer a stop supplied by sense in such places, say so.
- p. 2343 "they ask … whether we, having died …": the "we" is the disbelievers' own word (ഞങ്ങൾ) inside the author's report.
- ഇണ is "mate" throughout (as Hud); ഈരണ്ടു ഇണകൾ "mates, two each".
- "Volume 4" in meta.json is not printed on the pages (as Yusuf and Hud).

## Script checks

- 11 of 11 verse `ml` and 156 of 156 table `ml` compared with the images.
- All 156 `ar` byte-exact in order; 15 bold Quran segments (incl. Bismillah) byte-exact; الله اعلم bold.
- Honorifics: ﷺ 5, (r) 6, (a) 0.
- `npm run check`: see the usage log row.
