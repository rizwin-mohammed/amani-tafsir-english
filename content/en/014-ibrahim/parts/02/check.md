# Check: Ibrahim part 02 (verses 4–21)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Ibrahim part 01 and Ar-Ra'd part 03 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/14. Ibrahim.pdf`, PDF pp. 16–30 = book pp. 2397–2411. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order, and every `verses.json` `ml` with its panel and every `words.json` `ml` with its table, and every `en` with its Malayalam. I used 300 dpi crops for the panel quote marks (vv. 7, 8, 9, 10, 21) and the Arabic on pp. 2399 and 2409. The text layer (ml2uni) was used for spelling only. No footnotes on these pages.
- **Scope.** Starts with the v. 4 panel on p. 2397, directly below part 01's "… ഉപയോഗിച്ചു കാണുന്നത് الله اعلم"; ends on p. 2411 with "… അവയിൽനിന്ന് മനസ്സിലാക്കാം." directly above "വിഭാഗം - 4" and the v. 22 panel. Confirmed.
- **Headings.** "വിഭാഗം - 2" is printed on p. 2400 before the v. 7 panel and "വിഭാഗം - 3" on p. 2405 before the v. 13 panel; both are in the commentary as "### Section – N", as in Ar-Ra'd. Confirmed.
- **Page markers.** [p. 2398]–[p. 2411], one per page, none repeated from part 01 (p. 2397). Each is at the start of the page's prose, or inside the sentence where a word breaks across the page (പ്രസ|ക്തിയില്ല p. 2398, ബാധ്യസ്ഥരാ|യതും p. 2405, ചൂട് | വെള്ളം p. 2408, ജദ്ആൻ | (ابن جَدْعَان) p. 2409, ഉദ്ധരിക്കു|ന്നത് p. 2411). Confirmed.
- **Quran Arabic (byte-exact check).** I ran a script with plain `seg in verse` and no normalisation. All 8 bold segments occur byte for byte: 2:26 (يُضِلُّ … ٱلۡفَٰسِقِينَ, including the data file's internal pause mark, as in part 01's 2:127), 14:5 أَيَّىٰمِ ٱللَّهِ (the print has no بِ) and وَذَكِّرۡهُم بِأَيَّىٰمِ ٱللَّهِ, 14:9 لَا يَعۡلَمُهُمۡ إِلَّا ٱللَّهُ and رَدُّوٓاْ أَيۡدِيَهُمۡ فِيٓ أَفۡوَٰهِهِمۡ (the print has no فَ), 14:16 صَدِيدٖ, 14:17 وَمِن وَرَآئِهِۦ عَذَابٌ غَلِيظٞ, 14:19 خَلۡقٖ جَدِيدٖ (the print has no بِ). All 240 `ar` are byte-exact in 14:4–21 and in order. Each verse's table, joined, equals the verse once the pause marks are dropped. None needed re-copying. There are no Malayalam letters inside any Arabic. Plain Arabic, checked on crops: أَيَّام العَرَب, (ابن جَدْعَان), and the hadith's (رب اغفرلى خطيئتى يوم الدين), which is not Quran and stays plain.
- **Honorifics.** ﷺ 7 (p. 2397 ×3, 2398, 2399, 2401, 2409); (r) 2 (Abu Dharr p. 2401, 'A'ishah p. 2408); (a) 3 (Musa pp. 2399, 2400, 2401); "noble Prophet" 2 (bare തിരുമേനി pp. 2398, 2409). No honorific is added where the print has none ("A saying of the Prophet" p. 2400, "the sayings of the Prophet" p. 2408).
- **Site text** (`/mnt/project-files/site-text/014/`) was not needed. The print is followed.

## Translator's points, decided

