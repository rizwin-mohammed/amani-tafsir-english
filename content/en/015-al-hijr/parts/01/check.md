# Check: Al-Hijr part 01 (meta.json, intro, verses 1–24)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Ibrahim part 01 check for settled decisions.

## What was compared

- **Source.** `/mnt/project-files/15. Al-Hijr.pdf` (100 pages, 524×708 pt), PDF pp. 1–13 = book pp. 2437–2449 (book page = PDF page + 2436; p. 100 prints 2536). I rendered every page myself at 150 dpi (gray) and compared every sentence of `intro.md` and `commentary.md` with the images, in order, footnotes included. I used 600–1000 dpi crops for p. 2438 رُبَمَا / رُبَّمَا, p. 2440 ذِكْر and the p. 2440 ﷺ question. Every `verses.json` `ml` was read against its panel and every `words.json` `ml` against the table, and every `en` against its Malayalam. The text layer (ml2uni) was used for spelling only.
- **Scope (translator's point 1).** p. 2449 has the v. 24 commentary ("… നമുക്ക് മുമ്പേ അറിയാം എന്ന് സാരം.") and then the start of the v. 25 panel. On p. 2450 the v. 25 panel ends, "വിഭാഗം - 3" stands, the v. 26–27 panels follow, and one word table covers vv. 25–27, followed by commentary on vv. 26–27. So v. 25 belongs to the next group, and the part ends after v. 24. Confirmed. (For the next part: the Section 3 heading stands inside the 25–27 group on the page.)
- **meta.json (point 2).** `/mnt/project-files/quran/00. Vol5_2537-2549.pdf` exists, 13 pages, its text layer shows 2537 on p. 1 and 2549 on p. 13 (PDF title "Subjects- 2537-2549"). So Volume 5 begins at 2537 and Al-Hijr (2437–2536) is the end of Volume 4. "Volume 4" is not printed on these pages (as Ibrahim, Ar-Ra'd). title_ml സൂറതുൽ ഹിജ്ർ as printed. Accepted.
- **Page markers.** [p. 2437] in the intro heading line; [p. 2438]–[p. 2449] in the commentary, one per page, at the start of the page's prose or at the word that breaks across the page (രക്ഷപ്പെടാ|മെന്ന്, മിനു|സമായ, ധാതുക്ക|ളുടെ, അതുണ്ടാവണമെന്ന് | പറയുകയേ, പ്രയോഗം മാ|ത്രമല്ലെന്ന്, പറ|ഞ്ഞതിന്റെ). Confirmed.
- **Quran Arabic (byte-exact check).** Script, plain `seg in verse`, no normalisation: Bismillah (1:1), رُّبَمَا (15:2), ٱلذِّكۡرُ (15:6), ٱلذِّكۡرَ (15:9), إِنَّا (37:6) + زَيَّنَّا ٱلسَّمَآءَ ٱلدُّنۡيَا بِمَصَٰبِيحَ (67:5), 17:85, نُنَزِّلُهُۥٓ (15:21), 32:5, لَوَٰقِحَ (15:22), وَمَآ أَنتُمۡ لَهُۥ بِخَٰزِنِينَ (15:22): 11 bold Quran segments, each found in the verse cited. The variant reading **رُبَّمَا** is hand-typed as printed (not in the Uthmani text), bold, as An-Nisa part 10 did with لَمَسْتُمُ. All 134 `ar` byte-exact in 15:1–24, in order; each verse's `ar` join equals the verse (vv. 1 and 3 differ only by the dropped pause marks). Other bold: cartouche سورة الحجر, والله اعلم ×2. No Malayalam letters inside Arabic.
- **Honorifics.** ﷺ 7 (p. 2440 ×4, 2441, 2444, 2448), (a) 2 (Salih, Musa), (r) 2 (Muslim, Bukhari), "the noble Prophet" 1 (p. 2440 നബി തിരുമേനി, no ﷺ on the image). All counted on the images.
- **Site text (aid only).** `/mnt/project-files/site-text/015/015_001-024.txt`; used only for the v. 22 panel TN.

## Translator's points, decided

1. **Scope:** confirmed (above).
2. **Volume 4:** confirmed (above).
3. **Juz' 14 heading and Bismillah in intro.md:** p. 2437 prints "ജുസ്ഉ് - 14" after the introduction paragraph and directly above the Bismillah, which in Ibrahim, Al-A'raf, Al-Baqarah and Ali 'Imran ends `intro.md`. The heading is in the form "### Juz' – N" (An-Nisa' 06 and 24, Al-Anfal 04). Since it stands between the intro and the Bismillah and not inside a verse group, `intro.md` is the right place; no TN needed (the TNs of Yusuf 04, Al-An'am 16 and At-Taubah 15 were for headings printed inside a group). Accepted.
4. **"(*)" in the v. 1 panel:** the print has "അലിഫ് ലാം റാ (   *)" in the panel, and the footnote is at the foot of p. 2437. No earlier verses.json has a panel footnote mark, but `ml` must be as printed, and the mark is the anchor of the note placed at the head of the commentary. Kept in both `ml` and `en`, written "(*)" (the print's spaces inside the bracket are a layout gap). Accepted; reviewer point below.
5. **ﷺ on p. 2440 ("ക്വുർആൻ മുഖേന നബി പ്രബോധനം"):** the text layer has a ÷ glyph after നബി; at 600 dpi the image shows no ﷺ there. Not added. Accepted.
6. **Quote marks:** v. 2 ‘മുസ്ലിം’കൾ; v. 15 panel has none; the Fir'aun quotation, ‘mad word’, the hadith's unclosed inner quote (p. 2445) and the unclosed ‘O Allah … (p. 2448): all as on the images. Accepted.
7. **Arabic word-form citations:** lexical words (ذِكْر, ال, بُرُوج, بُرْج, شَيْء, رِيح, رِيَاح) plain; Quran words bold in data-file form. The print has رُبَمَا with no shadda on the ra (data file رُّبَمَا): a hand-typed Quran word equal to the verse takes the data-file form, no TN (settled practice). Variant رُبَّمَا bold as printed (An-Nisa precedent). Accepted.
8. **Supplied subjects** ("He" for തിരിക്കുമ്പോഴും, അയക്കുമ്പോൾ, പറഞ്ഞിരിക്കകൊണ്ട്, പറയുന്നു; "they" in the Maryam 40 gist): implied by context. Accepted.
9. **Renderings:** പ്രമാണം "authority" (Yusuf); ദൃഷ്ടാന്തം "sign" (earlier tables: signs ×30+); മാരണം "witchcraft", ആഭിചാരം "sorcery" (earlier tables); ചെപ്പടി വിദ്യ "sleight of hand" (new); വള്ളി പുള്ളി "stroke and dot": the Malayalam is a paired compound (dvandva), which means "X and Y"; "and" is the English of the compound, not an added word. Kept; വി.ക്വുർആൻ "the H. Quran": no earlier rendering in the repo (grep: none); the abbreviation is mirrored as Su: and Mu. are; new term. ധാതു "element", നടപടിക്രമം "procedure", അലങ്കാര പ്രയോഗം "figurative usage", രാശികൾ "zodiac signs", ആഹാരം നൽകുന്നവർ "ones who give provision", പിശാച് "Satan" (table, as earlier tables) / പിശാചുക്കൾ "the devils" (earlier tables). Accepted.
10. **Mid-word brackets** ("make this winds (رِيَاح)", "a wind (رِيح)"; table "(സൂക്ഷിക്കുന്ന)വൻ" etc.): accepted.
11. **Punctuation and long sentences:** spot-checked pp. 2438, 2444, 2446, 2449: commas, stops and the missing stops ("… 37: 6 -ൽ നിന്നും മറ്റും മനസ്സിലാക്കാം", "രണ്ടു പ്രകാരത്തിലാവാം", "(1) … അല്ലല്ലോ,", "വരുന്നവരോ.,", "കണ്ടില്ലേ?.", "അവനറിയാവുന്നതുമാകുന്നു.അഥവാ") as on the images. Clause order: five sentences restored to the author's order (corrections 2–4, 6, 7).
12. **Page splits:** confirmed (above).
13. **Reference formats:** (26,27), Suratun-Nahl: 43,44, (36:82), (2:117), 17:85, (32:5), (Rum: 48-50), (Maryam:40), 37: 6, (Bu), (Ba; Shafi'i) as printed. Accepted.

## Corrections (before → after)

1. p. 2438: "‘You may sometimes come to need my help’" → "‘You may sometimes come for my help’" (സഹായത്തിന് വേണ്ടി വന്നേക്കും; "need" not printed).
2. p. 2443: "The gist is that they are not ready to admit even the truth seen through experience." → "That they are not ready to admit even the truth seen through experience is the gist." (author's order, as the other "എന്ന് സാരം" sentences).
3. p. 2443 Section 2 introduction: "That which is treated in the few verses that follow is some signs … of His great favour." → "Some signs … and some examples of His great favour are what is treated in the few verses that follow." (author's order).
4. p. 2444: "بُرُوج (Buruj) is the plural of بُرْج (Burj)." → "Of بُرْج (Burj) the plural is بُرُوج (Buruj)." (author's order; same form as the رِيح sentence on p. 2448).
5. p. 2444: "the orbits of travel of the stars - planets" → "the spheres of travel …" (സഞ്ചാരമണ്ഡലങ്ങൾ, as the v. 16 table "spheres of travel").
6. p. 2446: "Then indeed very many centuries before this reality the H. Quran has already proclaimed." → "Then very many centuries ago indeed this reality the H. Quran has already proclaimed." (വളരെ നൂറ്റാണ്ടുകൾക്ക് മുമ്പ് തന്നെ ഈ യാഥാർത്ഥ്യം: "before this reality" misread the order).
7. p. 2448: "Then, the winds' carrying along the cloud, and along with that becoming the cause for making the earth fruit-producing it is" → "Then, it is the winds' carrying along the cloud, and along with that becoming the cause for making the earth fruit-producing" (readable; no stop, as printed).
8. p. 2448: gloss "(and you are not ones who keep it stored, moreover)" → "(you are not ones who keep it stored, moreover)" (no "and" in the Malayalam).
9. v. 22 TN reworded: it said the word table "has the full rendering" എന്നിട്ട് നിങ്ങൾക്ക് അതിനെ നാം കുടിക്കുമാറാക്കിത്തന്നു. …; the table has only its own glosses (എന്നിട്ട് നാം നിങ്ങൾക്കതിനെ കുടിക്കു(നനക്കു)മാറാക്കിത്തന്നു; നിങ്ങളല്ലതാനും), and the full sentence is the site's panel. The TN now states each source separately and quotes the site text as saved.

## Open DOUBTs and TNs

- 3 DOUBTs: p. 2438 Arabic-only footnote يعنى ان اصله للتقليل وقد يراد به التكثير; p. 2444 table ചെങ്കോൽ "red rod"; p. 2448 Arabic-only footnote اللهم اجعله رياحا لا ريحا.
- 2 TNs: p. 2444 Mulk quotation (verified on the data file: 67:5 begins وَلَقَدۡ زَيَّنَّا ٱلسَّمَآءَ ٱلدُّنۡيَا بِمَصَٰبِيحَ, 37:6 begins إِنَّا زَيَّنَّا ٱلسَّمَآءَ ٱلدُّنۡيَا بِزِينَةٍ; the image has اِنَّا زَيَّنَّا السَّمَاءَالدُّنْيَا بِمَصَابِيحَ الخ); p. 2448 v. 22 panel (verified on the image: the panel goes from "എന്നിട്ട് നിങ്ങൾക്ക് അതിനെ" straight to "(നിക്ഷേപിച്ചു) സൂക്ഷിച്ചുവെക്കുന്നവരല്ലതാനും", with no stop).

## New terms

- ചെപ്പടി വിദ്യ "sleight of hand"; വള്ളി പുള്ളി "stroke and dot"; വി.ക്വുർആൻ "the H. Quran"; ധാതു "element"; അലങ്കാര പ്രയോഗം "figurative usage"; ദീപാലങ്കാരം "illumination"; സ്ഥാപിത താൽപര്യക്കാർ "with vested interests"; മർക്കട മുഷ്ടി "monkey's grip".

## Points for the reviewer

- v. 1 panel: the footnote mark "(*)" is kept in the verse panel as printed (first panel footnote mark in the repo). If you prefer verse panels without footnote marks, the note at the head of the v. 1–3 commentary would lose its anchor.
- വി.ക്വുർആൻ "the H. Quran": the abbreviation is mirrored; "the Holy Quran" in full is the alternative.
- The Juz' 14 heading stands in `intro.md`, between the introduction and the Bismillah, where the print has it.

## Script checks

- 24 of 24 verse `ml` and 134 of 134 table `ml` compared with the images.
- 11 bold Quran segments (incl. Bismillah) and all 134 `ar` byte-exact, tables join; variant رُبَّمَا bold as printed; والله اعلم ×2 bold.
- Honorifics: ﷺ 7, (a) 2, (r) 2, noble Prophet 1.
- `npm run check`: see the usage log row.
