# Check: At-Tawbah part 14 (verses 109–116; Section 13 end, Section 14)

Checked on 2026-12-28 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 2028–2037 are PDF pp. 133–142 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. 300 dpi crops (located from the PDF's word boxes) were used for: വാഗ്‌ദത്തം in the «111» panel (p. 2030) and the v. 111 table (p. 2031); (رواهما البيهقى فى شعب الايمان), السَّائِحُونَ, سِيَاحَة, الله اعلم, قيام, وَبَشِّرِ الْمُؤْمِنِينَ and وَاللهُ اَعْلَم (p. 2033). The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries (point 1).** Part 13 ends on p. 2028 with "… മനസ്സിലാക്കാവുന്നതാണ്. അല്ലാഹു തുടരുന്നു;-"; this part starts directly below it with panel «109». No [p. 2028] marker, because part 13 has it. It ends on p. 2037 with "… ഒരു നന്മയും സഹായവും പ്രതീക്ഷിക്കുവാനില്ലെന്നും അതിൽ സൂചന കാണാം.", the last line of that page. Groups: [109–110] (panels pp. 2028–2029, table and commentary pp. 2029–2030), [111] (panel and table pp. 2030–2031, commentary p. 2031), [112] (panel pp. 2031–2032, table and commentary pp. 2032–2033), [113–114] (panels and table pp. 2034–2035, commentary pp. 2035–2036), [115–116] (panels pp. 2036–2037, table and commentary p. 2037). **"വിഭാഗം - 14"** stands on p. 2030 after the [109–110] commentary and before panel «111»; `### Section – 14` is in the same place. Confirmed.
- **Page markers (point 11).** 2029–2033 and 2035–2037, one each; none for 2034 (panels and tables only). 2029, 2031, 2032 and 2035 stand at the start of the commentary of their groups. 2030 stands at "If the collapsing of that building *[p. 2030]* will be into the river" (ആ കെട്ടിടം / പൊളിഞ്ഞുവീഴുന്നത്). 2033 at "will be *[p. 2033]* those who praise Allah" (അല്ലാഹുവിനെ / സ്തുതിക്കുന്നവരായിരിക്കും; English order). 2036 at "and *[p. 2036]* those two persons kept repeating" (കാട്ടിക്കൊണ്ടും, / ആ രണ്ടുപേരും). 2037 at the start of the [115–116] commentary. Confirmed.
- **Malayalam (points 5, 9).** Every `verses.json` `ml` (8 verses) and every `words.json` `ml` (129 entries) was compared with the images line by line, including line-end joins. They match; no ml change was needed. Confirmed as printed: «109» "‘ജഹന്നമി’ ന്റെ" with a space and a stop after അല്ലാഹുവാകട്ടെ; «110» "അവരുടെ(ആ)" with no space; «111» "ചെയ്യുന്നു.(അതെ)" with no space and the stop in "ആരാണ്. അല്ലാഹുവിനെക്കാൾ"; «115» "വ്യക്തമാ(യി വിവരിച്ചുകൊടു) ക്കുന്നതുവരേക്കും"; «116» "കൈകാര്യ കർത്താവാകട്ടെ" with a space; v. 112 table "അതിർത്തി (പരിധി-അതിരു) കളെ": the hyphen is on the image (the text layer drops it); "(സ്തുതികീർത്തനം ചെയ്യുന്ന) വർ" with a space but "(കുമ്പിട്ടു നമസ്കരിക്കുന്ന)വർ" without; v. 110 table "(കഷ്ണം കഷ്ണമായി)" (joined across the line end).
- **ZWNJ (point 6).** The 300 dpi crops of the «111» panel and the v. 111 table show വാഗ്‌ദത്തം with a separated virama (ഗ് then ദ), as part 10 kept it; the draft's ZWNJ in വാഗ്‌ദത്തം (verses 111, 114; table entries 45, 95, 96) is kept. മുശ്‌രിക് keeps ZWNJ as in parts 01–13. No other ZWNJ.
- **Word tables (points 9, 12).** A script joined each verse's `ar` entries in order and compared them with the verse in `data/quran-uthmani.json` (pause marks dropped): all 8 verses match. Every pairing was checked against the gloss after it on the image, including the bidi-scrambled lines of v. 109 (فِي نَارِ / جَهَنَّمَ / وَٱللَّهُ / لَا يَهۡدِي), v. 111 (بِأَنَّ لَهُمُ … ٱلۡعَظِيمُ) and v. 114 (أَنَّهُۥ عَدُوّٞ / لِّلَّهِ / تَبَرَّأَ / مِنۡهُ). All correct.
- **Quran Arabic (byte-exact check, point 12).** A script (`ck-009-p14/quran.py` in the scratch folder) checked every bold segment and every `words.json` `ar` with plain `seg in text`, no normalisation. All 129 `ar` are byte-exact in their verses. The 4 bold Quran segments are byte-exact: ٱلسَّـٰٓئِحُونَ and وَبَشِّرِ ٱلۡمُؤۡمِنِينَ (9:112), مَا كَانَ لِلنَّبِيِّ (9:113), إِنَّكَ لَا تَهۡدِي مَنۡ أَحۡبَبۡتَ (28:56). None needed re-copying.
- **Bold or plain (point 8).** السَّائِحُونَ is printed (crop) with a full alif and the hamza on a yeh seat, where the data file has the dagger alif with maddah: a spelling difference, not a vowel difference, so it is bold in the data-file form with no TN, as part 10's rule (part 09 الصَّلَاةَ, part 10 جَاهِدِ). وَبَشِّرِ الْمُؤْمِنِينَ, مَا كَانَ لِلنَّبِيِّ and إِنَّكَ لَا تَهْدِي مَنْ أَحْبَبْتَ are printed with the verse's vowels: bold.
- **Formulas and plain Arabic (point 10).** **الله اعلم** (end of (4), p. 2033): the crop shows the Allah ligature and اعلم with no hamza and no vowels; the draft matches. **وَاللهُ اَعْلَم** (end of (8), p. 2033): the crop and the text layer show fatha on و, damma on the Allah ligature, fatha on the alif, sukun on ع, fatha on ل and **no vowel on the final م**; the draft had a final damma (اَعْلَمُ), which is not printed, and it was removed (correction 4). Plain and matching the print: رواهما البيهقى فى شعب الايمان (bare), سِيَاحَة (kasra, fatha, fatha), قيام (bare).
- **Honorifics (point 11).** ﷺ 10 (p. 2032 2, p. 2033 1, p. 2035 5, p. 2036 2), (r) 7 (Ibn 'Umar, Ibn 'Abbas, 'A'ishah, Ibn Jarir, Sa'id ibn al-Musayyab, Muslim, Abu Hurairah), (a) 1 (Ibrahim Nabi (a), "the Prophet Ibrahim (a)"): the English has the same counts. Bare തിരുമേനി ×3 (p. 2035 1, p. 2036 2) is "the noble Prophet" with no ﷺ; റസൂൽ തിരുമേനിﷺ (p. 2036) "the noble Rasul ﷺ". The footnote (p. 2035) is present after its paragraph, with its (\*) where the print has it (at the start of the sentence after "… പ്രസ്താവിക്കുന്നു.").

## Translator's points, decided

1. **Boundaries, Section 14 heading.** Confirmed (see above).
2. **Supplied subjects.** Kept: p. 2030 "when one demolished and destroyed it" (പൊളിച്ചു നശിപ്പിച്ചപ്പോൾ has no printed subject; the generic "one", as "one sees", keeps it active without naming who; see reviewer point 2); p. 2032 "What He has stated", "whom He indicated"; p. 2033 "He has specially mentioned", "He is also wont to use", "we have counted" (the author's own counting, എണ്ണിയിരിക്കുകയാണ്), "He also commands"; p. 2036 "I got permission for that" (അതിനു അനുമതി ലഭിച്ചു; the Prophet ﷺ is the implied receiver, as in the sentence before, "എനിക്ക് സമ്മതം കിട്ടിയില്ല"); p. 2037 "will He pass judgement". Printed passives stay ("have been commanded", "will not be repeated", "it has been given the intended meaning", "I have not been forbidden", "It has been narrated", "it will not be counted").
3. **Stray stops read across.** «111» "ആരാണ്. അല്ലാഹുവിനെക്കാൾ" and p. 2037 "മാത്രം. എന്നൊക്കെയാണ് …" read across with no TN. p. 2037 wording confirmed sentence by sentence.
4. **Mirrored print quirks.** Kept with no TN: p. 2029 ‘Masjid al-Taqwa opened and never closed; p. 2032 no stop after "(it is the principal division)" and after "… gratitude to Him", and the inverted closing quote standing before the next sentence ("Him ‘Ibn 'Abbas"); p. 2035 "‘ By Allah!" opened and never closed; p. 2036 "‘then this verse was revealed" never closed, the bracket "(you will not bring …" never closed before "(28:56)", and the inverted quote in "death.‘(A :Mu:Da.)".
5. **ml line-end joins; hyphen in (പരിധി-അതിരു).** Confirmed (see Malayalam).
6. **ZWNJ.** Confirmed on crops (see ZWNJ).
7. **Renderings.** Kept: തിണ്ണ "bank" (verse, table) and മൺതിണ്ണ "earthen bank"; പൊട്ടക്കിണർ "derelict well"; ദേശാടനക്കാർ "those who travel through the lands" (and ദേശസഞ്ചാരികൾ, p. 2033, the same; see reviewer point 3); സദാചാരം / ദുരാചാരം "good custom / evil custom" (as earlier parts); സമരാങ്കണം "arena of struggle" (സമരം "struggle", as earlier parts); സിയാഹത്ത് "siyahat"; അല്ലാഹുവാണ! "By Allah!"; അഗാധജ്ഞൻ "Profoundly Knowing"; names as printed (Sa'id ibn al-Musayyab, Abu Jahl, 'Abdullah ibn Abi Umayyah, 'Abd al-Muttalib, Su: Mumtahanah). Changed: ഉപമാലങ്കാരം "simile figure of speech" → "simile" (settled in Al-An'am; correction 1); മുഖവുര "preface" → "Preface" (as earlier parts; correction 6); സ്തുതികീർത്തനം "singing of praise" → "praise-glorification" (Al-An'am 01; correction 7); the ruku'/sujud brackets now follow Ali 'Imran 04 ([കുമ്പിട്ടു നമസ്കാരം] "[prayer bowing down]", [സാഷ്ടാംഗ നമസ്കാരം] "[prayer in full prostration]") and the Al-Baqarah / Al-A'raf tables ("(bow and perform the prayer)", "(prostrate prayer)") (corrections 3, 8, 11); സൂക്ഷ്മത "carefulness" → "caution" (as earlier tables; correction 10).
8. **السَّائِحُونَ bold.** Confirmed (see Bold or plain).
9. **Line by line.** Done: every sentence, 8 panels, 129 table entries. -ഉം renderings checked; none needed a change. One missing demonstrative (ആ) was restored (correction 2).
10. **Formulas, plain Arabic.** Confirmed on crops; one change (correction 4).
11. **Honorifics, markers, footnote.** Confirmed.
12. **Quran segments, tables.** Confirmed by script.

## Corrections made (before → after)

1. p. 2029: "a description in the form of a simile figure of speech" → "a description in the form of a simile" (ഉപമാലങ്കാരം, settled "simile").
2. p. 2032 (1): "after it the faults and offences that one did at first" → "after it those faults and offences …" (ആ തെറ്റുകുറ്റങ്ങൾ).
3. p. 2033 (5, 6): "(bowing in prayer, and prostrating in prayer)" → "(prayer bowing down, and prayer in full prostration)" (കുമ്പിട്ടു നമസ്കാരവും, സാഷ്ടാംഗ നമസ്കാരവും; as Ali 'Imran 04).
4. p. 2033: **وَاللهُ اَعْلَمُ** → **وَاللهُ اَعْلَم** (no vowel on the final م in the print).
5. p. 2036: "Allah sent down the (this) verse that says" → "Allah sent down (this) verse that says" ("the" was unprinted beside the bracketed (ഈ)).
6. p. 2036: "earlier in the preface" → "earlier in the Preface" (മുഖവുര, as earlier parts).
7. p. 2032 (3), v. 112 `en`, v. 112 table: "singing of praise" → "praise-glorification" (സ്തുതികീർത്തനം, Al-An'am 01).
8. v. 112 `en`: "‘ruku'’ [bowing in prayer]" → "‘ruku'’ [prayer bowing down]"; "‘sujud’ [prostrating in prayer]" → "‘sujud’ [prayer in full prostration]" (as Ali 'Imran 04).
9. v. 115 `en`: "until He makes clear (explaining it) to them" → "(explaining)" ("it" is not in (യി വിവരിച്ചുകൊടു)).
10. `words.json` v. 109 عَلَىٰ تَقۡوَىٰ: "upon God-fearing reverence, upon carefulness" → "… upon caution" (സൂക്ഷ്മത "caution" in the earlier tables).
11. `words.json` v. 112 ٱلرَّـٰكِعُونَ: "those who bow (who bow in prayer)" → "those who bow (who bow and perform the prayer)" (Al-Baqarah); ٱلسَّـٰجِدُونَ: "those who do sujud (prostrating in prayer)" → "those who do sujud (prostrate prayer)" (Al-Baqarah, Al-A'raf).

## Open doubts

DOUBT: 0. TN: 0.

## Points for the reviewer

1. **ruku'/sujud brackets.** Earlier parts are not uniform (Ali 'Imran 04 "[prayer bowing down]", "[prayer in full prostration]"; Al-Baqarah / Al-A'raf tables "(bow and perform the prayer)", "(prostrate prayer)"). This part now follows them; a single glossary rendering may be wanted.
2. **p. 2030 "when one demolished and destroyed it".** The print gives no subject for പൊളിച്ചു നശിപ്പിച്ചു (the mosque was pulled down at the Prophet's ﷺ command, as part 13 relates). The generic "one" keeps the active voice without adding a name.
3. **ദേശാടനക്കാർ / ദേശസഞ്ചാരികൾ.** Both are "those who travel through the lands" (v. 112 and p. 2033); the table's സഞ്ചരിക്കുന്നവർ is "those who travel". Two Malayalam words share one rendering here.

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| തിണ്ണ / മൺതിണ്ണ | جُرُف | bank / earthen bank |
| പൊട്ടക്കിണർ | — | derelict well |
| ദേശാടനക്കാർ | ٱلسَّـٰٓئِحُونَ | those who travel through the lands |
| സിയാഹത്ത് | سِيَاحَة | siyahat |
| സമരാങ്കണം | — | arena of struggle |
| നിയമാതിർത്തികൾ | — | legal boundaries |