1. **v. 4 panel order:** restored to the printed order (correction 1).
2. **Panel slips kept in ml:** "അല്ലാത" (v. 4) and "ഏതൊന്നുമയി" (v. 9) are both on the images. Kept in `ml` and rendered by sense, with no TN. Accepted.
3. Same as 2.
4. **v. 5 run-on:** there is no stop after "(കൽപിച്ചുകൊണ്ട്)" before "നിശ്ചയമായും". Mirrored. Accepted.
5. **Unclosed and stray quotes:** the v. 6 opening ‘ is never closed. So is the Rasuls' ‘ in v. 10, and the 2:26 bracket "(ഇത് മൂലം … (2:26)" (p. 2398). The p. 2401 qudsi hadith has nested ‘ ‘ with one closing ’ (after a space). v. 21 has a stray "പറയും;’". All are on the images, mirrored, with no TN. Accepted.
6. **Turned ‘ closers:** at 300 dpi the closers of vv. 7, 8, 10 **and 21** are drawn ‘. v. 9 and vv. 11–14 have a normal ’. Following the Ar-Ra'd part 03 precedent, the `ml` keeps ‘ as printed and the `en` uses ’ (correction 2). The translator had written ’ in `ml` and had not listed v. 21.
7. **p. 2402 bracket wording:** "(knows them not other than Allah)" for (അവരെ അല്ലാഹുവല്ലാതെ അറിയുകയില്ല) and "(put their hands into their mouths)" have no subject added. Accepted.
8. **vv. 11/12 comma:** the print has a comma in both "ഭരമേൽപിച്ചുകൊള്ളട്ടെ, സത്യവിശ്വാസികൾ!" and "ഭരമേൽപിച്ചുകൊള്ളട്ടെ, ഭരമേൽപിക്കുന്നവർ!". Both are now "Upon Allah let them rely, …!", as Ali 'Imran 3:122 (correction 3).
9. **Heavy sentences in author's order:** I read them all against the Malayalam. They say what the Malayalam says. One clause moved back (p. 2408, correction 7). p. 2402 "There is opinion that …" stays at the front: the Malayalam is verb-final (… എന്നാണെന്നും മറ്റും അഭിപ്രായമുണ്ട്) and the meaning is unchanged.
10. **Supplied subjects:** these follow the context and are accepted: "their saying" (p. 2403, the Rasuls), "He says" before the Surah quotations (p. 2407), "What He said here" (p. 2407). "if He wants it" (p. 2409) had an unprinted "it", now removed (correction 8).
11. **Markers:** confirmed (above).
12. **Renderings:** I compared each one with the earlier word tables.
    - Kept, matching earlier tables: സ്വേച്ഛാധികാരി "despot" and ദുർവാശിക്കാരൻ "obstinate" (Al-Ma'idah, Hud); ധന്യൻ "Self-Sufficient" and അനാശ്രയൻ "One without dependence" (Al-Baqarah, Ali 'Imran, An-Nisa'); ധന്യമാക്കുക "avail" (Yusuf); തോന്നിയവാസികൾ "the wayward" (the same 2:26 sentence in Al-Baqarah); ദാക്ഷിണ്യം "graciousness".
    - ഭരമേൽപിക്കുക "rely" is kept. It is the majority rendering for tawakkul (Ali 'Imran, An-Nisa', Al-Ma'idah, Al-A'raf, Al-Anfal, At-Tawbah, Hud, Ar-Ra'd 13:30); Yusuf has "entrust". On p. 2405 the verb is അർപ്പിക്കുക, not ഭരമേൽപിക്കുക, so it is now "committed", as in Hud's "rely, commit" (correction 5).
    - New and accepted: ഇച്ഛാഭംഗപ്പെടുക "frustrated" and ചീഞ്ചലം "putrid discharge".
    - **അഹംഭാവം "self-importance" was not accepted:** every earlier table renders അഹംഭാവം "arrogance", and വലുപ്പം (അഹംഭാവം) നടിക്കുക is "put on bigness (show arrogance)" in Al-A'raf. Changed in v. 21 (correction 4).
    - **സത്യവിശ്വാസി** is "true believer(s)" in earlier parts (Ar-Ra'd, Yusuf, Ibrahim intro, Ali 'Imran 3:122/160). The translator had "the believers" throughout. Changed ×8 (correction 6). The word tables' വിശ്വാസികൾ stays "the believers".
13. **Hadith dua** (رب اغفرلى خطيئتى يوم الدين) is plain, not bold. Accepted.
14. **Slip** "പ്രയോജവും" (p. 2408) is on the image. Rendered by sense "benefit", with no TN. Accepted.
15. **Reference spellings** are as printed: (Muhammad :15), (Al-Kahf: 29), (Dukhan: 45, 46), (37:171-173), "Surah: Saba': 31-33 Surah: Mu'min (Ghafir) 47, 48; A'raf: 38, 39; Ahzab: 67, 68" (no stop after 31-33, as printed). "the 32nd verse of the previous surah" = Ar-Ra'd 32, which fits (slack, then seizing). Accepted.
16. **Table glosses:** "ആകുകയില്ല. പാടില്ല (നിവൃത്തിയില്ല)" keeps its printed stop. "(അപമാനപ്പെടുക-പരാജയപ്പെടുക) യും" keeps its printed space. Accepted. The gloss "in Allah?, …" is now "is it in Allah, …" (correction 9).
17. **Text-layer mismatches:** the images show "കൊടുക്കപ്പെടുകയും" (v. 16) and "കാത്തുരക്ഷിക്കട്ടെ" (p. 2411), and the `ml` follows the images. The ZWNJ in "വെളിക്ക്‌വരും" (v. 21 table) matches the separated virama on the image. Accepted.

## Corrections (before → after)

1. v. 4 `en`: "We have not sent any Rasul (at all), other than in their language (giving the mission) in order that he may explain to his people." → "Any Rasul (at all), in order that he may explain to his people, other than in their language (giving the mission) We have not sent." (printed order).
2. vv. 7, 8, 10, 21 `ml`: closing ’ → ‘ (as drawn on the image; Ar-Ra'd precedent).
3. v. 11 `en`: "Upon Allah let the believers rely!" → "Upon Allah let them rely, the true believers!"; v. 12 `en`: "Upon Allah let those who rely, rely!" → "Upon Allah let them rely, those who rely!" (printed comma; Ali 'Imran 3:122).
4. v. 21 `en`: "those who had made a show of self-importance" → "those who had shown arrogance"; table اسۡتَكۡبَرُوٓاْ "made a show of greatness (self-importance)" → "who put on bigness (arrogance)".
5. p. 2405: "They entrusted the matters all to Allah" → "They committed the matters all to Allah" (അർപ്പിക്കുക).
6. സത്യവിശ്വാസി "believer(s)" → "true believer(s)" ×8 (pp. 2399, 2400 hadith, 2403, 2405, 2406 ×2, 2408; v. 11 panel in correction 3).
7. p. 2408: "But, Allah makes clear that even by means of good deeds … in the Hereafter." → "But, that even by means of good deeds … in the Hereafter Allah makes clear." (author's order, like "… Allah Himself has clearly stated" on p. 2397).
8. p. 2409: "if He wants it" → "if He wants" (വേണമെങ്കിൽ; "it" not printed).
9. v. 10 table أَفِي ٱللَّهِ: "in Allah?, is there in Allah" → "is it in Allah, is there in Allah".
10. v. 8 `en`: "all of them (together)" → "all (together)" (മുഴുവനും; "of them" not printed).
11. p. 2406, 37:171: "Our word has already been given before to Our servants who are Mursals." → "For Our servants who are Mursals Our word has come about before." (…ക്ക് … മുമ്പേ ഉണ്ടായിട്ടുണ്ട്; "already" and "given" not printed; printed order).
12. p. 2407, 35:36: "Nor will lightening be given" → "Nor will lightness be given" (ലഘുത്വം; avoids the misreading "lightning").

## Open DOUBTs and TNs

- None. I found nothing that needs a DOUBT or a TN: the Arabic quotations are exact or are sub-word slices, the references match their content, and the slips do not reverse the meaning.

## New terms

- ഇച്ഛാഭംഗപ്പെടുക "be frustrated"; ചീഞ്ചലം "putrid discharge"; ചീഞ്ഞൊഴുകുന്ന "that flows putrid"; വീര്യപ്പെട്ടത് "a formidable thing" (At-Tawbah has "mighty"); ജനശ്രുതി "public renown"; മേലേകിടക്കാർ / താഴേകിടക്കാർ "those of the upper / lower strata".

## Points for the reviewer

- സത്യവിശ്വാസി is "true believer" in this part, as in earlier surahs, and വിശ്വാസി is "believer".
- അഹംഭാവം stays "arrogance". If a separate word for അഹംഭാവം is wanted (to tell it apart from അഹങ്കാരം), it should be decided for all surahs.
- `npm run check` lists the hadith dua (رب اغفرلى خطيئتى يوم الدين) as close to 26:82. It is the wording of the hadith's dua, not a Quran quotation, so it stays plain with no TN.
- v. 4: the printed order makes the English sentence verb-final ("… We have not sent."). This is the same style as the commentary on p. 2397.

## Script checks

- 18 of 18 verse `ml` and 240 of 240 table `ml` compared with the images.
- 8 bold Quran segments and all 240 `ar` byte-exact, tables join; no Malayalam letters inside Arabic.
- Honorifics: ﷺ 7, (r) 2, (a) 3, "noble Prophet" 2.
- `npm run check`: see the usage log row.
