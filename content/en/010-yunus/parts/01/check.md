# Check: Yunus part 01 (verses 1–20, Sections 1 and 2, with the surah's meta.json and intro.md)

Checked on 2026-12-29 by an independent checker session. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and site-source.md, and Al-Anfal part 01 (the first site-sourced surah) as the model.

## What was compared

- **Source.** Yunus has no PDF, so **no page images exist**. The site text is the authority: https://amanithafseer.com/10_001-020/, saved as `/mnt/project-files/site-text/010/10_001-020.html` and `.txt`. I fetched the page again on 2026-12-29, and the HTML is byte-identical to the saved copy. I compared every English sentence of `intro.md` and `commentary.md` with the site Malayalam, in order. No `ml2uni.py` text layer and no page image was used. There are no page markers.
- **Boundaries.** The part starts with the surah heading "യൂനുസ്". It ends with "… അവര്‍ക്ക്‌ കനത്ത ഒരു താക്കീത്‌ കൂടിയാണ്‌ ഈ മറുപടി.", the end of the post. The next post (/10_021-040/) opens with "വിഭാഗം - 3" and verse 21, so the part ends at the end of Section 2 and nothing in between is missing. The groups are: Section 1 [1] (with the PREFIX introduction, which is in `intro.md`), [2], [3], [4], [5–6], [7–10]; Section 2 [11], [12], [13–14], [15–16], [17–18], [19], [20]. "### Section – 2" stands before verse 11, where the site prints "വിഭാഗം - 2".
- **Files.** `meta.json`, `intro.md`, `part.json`, `verses.json` (20 verses), `words.json` (285 entries), `commentary.md`. Apart from the corrections below, no sentence is missing and none is added. All 3 footnotes are present: "(\*) പടം 8 നോക്കുക" after point (2), "(\*) (\*\*) പടം 8 നോക്കുക" after the closing paragraph of vv. 5–6, and the Imam Razi note under vv. 17–18. Each stands as "> **Note:**" where the site places it.
- **Malayalam.** A script (`ck-010-p01/scripts/cmp.py` in the scratch folder) compared every `verses.json` `ml` with the site's TR line. It also compared every `words.json` `ml` with the site's WBW string, split at the Arabic runs. All 20 verses match after chillu normalisation (ന്‍ ല്‍ ര്‍ ള്‍ → ൻ ൽ ർ ൾ) and collapsed spaces. The one other difference is the site's old encoding ന്‍റ (chillu + റ), which the files write as ന്റ. Al-Anfal part 03 decided that this is the same letters in the current encoding. ZWNJ is kept wherever the site has it (e.g. ക്ക്‌, സ്‌പഷ്‌ടമായ, ചെയ്‌തു, വഹ്‌യ്‌), and ളള is kept as the site writes it (ഉളള, അങ്ങനെയുളള). The site's own forms stay in `ml` as printed, e.g. v. 4 "ആവർ ത്തിച്ചുണ്ടാക്കുന്നു" (split word), v. 6 table "തന്നെ ജനങ്ങൾക്ക്‌", v. 15 "അതിനെ മാറ്റം വരുത്തുവാൻ," with its comma.
- **Word tables.** A second script (`skel.py`) matched each Arabic run of the site with the `ar` of its entry by letter skeleton. The only differences are spelling ones of the data file (ءَايَٰت, ٱلۡ, the dagger alif, ـٰٓ). All pairings follow the site except two places, and each of those has a DOUBT that says what the site does:
  - v. 10/11: the site prints لَقُضِيَ "തീരുമാനിക്കപ്പെടുക തന്നെ ചെയ്യും (വിധികഴിയുമായിരുന്നു)" at the end of the v. 10 table, after رَبِّ الْعَالَمِينَ. It is left out of the v. 11 table. The word is in 10:11, not 10:10, so the entry stands in v. 11 after بِٱلۡخَيۡرِ, and the DOUBT says where the site prints it.
  - v. 12: the site gives كَذَٰلِكَ "അപ്രകാരം" twice in a row. This is a copy-paste fault, so the entry is given once with a DOUBT that says the site repeats it, as site-source.md asks.
  I checked all 285 glosses by sense against their Malayalam, and none needed a change.
