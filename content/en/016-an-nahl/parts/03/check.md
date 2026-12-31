# Check: An-Nahl part 03 (verses 30–50)

An independent checker session checked this part on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md.

## What was compared

- **Source.** `/mnt/project-files/16. An-Nahl.pdf`, PDF pp. 20–34 = book pp. 2569–2583 (book page = PDF page + 2549). I read all fifteen 150 dpi page images (gray) in full, with a 300 dpi crop for ‘ക്വദ്വാ ക്വദ്റി’നെ on p. 2573. I used the text layer (ml2uni) for spelling only. I looked at PDF p. 35 (book p. 2584) to confirm the end.
- **Scope.** The part starts with the v. 30 panel on p. 2569, below part 02's "… സത്യവിശ്വാസികളുടെ സ്ഥിതിഗതികളെന്തായിരിക്കുമെന്ന് വിവരിക്കുന്നു:-". It ends on p. 2583 with "… മറ്റു ചില ക്വുർആൻ വാക്യങ്ങൾ ഇതിന് പിൻബലം നൽകുകയും ചെയ്യുന്നു.", the end of Section 6. p. 2584 opens with "വിഭാഗം - 7". Groups: 30–32, 33–34; "വിഭാഗം - 5" (p. 2572): 35, 36, 37, 38–39, 40; "വിഭാഗം - 6" (p. 2577): 41–42, 43–44, 45–47, 48, 49–50. Accepted.
- **Every sentence.** I compared the panels of vv. 30–50, all 215 word-table glosses, and every commentary paragraph on pp. 2571–2583, one by one and in order. Nothing is missing. There are no footnotes in these pages. Negatives, conditions, tenses and who does what were checked; the fixes are listed below.
- **Malayalam in verses.json and words.json.** It matches the images. Confirmed on the image: v. 30 closes with a turned ‘ after "(തന്നെ)."; v. 31 has അപ്രകാരമത്രെ; v. 33 has a comma before അല്ലാതെ; v. 35 has a stop after പിതാക്കളാകട്ടെ and its opening ‘ is never closed; v. 38 panel has ഇല്ലാതേ, the table has ഇല്ലാതെ; v. 48 table gloss of دَاخِرُونَ has no comma.
- **Verse numbers, table verse numbers, markers.** All correct. Markers 2571–2583, one per page. 2569 is carried by part 02. p. 2570 holds only panels and a table, so it has none.
- **Quran Arabic (byte-exact).** 5 bold Quran segments: 28:56 words 1–6 (the print stops at وَلَٰكِنَّ followed by the author's full rendering; the words are the verse's own, so no TN), 54:17, 47:24, 16:47 words 2–4, 16:48 words 16–17. I tested each with a plain substring test against `data/quran-uthmani.json`, no normalisation: all occur byte for byte. **إنْ شَاء اللّٰه** is the formula, as printed. All 215 words.json `ar` occur byte for byte in their verse, in order (sequential find).
- **Honorifics.** I counted them on the images: ﷺ 7 (p. 2575; p. 2577; p. 2579 ×4; p. 2581), (r) 3 (p. 2577: Qatadah, Ibn Jarir, Qatadah), (a) 0. തിരുമേനി once (p. 2577, മുഹമ്മദ് തിരുമേനിﷺ). The English has the same counts.
- **Al-Ma'idah reference.** p. 2573 "സൂ: മാഇദഃ 106". Al-Ma'idah part 17 check.md confirms the book's «106» (مَا جَعَلَ ٱللَّهُ مِنۢ بَحِيرَةٖ) = site 5:103, and the data file's 5:103 is that verse (the forbidden foodstuffs). The TN is in the agreed form. Kept.

## Translator's points, decided

