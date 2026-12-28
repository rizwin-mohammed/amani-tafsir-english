# Check: At-Tawbah part 04 (verses 25–29, Section 4)

Checked on 2026-12-28 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 1922–1932 are PDF pp. 27–37 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. 300 dpi crops were used for the «28» and «29» panels, and 600 dpi crops for the non-Quran Arabic. The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 03 ends on p. 1922 with "… (33:6) എന്ന വാക്യം മുഖേന അല്ലാഹു അറിയിക്കുന്നത്.". This part starts on the same page with "വിഭാഗം - 4" and panel «25», so it has no [p. 1922] marker. It ends on p. 1932 with "… എന്ന് ചുരുക്കം الله اعلم" and the dirham footnote. p. 1933 opens with "വിഭാഗം - 5" and panel «30». Nothing in between is missing and nothing is added.
- **Groups.** "### Section – 4", then [25–27], [28] and [29], as the book's panels and commentary blocks show. The commentary follows the tables of 25–27 (p. 1924), 28 (p. 1927) and 29 (p. 1930).
- **Author's sub-heading.** "ഹുനൈൻ യുദ്ധം" (p. 1925) is a centred heading in the print. It is rendered "### The Battle of Hunain", in the same style as earlier surahs' own sub-headings (e.g. Al-Baqarah "### The Story of the Prophet Adam (a) …").
- **Page markers.** There is one marker on each page from [p. 1924] to [p. 1932]. p. 1923 holds only panels and the table, so it has no marker. The markers for 1925 (before "verse") and 1926 (inside "was … calling out") fall at the page breaks. 1929 falls between "views and" and "opinions". 1928 falls before "assemble": the print's "മക്കയിൽ ഹജ്ജിനു" is still on p. 1927, but English word order puts it after the verb.
- **Footnotes.** There are 4: p. 1924 (picture 6), p. 1925 (picture 7), p. 1926 (angels) and p. 1932 (dirham). Each is placed after its paragraph.
- **Malayalam.** Every `verses.json` `ml` (5 verses) and every `words.json` `ml` (72 entries) was compared with the images, and they match. This includes the square brackets of «28» [പാവനമായ പള്ളിയെ] and [ദാരിദ്ര്യവും] (300 dpi crop), the printed space in ‘മസ്ജിദുൽ ഹറാമി’ നെ, ദാരിദ്ര്യ in Unicode order (ദ ് ര ് യ), the conjunct ന്മ in നിസ്സാരന്മാരായി («29», 300 dpi), and the full stops inside the table glosses (സ്വീകരിക്കും., കരുണാനിധിയാണ്., അഗാധജ്ഞനാണ്.). ZWNJ occurs only in മുശ്‌രിക്കുകൾ, as in parts 01–03.
- **Word-table pairings.** The bidi layout scrambles the print order, so each Arabic was paired with the gloss that follows it on the line, and by sense. All 72 pairings are right. In v. 27, ثُمَّ يَتُوبُ "പിന്നെ പശ്ചാത്താപം (മടക്കം) സ്വീകരിക്കും." is followed by ٱللَّهُ, مِنۢ بَعۡدِ ذَٰلِكَ "അതിന്റെ ശേഷം" and عَلَىٰ مَن يَشَآءُ "അവൻ ഉദ്ദേശിക്കുന്നവരുടെ", as printed. In v. 28, the "തന്നെ (മാത്രമാണ്)" that the print puts after نَجَسٞ's glosses stays with نَجَسٞ, where the print has it, and is not moved to إِنَّمَا.
- **Quran Arabic (byte-exact check).** A script (`ck-009-p04/quran.py` in the scratch folder) checked every bold Arabic segment against `data/quran-uthmani.json` with plain `seg in text`, with no normalisation. All Quran segments occur byte for byte: جُنُودٗا لَّمۡ تَرَوۡهَا (9:26), يَتُوبُ ٱللَّهُ مِنۢ بَعۡدِ ذَٰلِكَ (9:27), إِنَّمَا ٱلۡمُشۡرِكُونَ نَجَسٞ, فَلَا يَقۡرَبُواْ ٱلۡمَسۡجِدَ ٱلۡحَرَامَ and وَإِنۡ خِفۡتُمۡ عَيۡلَةٗ (9:28), and حَتَّىٰ يُعۡطُواْ ٱلۡجِزۡيَةَ, ٱلۡجِزۡيَةَ, عَن يَدٖ ×2, يَدٖ, عَن, وَهُمۡ صَٰغِرُونَ and صَٰغِرُونَ (9:29). The print has جنودا لم تروها, عن يد, يد, عن and وهم صاغرون unvowelled (and صاغرون with a full alif). Their words are the verse's own, so they take the data-file form with no TN. The 9:27 quotation (p. 1927) is abridged as printed: it starts at يَتُوبُ, without ثُمَّ, and ends with "……". It is the verse's own wording, so it has no TN. It is 9:27, the 27th verse, as the sentence says. Every `words.json` `ar` is a byte-exact substring of its verse. For each verse, the entries joined equal the verse once the pause marks are dropped. None needed re-copying.
- **Non-Quran Arabic.** Checked on 600 dpi crops: سَرِية (fatha on س, kasra under ر), غزوة, هَوَازَن، ثَقِيف (three fathas on هوازن; correction 1), هجر and اهل الذمة. As in part 03, these are now plain, not bold (correction 2).
- **Closing formula.** **الله اعلم** (p. 1932) is bold, with no translation and no DOUBT, and no stop after it, as printed.
- **Honorifics.** ﷺ 25: p. 1924 2, p. 1925 5, p. 1926 8, p. 1928 2, p. 1930 1, p. 1931 5, p. 1932 2. (r) 9: Razi, Abu Bakr ×2, 'Ali, 'Abbas, 'A'ishah, Buraidah, Muslim, Ibn 'Umar. (a) 0. The English has the same counts. Bare തിരുമേനി (pp. 1925, 1926) and നബിവചനം (p. 1932) carry no ﷺ in the print or in the English. തിരുമേനി and നബി തിരുമേനി are both "the noble Prophet", as settled.

