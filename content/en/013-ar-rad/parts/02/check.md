# Check: Ar-Ra'd part 02 (verses 12–18; rest of Section 2)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Ar-Ra'd part 01, Yusuf and Al-Baqarah part 03 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/13. Ar-Ra'd.pdf`, PDF pp. 13–22 = book pp. 2349–2358. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I used 300–2000 dpi crops for the p. 2350 footnote figures, the p. 2351 Arabic footnotes, the v. 14 table lines (p. 2352), the سجُود lines (p. 2352) and the v. 15 table. Every `verses.json` `ml` was read against its panel and every `words.json` `ml` against its table, and every `en` against its Malayalam. The text layer was used for spelling only.
- **Scope.** The part runs from the v. 12 panel on p. 2349 (below the end of the v. 11 commentary, "… മാത്രമേയുള്ളൂ.") to "… എന്നാണുള്ളത്." on p. 2358, directly above "വിഭാഗം - 3". The groups are [12–13], [14], [15], [16], [17], [18]. Confirmed.
- **Page markers.** [p. 2350]–[p. 2358], one per page, except p. 2355, which holds only the v. 17 panel and table (no marker). p. 2349 is carried by part 01. p. 2351 stands at the word boundary nearest വരുത്തു|ന്നതും, p. 2353 in 53:62's bracket (ചെയ്യു|കയും), p. 2357 at "without | raising" (അതിലേക്ക് | തലപൊക്കി), p. 2358 after the sentence that ends on p. 2357's last line and runs on to അവർക്ക്. Confirmed.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, no normalisation. 13:12 خَوۡفٗا وَطَمَعٗا and ٱلثِّقَالَ, 17:44 (two segments around the printed "......"), 13:13 فَيُصِيبُ بِهَا مَن يَشَآءُ, 53:62 (۩ dropped) and 13:15 مَن فِي ٱلسَّمَٰوَٰتِ وَٱلۡأَرۡضِ: 7 segments, all byte-exact. All 140 `ar` are byte-exact in their verses, in order (13:15 with ۩ stripped). None needed re-copying. The other bold Arabic is الله اعلم (p. 2350).
- **References checked in the data file.** 16:48 (shadows), 16:49 (sujud of what is in the heavens and the earth, of creatures and the angels), 16:39 (not about sujud), 22:18, 53:62, 17:44, 84:7–8. 
- **Non-Quran Arabic.** Plain, as printed: سجُود (damma on the jim, 400 dpi), سجُود بالاختيار, سجود بالتسخير, and the two footnotes (see correction 2). No Malayalam letters inside Arabic.
- **Site text (aid only).** `/mnt/project-files/site-text/013/013_001-018.txt`: it has നഹ്ല് 39, മിടിയിട and 1,86,000 as the print. The PDF image is followed throughout.
- **Honorifics.** ﷺ 6 (p. 2351 ×2, p. 2356 ×2, p. 2357, p. 2358), (r) 5 (Ibn 'Umar, Abu Hurayrah ×2, Abu Musa al-Ash'ari, 'A'ishah), (a) 0, bare തിരുമേനി 1 (p. 2358, "the noble Prophet", no ﷺ, as At-Tawbah 16 and Yunus). The "saying of the Prophet" (നബിവചനം, p. 2357) has no printed honorific and none is added. These match the images.

## Translator's points, decided

