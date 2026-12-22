# Check: Al-An'am part 11 (verses 118–125)

Checked on 2026-12-21 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 104–115 (book pp. 1512–1523). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable apart from the Arabic, and it drops most ﷺ). Hard spots were read on 300–500 dpi crops: p. 1514 (مَاذُكِرَ and the bracket after it), p. 1515 (مَالَمْ يُذْكَرِ … with spaces inside the brackets; ‘മുശ്‌രിക്കു’കൾ in panel «121» and മുശ്‌രിക്കുകൾ in its table), p. 1517 (the bracket between the 9:31 Arabic and അവർ), p. 1523 (the closing ")." of the 125 commentary).
- **Verse numbering.** Panels «118»–«125» match `data/quran-uthmani.json` 6:118–125 one to one. No numbering TNs.
- **Boundaries.** Part 10 ends on p. 1512 with "… ഇതുപോലെയുള്ള വാക്യങ്ങൾ കാണാവുന്നതാണ്."; panel «118» follows directly. This part ends on p. 1523, line 2, with "… സൽക്കർമങ്ങൾ പ്രവർത്തിക്കുകയും ചെയ്യുക എന്നുസാരം)." directly above panel «126». Nothing in between is missing.
- Groups: *[Verses 118–119]* (panels and table start p. 1512, table end and commentary p. 1513, commentary p. 1514) | *[Verse 120]* (panel, table, commentary p. 1514, hadith end p. 1515) | *[Verse 121]* (panel, table, commentary pp. 1515–1517) | "### Section – 15" (p. 1517, no Juz', no introduction) | *[Verse 122]* (panel p. 1517, table and commentary p. 1518) | *[Verse 123]* (panel p. 1518, table and commentary p. 1519) | *[Verse 124]* (panel p. 1519, table and commentary p. 1520) | *[Verse 125]* (panel pp. 1520–1521, table and commentary p. 1521, commentary pp. 1522–1523). Right.
- Files: `part.json`, `verses.json` (8 verses), `words.json` (105 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, including panel «119» "(പക്ഷേ)" and "[അതിന് വിരോധമില്ല താനും.]" (stop inside the square bracket); panel «122» "[ഇങ്ങിനെയുള്ളവനെപോലെയാണോ അവൻ?]"; panel «125» "നെഞ്ചിനെ[ഹൃദയത്തെ]" (no space, as printed) beside "നെഞ്ചിന് [ഹൃദയത്തിന്]"; the v. 119 table ഹറാമാ(നിഷിദ്ധമാ)ക്കിയതിനെ (no hyphen); v. 122 table ആക്കുക (ഏർപ്പെടുത്തുക-ഉണ്ടാക്കുക)യും ചെയ്തു, യാതൊരുവനെപ്പോലെ(യോ), പുറത്തുപോകുന്ന (കടക്കുന്ന)വനേ; v. 125 table കയറിപ്പോകുന്നത്(പ്രയാസപ്പെട്ടു കയറുന്നതു)പോലെ. Table end stops as printed (v. 120, 123, 125 with a stop; v. 119, 121, 122, 124 without).
- **ZWNJ.** ‘മുശ്‌രിക്കു’കൾ (panel «121»), മുശ്‌രിക്കുകൾ (its table) and ‘ഇസ്‌ലാമി’ / ഇസ്‌ലാമിലേക്ക് (v. 125) all show a separated virama on the images (300–400 dpi), so the ZWNJ is kept, as the settled practice says. Part 10's panel «106» ‘മുശ്രിക്ക്’ has the same printed form (checked on PDF p. 94) but no ZWNJ in its file; see open point 4.
- **Word tables.** Each pairing was checked on the images. Every `ar` is a byte-exact substring of its verse, in verse order.
- `[p. N]` markers 1513–1523, none for 1512 (part 10 carries it). 1513, 1518, 1519, 1520, 1521 stand at the first commentary line after a table (those pages open with tables); 1522 at its first paragraph. Mid-sentence: 1514 "… (**…لِيُجَٰدِلُوكُمۡ**), *[p. 1514]* this becomes clearer" (പ്രസ്താവിച്ച / തിൽ നിന്ന്); 1515 "about *[p. 1515]* crime (sin)" (കുറ്റ(പാപ)ത്തെ / പ്പറ്റി); 1516 "slaughtered *[p. 1516]* in the name of" (നാമ / ത്തിൽ); 1517 "deliberately, *[p. 1517]* it will be forbidden" (വിട്ടുകളഞ്ഞാൽ / അത്); 1523 "and *[p. 1523]* before dying" (കൽപിക്കാതിരിക്കുകയും, / മരിക്കുന്നതിന്). Right.
- Honorifics counted on the images: ﷺ 5 (pp. 1514, 1516 ×2, 1517, 1522); (r) 5 (Ibn Abi Hatim p. 1514, Shafi'i and 'A'ishah p. 1516, Abu Hanifah p. 1517, Ibn Jarir p. 1522); (a) 0. The English has the same. The Arabic رض inside "( نواس بن سمعان- رض)" is kept as printed Arabic.
- **Quran Arabic** (checked by script): **وَإِنَّ كَثِيرٗا لَّيُضِلُّونَ**, **وَقَدۡ فَصَّلَ لَكُم مَّا حَرَّمَ عَلَيۡكُمۡ** (6:119); **وَإِنَّ ٱلشَّيَٰطِينَ … لِيُجَٰدِلُوكُمۡ** ×2, **وَإِنَّهُۥ لَفِسۡقٞ**, **وَإِنۡ أَطَعۡتُمُوهُمۡ إِنَّكُمۡ لَمُشۡرِكُونَ** (6:121); **مَآ أُهِلَّ بِهِۦ** (2:173); **مَآ أُهِلَّ لِغَيۡرِ ٱللَّهِ بِهِۦ** (5:3 and 16:115; no reference printed, none added); **ٱتَّخَذُوٓاْ … مِّن دُونِ ٱللَّهِ** (9:31; the printed "- التوبة" kept after it, not bold); **يَخۡتَصُّ بِرَحۡمَتِهِۦ مَن يَشَآءُ** (2:105, 3:74); **أَهُمۡ يَقۡسِمُونَ رَحۡمَتَ رَبِّكَ** (43:32; printed رَحْمَةَ with round ta, an orthographic difference only, data form without TN as part 10's كَلِمَتُ); **كَأَنَّمَا يَصَّعَّدُ فِي ٱلسَّمَآءِ**, **يَجۡعَلۡ صَدۡرَهُۥ ضَيِّقًا حَرَجٗا** (6:125); **وَلَٰكِنَّ ٱللَّهَ … ٱلرَّٰشِدُونَ** (49:7, one segment with its internal ۚ, as parts 07 and 10 keep internal marks). All byte-exact substrings.
  - `npm run check` lists **مَآ أُهِلَّ بِهِۦ** as "not found". It is a byte-exact substring of 2:173. The checker's normaliser reduces it to five letters (مهلبه: the alif of مَآ carries a combining madda and is stripped) and skips pieces shorter than six letters, so no bolding of the printed words can be found by it. Starting the bold earlier would need the unprinted وَ; left as is (point for the reviewer 3).
  - Not Quran text, kept as printed and bold as earlier parts: **مَا ذُكِرَ اسْمُ اللَّهِ عَلَيْهِ**, **مَا لَمْ يُذْكَرِ اسْمُ اللَّهِ عَلَيْهِ** ×2, **انه لفسق** (each with a TN), **الله اعلم** ×2, **نواس بن سمعان- رض**, **فسق**, **هداية**. The print runs مَاذُكِرَ / مَالَمْ together (the legacy font's spacing); the words are spaced normally in the English.
- **TNs (5), all confirmed on the images and kept**: p. 1514 مَاذُكِرَ printed without the مِ of مِمَّا (400 dpi: no مِمَّ); p. 1515 (and p. 1516) مَالَمْ likewise; Ma'idah 4 (p. 1514) and 5:4 (p. 1516): the book's Al-Ma'idah numbering is one ahead here (its v. 2 is the rest of site 5:1), and the carrion/blood prohibition is site 5:3; the wording follows the Al-Ma'idah parts' "the book's verse 4 is verse 3 in this site's numbering", adapted for a reference from another surah; p. 1516 انه لفسق printed without the و and unvowelled (a wording difference, so a TN per the settled practice).
- **Punctuation as printed** (confirmed): p. 1514 "… വ്യക്തമാക്കപ്പെട്ടിട്ടുള്ളതാണ്" with no stop at the end of the 118–119 commentary (the translator's "p. 1525" means this page; p. 1525 is outside the part); p. 1517 "(അവർ -വേദക്കാർ- … റബ്ബുകളാക്കിയിരിക്കുന്നു (9:31) എന്ന" opens a bracket that never closes (500 dpi: one bracket, drawn ")" beside the Arabic as on p. 1514 where the Malayalam bracket after مَاذُكِرَ is drawn the same way); p. 1520 "(അവരാണോ … ഭാഗിച്ചു കൊടുക്കുന്നത്? (43:32) എന്നാകുന്നു." unclosed likewise; p. 1521 ’ഹിദായത്ത്’ opened with ’ (mirrored as "’hidayah’"); p. 1522 the 49:7–8 gist ends "… അത്’. (ഹുജുറാത്ത്:7,8)." with no opening quote. p. 1520 the mushriks' words "അല്ലാഹുവിന്റെ ദൂതന്മാരെന്ന് … എന്നൊക്കെ" are printed without quote marks; none added. All mirrored without TN.
- **Slips rendered by sense, no TN** (confirmed): p. 1520 അതിനപറ്റി (അതിനെപറ്റി) "about that"; p. 1522 യഥാർത്ഥ്യം (യാഥാർത്ഥ്യം) "reality", അങ്ങിനെയള്ളവരാണ് (അങ്ങിനെയുള്ളവരാണ്) "those of this kind are", പ്രധാന്യം (പ്രാധാന്യം) "importance". Single പ in അറുക്കപെട്ടതും (p. 1515), കൊലപെടുത്തിയത് (p. 1517): normal variants, no effect.
- **Subjects supplied**: p. 1521 "we have explained before more than once" (വിവരിക്കുകയുണ്ടായിട്ടുണ്ട്, impersonal; the author is the one who explained, as "നാം വിവരിച്ചിട്ടുണ്ട്" earlier in the same paragraph); p. 1516 "it may be eaten only if they slaughter" (the true believers, named in the clause); p. 1514 "must be shunned" stays passive (no subject printed). Kept.
- `part.json` verses "118-125", pages "1512-1523", PDF pages "104-115": correct. `status` set to "checked", `checked_on` 2026-12-21.

## Corrections made (before → after)

### Tense

1. Panel «122»: "Is one whom, having been lifeless, We brought to life, and for whom We made a light" → "… We have brought to life, and for whom We have made a light". The Malayalam is perfect (ജീവിപ്പിക്കുകയും … ഉണ്ടാക്കിക്കൊടുക്കുകയും ചെയ്തിട്ടുള്ളവൻ).

### Wording / unprinted words

2. Panel «122»: "like a one (such as this)?!" → "like one (such as this)?!" (ungrammatical "a one").
3. Panel «122»: "His likeness: (he) is in darknesses" → "His likeness (he) is in darknesses" (no colon printed: "അവന്റെ ഉപമ (അവൻ) അന്ധകാരങ്ങളിലാണ്").
4. Panel «123»: "they do not employ (evil) stratagems against anyone except themselves" → "… except against themselves" ("anyone" not printed: അവരോട് തന്നെയല്ലാതെ).
5. Panel «124»: "the Rasul[messenger]s of Allah" → "the Rasuls [messengers] of Allah". The print is "റസൂലുകൾ [ദൂതന്മാർ]ക്ക്": the plural is already on റസൂലുകൾ, and -ക്ക് after the bracket is only the dative (unlike ‘ആയത്തു’ [ലക്ഷ്യം]കൾ). The table has "to the Rasuls (messengers) of Allah".

### Placement / who does what

6. Panel «124»: "Lowliness, and a severe punishment, will befall those who have committed crime, with Allah;" → "Lowliness with Allah, and a severe punishment, will befall those who have committed crime;". The print joins അല്ലാഹുവിന്റെ അടുക്കൽ to എളിമത്വവും; at the end it read as "committed crime with Allah".
7. p. 1519: "Allah has left them, thinking, let such people try out all the tricks they carry out against the calls of the prophets." → "… let them try out all the tricks that such people carry out against …". In the print അത്തരക്കാർ is the subject of നടത്തുന്ന and അവർ of പയറ്റിക്കൊള്ളട്ടെ.
8. p. 1520: "who are fit to entrust it and to take it up" → "who are fit to be entrusted with it and to take it up" (അത് ഏൽപിക്കുവാനും ഏറ്റെടുക്കുവാനും പറ്റിയവർ: those suitable to have it entrusted to them; "fit to entrust it" made them the ones who entrust).

### Rendering consistency

9. p. 1518 തന്നിഷ്ടം: "darknesses such as self-will, ignorance …" → "darknesses such as whims, ignorance …", as p. 1513 തന്നിഷ്ടങ്ങൾ "whims", the v. 119 table "by their whims" and Al-Ma'idah part 13 (Al-Baqarah part 23 has "self-wills"; open point 2).

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. Page markers: confirmed (above).
2. The 5 TNs: warranted and worded as earlier parts (above).
3. Data-form quotations: confirmed (above); مَآ أُهِلَّ بِهِۦ cannot be made findable without adding unprinted text.
4. Unclosed brackets/quotes: confirmed and mirrored; "p. 1525" is p. 1514.
5. p. 1520 mushriks' words: no quote marks added. Confirmed.
6. ZWNJ: kept (separated virama on the images); part 10 differs (open point 4).
7. Renderings: "(evil) stratagems" (കുതന്ത്രം), "licentiousness" (തോന്നിയവാസം, as Al-Baqarah 32, Al-Ma'idah 02, Al-An'am 04), "filth" (മ്ലേച്ഛത), "lowliness" (എളിമത്വം, as Al-An'am 08, Ali 'Imran 12), "kin friends" (ബന്ധുമിത്രങ്ങൾ, as Al-Ma'idah parts 10, 11, 13: kept), ‘risalah’ [mission], ‘ayat’ [evidence]s (as Al-An'am 04–08 panels), "evil customs" (ദുരാചാരങ്ങൾ, as Ali 'Imran 11–12 "evil custom"; not അനാചാരം), "superstition" (അന്ധവിശ്വാസം), "vital air" (ജീവവായു), "some nazhikas' distance" (നാഴിക, a measure of distance/time; kept as the word), "the noble Rasul" (റസൂൽ തിരുമേനി), "He said" (അവിടുന്നു, the honorific third person; capital only at the sentence start), "land(s)" (രാജ്യം for قرية, as Al-Ma'idah 06 and Al-An'am 08), "the big ones" (വലിയവന്മാർ), "guilty ones" (കുറ്റവാളികൾ), "the right-minded" (തന്റേടമുള്ളവർ): kept. തന്നിഷ്ടം: correction 9. Rasul[messenger]s: correction 5.
8. Subjects supplied: confirmed (above).
9. Panels: «118» "(in slaughtering it)" for the infix (ച്ചു അറു) and «119» "(that being so)" for (എന്നിരിക്കെ) kept; «121», «122», «124» see corrections 1–6. «124» "(which is) the place where" for "ഏർപ്പെടുത്തേണ്ടുന്ന ഇടം (ഏതാണെന്ന്)" kept (the bracket moved to the front so English reads; nothing added).
10. Slips: confirmed (above).
11. Honorifics: ﷺ 5, (r) 5, (a) 0; confirmed.
12. Table glosses: end punctuation as printed; ഹറാമാ(നിഷിദ്ധമാ)ക്കിയതിനെ confirmed.

## Checked and left as they are

- p. 1513 "Allah is commanding the true believers that they must not obey them …, that, while they are true believers, they need not hesitate …": the print has നിങ്ങൾ inside the reported command; English reported speech turns it to "they". Left.
- p. 1514 "may be meaning carrion, blood, …" (ഉദ്ദേശിച്ചായിരിക്കാം): literal; "may be referring to" would also do. Left.
- p. 1516 "Such is the justification for this opinion" (എന്നൊക്കെയാണ്, "such things are"). Left.

## Open points for the reviewer

1. Panel «118»/«119»/«121» "(in slaughtering it)" for the infixed bracket ഉച്ചരി(ച്ചു അറു)ക്കപ്പെട്ടതിൽ ("pronounced (and slaughtered)"): please confirm the form.
2. **തന്നിഷ്ടം**: "whims" here and in Al-Ma'idah 13; Al-Baqarah 23 has "self-wills". One rendering may be wanted.
3. **مَآ أُهِلَّ بِهِۦ** (p. 1514) is listed by `npm run check` as not found only because it is too short for the checker after normalising; it is byte-exact in 2:173.
4. **ZWNJ in മുശ്‌രിക്ക്**: kept here (separated virama printed); Al-An'am parts 02, 07 and 10 have മുശ്രിക്ക് without ZWNJ for the same printed form, Ali 'Imran 07 and 10 have it with ZWNJ. One form may be wanted across the files.
5. **‘nazhikas' distance’** (നാഴിക ദൂരം, p. 1522): kept as the Malayalam measure; a note or "some miles" is for the reviewer to decide.
6. സ്വഹാബികൾ "the Sahabis" (p. 1522), as recent parts (open point from part 10).

0 DOUBT markers. 5 TNs (listed above).

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| (കു)തന്ത്രം / കുതന്ത്രങ്ങൾ | makr | (evil) stratagems / evil stratagems |
| മ്ലേച്ഛത | rijs | filth |
| ഹിദായത്ത് | hidayah | hidayah |
| ജീവവായു | — | vital air |
| തന്റേടമുള്ളവർ | rashidun | the right-minded |
| ജീവശ്ശവം | — | living corpse |
| അന്ധവിശ്വാസം | — | superstition |