1. **Scope.** Accepted (see above).
2. **v. 30 turned ‘** after "(തന്നെ)." is kept in `ml`; the English has ’, as part 02. Accepted.
3. **v. 31 അപ്രകാരമത്രെ** is on the image. Accepted.
4. **v. 33 comma before അല്ലാതെ.** The comma is printed, and the English had dropped it. Restored (correction 1).
5. **v. 35** stop after പിതാക്കളാകട്ടെ and the unclosed ‘ are mirrored, no TN. Accepted.
6. **Quote quirks** confirmed on the images and mirrored with no TN: p. 2574 unclosed ‘ before (35:24); p. 2579 no opening quote before എന്ത് കൊണ്ട്; p. 2580 "(സാരം: …" for 47:24 not closed before "(മുഹമ്മദ്: 24)"; pp. 2582–2583 the quotation from ‘അല്ലാഹുവിന്റെ സൃഷ്ടികളിൽ … is never closed. Accepted.
7. **Bracket renderings.** v. 42: "rely upon their Rabb (for matters)" added "for". Now "entrust (matters) upon their Rabb", following Hud 123 "entrust (matters) to Him" and Yusuf 67 "Upon Him I have entrusted (matters)" (correction 3). The table gloss without the bracket keeps "rely". v. 43 "you (try and) ask" for ചോദി (ച്ചുനോ) ക്കുവിൻ and v. 36 "look (and understand)" for നോ (ക്കി മനസ്സിലാ) ക്കുവിൻ: the bracketed words stand for the bracketed syllables. Accepted. v. 44 "page [Scripture]s" → "pages [Scriptures]", placed naturally as settled practice asks (correction 5).
8. **vv. 46–47 "about seizing them"** with no subject. The panels print no subject (the table has "(അവൻ - അത്)", "(He - it)"). The English gerund leaves it open, as the print does; supplying one would add a word. Accepted; see the reviewer points.
9. **Supplied subjects.** "He" (v. 47 bracket; p. 2574 "Since He has said"; p. 2579 "Why does He not send"; p. 2583 "He makes statement", "what He said"), "We" (v. 44 "(that We sent them)"), "one" (p. 2583 "Even if one reflects"), "we" (p. 2583 "that we see more possibility"). In each the Malayalam is active with no subject printed, and the subject is clear from the context. Accepted.
10. **Page-split markers.** [p. 2578] (between അല്ലാഹുവിന്റെ | പ്രീതിയും) and [p. 2579] (എന്നത് | زَبُور) fall between words; accepted. [p. 2583] falls inside വസ്തുക്കളു|ടെയും and stands before "things"; accepted. [p. 2577] falls inside നമുക്കാവ|ശ്യമില്ല; it stood after the sentence, and now stands before "is not needed for Us" (correction 7). [p. 2580] falls inside ക്വ|മർ; it stood inside "Qa|mar", and now stands before "Qamar" (correction 11). Both follow part 02's practice (marker before the split word).
11. **Table stops** only where printed (vv. 32, 34, 47, 49, 50 entries). The v. 48 gloss has no comma. Accepted.
12. **കൽപിക്കപ്പടുന്നത്** (p. 2583): rendered by sense. Accepted.
13. **Margin سجود ۩ beside v. 50** (p. 2582): not rendered, as Ar-Ra'd 02 (13:15). The commentary's first sentence says it is a place of sujud. Accepted.
14. **Renderings.** Checked against earlier parts by grep:
    - പ്രമാണം "authority" (Yusuf), വിവക്ഷ "intended sense" (Al-Baqarah 24, 50), ഏട് "page" (Ali 'Imran), ദുർമൂർത്തി "evil deity" (Al-Baqarah 256), (കൃപാലു) "Gracious" (Al-Baqarah 33 "gracious"), അൻസ്വാരികൾ "Ansaris", ‘സുജൂദ്’ [സാഷ്ടാംഗ നമസ്കാരം] "‘sujud’ [prostrate prayer]" (Al-Hijr 03, v. 98): kept.
    - ഓത്തിന്റെ സുജൂദ് is "the sujud of recitation" (Ar-Ra'd 02, Al-A'raf 19). Fixed (correction 15).
    - കള്ളവാദികൾ "ones who maintain lies" → "false claimants", as An-Nisa' 25 (correction 9). വ്യാജവാദികൾ stays "those who maintain falsehood" (Ar-Ra'd 04).
    - ബുദ്ധിജീവികൾ (p. 2582): here it means beings with intellect, set against things without it, in a grammatical note on the pronoun هُمْ. Al-Baqarah 06 renders the same note "rational beings", and Ar-Ra'd 01 has "intelligent beings" for the same sense. "intellectuals" (Ali 'Imran 09, 14; Ar-Ra'd 03) is for researchers and theorists. Changed to "rational beings", and the DOUBT is removed (correction 13).
    - സമാധാനചിത്തർ "ones of peaceful mind", പരത്തിൽ "in the Hereafter" (against ഇഹത്തിൽ "in this world"), ഹിജ്റാഭവനം "hijrah-home": new, kept.
    - ‘ക്വദ്വാ ക്വദ്റി’നെ: the 300 dpi crop shows two words with a space and no hyphen. Ibrahim 03 and Ar-Ra'd 01 have ‘Qada'qadr’ for the joined word; An'am 10 and Ar-Ra'd 04 have ‘Qada'-Qadr’ for a printed hyphen. ‘Qada' Qadr’ mirrors the printed space. Kept; see the reviewer points.
    - നബിവചനങ്ങൾ "Prophetic sayings" → "the sayings of the Prophet", the established form (correction 8).
    - എന്നുവേണ്ട "Not only that" → "To say no more" (An-Nisa' 26); "Not only that" is the rendering of മാത്രമല്ല, as on p. 2579 (correction 14). നിയമചട്ടങ്ങൾ "regulations" → "codes of law" (At-Taubah 10) (correction 14).
    - മുഹമ്മദ് തിരുമേനിﷺ "the noble Prophet Muhammad ﷺ" → "the noble Muhammad ﷺ", as Al-Baqarah 11. നബി is not printed (correction 10).
    - Table v. 41 സൗകര്യം നൽകുക "give provision" → "give convenience", as earlier tables have സൗകര്യം "convenience" (correction 6).
15. **v. 39 clause order.** The two purpose clauses keep the printed order. Only the relative clause moves inside the first, which English needs. Accepted. The tense of വ്യാജം പറയുന്നവരായിരുന്നു was fixed (correction 2).
16. **p. 2581 rhetorical question** "… will not happen is it their thought?!" keeps the author's order (…സംഭവിക്കുകയില്ലെന്നാണോ അവരുടെ വിചാരം?!). Accepted.
17. **p. 2573 ഉണ്ടായിട്ടുണ്ട്.** Literally the sentence reads "with many … there has been worshipping … and making forbidden …". "have engaged in" gives that sense with the printed perfect tense. Accepted; see the reviewer points. On p. 2572 the same perfect (പരിഹസിക്കുകയുണ്ടായിട്ടുണ്ട്) had become simple past. Fixed (correction 12).

## Corrections (before → after)

1. v. 33 panel: "keeping on looking for other than the angels coming to them, or the command …" → "keeping on looking for, other than the angels coming to them, or the command …" (the printed comma before അല്ലാതെ is restored).
2. v. 39 panel: "that they had been ones who spoke falsehood" → "… ones who speak falsehood" (വ്യാജം പറയുന്നവർ, present participle, as the table).
3. v. 42 panel: "and who rely upon their Rabb (for matters)." → "and who entrust (matters) upon their Rabb." (no added "for").
4. v. 43 panel: "Before you, other than men" → "Before you other than men" (no comma is printed after നിനക്ക് മുമ്പ്).
5. v. 44 panel: "and page [Scripture]s" → "and pages [Scriptures]".
6. v. 41 table, لَنُبَوِّئَنَّهُمۡ: "We will indeed give them provision (arrange an abode)" → "We will indeed give them convenience (arrange an abode)".
7. p. 2576–2577: "Any preparation or labour or anything is not needed for Us. *[p. 2577]* That being so," → "Any preparation or labour or anything *[p. 2577]* is not needed for Us. That being so,".
8. p. 2574: "or in the Prophetic sayings" → "or in the sayings of the Prophet".
9. p. 2576: "ones who went astray and ones who maintain lies" → "ones who went astray and false claimants".
10. p. 2577: "the Sahabis of the noble Prophet Muhammad ﷺ" → "the Sahabis of the noble Muhammad ﷺ".
11. p. 2579–2580: "-Al Qa*[p. 2580]*mar)" → "-Al *[p. 2580]* Qamar)".
12. p. 2572: "Like these, those before these also did mock." → "Like these, those before these also have mocked." (ഉണ്ടായിട്ടുണ്ട്, perfect).
13. p. 2582: "like those of intellectuals *[DOUBT: …]* are manifest in things that are not intellectuals, … would seem to be intellectuals" → "like those of rational beings are manifest in things that are not rational beings, … would seem to be rational beings" (Al-Baqarah 06; the DOUBT is removed).
14. p. 2583: "Not only that, all the things … wholly submitting to the regulations of Allah" → "To say no more, all the things … wholly submitting to the codes of law of Allah".
15. p. 2582: "This verse too is one of the places in the recitation where sujud has to be done." → "This verse too is one of the places where the sujud of recitation has to be done."
16. v. 38 DOUBT reworded to name the panel's ഇല്ലാതേ ("ഇല്ലാതേ (ഇല്ലാതെ in the word table) renders …"); its content is unchanged.

## Open DOUBTs and TNs

- 2 DOUBTs, kept:
  - v. 38 ഇല്ലാതേ "Not so" (standing; the same DOUBT as part 02 v. 28).
  - p. 2581 കാത്തുകൊണ്ട് "waiting" (or "keeping watch").
- The p. 2582 ബുദ്ധിജീവികൾ DOUBT is resolved by the Al-Baqarah 06 precedent (correction 13).
- 2 TNs, kept: v. 31 table അതിന്റെ ("its") vs panel അവയുടെ ("their"), verified on the image; p. 2573 book Ma'idah 106 = site 5:103, verified.

## New terms

- സമാധാനചിത്തർ "ones of peaceful mind"; ഹിജ്റാഭവനം "hijrah-home"; ഉറ്റാലോചിക്കുക "ponder over"; കുടിലതന്ത്രങ്ങൾ "crooked stratagems"; സ്വൈരവിഹാരം "roaming at ease"; ആത്മീയ ജീവികൾ "spiritual beings"; അൽപബുദ്ധികൾ "those of little intelligence"; ‘Qada' Qadr’ (two words as printed).

## Points for the reviewer

- v. 33: the printed commas give "keeping on looking for, other than the angels coming to them, or the command of your Rabb coming?!". The comma before "other than" reads oddly in English, but it is printed (before അല്ലാതെ).
- vv. 46–47: "about seizing them" has no subject, as in the panels. The table offers "(He - it)". A bracketed subject would be an unprinted word.
- p. 2573: "have engaged in worshipping …" renders "… ആരാധിക്കലും … നിഷിദ്ധമാക്കലും ഉണ്ടായിട്ടുണ്ട്" ("there has been worshipping … and making forbidden"). A more literal form is possible if you prefer.
- p. 2573: ‘Qada' Qadr’ mirrors the printed space. Earlier parts have ‘Qada'qadr’ (joined) and ‘Qada'-Qadr’ (hyphen). One form for all three may be wanted.
- p. 2577: "the noble Muhammad ﷺ" for മുഹമ്മദ് തിരുമേനിﷺ (as Al-Baqarah 11). Al-Baqarah 43 has "the noble Prophet Muhammad ﷺ" for the same words.
- v. 42: the panel's ഭരമേൽപിക്കുക with (കാര്യങ്ങൾ) is "entrust (matters)", but the table and other verses have "rely". Both forms exist in earlier parts.

## Script checks

- 5 bold Quran segments, byte-exact (plain substring test, no normalisation); the formula إنْ شَاء اللّٰه as printed. All 215 table `ar` are byte-exact and in order.
- Honorifics: ﷺ 7, (r) 3, (a) 0, "the noble" 1, the same as the print.
- Markers 2571–2583, one each.
- `npm run check`: see the usage-log row.