1. **Unclosed brackets/quotes:** p. 2350 17:44 gist bracket closed only by "(17:44)"; p. 2352 ‘സുജൂദ് (سجُود) (opening quote only, 400 dpi); v. 14 "(ഉത്തരം നൽകുന്നതല്ല;"; v. 16 ‘ആരാണ്, ‘എന്നിരിക്കെ, ‘അന്ധനും; p. 2358 the 'A'ishah report. All on the images; mirrored, no TN.
2. **Slips by sense, no TN:** തന്ത്രശാലിയുമാകുന്ന് (v. 13, for …ആകുന്നു), സലക (p. 2353, for സകല), വൈകുന്നേവും (p. 2353 commentary, for വൈകുന്നേരവും; the v. 15 table has വൈകുന്നേരവും correctly). Stops: v. 18 "(ഉണ്ടായിരിക്കുക.)" with the stop inside the bracket, mirrored. Accepted.
3. **v. 14 (നീട്ടിക്കാ)ട്ടുകയും:** the bracket closes inside the word on the image. "(holds out)" brackets the whole verb, the nearest natural placement. Accepted.
4. **Supplied subjects:** "He is reminding" (p. 2350), "human beings make use of them" (p. 2356), "how far one makes use of them" (p. 2356). Each active verb has its subject clear from context. Accepted.
5. **"And" for sentence-initial -ഉം:** "And before that, put us in well-being!" (p. 2351), "And they will have to face …", "And what those who do not accept …" (p. 2357–8). As Yusuf part 08 point 3. Accepted.
6. **Reported speech:** the 'A'ishah report ‘She is saying: ‘…’ so the Rasul ﷺ said. keeps the printed nesting; "I keep saying, taking hold of you by your waist, leave the fire and you come here" keeps the unquoted direct speech. Accepted.
7. **Table pairings across wrapped lines:** checked on 200–300 dpi crops (the lines read left to right, Arabic before its gloss): v. 12 ٱلثِّقَالَ ഘനപ്പെ|ട്ടവയായ., v. 14 وَمَا هُوَ / بِبَٰلِغِهِۦ / وَمَا دُعَآءُ and ٱلۡكَٰفِرِينَ / إِلَّا فِي ضَلَٰلٖ (p. 2352), v. 17 فَسَالَتۡ എന്നിട്ട് | ഒലിച്ചു, ഒഴുകി, v. 18 لَٱفۡتَدَوۡاْ … തെണ്ടം | (മോചനമൂല്യം) …. All 140 pairings are right.
8. **Arabic vowel marks (p. 2351 footnotes, سجُود):** re-read at 800–2000 dpi; corrections 2–3. سجُود with damma on the jim confirmed (twice); سجود بالتسخير unvowelled.
9. **p. 2350 footnote figures:** 1,86,000 and 11,000 confirmed on the image (Indian digit grouping kept as printed).
10. **Page markers:** confirmed (above).
11. **Fixed renderings:** "the Rasul" (റസൂൽ ﷺ, p. 2358), "riwayah", "(Bu; Mu.)", "(A; Ti; Na. …)", "(A; Bu; Mu.)", "Su: Nahl" for സൂഃ and "Surah: Nahl" for സൂറഃ (p. 2353), "sujud of recitation" (ഓത്തിന്റെ സുജൂദ്, as Al-A'raf part 19), വിവക്ഷ "intended meaning", "(Yes)" for (അതെ), "(that)" for (ആ), "the righteous" സജ്ജനങ്ങൾ. Accepted.
    - **ഇടിവാൾ / ഇടിത്തീ.** Settled usage: Al-Baqarah part 03 has ഇടിവാൾ "thunderbolt" (2:19 panel ഇടിവാളുകൾ "thunderbolts") and, where both words stand together in its table, ഇടിത്തീ "thunder-fire", ഇടിവാൾ "thunderbolts"; An-Nisa 24 and Al-A'raf 7/12 have ഇടിത്തീ alone "thunderbolt". The draft's "thunder-sword" is not used anywhere earlier. Now: ഇടിവാൾ alone "thunderbolt" (p. 2350 list, p. 2351); ഇടിത്തീ alone "thunderbolt(s)" (v. 13 panel, p. 2350 "every time thunderbolts occur"); the pairs ഇടിത്തീയുടെ (ഇടിവാളിന്റെ) and ഇടിത്തീ (ഇടിവാൾ) കളെ "thunder-fire (of the thunderbolt)" and "thunder-fire (thunderbolt)s" (correction 4).
    - **തെണ്ടം:** a standing DOUBT in settled-practice.md and in earlier parts (Al-Anfal 03 and 05, Al-An'am 06, Yunus 03 and others; several parts carry it at more than one place). Kept in v. 18 and its table.
12. **DOUBTs:** decided below.

## Corrections (before → after)

1. p. 2353: "Su: Nahl 39 *[DOUBT: the print has നഹ്ൽ 39 …]*" → "Su: Nahl 39 *[TN: the print has നഹ്ൽ 39; the sujud of the living creatures and the angels is in An-Nahl 49 (16:49); 16:39 does not mention it (amanithafseer.com also has 39). The author cites "Nahl: 48,49" at the end of this section.]*". Verified in the data file, so it is a printed slip (TN), as part 01's സജദഃ 14.
2. p. 2351 footnote (\*): "وَعَافِنَا قَبْلَ" → "وَعافِنَا قبْلَ" (no fatha on the 'ain or on the qaf on the image, 1600 dpi).
3. p. 2351 footnote (\*\*): "يُسَبِّحُ … بحَمْده" → "يُسبِّحُ … بِحَمْدِهِ" (no fatha on the sin; kasras under the ba, dal and ha, 1400–2000 dpi).
4. ഇടിവാൾ (point 11): p. 2350 "the thunderbolt (of the thunder-sword)" → "the thunder-fire (of the thunderbolt)"; p. 2350 "cloud, rain, thunder-sword" → "cloud, rain, thunderbolt"; p. 2351 "thunder and thunder-sword" → "thunder and thunderbolt"; `words.json` v. 13 ٱلصَّوَٰعِقَ "thunderbolt (thunder-sword)s" → "thunder-fire (thunderbolt)s".
5. p. 2350: "the light of lightning, and the sound of thunder, come into being" → "… and the sound of thunder come into being" (no comma after ഇടിനാദവും on the image).
6. `words.json` v. 16 أَوۡلِيَآءَ (ചില രക്ഷാധികാരികളെ കാര്യകർത്താക്കളെ): "some guardians, ones in charge of affairs" → "some guardians ones in charge of affairs" (no comma printed).
7. p. 2350 footnote DOUBT: added "(the first figure equals the usual speed of light in miles a second)" to give the likely unit; "nazhika" and the figures stay as printed.

(Corrections 2 and 3 each change two places in one footnote and 4 changes four places; the usage log counts 10 changes.)

## Open DOUBTs and TNs

- 7 DOUBTs: p. 2350 നാഴിക "nazhika" (unit); p. 2350 മിടിയിട (read as ഞൊടിയിട "in an instant"; site the same); p. 2351 footnotes (\*) and (\*\*), Arabic only, each saying it is the Arabic of the words given in Malayalam just above; p. 2356 അവൻ ഉപയോഗപ്പെടുത്തിക്കൊടുക്കുകയും (He = Allah, or he = the learner); v. 18 and its table തെണ്ടം "ransom" (standing).
- 1 TN: p. 2353 നഹ്ൽ 39 (16:49).

## New terms

- ഇടിത്തീ (ഇടിവാൾ) "thunder-fire (thunderbolt)" (as Al-Baqarah part 03); ഇടിനാദം "the sound of thunder"; വൈദ്യുത പ്രവാഹം "electric current"; നാഴിക "nazhika" (DOUBT); ബുദ്ധിവർഗങ്ങൾ "rational classes"; സാഷ്ടാംഗ നമസ്കാരം "full prostration"; കീടം "dross"; തീച്ചൂള "furnace"; ഊരക്ക് പിടിച്ചു "taking hold of you by your waist"; നാമ മാത്ര വിചാരണ "a nominal reckoning".

## Points for the reviewer

- ഇടിത്തീ is "thunderbolt" when it stands alone and "thunder-fire" only where it is glossed by ഇടിവാൾ (Al-Baqarah part 03). So "thunder-fire" and "thunderbolts" both stand for ഇടിത്തീ in the p. 2350 paragraph.
- The v. 15 margin mark سجود ۩ is not rendered; the commentary's first sentence says this is an ayah of the sujud of recitation.
- v. 16 table "some guardians ones in charge of affairs" mirrors the print's missing comma.
- p. 2351 prayer: "(2)" is printed with no "(1)" before it; mirrored.

## Script checks

- 7 of 7 verse `ml` and 140 of 140 table `ml` compared with the images.
- All 140 `ar` byte-exact in order; 7 bold Quran segments byte-exact; الله اعلم bold.
- Honorifics: ﷺ 6, (r) 5, (a) 0, bare തിരുമേനി 1.
- `npm run check`: see the usage log row.
