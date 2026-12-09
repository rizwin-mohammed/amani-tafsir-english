# Check: Al-Ma'idah part 06 (verses 25–32; the book's verses 28–35)

Checked on 2026-12-08 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 54–64 (book pp. 1273–1283), plus PDF p. 87 for the book's panel «48». Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. Crops at 300–600 dpi: the end of the p. 1273 commentary (closing quotation mark) and إبنى ادم, قابيل, هابيل (p. 1277).
- **Boundaries.** Part 05 ends on p. 1272 with the (****) footnote (Ibn Kathir); PDF p. 54 (book p. 1273) opens with the book's panel «28» (അദ്ദേഹം [മൂസാ] പറഞ്ഞു: ‘എന്റെ റബ്ബേ! … = site 5:25). This part ends on p. 1283 with "… പാരിതോഷികം നൽകണമെന്നോ അല്ല. الله اعلم"; directly below is the book's panel «36» (إِنَّمَا جَزَـٰٓؤُاْ ٱلَّذِينَ يُحَارِبُونَ … = site 5:33), with no section heading. Nothing printed between is missing.
- **Section heading.** "വിഭാഗം - 5" is printed on p. 1274 after the end of the commentary on the book's verse 29 (and its (****) marker) and directly above the book's panel «30», with no introduction. The file has "### Section – 5" after the two footnotes and before *[Verses 27–29]*, as part 05's Section 4. Right.
- Groups: *[Verse 25]* (book 28: panel, table and commentary p. 1273) | *[Verse 26]* (book 29: panel and table pp. 1273–1274, commentary p. 1274) | *[Verses 27–29]* (book 30–32: panels pp. 1274–1275, tables pp. 1275–1276, commentary pp. 1276–1278) | *[Verses 30–31]* (book 33–34: panels pp. 1278–1279, tables and commentary pp. 1279–1280) | *[Verse 32]* (book 35: panel and table p. 1281, commentary pp. 1282–1283). Right.
- Files: `part.json`, `verses.json` (verses 25–32), `words.json` (113 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added after the corrections below. Three footnote blocks: (*)(**)(***) p. 1274 (map No. 1), (****) p. 1274 (map No. 2), (*) p. 1278 (Bible sacrifices); all complete, each placed after the paragraph that holds its marker.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the glosses split by line ends and joined (എന്റെ സ്വന്ത(ദേഹ)മല്ലാതെ, (വേർപ്പെടുത്തി) തരേണമേ, നിഷിദ്ധമാക്ക (മുടക്ക)പ്പെട്ടതാണ്, അവർ അന്തംവിട്ടു (അലഞ്ഞു-പരിഭ്രമിച്ചു)തിരിയും, ജനതയുടെ പേരിൽ, അങ്ങനെ (അതിനാൽ) അവൻ (ആയി), നീ മടങ്ങു(സമ്പാദിക്കു-ഏൽക്കു-വഹിക്കു)വാൻ, അതിരു കവിഞ്ഞ (വിട്ട)വർതന്നെ.), "നഗ്ന ജഢം" (table v. 31, with space) beside "നഗ്നജഢം" (panel and the second table entry), and ജഢം as printed. Every `ar` is in its verse (`npm run check`).
- `[p. N]` markers 1274, 1276–1280, 1282, 1283. P. 1273 is the first page (no marker, as parts 02–05); pp. 1275 and 1281 hold only panels and tables (no marker, as earlier panel-only pages). 1274, 1276, 1279 and 1282 stand at the first commentary line after the tables; 1277 "That is *[p. 1277]* the punishment" (അക്രമകാരി / കൾക്ക്); 1278 "burnt *[p. 1278]* away" (കരിക്കപ്പെട്ടു / പോകുന്നതാണ്); 1280 "dead *[p. 1280]* body" (മൃത / ദേഹം); 1283 "*[p. 1283]* as far as he is concerned" (സംബന്ധിച്ചിട / ത്തോളം). Right.
- Honorifics: (a) printed 7 times (p. 1273 one, p. 1274 two, p. 1276 two, p. 1277 two: Adam, Hawwa); ﷺ 5 (p. 1276 two, p. 1277 two, p. 1280 one); (r) 1 (Ibn Mas'ud, p. 1277). Yusha' (Joshua) Nabi on p. 1274 has no (a) in print, and none in English. The English has the same counts in the same places.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «28» (قَالَ رَبِّ إِنِّي لَآ أَمۡلِكُ) = 5:25; «29» (قَالَ فَإِنَّهَا مُحَرَّمَةٌ) = 5:26; «30» (وَٱتۡلُ عَلَيۡهِمۡ نَبَأَ ٱبۡنَيۡ ءَادَمَ) = 5:27; «31» (لَئِنۢ بَسَطتَ) = 5:28; «32» (إِنِّيٓ أُرِيدُ أَن تَبُوٓأَ) = 5:29; «33» (فَطَوَّعَتۡ لَهُۥ نَفۡسُهُۥ) = 5:30; «34» (فَبَعَثَ ٱللَّهُ غُرَابٗا) = 5:31; «35» (مِنۡ أَجۡلِ ذَٰلِكَ كَتَبۡنَا) = 5:32 (the panel prints "35》" without the opening «); «36» = 5:33 is the next part. Offset 3 throughout; no split in this part.

- Commentary references: p. 1277 "35-ാം വചനത്തിൽ" (مِنۡ أَجۡلِ ذَٰلِكَ كَتَبۡنَا) = 5:32; p. 1282 "48-ാം വചനത്തിൽ" (the law of the Tawrat on killing and injuries) = 5:45: the book's panel «48» on PDF p. 87 (p. 1306) is وَكَتَبۡنَا عَلَيۡهِمۡ فِيهَآ أَنَّ ٱلنَّفۡسَ بِٱلنَّفۡسِ …, which is 5:45 in the data file, so no further split lies between the book's 35 and 48. Both TNs use the reference form. Right.
- verses.json TNs (book 28–35) and the group-marker TNs use the forms of parts 01–05. Right.

## Corrections made (before → after)

### Punctuation as printed

1. p. 1273 end of Musa's prayer "… കാര്യം കലാശിപ്പിച്ചു തരേണമേ! അല്ലാഹു …": "bring the matter to its conclusion!’ Allah gave" → "bring the matter to its conclusion! Allah gave". At 300 dpi no closing quotation mark is printed (the ‘ before എന്റെ റബ്ബേ is never closed); mirrored, as the other unclosed quotations of this part.
2. p. 1277 "‘ആദമിന്റെ രണ്ടു പുത്രന്മാർ (إبنى ادم) എന്ന് പറഞ്ഞതിൽനിന്ന്": "‘From its having said the two sons of Adam" → "From its having said ‘the two sons of Adam". The (unclosed) quotation mark opens at the Quran phrase, not at the start of the sentence.

### Meaning and structure

3. p. 1283 "…സംബന്ധിച്ചിടത്തോളം-അവന് വേണ്ടിവന്നാൽ-ആരെയും കൊല്ലാമെന്നുള്ള നിലപാടാണല്ലോ ഉള്ളത്": "as far as he is concerned - the stance there is, is it not, is that he may kill anyone if he needs to." → "as far as he is concerned, the stance that there is, is it not, that - if he needs to - he may kill anyone." The author's dashes enclose "if he needs to"; the old wording moved the dash and doubled "is".
4. p. 1276 "ഒരാളുടെത് സ്വീകരിക്കപ്പെട്ടു": "One one's was accepted." → "One's was accepted." (doubled word).

### Renderings aligned with earlier parts

5. p. 1274 "അവരുടെ ധിക്കാരത്തിനും മർക്കടമുഷ്ടിക്കും": "their stubbornness" → "their obstinacy", as An-Nisa' part 25 (PDF p. 231: "സത്യനിഷേധവും മർക്കട മുഷ്ടിയും" = "their denial of the truth and their obstinacy"; "മർക്കടമുഷ്ടി കാണിക്കുക" = "show obstinacy").

### Formatting

6. p. 1276–1277: a line break inside the paragraph before "*[p. 1277]*" removed ("That is *[p. 1277]* the punishment").

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above. The rulings on p. 1282 (killing is permitted only as retaliation or for making disorder in the land; the legal aspect is not stated in this verse; Baqarah 178, 179) and the closing statement on p. 1283 (the verse states the gravity of murder, not a legal penalty as for killing everyone, nor a reward as for saving everyone) are rendered with their negatives intact.

## Points the translator asked about

- **Mappings 35 = 32 and 48 = 45**: confirmed (see above; panel «48» found on PDF p. 87).
- **DOUBT മിരട്ടുശീലരായ (p. 1273)**: kept. The word is printed clearly; it is not found elsewhere in the repository. It may be a form of മുരട്ടുശീലം (obstinate habit) or from മിരട്ടുക (to threaten); the context (people who would not obey) fits the first.
- **Footnotes p. 1274**: "1 -ാം പടം" "map No. 1" as part 05; the order of places Mount Hor (*), Moab (**), Mount Abarim (***), Mount Nebo kept; "(സംഖ്യാ 33 ൽ 38)" → "(Numbers 33:38)". ഗ്രോത്രങ്ങൾ (for ഗോത്രങ്ങൾ) translated "tribes" with no TN: a spelling slip that does not change the meaning, the practice of part 05 (പ്രവേശിക്കുയില്ല, الفراغنة). The footnote's missing final period is mirrored. Right.
- **p. 1278 footnote**: placed after the paragraph holding (*) ("… untoward events that happen on account of it."). Right.
- **Hand-typed Arabic as printed**: جبل حور, مواب (p. 1274); إبنى ادم (confirmed at 600 dpi: hamza under the alif, undotted final ى), قابيل, هابيل, بنو ادم, قربان (p. 1277); الله اعلم ×3 (pp. 1278 twice, 1283). Quran phrases copied from the data file and matching the print: مِنۡ أَجۡلِ ذَٰلِكَ كَتَبۡنَا (with ..... kept), أَن تَبُوٓأَ بِإِثۡمِي وَإِثۡمِكَ, فَبَعَثَ ٱللَّهُ غُرَابٗا, لِيُرِيَهُۥ كَيۡفَ يُوَٰرِي, قَالَ يَٰوَيۡلَتَىٰٓ أَعَجَزۡتُ, and 4:93 وَمَن يَقۡتُلۡ مُؤۡمِنٗا مُّتَعَمِّدٗا (checked against 4:93 in the data file). Right.
- **Unclosed quotations mirrored** (v. 27 and v. 28 panels; p. 1277 ‘ആദമിന്റെ…; p. 1280 ‘അവന്റെ സഹോദരന്റെ…; and now p. 1273, correction 1); the v. 26 panel (no opening mark, closing ’) and the v. 30 panel (no final period) as printed. **ആയാൾക്ക്** (p. 1280, for ആ ആൾക്ക്/അയാൾക്ക്) rendered "that man", no TN. **Abbreviations** "(A: Ha: Ti: Na: Ja)" and "(Bu:Mu)" as printed. Right.
- **v. 25 panel "…സഹോദരനെയുമല്ലാതെ അധീനമാക്കുന്നില്ല" "I control none except my own self and my brother"**: faithful (no object is printed; "none" supplies it as English needs). Kept.
- **ആട് "a goat" (p. 1277)**: kept. ആട് is the ordinary word for a goat (a sheep is ചെമ്മരിയാട്); the reviewer may prefer "a goat (or sheep)" if the author meant a head of the flock in general.
- **p. 1278 "ഇവന്റെ പാപങ്ങളിൽനിന്ന് അവന്റെമേൽ" "from this one's sins will be laid upon that one"**: kept literal; the author's "this one" is the wronged person and "that one" the wrongdoer, as the sentence makes clear, and the English keeps his pronouns.
- **v. 32 panel ചെല്ലുക "have gone" vs table വരുക "there has come"**: both faithful to their own Malayalam. Kept.
- **വേണ്ടാ "Let that be;" (p. 1277)**: kept; it dismisses the preceding (Bible) evidence as not needed before giving the hadith.
- **Bible names** (Hor, Abarim, Nebo, Moab, Mizraim, Cain, Abel, Genesis, Numbers) in the Bible's English forms, as part 05; the Quranic forms (Harun, Musa, Yusha', Qabil, Habil, Hawwa) in the author's own words. Right.

## Checked and left as they are

- v. 26 table "(അതിനാൽ) നീ വ്യസനിക്കേണ്ട" "therefore you need not grieve"; v. 25 table "ആകയാൽ നീ പിരിച്ചു (വേർപ്പെടുത്തി) തരേണമേ" "therefore part (separate)"; left.
- p. 1278 ". . الله اعلم" (stray double period printed before the Arabic): English "seen. الله اعلم. At last"; left.
- `part.json` verses "25-32", pages "1273-1283", PDF pages "54-64": correct.

## Open doubts for the reviewer

1. **മിരട്ടുശീലരായ** (p. 1273): "stubborn of habit" or "of a threatening habit".
2. **Verse numbering**: as parts 01–05 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| തോന്നിയവാസി | fasiq | wayward (as earlier parts) |
| തോന്നിയവാസം | — | licentiousness |
| മർക്കടമുഷ്ടി | — | obstinacy (as An-Nisa' part 25) |
| ക്വുർബാൻ / ബലികർമം | qurban | qurban / rite of sacrifice |
| നഗ്നജഢം | saw'ah | naked corpse |
| മറവു ചെയ്യുക | — | bury |
| ഖേദക്കാർ | nadimin | the remorseful / those of remorse |
| അതിരു കവിഞ്ഞവർ | musrifun | ones who exceed the bounds |
| ഭയഭക്തർ / ഭയഭക്തി | muttaqin / taqwa | the God-fearing / God-fearing reverence (as earlier parts) |
