# Check: Yunus part 05 (verses 83–109, Sections 9, 10 and 11; end of the surah)

Checked by an independent checker session (started 2026-12-29, finished after a usage-limit pause). I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and site-source.md, with Yunus parts 01–04, the Al-Anfal parts and the recent At-Tawbah checks for settled renderings. The decisions of the Yunus 03 and 04 checks are applied where the same words occur.

## What was compared

- **Source.** Yunus has no PDF, so **no page images exist**. The site text is the authority: https://amanithafseer.com/10_083-109/, saved as `/mnt/project-files/site-text/010/10_083-109.html` and `.txt`. I fetched the page again, and the HTML is byte-identical to the saved copy. I compared every English sentence of `commentary.md` with the site Malayalam, in order, and every `verses.json` and `words.json` `en` with its Malayalam. No page image or `ml2uni.py` text layer was used. There are no page markers.
- **Boundaries.** The post opens with "വിഭാഗം - 9" and verse 83, whose commentary starts "ജാലവിദ്യക്കാര്‍ യഥാര്‍ത്ഥം മനസ്സിലാക്കി …". It ends "… അല്ലാഹു ഈ സൂറത്ത്‌ അവസാനിപ്പിക്കുകയാണ്‌." and the dua اللهم لك الحمد ولك المنة والفضل, the end of the post and of the surah. Part 04 ends at the end of the /10_061-082/ post, so nothing is missing between the parts. The 14 groups are [83], [84–87], [88], [89], [90–92] (Section 9), [93], [94–97], [98], [99–100], [101], [102–103] (Section 10) and [104–105], [106–107], [108–109] (Section 11). The site prints "വിഭാഗം - 10" before verse 93 and "വിഭാഗം - 11" before verse 104, where the headings stand. The HTML has 14 commentary fields (`sectionPostText`); I extracted each one by script, and each occurs in the `.txt`.
- **Footnotes.** The three footnotes are present, each after its paragraph: (\*) map number 3 and (\*\*) the note on Surah Ta-Ha (vv. 90–92), and (\*) Ninawa, picture 4 (v. 98).
- **Malayalam (by script).** `ck-010-p05/scripts/cmp.py` in the scratch folder (part 04's script, pointed at this part) compared every `verses.json` `ml` with the site's TR line, and every `words.json` `ml` with the site's WBW string split at the Arabic runs. After chillu normalisation, ൻറ written ന്റ and collapsed spaces, all 27 verses and all 289 table entries match, and the number of entries per verse equals the site's pairs. The v. 86 table keeps the site's stray Latin letter in "mനിന്റെ കാരുണ്യം കൊണ്ട്‌" (exact copy); the English is "by Your mercy".
- **Word tables.** `skel.py` matched each Arabic run of the site with the `ar` of its entry by letter skeleton. The only differences are data-file spellings (ءَا for آ, ٱلۡحَيَوٰةِ, ٱلصَّلَوٰةَ, إِسۡرَـٰٓءِيلَ, يَـٰٓأَيُّهَا, تَبَوَّءَا, يَتَوَفَّىٰكُمۡ) in vv. 87, 88, 90, 93, 98 and 104. I checked all 289 glosses by sense against their Malayalam.
- **Quran Arabic (byte-exact check).** `quran.py` checked every bold Arabic segment in `commentary.md` against `data/quran-uthmani.json` with plain `seg in text`, no normalisation. All 19 Quran segments occur byte for byte: 71:26; 10:89 (فَٱسۡتَقِيمَا وَلَا تَتَّبِعَآنِّ); صِدۡقٖ, مُبَوَّأَ صِدۡقٖ and بَوَّأۡنَا بَنِيٓ إِسۡرَـٰٓءِيلَ مُبَوَّأَ صِدۡقٖ (10:93); 39:65; 33:1; 39:17 and 39:18 (two segments, one per verse); 39:71; 10:96; فَلَوۡلَا (10:98); 51:52; 23:44; 18:29; 11:118; مَاذَا فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ and مَا تُغۡنِي (10:101); ٱلَّذِي يَتَوَفَّىٰكُمۡ (10:104). The other four bold segments are formulas (الّله اعلم ×2, إِن شَاءَ اللَّهُ, the closing dua), in the site's bytes (checked by script). The plain Arabic (الآية, صالح مرضى, رجل صدق, مكان صدق, لوْلَا, امتناع الشىء لامتناع غيره, التحضيض, فهلا, نينوى, موصل, هود) is the site's bytes. Every `words.json` `ar` is a byte-exact substring of its verse, the entries are in verse order, and joined they equal each verse apart from the dropped pause marks. None needed re-copying.
- **References.** 40:26, 7:127, 71:26, 39:65, 33:1, 39:17–18, 39:71, 51:52–53, 23:44, 18:29 and 11:118–119 have the words quoted or rendered (checked in the data file). Su: A'raf 130–135, Exodus 7–11, Surat Ta-Ha, Shu'ara', Su: An'am and Su: Hadid are as on the site.
- **Honorifics.** Counted on the site's commentary: (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ) 14 → ﷺ 14; (അ) 28 → (a) 28; (റ) 1 → (r) 1 (Ibn Kathir). The English has the same counts. Each of the four നബി തിരുമേനി is "the noble Prophet ﷺ". The panels and tables have no honorifics, and the site prints none there.
- **part.json.** "pages": "n/a", the source slug, no `pdf` / `pdf_pages`. Status set to "checked", checked_on 2026-12-29.

## Honorifics added (Rizwin, 29 Dec)

I checked every നബി in the site's commentary (36 places) by script and by eye. Every one already has its honorific on the site: (അ) after Musa, Harun, Nuh and Yunus, and (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ) after നബി or നബി തിരുമേനി for the Prophet Muhammad. **So no honorific had to be added in this part.** The counts stay ﷺ 14, (a) 28, (r) 1.

I left three places alone that might look like candidates:
- v. 94–97 commentary, the author's rendering of 33:1: "`നബിയേ, താങ്കള്‍ അല്ലാഹുവിനെ സൂക്ഷിക്കണം …" → "‘O Prophet, you must guard against Allah …’". This is Allah's address in the Quran, so I did not add ﷺ inside the quotation. The v. 104 panel "(നബിയേ)" → "(O Prophet,)" is the same case, and panels carry no honorifics (settled).
- v. 98 commentary: "പ്രവാചകനെ കണ്ടതുമില്ല" → "They did not see the prophet either" (the Prophet Yunus). The word is പ്രവാചകൻ, not നബി, and has no honorific on the site. If the new rule should cover it too, "(a)" can be added.
- v. 83 commentary: "മൂസായെയും അവന്റെ കൂട്ടരെയും" ("Musa and his party") reports Fir'aun's own words (7:127), with no നബി, so nothing is added.

## Translator's points, decided

1. **مَا تُغۡنِي (v. 101).** Confirmed. The author writes مَاتُغْنِي without و, because he is discussing ما (negative or question). The bold segment is the exact quoted words, byte-exact inside وَمَا تُغۡنِي. Adding the و would add a letter the author did not write.
2. **Bold or plain.** Confirmed: لوْلَا stays plain in the site's bytes (the particle in general, not a quotation of the verse); فَلَوۡلَا is bold (the word of 10:98); the site's مبوّأصدق is the verse's مُبَوَّأَ صِدۡقٖ with no vowels and no space, so it is bold in the data-file form with no TN. Its letters are the verse's.
3. **18:29.** The site gives no reference. The bytes are in 18:29, and the author's Malayalam renders only those words, so no reference or TN is needed. Fine.
4. **11:118.** The site's وَاحِدَة.ً has a stray stop inside the word, which the data-file form drops. The site's "(هود 118,119" (bracket opened, not closed) is kept as printed. Fine.
5. **Site Arabic misspellings.** I applied the part 04 rule (TN only when a letter is added or dropped):
   - أَّرْسَلْنَا (23:44): a shadda on the alif. That is a mark, not a letter. No TN.
   - قَبْلِهَمْ (51:52): a fatha for a kasra. Vowel only. No TN.
   - أُمَةً (11:118): the shadda of the mim is missing. That is a mark, not a letter. No TN.
   - لاتَذَرْ (71:26), مَاذَافِي (10:101), مَاتُغْنِي, مبوّأصدق: words run together. A missing space is not a letter. No TN.
   - The site's الأَرْضِ / الْكافِرِينَ / دَيّاراً (71:26), يَا أَيُّهَا (33:1), تَتَّبِعَانِّ (10:89) and شَاء (18:29) differ from the data file only in spelling convention or marks. No TN.
   So no TN is needed in this part. The translator's decision is confirmed.
6. **പ്രാർത്ഥന "supplication" (noun) / പ്രാർത്ഥിക്കുക "pray" (verb).** Kept. Precedent: Al-Baqarah 30 and Ali 'Imran 04 tables have "supplication" for this word. Al-Anfal 03 has "prayer (or, supplication)". Yunus 01 has "prayer" for 10:10 (دَعۡوَىٰهُمۡ). In this part "prayer" already stands for നമസ്കാരം (v. 87, vv. 84–87 commentary), and the vv. 104–105 commentary says "the chief among acts of worship is supplication". "Supplication" keeps the two apart. Reviewer point.
7. **Supplied subjects.** Each one stands for an active verb with no printed subject, and the subject is clear from the context: v. 83 "what He said" (പറഞ്ഞത്‌, Allah's words in the verse) and "He has said it meaning"; vv. 84–87 "His having said"; vv. 90–92 "What He pointed to"; v. 93 "that He said", "what He has stated"; vv. 94–97 "When He commands", "what He said in the second verse", "what He said in the third and fourth verses", "He says" (39:71), "He said in the 96th verse"; v. 98 "He has then gone on to say", "He says", "He has excepted"; vv. 99–100 "what He said / stated"; vv. 102–103 "He points out", "what He said afterwards"; vv. 106–107 "He has commanded" (Allah, the subject of the whole passage). The author's "we" is supplied for ഇപ്പറഞ്ഞതിൽ നിന്ന്‌ ("from what we have just said") and മേലുദ്ധരിച്ചതിൽ നിന്ന്‌ ("from what we quoted above"), the author's own words. "One" is supplied in three general statements: "One uses the particle" (ഉപയോഗിക്കാറുണ്ട്‌), "One had seen it published in newspapers" (പ്രസിദ്ധപ്പെടുത്തിക്കണ്ടിരുന്നു; it could also be read "it had been seen published") and "One will see the result of it" (കാണാമല്ലോ). All kept. The v. 89 "Allah" for വിവരിച്ചുവല്ലോ keeps its DOUBT (see below).
8. **Renderings.**
   - കുഴപ്പം (noun, fitnah) v. 85 panel and table: "a trouble" → "a disorder" (corrections 6, 7). Ali 'Imran 01, Al-Baqarah 31, Al-Anfal 02 and 04 and At-Tawbah 07 settle കുഴപ്പം "disorder" for fitnah (At-Tawbah 07: "as earlier tables"), and Al-Anfal 02 glosses the same فِتۡنَةٗ "a trial, disorder".
   - കുഴപ്പത്തിലാക്കുക (v. 83 panel and table) "put into trouble": kept, as An-Nisa' 19, Al-Ma'idah 10 and At-Tawbah 16. At-Tawbah 07 has "put into disorder" once. Reviewer point.
   - കുഴപ്പമുണ്ടാക്കുക "make mischief" (v. 83 commentary, 7:127; v. 91 table "those who make mischief"): kept, as Al-A'raf 10 renders the same verse (7:127) "to make mischief in the land", and Al-A'raf 07 has "makers of mischief" beside "corrupters". It is the fasad sense (Al-A'raf 06 check). At-Tawbah 11–12 use "mischief(s)" for കുത്തിത്തിരുപ്പ്. In this part കുത്തിത്തിരുപ്പ് does not occur, so the two do not clash here. Reviewer point.
   - അവ്യയം: "the indeclinable particle" → "the particle" (correction 2), as the earlier checks render അവ്യയം.
   - Kept, with precedent: രാജ്യം "land" (v. 98 panel and table, Ninawa footnote); സങ്കേതം "resort" (Al-Baqarah 19, Ali 'Imran, An-Nisa', Al-Anfal 02); താവളം "abode" (here an abode or lodging; Ali 'Imran 13 "stations" is a camp for battle); ഫറോവാ "Pharaoh" and ഫിർഔൻ (ഫറോവാ) "Fir'aun (Pharaoh)" (earlier checks); റഅ്‌മസീസ്‌ രണ്ടാമൻ "Ramses the Second"; പാതിരിമാർ "padres" (Ali 'Imran 01, 05, 07; At-Tawbah 13); വേദക്കാർ "People of the Scripture" (Al-Baqarah 16, 21; Ali 'Imran 12; Al-Ma'idah 12); ക്വിബ്‌ത്വീ "Qibti" (earlier "Qibtis"); വസ്വിയ്യത്ത് "wasiyyah" (Al-Baqarah 28, An-Nisa' 04, Al-An'am 15); നേർമാർഗം "the right path" (Yunus 02–03) and സന്മാർഗം "right guidance" (as several earlier checks; kept apart because the v. 108 table has both words in one gloss); surah names "Su:" for സൂഃ, "Surah:" for സൂറഃ, "Surat" for സൂറത്ത്‌ (Yunus 02 and 04); ലക്ഷ്യം "destination" in "the destination of the journey" (vv. 90–92), where the sense is certain and the standing DOUBT about "evidence" does not apply.
9. **Site slips and arrangement.**
   - Site slips rendered by sense (see the list below): confirmed.
   - Mirrored punctuation (no TN): (1) of v. 84–87 ending "and."; the 71:26 gist's bracket followed by "That of the Prophet Musa (a) …" with no stop; "There is no benefit from this belief. thus was the reply" (vv. 90–92); "One thing is certain.:" (vv. 102–103); the Hud rendering opened with ‘ and never closed, and "(هود 118,119" (vv. 99–100); the gists of 39:17–18, 39:71, 51:52–53 and 23:44 with the bracket opened before "Gist:" and not closed; "-however many trials … subjected to-" (vv. 94–97); v. 85 panel with no closing quotation mark; v. 109 panel "(follow …): and be patient". All kept.
   - vv. 88/89 arrangement. The HTML puts "… അല്ലാഹു മറുപടി നല്‍കി:-" in the v. 88 field and the long commentary on Musa's prayer in the v. 89 field. The site's order is kept, and it needs no DOUBT: the v. 88 sentence leads into verse 89 as printed.
10. **DOUBTs.**
    - v. 89, "Allah" supplied for വിവരിച്ചുവല്ലോ: kept. The verse numbers (130–135) point to the Quran's own account, but the author often refers to his own earlier commentary. Both readings are possible.
    - vv. 94–97, ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ: kept (standing DOUBT, as part 04).
    - vv. 99–100, ലക്ഷ്യങ്ങൾ "aims": kept, because "evidences" is also possible. I reworded it, because the old wording ("as … in the commentary") was confusing (correction 5).
    - v. 103 table, കടമായിട്ട്‌: kept. കടം "debt" is a real word, and "a debt upon Us" also fits حَقًّا عَلَيۡنَا, so the slip is not certain.
11. **Script checks.** Done (see above): 27 of 27 verse `ml`, 289 of 289 table `ml`, all 289 `ar` byte-exact and joined to their verses, 19 of 19 Quran bold segments byte-exact, 4 formulas in the site's bytes, 3 footnotes placed.
12. **Honorifics.** ﷺ 14, (a) 28, (r) 1 confirmed. All four തിരുമേനി are "the noble Prophet ﷺ".
13. **Every sentence kept.** No sentence is missing or added.

## Site slips rendered by sense (no DOUBT; the meaning is certain)

- കൊലെപ്പടുത്തുവാന്‍ (v. 83 commentary; കൊലപ്പെടുത്തുവാൻ, "to kill")
- ഈസ്‌റാഈൽ (v. 90 panel; ഇസ്‌റാഈൽ)
- ആയിരിത്തീരും (v. 95 panel; ആയിത്തീരും, "will become")
- എനി (vv. 92, 94, 106 panels and tables) and എനിയും (vv. 104–105 commentary): ഇനി, "now", "still", as in part 04
- പുഃനപരിശോധന (vv. 102–103; പുനഃപരിശോധന, "re-examination")
- the stray "m" in the v. 86 table gloss (kept in `ml`, as on the site)

## Corrections made (before → after)

1. vv. 94–97 commentary: "ask (and see) those who have been reading the Scripture" → "ask and see those …". The site's commentary has ചോദിച്ചുനോക്കുക with no bracket. Only the v. 94 panel has the bracket.
2. v. 98 commentary: "One uses the indeclinable particle لوْلَا" → "One uses the particle لوْلَا" (അവ്യയം "particle", as earlier checks).
3. v. 98 commentary (1): "intending one matter's failing to happen because another matter (that stands connected with it) failed to happen" → "intending another matter (that stands connected with it) failing to happen because one matter failed to happen". In the Malayalam (ഒരു കാര്യം മുടങ്ങിയത്‌ നിമിത്തം (അതുമായി ബന്ധപ്പെട്ട്‌ നില്‍ക്കുന്ന) മറ്റൊരു കാര്യം മുടങ്ങുന്നതിനെ), the bracket belongs to the second matter, the one that fails as a result. The draft had it on the cause.
4. vv. 99–100 commentary: "the noble Prophet ﷺ, who was enduring extreme grief" → "who is enduring" (സഹിച്ചുകൊണ്ടിരിക്കുന്ന, the tense as printed).
5. vv. 99–100 DOUBT reworded: "ലക്ഷ്യങ്ങൾ is rendered "aims" here, as "great aims and secrets of wisdom" in the commentary; the standing question about ലക്ഷ്യം ("evidence" or "aim") applies." → "ലക്ഷ്യങ്ങൾ: "aims" (purposes, beside "secrets of wisdom") or "evidences"; the standing question about ലക്ഷ്യം."
6. `verses.json` v. 85: "do not make us a trouble (an occasion for showing it)" → "do not make us a disorder (an occasion for showing it)".
7. `words.json` v. 85 فِتۡنَةٗ: "a trouble (an occasion for showing trouble). a trial …" → "a disorder (an occasion for showing disorder). a trial …".
8. `words.json` v. 93 بَنِيٓ إِسۡرَـٰٓءِيلَ (ഇസ്‌റാഈല്യർക്ക്‌, ഇസ്‌റാഈൽ സന്തതികളെ): "the Israelites, the Children of Isra'il" → "for the Israelites, the Children of Isra'il" (the dative ‑ക്ക്‌).
9. `words.json` v. 93 صِدۡقٖ (സത്യത്തിന്റെ (നൻമയുടെ, ഉൺമയുടെ)): "(of goodness, of reality)" → "(of goodness, of genuineness)", as the v. 93 commentary renders ഉണ്മ, where "reality" is യാഥാർത്ഥ്യം.
10. `words.json` v. 104 ٱلَّذِي يَتَوَفَّىٰكُمۡ (നിങ്ങളെ പൂർണമായി പിടിച്ചെടുക്കുന്ന): "who takes you away in full" → "who takes you in full", as the commentary renders the same words. "away" was not printed.

## Open DOUBTs and TNs

Four DOUBTs, no TN:
- DOUBT 1, v. 89 commentary: the subject of വിവരിച്ചുവല്ലോ ("Allah" supplied; or the author, "we described").
- DOUBT 2, vv. 94–97: ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ "evidences and signs" (standing ലക്ഷ്യം DOUBT).
- DOUBT 3, vv. 99–100: ലക്ഷ്യങ്ങൾ "aims" or "evidences".
- DOUBT 4, `words.json` v. 103 حَقًّا: the site's കടമായിട്ട്‌ "as a debt", or a slip for കടമയായിട്ട്‌ "as a duty" (the panel).

## New terms

None that recur outside the renderings above. Single words: ഉദ്യോഗവൃന്ദം "body of officials"; സൈ്വരജീവിതം "peaceful life"; ഒളിച്ചുകളി "hide-and-seek"; യുക്തിവാദികൾ "rationalists"; സനാതനമൂല്യങ്ങൾ "eternal values".

## Points for the reviewer

- This surah has no PDF. The site text is the authority, and no page image was seen.
- **Honorific rule (29 Dec).** No addition was needed in this part (see the heading above). The vocative നബിയേ inside the rendering of 33:1 and the v. 104 panel, and പ്രവാചകനെ (the Prophet Yunus, v. 98) were left without an honorific. Please say if the rule should reach them.
- **കുഴപ്പം.** The noun (fitnah) is now "disorder" (v. 85), as settled. The verb കുഴപ്പത്തിലാക്കുക stays "put into trouble" (v. 83), and കുഴപ്പമുണ്ടാക്കുക stays "make mischief" (7:127, as Al-A'raf 10). One rendering of the verb may be wanted across the surahs.
- **പ്രാർത്ഥന "supplication".** Yunus 01 has "prayer" in 10:10. This part uses "supplication" because "prayer" here means നമസ്കാരം.
- **നേർമാർഗം / സന്മാർഗം.** "the right path" / "right guidance" here. Yunus 01–02 render സൻമാർഗം "right path" too.
- **The closing dua** اللهم لك الحمد ولك المنة والفضل is bold and untranslated, as settled for Arabic closing formulas.