- **Quran Arabic (byte-exact check).** A script (`quran.py`) checked every bold Arabic segment in `intro.md` and `commentary.md` against `data/quran-uthmani.json` with plain `seg in text`, no normalisation. All of these occur byte for byte: the Bismillah (1:1), تِلۡكَ (10:1), 17:94, 41:14, 43:31, قَدَمَ صِدۡقٍ and لَسَٰحِرٞ (10:2), مَا مِن شَفِيعٍ (10:3), 36:39 (to كَٱلۡعُرۡجُونِ), يُفَصِّلُ ٱلۡأٓيَٰتِ لِقَوۡمٖ يَعۡلَمُونَ (10:5), لَأٓيَٰتٖ لِّقَوۡمٖ يَتَّقُونَ (10:6) and 17:11. Every `words.json` `ar` is a byte-exact substring of its verse, and the entries are in verse order. Joined, they equal each verse apart from the dropped pause marks and the ۞ of v. 11, as settled. None needed re-copying. Where the site's hand-typed form differs only in spelling or lacks final vowels (أَبَعَثَ اللهَّ … رَسُولا, لَوْلانُزِّلَ هَذَاالْقُرْآنْ, مَامِنْ شَفِيع, عَاد كَالْعُرْجُون, الإنسَان عَجُولا), the bold text is the data-file form with no TN. This is how Al-Anfal parts 03 and 04 treated hand-typed quotations.
- **Bold or plain.** Single words that the author quotes as words, in a lemma form without the verse's final vowel or tanwin, are plain and kept as the site's bytes. This is the rule of the At-Tawbah parts 08–11 checks (e.g. خَوَالِف, الأَعْرَاب). The words are حَمِيم (verse حَمِيمٖ), ضِيَاء (ضِيَآءٗ), نُور (نُورٗا), سِرَاج and مُنِير (25:61 سِرَٰجٗا, مُّنِيرٗا), مَنَازِل (مَنَازِلَ) and قَدَم (قَدَمَ). Not Quran, so plain: هذه, يد, لسحر (the other reading), سحر, قرآن, ال, the reference "الاسراء : 11" (kept in Arabic script, as At-Tawbah part 08 kept "الرعد : 11"), and the Razi passage. A script confirmed that every plain Arabic run in the commentary is the site's bytes, except in the notes: the TN gives كَٱلۡعُرۡجُونِ ٱلۡقَدِيمِ in the data-file form. (The honorific DOUBT, which quoted the formula with the bytes of the /10_021-040/ post, was removed on 29 Dec; see "Honorifics added".)
- **Dots before Arabic (v. 3).** The site has "(…..مَامِنْ شَفِيع)", with the dots before the Arabic in the text order. The English keeps that order, as Al-Anfal part 01 kept "…**يَسۡـَٔلُونَكَ عَنِ ٱلۡأَنفَالِ**".
- **References.** Every verse cited was checked in the data file and fits what the author says: 17:94, 41:14, 43:31, 47:15 (the boiling water cuts their intestines, فَقَطَّعَ أَمۡعَآءَهُمۡ), 25:61 (سِرَٰجٗا … قَمَرٗا مُّنِيرٗا), 36:39, 17:11, 8:32 (the rain of stones), 33:44, 39:73, 56:25–26, 41:31 and 17:90–93. Su: A'raf 54, Furqan 59, Sajdah 4,5, Al-Baqarah 102 and 255 are as on the site. "Su:" renders the site's സൂ: / സൂഃ.
- **Honorifics.** Counted on the site text: (റ) 6 (Abu Sa'id, Abu Sufyan ×2, Ja'far ibn Abi Talib, Ibn 'Abbas, Bukhari) → (r) 6. (അ) 4 (Yunus in the intro, Nuh, Musa, Salih) → (a) 4. No Arabic honorific formula occurs in this post. After നബി meaning the Prophet Muhammad, the site prints **no** honorific in the commentary (13 places). It leaves a space before a case ending ("നബി യെ", "നബി യോട്‌", "നബി യുടെ", "നബി ക്ക്‌"). The other Yunus posts (/10_021-040/, /10_041-060/, /10_061-082/, /10_083-109/) write നബി (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ), which I checked in the saved texts. In Al-Anfal every honorific "stands where the site has it": the ﷺ count always equals the site's, and no honorific was added or used in a note's own wording. At first none was added (ﷺ 0) and one DOUBT stated what the site shows. On 29 Dec Rizwin decided that ﷺ is added at all 13 places, and the DOUBT was removed (see "Honorifics added"). The English now has ﷺ 13, (r) 6, (a) 4.
- **intro.md order and meta.json.** `intro.md` reads: heading, Makkah / verse-count line, introduction, Bismillah. This is the corrected order of Al-Anfal part 01 (point C there). "### Section – 1" opens `commentary.md`. The Bismillah's translation has no full stop, because the Yunus site line has none (the Al-Anfal line has one). `meta.json` has the same fields as `008-al-anfal/meta.json`. The source is "Vishuddha Quran Vivaranam, via amanithafseer.com (no PDF available)", the status is "draft", and title_ml "യൂനുസ്" is the site heading. `part.json` has "pages": "n/a", the source slug, and no `pdf` / `pdf_pages`. Right.

## Translator's points, decided

1. **Sentence-by-sentence comparison.** Done for the intro, all 14 commentary groups, the 20 verse panels and the 285 table entries. Every sentence is kept. Four wording corrections were made (below).
2. **Missing ﷺ.** First decided as above: no ﷺ added, one DOUBT. Superseded on 29 Dec: ﷺ added at all 13 places and the DOUBT removed (see "Honorifics added"). The DOUBT said "no honorific after നബി anywhere in this post", which is not right, because (അ) stands after നൂഹ് നബി, മൂസാ നബി and സ്വാലിഹ് നബി. It now states only what the site shows (correction 1).
3. **ZWNJ, chillu, ളള.** Confirmed (see Malayalam).
4. **Word-table DOUBTs 5 (لَقُضِيَ moved) and 6 (duplicate كَذَٰلِكَ).** Confirmed. Each DOUBT states what the site does.
5. **Bold/plain.** Confirmed (see Bold or plain).
6. **Dots before Arabic (v. 3).** Confirmed (see above).
7. **Footnotes.** Confirmed. The Razi blockquote has the site's Arabic bytes, the DOUBT on الا مابر, and the author's Malayalam translation, which ends with the site's closing ’ and has no opening quote (mirrored).
8. **Supplied subjects.** The supplied subjects are kept: "He makes mention" (intro, പരാമർശിക്കുന്നു), "we have explained" (വിവരിച്ചിട്ടുണ്ട്), "He has cited" (എടുത്തുകാണിച്ച), "He has said" (പറഞ്ഞിരിക്കുന്നത്), "we reckon" (കണക്കു കൂട്ടുന്നു, കണക്കാക്കുന്നു), "He has now brought you" (രംഗത്തിറക്കിയിരിക്കുന്നു), "He commanded him" (കല്‍പിച്ച) and "He points out" (ചൂണ്ടിക്കാട്ടുന്നു). In each the verb is active and the subject is clear from the context. Passives are kept where the Malayalam is passive (നൽകപ്പെടുന്ന "is given"). Under vv. 7–10, ചെയ്യും ("will greet") has no subject, and the following sentences name several greeters (Allah, the angels, one another). So "they" stays indefinite and the translator's DOUBT is kept. It is accurate.
9. **Site slips rendered by sense (no DOUBT; the meaning is certain).**
   - ചൂട്ടിക്കാട്ടിയശേഷം (v. 4; ചൂണ്ടിക്കാട്ടി-, "after pointing out")
   - ദിവസങ്ങളുടെയും (point (4); ദിവസങ്ങളും, "the days", parallel to നാഴികവിനാഴികകളും)
   - സ്‌തൂല (point (6); സ്ഥൂല, "gross")
   - എനി (vv. 13–14; ഇനി, "Now")
   - കഷണിച്ചുകൊണ്ടുളള (vv. 15–16; ക്ഷണിച്ചുകൊണ്ടുളള, "inviting")
   - നോക്കിക്കുടെ (vv. 15–16; നോക്കിക്കൂടെ, "Can you not just think it over")
   - തെളിവിന്റ (v. 20; തെളിവിന്റെ, "of the proof")
   - വേണമെന്നല്ലാമുളള (v. 20; വേണമെന്നെല്ലാമുളള, "and all that")

   Not slips, so not listed: തമ്മതമ്മിലും (also in the Al-Baqarah part 13 panel), ദേവിദേവന്മാർ beside ദേവീദേവന്മാർ (a spelling variant), and ധൃതശീലൻ.
10. **Mirrored punctuation.** Kept with no TN, as settled: "Verses 109- Sections"; "grasping-"; "– or, jugglery –."; "these are:-"; "standing in an ordered way.!"; "(Al-Baqarah : 255)" with no stop; the missing stop before "this is not for anyone other than the true believers" in the v. 12 hadith; "-a book of recitation-"; "-a period of forty years-"; "matured-"; "said thus;"; "whichever it may be-"; "goddesses-"; "and all that-"; the Razi translation's closing ’ with no opening quote; in the panels, v. 4 ending without a stop, v. 6 as printed, v. 18 ending "partners.'" and v. 20 "(to know);.". The site's opening backticks (`) are rendered as ‘.
11. **New renderings.** Checked against the glossary and the earlier parts:
    - Kept: മാരണക്കാരൻ "man of witchcraft" (മാരണം "witchcraft" as in Al-An'am 01 and Al-Ma'idah 18; built like Al-A'raf 10's സിഹ്റുകാരൻ "man of sihr"); വിജ്ഞാനപ്രദമായ "wisdom-giving" (വിജ്ഞാനം "wisdom" and യുക്തി "sagacity" are settled from Al-Baqarah on); ഭവനങ്ങൾ [രാശികൾ] "houses [zodiac signs]"; അയന ഗതിവിഗതികൾ "solstitial movements"; ദേവീദേവന്മാർ "gods and goddesses"; പുണ്യാത്മാക്കൾ "holy souls"; ക്വബ്ർസ്ഥാനങ്ങൾ "grave-places"; തോന്നിവാസം "waywardness"; Heraclius (ഹിറക്വലിയൂസ്, as Ali 'Imran 07 and At-Tawbah 13); "(verse - saying)" for (സൂക്തം -വചനം) in the v. 1 table. [വചനം] in the panels is "[verse]", as in Al-Baqarah 38, Ali 'Imran 01 and 21, and An-Nisa' 23.
    - Changed: തന്റേടം "strength of mind" → "firmness of mind", as in An-Nisa' part 03 and Al-A'raf part 13 (correction 5). നജ്ജാശീ "Najashi" → "Najjashi", as in Al-Ma'idah part 14 (correction 6).
12. **intro.md order.** Confirmed (see above).
13. **DOUBTs 1–4 and the TN.**
    - DOUBT 1 (honorific): reworded (correction 1). Removed on 29 Dec, when ﷺ was added (see "Honorifics added").
    - DOUBT 2 (vv. 7–10, the greeting with no subject): kept. It is accurate.
    - DOUBT 3 (vv. 17–18, "അങ്ങനെയുള്ള തങ്ങളെ"): kept. The quoted bytes are the site's, here spelt ള്ള, not ളള.
    - DOUBT 4 (Razi, "الا مابر"): kept. The site has these bytes, the author's Malayalam has "ആ മഹാത്മാക്കൾ", and the same passage has قبور الاكابر further on. All three were checked.
    - TN (36:39): verified. The site's Arabic stops at عَاد كَالْعُرْجُون, the data file's 36:39 ends كَٱلۡعُرۡجُونِ ٱلۡقَدِيمِ, and the Malayalam translation that follows has പഴകിയ ("old"). Kept.
14. **Honorifics.** Confirmed: (r) 6, (a) 4, ﷺ 0. Now ﷺ 13 after the 29 Dec additions.
15. **meta.json.** Confirmed.

## Corrections made (before → after)

1. Honorific DOUBT (v. 2): "the site text has no honorific after നബി anywhere in this post: here it reads …" → "in the commentary of this post the site prints no honorific after നബി where it means the Prophet Muhammad (13 places; (അ) is printed after നൂഹ് നബി, മൂസാ നബി and സ്വാലിഹ് നബി). Here it reads …". The rest of the DOUBT is unchanged.
2. Point (6) of vv. 5–6: "the differences of kind in each, their bigness and smallness, their uses, the differences of form" → "the differences of kind in each, bigness and smallness, uses, the differences of form" (no "their" is printed: വലുപ്പചെറുപ്പങ്ങൾ, പ്രയോജനങ്ങൾ).
3. v. 12 hadith: "Thus, it becomes good for him." → "Thus, it will become good for him."; "Thus that too becomes good for him" → "Thus that too will become good for him" (ഗുണമായിത്തീരും, future, as printed).
4. vv. 15–16: "If you consider applying your intellect, you yourselves will be convinced" → "If you think it over, applying your intellect, you yourselves will be convinced" (ബുദ്ധി കൊടുത്ത് ആലോചിച്ചാൽ). The old wording could be read as "consider whether to apply".
5. vv. 5–6: "who have the strength of mind to understand" → "who have the firmness of mind to understand" (തന്റേടം, as An-Nisa' 03 and Al-A'raf 13).
6. vv. 15–16: "before Najashi (Negashi)" → "before Najjashi (Negashi)" (as Al-Ma'idah part 14).

## Open DOUBTs and TNs

Five DOUBTs and one TN (the v. 2 honorific DOUBT was removed on 29 Dec, when ﷺ was added):
- vv. 7–10: ചെയ്യും ("will greet") has no printed subject.
- vv. 17–18: "അങ്ങനെയുള്ള തങ്ങളെ", rendered as printed.
- vv. 17–18 footnote: الا مابر in the Razi passage (likely الاكابر). The Arabic is kept as on the site.
- `words.json` v. 11: لَقُضِيَ, which the site prints in the v. 10 table.
- `words.json` v. 12: كَذَٰلِكَ, which the site repeats.
- TN, vv. 5–6: 36:39 is quoted abridged (no ٱلۡقَدِيمِ).

## New terms

- മാരണക്കാരൻ "man of witchcraft"; വിജ്ഞാനപ്രദമായ "wisdom-giving"; ഭവനങ്ങൾ [രാശികൾ] "houses [zodiac signs]"; സ്ഥാന മണ്ഡലങ്ങൾ "spheres of position"; അയന ഗതിവിഗതികൾ "solstitial movements"; ദേവീദേവന്മാർ "gods and goddesses"; പുണ്യാത്മാക്കൾ "holy souls"; മഹാത്മാക്കൾ "great souls"; ക്വബ്ർസ്ഥാനങ്ങൾ "grave-places"; തോന്നിവാസം "waywardness"; ജയഭേരി അടിക്കുക "beat the drum of victory"; നജ്ജാശീ (നെഗാശീ) "Najjashi (Negashi)".

## Points for the reviewer

- This surah has no PDF. The site text is the authority, and no page image was seen.
- **ﷺ in this post.** The site's post for verses 1–20 has no ﷺ after നബി in any of its 13 places, while the later Yunus posts have it. Rizwin decided on 29 Dec that it is added: ﷺ now stands at all 13 places and the DOUBT is removed (see "Honorifics added").
- The site slips rendered by sense are listed under point 9.
- intro.md order follows Al-Anfal part 01 (the book's order as inferred from Al-A'raf and Al-An'am).

## Honorifics added (Rizwin, 29 Dec)

Rizwin decided: where the site leaves out the honorific after നബി in the commentary, ﷺ is added for the Prophet Muhammad and (a) for other prophets. In this post all 13 bare നബി in the commentary mean the Prophet Muhammad, so ﷺ was added 13 times. Nothing else was changed. The honorific DOUBT at v. 2 is removed, because the addition resolves it. Not touched: "(നബിയേ,)" in the v. 15 quotation and "[നബിക്ക്‌]" in the v. 20 panel (Allah's words, in verse text). (a) already stands after Nuh, Musa and Salih, so none was needed.

1. v. 2: "according to the first it will be meaning the Prophet" (നബി യെ): ﷺ added (the DOUBT here removed).
2. v. 11: "think about what the Prophet says" (നബി പറയുന്നതിനെപ്പറ്റി): ﷺ added.
3. v. 12: "The Prophet says: ‘The matter of the true believers …" (നബി പറയുന്നു): ﷺ added.
4. vv. 13–14: "Abu Sa'id (r) quotes that the Prophet said" (നബി അരുളിച്ചെയ്‌തതായി): ﷺ added.
5. vv. 15–16: "are saying to the Prophet: that if you bring some other Quran" (നബി യോട്‌): ﷺ added.
6. vv. 15–16: "Heraclius received the Prophet's letter" (നബി യുടെ കത്ത്‌): ﷺ added ("the Prophet's ﷺ letter").
7. vv. 15–16: "learned many things by asking about the Prophet" (നബി യെക്കുറിച്ച്‌): ﷺ added.
8. vv. 15–16: "the leader of the Prophet's enemies" (നബി യുടെ ശത്രുക്കളുടെ): ﷺ added ("the Prophet's ﷺ enemies").
9. vv. 15–16: "that the Prophet used to tell lies before" (നബി കളവ്‌ പറഞ്ഞിരുന്നതായി): ﷺ added.
10. vv. 15–16: "Ja'far … introducing the Prophet before Najjashi" (നബി യെ പരിചയപ്പെടുത്തിയ): ﷺ added.
11. v. 20: "no proof of the Prophet's truthfulness" (നബി യുടെ സത്യതക്ക്‌): ﷺ added ("the Prophet's ﷺ truthfulness").
12. v. 20: "to leave the Prophet without an answer" (നബി യെ ഉത്തരംമുട്ടിച്ചു): ﷺ added.
13. v. 20: "making known that the Prophet has no ability to show a sign" (നബി ക്ക്‌ കഴിവില്ലെന്ന്‌): ﷺ added.

Counts now: ﷺ 13, (r) 6, (a) 4.
