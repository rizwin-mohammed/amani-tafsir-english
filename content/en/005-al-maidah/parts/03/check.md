# Check: Al-Ma'idah part 03 (verses 5–8; the book's verses 6–9)

Checked on 2026-12-06 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 21–31 (book pp. 1240–1250). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. One 300 dpi crop: the dua on p. 1247. For the തയമ്മും rendering of മുൻകൈ, the text layer of An-Nisa' PDF p. 96 (book p. 1019) was read.
- **Boundaries.** Part 02 ends on p. 1240 with "… സത്യവിശ്വാസികളെ അല്ലാഹു ഓർമിപ്പിക്കുന്നു."; this part starts directly below with the book's panel «6» (site 5:5). It ends on p. 1250 with "… നാം പ്രത്യേകം ശ്രദ്ധ ചെലുത്തേണ്ടതാകുന്നു."; directly below are the book's panels «10»–«12» (site 5:9–11), one group. Nothing printed between is missing.
- **Section heading.** "വിഭാഗം - 2" is printed on p. 1244 after the end of the v. 5 commentary and directly above the book's panel «7», with no introduction. The file has "### Section – 2" before *[Verse 6]*, as An-Nisa' parts 20–21. Right.
- Groups: *[Verse 5]* (book v. 6: panel p. 1240 and top of p. 1241, table and commentary pp. 1241–1244) | *[Verse 6]* (book v. 7: panel p. 1244 and top of p. 1245, table pp. 1245–1246, commentary pp. 1246–1247) | *[Verse 7]* (book v. 8: panel, table and commentary pp. 1248–1249) | *[Verse 8]* (book v. 9: panel, table and commentary pp. 1249–1250). Right.
- Files: `part.json`, `verses.json` (verses 5–8), `words.json` (101 entries: 5: 27; 6: 42; 7: 14; 8: 18), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes in these pages.
- `verses.json` and every `words.json` gloss match the images in the printed order, including "ചാരിത്ര്യ ശുദ്ധകളായ" (two words), "തടവുകയുംചെയ്യുവിൻ", "നിങ്ങളുടെമേൽ", "ചെയ്‌വാൻവേണ്ടിയാകുന്നു", "(വാങ്ങിയഉറപ്പ്)" (joined as printed), "നെഞ്ചു [ഹൃദയം] കളിലുള്ളതിനെക്കുറിച്ച്", "സൂക്ഷിക്കുയും" (v. 8 panel slip), "ചെയ്‌വിൻ" (v. 7 table), "(ശരിക്കു-ഉറച്ചു)". Every `ar` is in its verse (`npm run check`: 220 of 220 word entries in the surah match).
- **Rulings** checked one by one against the print: the food of the People of the Scripture (the flesh of what they slaughter included; grains and fruits beyond doubt); the three opinions on what they slaughter in names other than Allah's (Ibn Umar, Rabi'ah: must not be eaten; 'Ata', Sha'bi: no objection; Hasan: not if heard), the first "more careful", الله اعلم; the three explanations of "your food is permissible for them"; marriage permitted one way only, with the reasons (the wife under the husband's control; the child a Muslim legally); muhsanat "more correct" as women who guard chastity, Su: Nur 3 and 26; the dhimmi/harbi opinion and the other opinion ("either way no objection", what the Quran's wording outwardly shows); mahr obligatory also for women of the People of the Scripture; the three conditions on the men; wudu': not required separately for each prayer, several prayers with one wudu', renewal for each prayer good (from the Prophet's practice); the four components; the sunnahs (forehands, mouth and nose, ears, three times each); order required (head between hands and feet); two opinions on how much of the head, the whole being better without dispute; tayammum (Nisa' 43 for bathing, here for wudu', no difference in nature). All negatives, conditions and numbers (Nisa' 24, 25, 43, 135; Nur 3, 26; Hajj 78; A'raf 172) as printed.
- `[p. N]` markers 1241–1250. P. 1245 holds only the end of the book's panel «7» and its word table, so it has no marker (as earlier panel-only pages). "*[p. 1241]*" at the first commentary line after the table; "if they *[p. 1242]* slaughter" (after correction 1); "those who guard *[p. 1243]* chastity" (സംരക്ഷിക്ക / പ്പെട്ടവർ); "this too *[p. 1244]* Allah has called attention" (എന്നും / അല്ലാഹു ഉണർത്തിയിരിക്കുന്നു); "*[p. 1246]*" at the v. 6 commentary after the table; "*[p. 1247]*" at the paragraph start; "*[p. 1248]*" at the v. 7 commentary after the table; "'Ubadah … having *[p. 1249]* stated it" (പ്രസ്താവി / ച്ചതായി); "must not *[p. 1250]* incite" (പ്രേരിപ്പി / ക്കരുത്). Right after correction 1.
- Honorifics: ﷺ printed 6 times in the part (p. 1246 two, p. 1247 two, p. 1248 one, p. 1249 one; the ﷺ on p. 1240 is in part 02's text). (a) printed 3 times (p. 1242 'Isa (a), 'Uzayr (a); p. 1248 Adam (a)). (r) printed 4 times (p. 1242 Rabi'ah, Sha'bi, Hasan; p. 1249 Bukhari and Muslim (r)); the Arabic "(عبادة بن الصامت – رض)" is kept as printed. The English has the same counts in the same places.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: book «6» (ٱلۡيَوۡمَ أُحِلَّ لَكُمُ ٱلطَّيِّبَٰتُ) = 5:5; «7» (إِذَا قُمۡتُمۡ إِلَى ٱلصَّلَوٰةِ) = 5:6; «8» (وَٱذۡكُرُواْ نِعۡمَةَ ٱللَّهِ عَلَيۡكُمۡ وَمِيثَٰقَهُ) = 5:7; «9» (كُونُواْ قَوَّـٰمِينَ لِلَّهِ شُهَدَآءَ بِٱلۡقِسۡطِ) = 5:8; «10» (وَعَدَ ٱللَّهُ ٱلَّذِينَ ءَامَنُواْ) = 5:9 is the next part. The four `verses.json` TNs and the four group-marker TNs use the forms of parts 01–02. The commentary cites no verse of this surah by number (all references are to other surahs), so no reference TN is needed. Right; no change.

## Corrections made (before → after)

### Page marker

1. p. 1242 begins "അറുത്താലും ഭക്ഷിക്കാമോ, ഇല്ലേ, എന്നൊന്നും അല്ലാഹു വ്യക്തമാക്കിയിട്ടില്ല." – the page turns inside the first sentence of the paragraph. "… Allah has not made any of this clear. *[p. 1242]* Therefore …" → "… or whether it may be eaten even if they *[p. 1242]* slaughter saying the names of anyone other than Allah, …".

### Markdown

2. `commentary.md`, p. 1242–1243: the line "To that word" was followed by a new line beginning "- that the meaning ‘chaste wives …", which the site would show as a bullet list. Joined into one line ("To that word - that the meaning …"); the words are unchanged.

### Rendering aligned with earlier parts (DOUBT settled)

3. മുൻകൈ (p. 1246, "തുടക്കത്തിൽ മുൻകൈ രണ്ടും കഴുകുക"): the author himself equates it with the palm in the tayammum passage of An-Nisa' 43 ("കൈപത്തി(-മുൻകൈ) മാത്രം തടവിയാലും മതി", p. 1019), which An-Nisa' part 10 renders "the palm (the forehand)". "washing both fore-hands *[DOUBT: മുൻകൈ: …]*" → "washing both forehands"; the DOUBT is removed.

### Word added

4. `verses.json` v. 6: "(കുളിച്ചു) ശുദ്ധമാകുകയും ചെയ്യുവിൻ" has one "and/also" (-ഉം), which the English gave twice. "And if you are people in ‘janabah’ […], also become clean (by bathing)." → "If you are people in ‘janabah’ […], also become clean (by bathing)."

No dropped sentences, tense or may/will errors, reversed negations, changed numbers, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above.

## Points the translator asked about

- **Rulings**: all confirmed (see above).
- **DOUBT മുൻകൈ**: settled (correction 3).
- **Slips mirrored, no TN** (all confirmed on the images): v. 8 panel "സൂക്ഷിക്കുയും" (in `ml`; no effect in English); p. 1244 "നിഷ്ഫമായിത്തീരുകയും" (no effect in English); p. 1241 ‘വേദം നൽകപ്പെട്ടവരുടെ ഭക്ഷണം … opened and not closed; joined words in the v. 6 and v. 7 panels. None changes the meaning.
- **Arabic**: Quran phrases typed by the author are copied from the data file (وَطَعَامُ ٱلَّذِينَ أُوتُواْ ٱلۡكِتَٰبَ حِلّٞ لَّكُمۡ, وَطَعَامُكُمۡ حِلّٞ لَّهُمۡ, إِذَآ ءَاتَيۡتُمُوهُنَّ أُجُورَهُنَّ, مُحۡصِنِينَ غَيۡرَ مُسَٰفِحِينَ وَلَا مُتَّخِذِيٓ أَخۡدَانٖ, وَمَن يَكۡفُرۡ بِٱلۡإِيمَٰنِ, وَإِن كُنتُم مَّرۡضَىٰٓ, مَا يُرِيدُ ٱللَّهُ لِيَجۡعَلَ عَلَيۡكُم, لَعَلَّكُمۡ تَشۡكُرُونَ, وَمِيثَٰقَهُ ٱلَّذِي وَاثَقَكُم بِهِۦٓ, وَٱتَّقُواْ ٱللَّهَ). The plain bold نعمة الله (p. 1248) is exactly the verse's words and is copied as **نِعۡمَةَ ٱللَّهِ** (practice since Ali 'Imran part 02). Kept plain as printed (not exactly a Quran word, or not Quran): طَعَام (the verse has وَطَعَامُ), مُحْصَنَات (the verse has ٱلۡمُحۡصَنَٰتُ with the article), الله اعلم, الحمد لله, اركان, عبادة بن الصامت – رض. The p. 1247 dua (اَللّٰهُمَّ اِجْعَلْنِى مِنَ التَّوَّابِينَ وَاجْعَلْنِى مِنَ الْمُتَطَهِّرِينْ) matches a 300 dpi crop. `npm run check`: in the surah 39 of 46 longer quotations exact, none close-but-not-exact; this part's two "not found" are the dua and عبادة بن الصامت, as expected.
- **Page markers; ﷺ 6, (a) 3, (r) 4**: confirmed (see above), after correction 1.

