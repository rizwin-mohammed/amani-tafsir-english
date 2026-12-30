# Check: Ar-Ra'd part 04 (verses 32–43; Sections 5 and 6, end of the surah)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I used the Ar-Ra'd part 01–03 checks and the Hud 08 and Yusuf 08 checks (surah ends) for settled practice.

## What was compared

- **Source.** `/mnt/project-files/13. Ar-Ra'd.pdf`, PDF pp. 34–45 = book pp. 2370–2381. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I used 300–500 dpi crops for the p. 2372 39:3 line (the bracket after - الزمر), the p. 2374 v. 36 table (നിഷേധിക്കന്നവർ), the p. 2378 اللَوْحُ المَحْفُوظ (text and footnote) and the p. 2381 colophon. Every `verses.json` `ml` was read against its panel, every `words.json` `ml` against its table, and every `en` against its Malayalam. The text layer was used for spelling only.
- **Scope.** From "വിഭാഗം - 5" on p. 2370, below the end of the part 03 commentary ("… സൂചന."), to the end of the surah. The groups are [32–33], [34], [35], [36], [37] (Section 5) and [38–39], [40], [41], [42], [43] (Section 6). p. 2381 ends with the v. 43 commentary, the dua and the three-line colophon in ornate brackets. The rest of the page is blank, and p. 45 is the PDF's last page. Confirmed.
- **Page markers.** [p. 2372]–[p. 2381]. p. 2370 is carried by part 03. p. 2371 holds only the v. 33 panel and tables, so it has no marker. [p. 2375] (ഞാൻ | തിരിച്ചു), [p. 2377] (സംഭവി|ക്കുകയുള്ളൂ) and [p. 2378] (അവന്റെ ഈ | പ്രസ്താവനക്ക്) stand inside sentences at the page turn. The others stand at the first prose of the page. Confirmed.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, no normalisation. All 9 bold Quran segments occur byte for byte: 39:3, 40:28, 3:64 (opening), 13:39 ×2, أُمُّ ٱلۡكِتَٰبِ (13:39, and also 3:7), عُقۡبَى ٱلدَّارِ (13:42), 8:30 (closing words), 27:50. All 162 `ar` are byte-exact in their verses, in order, and joined per verse they give vv. 32–43 in full apart from the dropped pause marks. No Malayalam letters inside any Arabic. None needed re-copying.
- **Non-Quran Arabic.** (محو) (printed bold, but a single unvowelled word, not a quotation), علم الله, اللَوْحُ المَحْفُوظ, الذكر, "- الزمر" and "- الآيتين-النمل" are plain. The dua اللهم لك الحمد ولك المنة والفضل is bold with no translation and no DOUBT, as Hud 08 and Yusuf 08. The colophon is bold (as printed) with a DOUBT.
- **Site text (aid only).** `/mnt/project-files/site-text/013/013_032-043.txt`. It also reads ആലുഇംറാൻ 3-ാം വചനം on p. 2378. I followed the PDF.
- **Honorifics** (counted in the file and on the images). ﷺ 11 (p. 2374 ×1, p. 2375 ×3, p. 2377 ×1, p. 2379 ×2, p. 2380 ×1, p. 2381 ×3). (r) 4 ('Abdullah ibn Salam; the list ending Ibn Juraij; 'Umar, Ibn Mas'ud, Abu Wa'il; Ibn Kathir). (a) 5 (Adam; 'Isa on p. 2377; Ibrahim, Musa, 'Isa on p. 2380). "the noble Prophet" 3 (നബി തിരുമേനിﷺ on pp. 2377, 2380, 2381; no bare തിരുമേനി).

## Translator's points, decided

