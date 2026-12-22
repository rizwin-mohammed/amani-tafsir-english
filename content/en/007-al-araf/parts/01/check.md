# Check: Al-A'raf part 01 (introduction and verses 1–15)

Checked on 2026-12-22 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 2–11 (book pp. 1581–1590). PDF p. 1 is blank (numbered 1580). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300 dpi crops: ചെയ്‌വാൻവേണ്ടിയും (panel «2»), മദ്ധ്യാഹ്‌ന (panel «4» and the v. 4 table), കല്‌പിച്ച (v. 12 table), പഞ്ഞതല്ലാതെ (v. 5 table), ‘സുജൂദ്’ (panel «11»), തടസ്സപെടുത്തിയതെന്താണ് (panel «12»). PDF p. 202 was also rendered, to confirm the surah's last printed page number.
- **Boundaries.** The part starts at the surah title on p. 1581 and ends on p. 1590 with "… അല്ലാഹു ഇബ്ലീസിന് ആയുഷ്ക്കാലം നീട്ടിക്കൊടുത്തപ്പോൾ അവൻ പറഞ്ഞത് നോക്കുക:", directly above panel «16». Nothing is missing.
- Groups: *[Verses 1–2]* (panels and table p. 1581, commentary p. 1582) | *[Verses 3–5]* (panels p. 1582–1583, table and commentary p. 1583) | *[Verses 6–7]* (pp. 1583–1584) | *[Verses 8–9]* (pp. 1584–1586) | *[Verse 10]* (p. 1586) | "വിഭാഗം - 2" heading, then *[Verse 11]* (pp. 1587–1588) | *[Verse 12]* (pp. 1588–1589) | *[Verses 13–15]* (pp. 1589–1590). Right.
- Files: `meta.json`, `intro.md`, `part.json`, `verses.json` (15 verses), `words.json` (110 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes.
- **meta.json.** title_ml "സൂറതുൽ അഅ്റാഫ്" as printed in the title (without the "7.", as Al-An'am). Volume 3: the volume front-matter files are Vol3 1209–1219 and Vol4 1885–1895, so pp. 1581–1781 lie in Volume 3. Last page: PDF p. 202 (the PDF's last page) is printed 1781. Right.
- **intro.md.** Same layout as Al-An'am's: `## 7. Suratul A'raf`, the cartouche **سورة الأعراف** with the line മക്കയിൽ അവതരിച്ചത് - വചനങ്ങൾ 206 - വിഭാഗം (റുകൂഉ്) 24 and the *[p. 1581]* marker, the three-sentence paragraph, then the Bismillah and its Malayalam. Every sentence is there. The verse numbers 46, 48 match 7:46 and 7:48 (both have ٱلۡأَعۡرَافِ).
- **Verse numbering.** Panels «1»–«15» match `data/quran-uthmani.json` 7:1–15. No numbering TNs.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, including: അവതരിപ്പിക്കപെട്ടിട്ടുള്ള and തടസ്സപെടുത്തിയതെന്താണ് (single പ); the dash in "ചെയ്തു-ഇബ്ലീസ്" (the text layer drops it); ‘സുജൂദ്’ and [സുജൂദ് ചെയ്തില്ല] (the text layer's സൂജൂദ് is the converter's error); യഥാർത്ഥമായുള്ളതത്രെ and അവരത്രെ (the text layer's തത്ര / അവരത്ര are converter errors); കുറച്ചു(മാത്രം), മറഞ്ഞ(കാണാത്ത)വർ, സുജൂദ് ചെയ്ത(ചെയ്യുന്ന)വരിൽ(പെട്ടവൻ), കാത്തുവെക്ക (ഒഴിവാക്ക)പ്പെട്ടവരിൽപെട്ട(വനാണ്) with no dashes (the text layer's dashes are line-break artefacts); the slip പഞ്ഞതല്ലാതെ (v. 5 table), kept in `ml` and rendered by sense.
- **ZWNJ.** ചെയ്‌വാൻവേണ്ടിയും (panel «2»), മദ്ധ്യാഹ്‌ന (panel «4» and the v. 4 table) and കല്‌പിച്ച (v. 12 table): the chandrakkala stands separate on every 300 dpi crop. Kept.
- **Word tables.** Every pairing was read in right-to-left order against the images, including the items whose gloss runs onto the next line (p. 1581 مِّنۡهُ, لِلۡمُؤۡمِنِينَ; p. 1583 قَلِيلٗا مَّا, فَجَآءَهَا, أَوۡ هُمۡ, فَمَا كَانَ, إِذۡ جَآءَهُم, إِلَّآ أَن قَالُوٓاْ; p. 1584 وَلَنَسۡـَٔلَنَّ, فَلَنَقُصَّنَّ, فَمَن, مَوَٰزِينُهُۥ; p. 1585 يَظۡلِمُونَ; p. 1588 مَا مَنَعَكَ, إِذۡ أَمَرۡتُكَ, and مِّنۡهُ, whose gloss starts p. 1589; p. 1589 مِنۡهَا, فَٱخۡرُجۡ, continued on p. 1590; p. 1590 مِنَ ٱلصَّـٰغِرِينَ, أَنظِرۡنِيٓ, يُبۡعَثُونَ, مِنَ ٱلۡمُنظَرِينَ). All right. Every `ar` is a byte-exact substring of its verse, in order (script and `npm run check`: 110 of 110).
- **Quran Arabic** (script): 46:35, 7:11 (ثُمَّ قُلۡنَا لِلۡمَلَـٰٓئِكَةِ), 2:63 (رَفَعۡنَا فَوۡقَكُمُ ٱلطُّورَ; also in 2:93; no و is printed), 2:49 (نَجَّيۡنَٰكُم مِّنۡ ءَالِ فِرۡعَوۡنَ), 7:13 (فَٱهۡبِطۡ مِنۡهَا), 15:37 and 15:38 (two bold segments, also 38:80–81; the book names both surahs and gives no number) are byte-exact substrings. 21:47 (as far as بِهَا, as printed) and 14:34 are exact once the pause marks ۖ ۗ are dropped. 14:34's printed نعمة (round ta) takes the data form نِعۡمَتَ with no TN, since the wording is the same. **والله الموفق** (p. 1586) and **الله اعلم** (p. 1590) are bold, with no translation and no DOUBT.
- **References.** (46:35), (11:12; 27:70), (6:130; 28:65; 16:93), (Su: Anbiya':47), (14:34), Al-Baqarah 34, Sad 71-74, Suratul Baqarah 39th ayah, (18:50): as printed and matching the content. **(5:112)**: Al-Ma'idah's last part numbers the book's verses 3 higher than the site's in this stretch (book 5:114 = site 5:111, book 5:115 = site 5:112), and site 5:109 is the verse on the day Allah gathers the Rasuls and asks what response they received. The TN "the book's 5:112 is 5:109 in this site's numbering" is right.
- **Page markers.** 1581 in intro.md (title line); 1582 at the commentary's first line; 1583, 1584, 1585, 1587, 1589, 1590 at the first commentary line below the panels or table (those pages open with panels or a table); 1586 "any such *[p. 1586]* interpretations" (വ്യാഖ്യാനങ്ങൾക്കൊന്നും opens the page); 1588 "addressing *[p. 1588]* the Israelites" (ഇസ്റാഈല്യരെ opens the page). Right.
- **Honorifics** on the images: ﷺ 5 (p. 1582 ×4, p. 1589 ×1) plus the printed "നബി (സ്വ)" on p. 1582; (r) 2 (p. 1589: 'A'ishah, Imam Muslim); (a) 5 (p. 1587 ×3, p. 1588 ×2). The English has the same.
- **നബി (സ്വ)** (p. 1582) → "the Prophet (ﷺ)". The book abbreviates the same salutation in brackets here; the bracketed form follows the glossary's (റ) → (r) and (അ) → (a), and Al-An'am part 01 (p. 1419), where the printed നബി (ﷺ) became "The Prophet (ﷺ)". Kept.
- **Mirrored print quirks, no TN:** the 46:35 gloss bracket closed only by "(46:35)"; the 21:47 gloss "(സാരം: …" closed only by the reference; the 14:34 gloss bracket opened before the Malayalam and never closed; the ‘Then We said to the angels quote never closed (p. 1587); the dashes "-മറ്റു … മുമ്പായി-ത്തന്നെ" (rendered "-before … were created- itself"); panel «12» outer quote not closed after the second speech; panel «14» opening quote not closed; the missing stop after "ചെയ്യാമെന്ന് അവൻ കരുതിയിരിക്കാം" (p. 1590); tables with no end stop.
- `part.json`: verses "1-15", pages "1581-1590", pdf_pages "2-11": correct. `status` set to "checked", `checked_on` 2026-12-22.

## Corrections made (before → after)

1. p. 1582: the DOUBT on "…ആയിരുന്നുവെന്നും, … കാര്യമില്ലെന്നും അല്ലാഹു പലപ്പോഴും നബി ﷺ യെ ഉപദേശിക്കാറുള്ളതാകുന്നു" removed. Both എന്നും clauses depend on ഉപദേശിക്കാറുള്ളതാകുന്നു. A clause ending in -വെന്നും cannot stand as a main clause, so the "plain fact" reading the DOUBT offered is not grammatical. The English already follows the printed structure. This is the same decision as Al-An'am part 17's dua (correction 5 there). See point 1 for the reviewer.
2. p. 1585 (21:47 gloss): "the scales of the due measure of justice" → "the scales of the due order of justice" (നീതിമുറ), as Al-An'am part 15.
3. p. 1589: "His envy, and conceit, and defiance" → "His envy, and egotism, and defiance" (അഹന്ത). Al-Baqarah part 44 fixed അഹന്ത as "egotism", keeping "conceit" for അഹങ്കാരം.
4. p. 1590: "Because of Iblis's conceit" → "Because of Iblis's egotism" (അഹന്ത), as correction 3.
5. p. 1590: "to request that his lifespan be extended for him" → "to request that He extend his lifespan for him". നീട്ടിത്തരണം is active, with Allah implied as the subject.
6. p. 1588: "some imaginary stories in the form of figures of allegory" → "… in the form of simile". The earlier term tables render ഉപമാലങ്കാരം "simile" (ഉപമാലങ്കാരവാക്ക് "word of simile").
7. v. 4 table مِّن قَرۡيَةٍ (രാജ്യത്തിൽ നിന്ന്): "of country" → "from country". നിന്ന് is "from", as in Al-An'am 6:6 مِّن قَرۡنٖ (തലമുറയിൽ നിന്ന്) "from among generation".
8. v. 9 table يَظۡلِمُونَ (അവർ അക്രമം പ്രവർത്തിക്കും): "they would do wrong" → "they will do wrong". The tense is as printed, and the earlier table with the same Malayalam has "they will do wrong".

## Points the brief asked about

1. meta.json and intro.md: confirmed (above).
2. part.json pdf_pages "2-11": confirmed.
3. Numbering 7:1–15 and the 5:112 → 5:109 TN: confirmed.
4. The p. 1582 DOUBT: removed (correction 1).
5. നബി (സ്വ) → "the Prophet (ﷺ)": kept (above).
6. ZWNJ: confirmed on 300 dpi crops (panel «2»; panel «4» and the v. 4 table; v. 12 table).
7. Text layer against the image: സുജൂദ് (image) for the text layer's സൂജൂദ്; the dash after ചെയ്തു in panel «11» is printed; the table dashes in the text layer are not printed; slip പഞ്ഞതല്ലാതെ confirmed and rendered by sense ("except that they said").
8. Print quirks: confirmed (above).
9. Quran quotations: confirmed (above).
10. Supplied subjects: "He has also pointed out" (p. 1582, ഉണർത്തിയിരിക്കുന്നു, Allah from the context); "In one place He says" (p. 1585); "first He created and shaped you" (p. 1587); "while He had created himself from fire" (p. 1589); "we are not repeating", "We specially remind", "We have given a critique" (p. 1588, the author). Correction 5 is an active verb that had been made passive. Passives are kept where no subject is printed: "can be seen", "have been explained", "will be weighed and reckoned" (p. 1585, തൂക്കിക്കണക്കാക്കുമെന്നു has no subject), "the Rasuls too will be asked" (ചോദിക്കപ്പെടും is printed passive), "what has been said" (p. 1590). **p. 1587 "it/its" for അവന്റെ / അവന്ന്**: both refer back to ആ വർഗത്തെ (the human species). The masculine treats man as a person. "it" keeps the reference to the species, and "his" would read as Allah's, since Allah is the subject of the sentence. The meaning does not change. Kept.
11. Renderings: "the due order of justice" (correction 2); അഹന്ത "egotism" (corrections 3–4); കാര്യകർത്താക്കൾ "ones in charge of affairs" (settled practice, plural); ധിക്കാരം "defiance" and ന്യായം "justification" (as earlier parts); ശൗര്യം "fierceness"; അഹംഭാവം "arrogance" (as earlier tables); ഒഴിവ് നൽകുക "grant respite"; കാഹളം "trumpet"; മുൻഗാമികളായ മഹാന്മാർ "the great men who were the predecessors" (മുൻഗാമികൾ "predecessors", as earlier tables); Fir'aun; the Israelites; റബ്ബ് "Rabb" in the v. 3 table (as earlier tables).
12. Word-table pairings: confirmed (above).
13. Page markers: confirmed (above).
14. Honorifics: confirmed (above).

## Open points for the reviewer

1. **p. 1582 (correction 1):** the English keeps the printed structure, "Allah is in the habit of often advising the Prophet ﷺ that the Prophet ﷺ was in great sorrow … and that there is no need to experience that much mental pain". Read loosely, the first clause states the Prophet's ﷺ distress (as in 11:12 and 27:70) and the second gives the advice. The reviewer may prefer a freer wording.
2. **p. 1582 "the Prophet (ﷺ)"** for the printed നബി (സ്വ) (above). Please say if the brackets should be dropped.
3. **p. 1587 "it/its"** for the masculine അവന്റെ / അവന്ന് referring to the human species (point 10).
4. **p. 1584 TN**: the book's 5:112 is 5:109 in this site's numbering.

0 DOUBT markers. 1 TN.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ശൗര്യം | ba's | fierceness (table: fierceness, force, strength) |
| മദ്ധ്യാഹ്‌ന വിശ്രമം | qa'ilun | midday rest |
| ഒഴിവ് നൽകുക / ഒഴിവ് നൽകപ്പെട്ടവർ | inzar / munzarin | grant respite / those who have been granted respite |
| കാഹളം | sur | trumpet |
| പുനഃരുത്ഥാനം | ba'th | resurrection |