## Checked and left as they are

- p. 1246 "(നിഷ്ഫലമായി)" of a broken wudu' is "(become void)", while the v. 5 panel and table render നിഷ്ഫലമായി "(become) fruitless". Both are faithful in their context; left.
- p. 1242 the two explanations "in case they give you to eat … no objection even if it was forbidden to them according to their law. Or, that you need look only at …" are one Malayalam sentence ending "എന്നാണിതിന്റെ താൽപര്യമെന്നും ചിലർ പറയുന്നു", split in two in English; the meaning and order are kept; left.
- v. 5 panel: the English puts "being pure of chastity" before "not as debauchees …"; the Malayalam has it last. The meaning is the same; left.
- `part.json` verses "5-8", pages "1240-1250", PDF pages "21-31": correct.

## Open doubts for the reviewer

1. No DOUBT is left in the text.
2. **Verse numbering**: as parts 01–02 (site numbering with TNs).

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| വേദക്കാർ | ahl al-kitab | the People of the Scripture |
| ചാരിത്ര്യ ശുദ്ധകൾ | muhsanat | women pure of chastity (as An-Nisa') |
| വേഴ്ചക്കാർ | akhdan | partners in liaison |
| വിടന്മാർ | musafihin | debauchees |
| ദിമ്മി / ഹർബി | dhimmi / harbi | dhimmis / harbis |
| മിശ്രവിവാഹം | — | mixed marriage |
| ശിങ്കിടിപാടുക | — | sing chorus ("are not without singing chorus") |
| നബിചര്യ | — | the Prophet's practice |
| മുൻകൈ | — | forehand (as An-Nisa' part 10) |
| നെരിയാണി | ka'b | ankle-bone |
| ഉറപ്പ് / കരാർ | mithaq | assurance / pact |
| നീതിമുറ | qist | due measure of justice |