## Translator's points, decided

1. **Boundaries, groups, heading.** Confirmed (see above).
2. **v. 27 table.** Confirmed (see pairings).
3. **نَجَسٞ.** The gloss is kept whole, as printed (see pairings).
4. **Panel «28».** Confirmed: the square brackets, the space in ‘മസ്ജിദുൽ ഹറാമി’ നെ, the ദാരിദ്ര്യ order, and ZWNJ in മുശ്‌രിക്കുകൾ only.
5. **Non-Quran Arabic.** هوازن is corrected (correction 1). The others are right.
6. **Quran words and the 9:27 quotation.** Confirmed (see above).
7. **Supplied subjects (active verbs).** Each subject was checked against its context: "He also specially reminds" (p. 1924, Allah); "they made a proclamation" (p. 1927, the Muslims named in the clause); "He describes in this verse" (p. 1928); "His saying" (p. 1928); "what they had announced" (p. 1928, Abu Bakr and 'Ali); "He has also pointed out in this verse" (p. 1931). All are kept. In the 27th-verse sentence of p. 1927, അല്ലാഹു can be read as the subject of പറഞ്ഞത് or as part of the quoted words. The translator's reading (inside the quotation, in print order) keeps the meaning either way, so it is kept.
8. **p. 1930 "Except with those who wage war against us".** The print has ഇങ്ങോട്ടു യുദ്ധം ചെയ്യുകയോ, "who wage war hither". In this idiom ഇങ്ങോട്ട് is the direction towards the speaker's side, and English needs "against us" to carry it. It is kept, with no bracket. On p. 1925, by contrast, "here" and "there" already render ഇങ്ങോട്ട് and അങ്ങോട്ട്, so the extra "against him" and "against us" were removed (correction 6).
9. **p. 1927.** The full stop inside the quotation ("… after that. (") is mirrored, with no TN.
10. **Print quirks.** These are mirrored with no TN: the unclosed quotation ‘Come here! … (p. 1925); the dashes "-angels-" (p. 1926), "stated-there" (p. 1927), "-while … ability-" (p. 1930), "practising- … for it-" and "- the Last Prophet especially-" (p. 1931), and "debt- … itself-" (p. 1932). The slips ആയിരുന്നില്ലന്നും (p. 1924) and മററു (p. 1928) are rendered by sense, with no TN.
11. **Renderings.** See the corrections and New terms. പടം is now "picture", as in Al-A'raf parts 06–08. ധന്യരാക്കുക / ധന്യമാക്കുക / ധന്യത are now "make self-sufficient / self-sufficiency" (An-Nisa' part 22, Ali 'Imran parts 02 and 12, Al-A'raf part 05). ദിമ്മികൾ is "‘dhimmis’" (Al-Ma'idah part 03). യുക്തിതത്വം is "sagacious principle" (earlier check table). പാകപ്പിഴവുകൾ is "blunders" (earlier parts). ശല്യം is "nuisance" (Ali 'Imran). ആശയം is "idea" (earlier check table). These are kept: അനുഗ്രഹം "favour" and ദയവ് "kindness" (as earlier word tables for فضل; the glossary has no entry); ഔദാര്യം "generosity"; കപ്പം "tribute"; ഭരണനികുതി "administrative tax"; ഗനീമത്ത് "ghanimah"; വിശ്വാസ വഞ്ചന "breach of trust"; മേൽക്കോയ്മ "supremacy"; ഏറ്റുമുട്ടൽ "clash"; സംഘട്ടനം "conflict"; പടയെടുപ്പ് "expedition". യുദ്ധം is "battle" for named battles ("battle of Badr" is the usage in all earlier parts) and "war" for war in general ("war took place", "wage war").
12. **Attributions.** These are printed as they are: "Buraidah (r) narrated from 'A'ishah (r) and that Muslim (r) recorded" (p. 1931), "Ibn 'Umar (r) … (Bu.)" (p. 1932) and "as Razi (r) has stated" (p. 1927). None has a TN.
13. **Brackets in the verses.** In v. 25, "On the day of Hunain (battle) too" is now "On the (battle) day of Hunain too" (correction 3). v. 29 is kept: "make (accept as) unlawful", "(as religion)", "(yes,)", "(fight such ones as these)", "being lowly ones (submitting)" and "with the hand (or according to ability)".
14. **Text-layer hyphens.** These were ignored, with the images as the authority.
15. **DOUBTs.** The p. 1924 DOUBT (no printed subject of വിവരിച്ചിരിക്കുന്നു, Uhud in Su: Ali 'Imran) is kept. Allah narrates Uhud in Ali 'Imran, the next sentence says "Allah has pointed out in this verse", and the author's commentary there also describes it. The English verb is now "has described", to match the DOUBT (correction 5). The p. 1926 footnote DOUBT was removed (correction 7). "The part that the angels have in battle" is the author's own discussion in his Al-Anfal commentary (part 01: the opinions on whether angels took part in battle, "We have pointed out there …" on Ali 'Imran). The footnote's "in the last surah and before that too" refers to that discussion, and earlier parts render such a വിവരിച്ചിട്ടുണ്ട് as "We have described" (Al-Anfal part 01).
16. **Markers, footnotes, honorifics.** Confirmed (see above).

## Corrections made (before → after)

1. p. 1925: (هَوازَن، ثَقِيف) → (هَوَازَن، ثَقِيف). The 600 dpi crop shows a fatha on the و.
2. Non-Quran Arabic unbolded, as in part 03: **سَرِية**, **غزوة**, **هَوازَن، ثَقِيف**, **هجر** and **اهل الذمة** → plain.
3. v. 25 verse: "On the day of Hunain (battle) too" → "On the (battle) day of Hunain too".
4. ധന്യരാക്കുക / ധന്യമാക്കുക / ധന്യത "make self-sufficient / self-sufficiency", as earlier parts:
   - v. 28 verse: "Allah will make you rich" → "Allah will make you self-sufficient".
   - v. 28 table يُغۡنِيكُمُ: "will make you rich, will give you richness" → "will make you self-sufficient, will give you self-sufficiency".
   - v. 25 table فَلَمۡ تُغۡنِ: "did not enrich" → "did not make self-sufficient".
   - p. 1928: "Allah will give you richness in due course" → "self-sufficiency".
5. p. 1924: "Allah has given an account of it in Su: Ali 'Imran" → "Allah has described it in Su: Ali 'Imran" (വിവരിച്ചിരിക്കുന്നു; the DOUBT is kept).
6. p. 1925: "we can march against him there before Muhammad marches against us here" → "we can march there before Muhammad marches here". "against him" and "against us" are not printed.
7. p. 1926 footnote: the DOUBT on വിവരിച്ചിട്ടുണ്ട് was removed, and "We have described …" is kept.
8. Footnotes pp. 1924, 1925: "Figure 6" / "Figure 7" → "picture 6" / "picture 7" (പടം, as Al-A'raf).
9. p. 1924: "some lapses" → "some blunders" (പാകപ്പിഴവുകൾ, as earlier parts).
10. p. 1925: "understanding the meaning of this verse" → "understanding the idea in this verse" (ആശയം).
11. p. 1926: "‘It is only now that the sihr has broken down’" → "‘It is now that …’". "only" is not printed (ഇപ്പഴാണ്).
12. p. 1929: "That would also gradually turn" → "That will also gradually turn" (ചെയ്യും, future as printed).
13. p. 1929: "the rationale contained in the prohibition" → "the sagacious principle …" (യുക്തിതത്വം, as earlier parts).
14. p. 1930: "the trouble caused by them" and "the trouble caused by the mushriks" → "the nuisance caused by …" (ശല്യം).
15. p. 1932: "‘Dhimmis’" → "‘dhimmis’" (as Al-Ma'idah part 03).
16. v. 25 table عَنكُمۡ നിങ്ങൾക്ക്: "you" → "for you" (as عَلَيۡكُمُ "for you").
17. v. 28 table عَيۡلَةٗ വല്ല ഞെരുക്കവും, ദാരിദ്ര്യവും: "any distress, and poverty" → "any distress, poverty". The -ഉം goes with വല്ല ("any"), as the panel's "any distress [poverty]" shows.

## Open doubts

1. p. 1924: the subject of വിവരിച്ചിരിക്കുന്നു (Uhud in Su: Ali 'Imran) is not printed. "Allah" is supplied; it may be the author ("we have described").

No TNs.

## Points for the reviewer

1. **Buraidah from 'A'ishah (p. 1931)** is rendered as printed.
2. **ഇങ്ങോട്ടു യുദ്ധം ചെയ്യുക "wage war against us" (p. 1930).** "us" carries the direction of ഇങ്ങോട്ട് ("hither"). It is not a separate printed word.
3. **അനുഗ്രഹം "favour".** This follows the earlier word tables (فضل "favour"). The glossary has no entry yet.
4. **യുദ്ധം "battle" / "war".** "battle" is used for named battles and "war" for war in general (point 11).

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| സൈന്യസംഘം / ചെറിയ സൈന്യസംഘം | sariyyah | army detachment / small army detachment |
| പടയെടുപ്പ് / പടയെടുക്കുക | ghazwah | expedition / march (against) |
| ഭരണനികുതി | jizyah | administrative tax |
| ഒളിസൈന്യം | — | hidden army |
| ഇരട്ടപടയങ്കി | — | double coat of armour |
| മജൂസി(കൾ) | majus | ‘Majusis’ (fire-worshippers) |
| ഉപാധി | — | condition |
| റൊക്കം | — | cash |
| അവ്യയം | — | particle |