1. **v. 35 നരകവുമാകുന്നു:** the -ഉം is the connective that links this clause to the one before (وَ). The -ആകട്ടെ "as for" already carries the contrast. "too" would wrongly suggest that Hell is also the outcome of the God-fearing. So it stays "it is Hell" (panel) and "is Hell." (table).
2. **v. 36 table നിഷേധിക്കന്നവർ:** a letter slip (400 dpi). Kept in `ml` as printed; the `en` "those who deny" is by sense, no TN, per settled practice.
3. **v. 33 table:** بَلۡ "പക്ഷേ എന്നാൽ" has no comma (the line wraps between them). "but however" mirrors it. وَمَن (ആരെ, ഏതൊരുവനെ) and يُضۡلِلِ (വഴിപിഴവിലാക്കുന്നുവോ) are separate entries on the image. Accepted.
4. **v. 32 table:** the stop after താമസം നൽകി is printed, and പിന്തിച്ചു|കൊടുത്തു is one word across the line break. Accepted.
5. **v. 43 panel "എന്ന്!.":** kept in `ml`; the English ends with "!" only. Accepted.
6. **v. 33 bracket (അതൊന്നുമല്ല-ആ):** the bracket holds "it is none of that" and the demonstrative ആ only. The English had put "to" inside the bracket. Now "(it is none of that-) to (those) who disbelieved" (correction 1).
7. **Unclosed brackets:** the Malayalam brackets after 39:3, 40:28, 3:64, 8:30 and 27:50 are closed only by the reference, as printed (300 dpi on 39:3: "- الزمر" then "(നിശ്ചയമായും"). Mirrored, no TN. The stray ")" at the end of p. 2378 (2) is mirrored too.
8. **Stray stops read by sense:** p. 2375 "തിരിച്ചു ചെല്ലുക. എന്നൊക്കെ" and p. 2378 "വരുത്തുന്നപക്ഷം." are read as commas, because each stop breaks one sentence. Accepted.
9. **Supplied subjects:** accepted where the context gives them: "When He says" (p. 2377), "He erases" (p. 2378, Ibn Kathir's report), "In case He brings about" (p. 2378), "He has put it into Arabic" (p. 2375), "He says" (p. 2380).
10. **Author's order (p. 2377 and elsewhere):** restored in corrections 2, 4–7, 9, 11–14, 16 and 17.
11. **p. 2378 اللَوْحُ المَحْفُوظ:** I read it on 500 dpi crops in the text and in the footnote: fatha on the lam (no shadda shown), sukun on the waw, damma on the ha; fatha on the mim, sukun on the ha, damma on the fa. The file matches. "Lawhul Mahfuz" for ലൗഹുൽ മഹ്ഫൂദ് and "‘Qada'-Qadr’" for ‘ക്വദ്വാ-ക്വദ്റി’ are kept (see New terms).
12. **TN p. 2378 (Ali 'Imran 3):** I checked the data file myself. أُمُّ ٱلۡكِتَٰبِ occurs byte for byte in 3:7 and does not occur in 3:3. The TN's further claim, that the book explains the term at verse 7, I could not confirm from the repo's Ali 'Imran 01 commentary, so I removed it (correction 15). The TN now only states what the data file shows.
13. **Footnote placement:** the print has (*) after ജ്ഞാനരേഖ ("the record of the knowledge of Allah"). The English had it after "the guarded tablet-". The clause is now in the author's order with (\*) after "the record of the knowledge of Allah" (correction 16). The note stands after its paragraph.
14. **Colophon:** read on 500 dpi crops. The words and digits match the file. The DOUBT said "8/7/1977" and "16/3/79". On the page the dates stand as ١٩٧٧/٧/٨ and ٧٩/٣/١٦, so the DOUBT now gives "1977/7/8" and "79/3/16". This is the Hud 08 and Yusuf 08 practice of keeping the digits in the order they stand (correction 19). The guess "possibly the author's initials" for م نى is removed. The DOUBT now says only that the print does not explain it and that its meaning is not certain (correction 20). I make no calendar claim.
15. **Renderings:**
    - തോന്നിയവാസം "licentiousness" is kept, as Hud 07 and earlier parts. Yunus 01–02 used "waywardness"; see Points for the reviewer.
    - വ്യാജവാദി: "false claimant" → "one who maintains falsehood", following the earlier settled entry "one that maintains untruth / falsehood" (correction 3).
    - Kept: വേദക്കാർ "the People of the Scripture"; ഭവനം "abode", വസതി "dwelling" (v. 42 table "of the abode, of the dwelling"); ഭയഭക്തർ "the God-fearing"; ശിക്ഷാ നടപടി "punitive action"; പ്രതികാര നടപടി "retributive action"; സൂക്ഷ്മത പാലിക്കുന്നവർ "those who observe caution"; പ്രബോധനം "propagation".
    - Names: Fir'awn → Fir'aun, the form used in most earlier parts (correction 18). Kept: Namrud, 'Abdullah ibn Salam, Ka'b ibn al-Ashraf, Sayyid, 'Aqib, Abu Wa'il, Dahhak ibn Muzahim, Ibn Juraij, Ibn Kathir.
16. **Reference spellings:** kept as printed: "Ta-Ha: 118, 119", "(39: 3)", "(40:28)", "(3:64)", "(Anfal: 30)", "(Naml: 50, 51)", "Su: Al-Baqarah 121", "Su: Ali 'Imran", "Surah: Fatihah", "Su: Hadid", "Suratul Buruj". "(Bu; Mu.)" → "(Bu;Mu.)" as printed (correction 10).
17. **Formulas:** the dua is bold, as above.

## Corrections (before → after)

1. `verses.json` v. 33: "But, (it is none of that- to those) who disbelieved" → "But, (it is none of that-) to (those) who disbelieved".
2. p. 2372: "a piece of information that He has, on this earth, some partners who are not within the knowledge of Allah?" → "… that He has some partners who are not within the knowledge of Allah on this earth?" (author's order; no commas printed). Also "Now, if, without looking" → "Now, if without looking".
3. p. 2372 (39:3, 40:28): "a very ungrateful false claimant" → "a very ungrateful one who maintains falsehood"; "a great false claimant and one who goes beyond bounds" → "a great one who maintains falsehood and one who goes beyond bounds".
4. p. 2373 (v. 34): "the punishment of Hell too, extremely harsh and everlasting!" → "the extremely harsh and everlasting punishment of Hell too!" (author's order).
5. p. 2373 (v. 35): "On the occasion when, after creating the Prophet Adam (a), He made him dwell …" → "After creating the Prophet Adam (a), on the occasion when He made him dwell …" (author's order).
6. p. 2374: "… a good many beliefs and practices were in existence among them as remnants of religion." → "… as remnants of religion a good many beliefs and practices were in existence among them."
7. p. 2374: "the People of the Scripture, all of them, are ones who ought" → "the People of the Scripture in their entirety are ones who ought" (മുഴുവനും, no commas printed).
8. p. 2374: "Jewish chiefs" → "Jewish heads" (തലവൻമാർ; പ്രധാനികൾ is "chiefs" elsewhere).
9. p. 2375: "His forbidding the Prophet ﷺ, going on, to follow" → "Going on, His forbidding the Prophet ﷺ to follow" (തുടർന്നുകൊണ്ടു opens the sentence).
10. p. 2377: "(Bu; Mu.)" → "(Bu;Mu.)".
11. p. 2377: "What Allah stated is the overall state of the Rasuls." → "It is the overall state of the Rasuls that Allah stated." (…സ്ഥിതിയാണ് അല്ലാഹു പ്രസ്താവിച്ചത്).
12. p. 2377: "The reason for the difference is the position they adopted on …" → "It is the position they adopted on … that is the reason for the difference." (author's order).
13. p. 2377–78: "It is in accepting this *[p. 2378]* statement of His at its very face value, without adding any condition or limitation, that there is more safety." → "Without adding to this *[p. 2378]* statement of His any condition or limitation, it is in accepting it at its very face value that there is more safety." (author's order; പ്രസ്താവനക്ക് is the object of "adding").
14. p. 2378: "Other than that whatever He intends, He erases and makes firm in whatever way He intends," → "Other than that whatever He intends, in whatever way He intends, He erases and makes firm," (author's order).
15. p. 2378 TN: "… are in Ali 'Imran 7 (3:7), not in 3:3, and the book's explanation of them is with verse 7." → "… occur in Ali 'Imran 7 (3:7), not in 3:3." (unverified claim removed).
16. p. 2378: "and the record of the knowledge of Allah that is called اللَوْحُ المَحْفُوظ (Lawhul Mahfuz) or the guarded tablet- (\*), and الذكر" → "and, what is called اللَوْحُ المَحْفُوظ (Lawhul Mahfuz) or the guarded tablet-, the record of the knowledge of Allah (\*), and الذكر" (author's order; footnote mark where printed).
17. p. 2378: "and at the end has erased- or done naskh of- all through the Quran." → "and at the end through the Quran has erased all- or done naskh-." (author's order and dashes).
18. p. 2380: "Fir'awn" → "Fir'aun".
19. p. 2381 colophon DOUBT: "corresponding to 8/7/1977 CE" → "corresponding to 1977/7/8 CE"; "corresponding to 16/3/79 CE" → "corresponding to 79/3/16 CE" (digits in the printed order).
20. p. 2381 colophon DOUBT: "The closing "م نى" is not explained in the print (possibly the author's initials)." → "The closing "م نى" is not explained in the print, and its meaning is not certain."
21. `verses.json` v. 37: "as a decree and law" → "as a decree law" (ഒരു വിധി നിയമമായി; no "and" printed).
22. `words.json` v. 42 كُلُّ نَفۡسٖ: "every individual, person, and body" → "every individual, person, body".

## Open DOUBTs and TNs

- 1 DOUBT: p. 2381, the colophon has no Malayalam. Its likely meaning is given, and م نى is left unexplained.
- 1 TN: p. 2378, the print's "3rd verse" of Ali 'Imran; أُمُّ ٱلۡكِتَٰبِ is in 3:7, not in 3:3 (checked on the data file).

## New terms

- "Lawhul Mahfuz" (ലൗഹുൽ മഹ്ഫൂദ്), "the guarded tablet" (സൂക്ഷിക്കപ്പെട്ട ഫലകം), ജ്ഞാനരേഖ "the record of the knowledge"; ‘Qada'-Qadr’ (ക്വദ്വാ-ക്വദ്റ്); നസ്ഖ് ചെയ്യുക "do naskh"; പ്രതികാര നടപടി "retributive action"; അക്രമ മർദ്ദനങ്ങൾ "wrongdoings and persecutions"; ഗൂഢതന്ത്രം "secret scheme"; തന്ത്രജ്ഞൻ "strategist"; തന്ത്രശാലികൾ "schemers"; നിയമവ്യവസ്ഥകൾ "legal arrangements"; മനക്കരുത്ത് "strength of mind"; വിധി നിയമം "decree law"; തലവൻമാർ "heads".

## Points for the reviewer

- തോന്നിയവാസം: "licentiousness" (Al-Baqarah, Hud 07) and "waywardness" (Yunus 01–02) both stand in earlier parts. This part uses "licentiousness". If you want one rendering, say which.
- വ്യാജവാദി is now "one who maintains falsehood", following the earlier entry. It reads heavily in 39:3 and 40:28 ("a very ungrateful one who maintains falsehood"). "liar" or "false claimant" would read more easily, if you prefer.
- The v. 33 panel bracket is split into "(it is none of that-) to (those)", so that "to" does not stand inside a bracket.
- "Lawhul Mahfuz" follows the Arabic ظ, though the Malayalam spells it with ദ് (മഹ്ഫൂദ്).
- Restoring the author's order leaves some English sentences heavy (pp. 2377–78).

## Script checks

- 12 of 12 verse `ml` and 162 of 162 table `ml` compared with the images.
- All 162 `ar` byte-exact in order and joining to vv. 32–43; 9 bold Quran segments byte-exact; dua and colophon bold; no Malayalam letters inside Arabic.
- Honorifics: ﷺ 11, (r) 4, (a) 5, "the noble Prophet" 3.
- `npm run check`: passed (exit 0) after the corrections. Its "not found in the Quran" list for Ar-Ra'd holds only the expected non-Quran Arabic (part 02 hadith and duas, the part 03 formula, this part's dua and colophon).
