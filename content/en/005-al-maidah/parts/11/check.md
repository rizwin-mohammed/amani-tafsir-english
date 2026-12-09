# Check: Al-Ma'idah part 11 (verses 55–63; the book's verses 58–66)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 107–116 (book pp. 1326–1335). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer.
- **Boundaries.** Part 10 ends on p. 1326 with "… പറയാവുന്നതാണ്. الله اعلم"; directly below it on the same page is the book's panel «58» (إِنَّمَا وَلِيُّكُمُ ٱللَّهُ = site 5:55), where this part starts. This part ends on p. 1335 with "… ആ പരാമർശത്തിന്റെ ചുരുക്കം. അല്ലാഹു തുടരുന്നു:-"; directly below it is the book's panel «67» (وَقَالَتِ ٱلۡيَهُودُ يَدُ ٱللَّهِ مَغۡلُولَةٌ = site 5:64), the next group. Nothing printed in between is missing.
- **Section heading.** "വിഭാഗം - 9" is printed on p. 1329 directly above the book's panel «60», with no introduction. The file has "### Section – 9" before *[Verse 57]*, as parts 06–10. Right.
- Groups: *[Verses 55–56]* (book 58–59: panels pp. 1326–1327, table and commentary pp. 1327–1329) | *[Verse 57]* (book 60: panel and table pp. 1329–1330, commentary p. 1330) | *[Verse 58]* (book 61) | *[Verse 59]* (book 62) | *[Verse 60]* (book 63: panel pp. 1331–1332, commentary pp. 1332–1333) | *[Verses 61–63]* (book 64–66: panels pp. 1333–1334, tables pp. 1334–1335, commentary p. 1335). Right.
- Files: `part.json`, `verses.json` (verses 55–63), `words.json` (104 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes in this part.
- `verses.json` and every `words.json` gloss match the images in the printed order, including v. 55 "ബന്ധുമിത്രങ്ങളല്ല.]’" (closing ’ with no opener); v. 58 "(ബുദ്ധികൊടുത്തു)ഗ്രഹിക്കാത്ത" and "കൊണ്ടത്രെ"; v. 60 "സ്ഥാനം മോശമായവരും. ശരിയായ" (stop as printed); v. 61 "അവിശ്വാസത്തോടെയത്രെ" (the text layer gives ത്ര; the image has ത്രെ in both places); v. 63 "റബ്ബാനീ’കളും [പുണ്യപുരുഷന്മാരും]" (closing ’ with no opener); tables v. 59 "കുറ്റപ്പെടുത്തുന്നോ", v. 60 "ബോധ്യപ്പെടുത്തെട്ടെയോ" and "അക്കുട്ടർ" (short u; the panel has അക്കൂട്ടർ), v. 62 "മേശം" and "പ്രർത്തിക്കും", all as printed. Entries printed across a line or page break (സഹാ-യകൻ, നമ-സ്കാരം, പരി-ഹാസം, നിഷേ-ധികളെയും, പല-രെയും, തിന്നു-ന്നതിലും, റബ്ബാ-നികൾ, ആയി-വരുന്നത്) are joined, as earlier parts. The displaced Arabic chunks in the tables (pp. 1327, 1329–1330, 1331, 1332, 1334–1335) pair clearly with their glosses; the pairings in the file are right. Every `ar` is byte-exact in its verse and in the author's order (checked by script against `data/quran-uthmani.json`; `npm run check`).
- `[p. N]` markers 1327–1333 and 1335. P. 1326 is the first page (panel «58» only; no marker, as parts 02–10); p. 1334 holds only panels and tables (no marker, as part 10's pp. 1320–1321). 1327, 1330, 1332 and 1335 stand at the first commentary line after the panels or tables; 1328 "‘waliyy’ is said *[p. 1328]* on the first basis" (പറയപ്പെടുന്നത് / ഒന്നാമത്തെ അടിസ്ഥാനത്തിലും); 1329 "can be *[p. 1329]* seen" (ചെയ്തുകാ / ണാം); 1331 "is for this *[p. 1331]* the reason" (ഇതിനു / കാരണമെന്ന്); 1333 at the paragraph that opens the page. Right.
- Honorifics: ﷺ printed 4 times (p. 1333 two, p. 1335 two); (r) 9 (p. 1327 Razi; p. 1328 Baidawi, Razi, 'Ali, Razi; p. 1329 Razi; p. 1333 Ibn Mas'ud, Muslim, Ahmad). The English has the same counts in the same places.
- Quran Arabic in the commentary: إِنَّمَا وَلِيُّكُمُ (×2) and إِنَّمَا وَلِيُّكُمُ ٱللَّهُ (×2) = 5:55, وَٱلۡكُفَّارَ = 5:57; all bold and byte-exact (checked by script). Hand-typed Arabic kept plain as printed: ولي, اولياء, المحبّة والنصرة, التصرف, انما اولياؤكم, كفار, طاغوت, الله اعلم.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «58» (إِنَّمَا وَلِيُّكُمُ) = 5:55; «59» (وَمَن يَتَوَلَّ) = 5:56; «60» (لَا تَتَّخِذُواْ ٱلَّذِينَ ٱتَّخَذُواْ دِينَكُمۡ) = 5:57; «61» (وَإِذَا نَادَيۡتُمۡ) = 5:58; «62» (هَلۡ تَنقِمُونَ) = 5:59; «63» (هَلۡ أُنَبِّئُكُم بِشَرّٖ) = 5:60; «64» (وَإِذَا جَآءُوكُمۡ) = 5:61; «65» (وَتَرَىٰ كَثِيرٗا) = 5:62; «66» (لَوۡلَا يَنۡهَىٰهُمُ) = 5:63; «67» = 5:64 is the next part. Offset 3 throughout; no split in this part.

- Commentary references: "54-ാം വചനത്തിൽ" (p. 1327 and p. 1328) = 5:51 (the prohibition of taking Jews and Christians as kin friends; "പരസ്പരം വലിയ്യുകൾ" = بَعۡضُهُمۡ أَوۡلِيَآءُ بَعۡضٖ, 5:51); "58-ാം വചനത്തിൽ" (p. 1328) and "ഈ (58-ാം) വചനം" (p. 1329) = 5:55. All four have the reference-form TN. Anfal 73, 72, Tawbah 71, Jathiyah 19, Al-Baqarah 65, 256, 257, A'raf 166 and (2:257, 3:68, 2:107) are other surahs. The verses.json TNs (book 58–66) and the group-marker TNs use the forms of parts 01–10. Right.

## Corrections made (before → after)

### Printed punctuation (made consistent with earlier parts)

1. `verses.json` v. 60 (panel «63»): the print has a full stop after "മോശമായവരും."; the `ml` had it but the English joined it. "… ones (most) evil in station, and ones who have gone most astray …" → "… ones (most) evil in station. And ones who have gone most astray …", as part 10 mirrored the stop printed in panel «56» (v. 53, "‘That they themselves are indeed with you. Are these …"). The two stray stops inside commentary sentences (p. 1329 "ദുർവ്യാഖ്യാനം ചെയ്തു. മുതലെടുക്കുന്നതായി"; p. 1335 "കാര്യങ്ങൾ പറയുക. പ്രവർത്തിക്കുക") stay joined in the English, as part 09 joined the stray stop on p. 1316 ("…വേണ്ടിയാണ്). എന്ന വാക്യങ്ങളുടെ"); mirroring the p. 1329 one would turn the reported misinterpretation into a statement of fact.

### Wording

2. `words.json` v. 62 فِي ٱلۡإِثۡمِ "കുറ്റത്തിൽ (പാപത്തിൽ)", وَٱلۡعُدۡوَٰنِ "അതിക്രമത്തിലും", وَأَكۡلِهِمُ "അവർ തിന്നുന്നതിലും": "into offence (into sin)", "and into transgression", "and into their eating" → "in offence (in sin)", "and in transgression", "and in their eating". The glosses are locative (-ഇൽ "in"), and the verse translation already reads "hastening in offence, and in transgression, and in eating".
3. `words.json` v. 63 مَا كَانُواْ "അവരായിരുന്നത്, ആയിവരുന്നത്": "what they come to" → "what they come to be" (ആയിവരുക "become, come to be"). The join of ആയി / വരുന്നത് across the line break (p. 1335) is right.
4. p. 1333 "ചിലർ പന്നികളായി മറിക്കപ്പെടുകയും ഉണ്ടായിട്ടുണ്ടെന്നും … എന്നുമൊക്കെ പറയപ്പെടുന്നുണ്ട്": "It is said, too, that just as …" → "It is said that just as …". The "too" had no word behind it (the -ഉം of മറിക്കപ്പെടുകയും is already rendered "some were also changed").

### Renderings aligned with earlier parts

5. രത്നച്ചുരുക്കം (p. 1329 "അവരുടെ വ്യാഖ്യാനത്തിന്റെ രത്നച്ചുരുക്കം"): "quintessence" → "précis", as Al-Baqarah part 37 and Ali 'Imran part 12.

### Formatting

6. p. 1330–1331: a stray line break inside the sentence "… lack of knowledge that\n is for this *[p. 1331]* the reason …" removed (as part 06's stray line break before [p. 1277]).

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **Who the waliyys are (vv. 55–56, pp. 1327–1329).** Only Allah, His Rasul and the believers "who are not hypocrites" are the believers' waliyys; وَلِيّ singular may carry the plural sense; two bases of wilayah (love and help; management of affairs), with the examples for each; Allah is waliyy on either basis; the singular form hints that the real waliyy is Allah alone and the others follow (Baidawi); the believers are waliyys only on the first basis, "not" on the basis of management of affairs, shown by 5:51, Anfal 73, 72, Tawbah 71, Jathiyah 19; "all these are not guardians or managers of affairs of one another". The Shi'ah use of the verse for 'Ali's (r) caliphate, the present-day misinterpretation (righteous people having "unseen managements" and so being petitioned), and Razi's gist ("nothing other than helper and one who has love … no possibility of … leader") are rendered exactly. Right.
- **wal-kuffara / wal-kuffari (v. 57, p. 1330)** and the two meanings that follow from each reading. Right.
- **Monkeys and pigs (v. 60, p. 1333).** Al-Baqarah 65 and A'raf 166 speak of monkeys only; the reports on pigs are given as hearsay ("Allah knows. There is no evidence by which anything can be said with certainty"); the "nature only" opinion is rejected on the Quran's wording and the hadiths; Muslim's narration from Ibn Mas'ud (those changed in form had no offspring; monkeys and pigs existed before), Abu Dawud Tayalisi and Ahmad's wording; "when that was … we do not know". All negatives right.
- **Taghut (p. 1333)** and the **Rabbanis and scholars (vv. 62–63, p. 1335)**: their duty to forbid, "they did not carry out their duty, either", tacit consent, "both parties have become corrupt to the extreme". Right.

## Points the translator asked about

- **Stray full stops** (panel «63», p. 1329, p. 1335): see correction 1.
- **Mirrored slips and unmatched quotes**: the closing ’ in panel «58» and in "റബ്ബാനീ’കളും" (panel «66», confirmed by the text layer), the extra ")" after "(2:257, 3:68, 2:107) മുതലായ വചനങ്ങളിൽ)" (p. 1328), and the table forms listed above: mirrored in `ml` and `en` with no TN, as parts 05–10. "Rabbani’s [pious men, too]" keeps the form of part 09's 5:44 "‘Rabbani’s [pious men] too" (the -ഉം is inside the print's bracket here).
- **ആയിവരുന്നത്**: join confirmed; see correction 3.
- **ത്രെ readings**: കൊണ്ടത്രെ (v. 58) and അവിശ്വാസത്തോടെയത്രെ (v. 61) confirmed on the image.
- **Word tables and bold quotations**: confirmed byte-exact (see above).
- **References 54 → 51 (×2), 58 → 55 (×2)**: confirmed, with the reference-form TN.
- **Honorifics ﷺ 4, (r) 9; no markers for 1326 and 1334**: confirmed.
- **Renderings**: ആക്ഷേപിക്കുക / അധിക്ഷേപിക്കുക "reproach" (as part 10's لَوۡمَةَ "reproach"); ബാങ്ക് "the call to prayer" (as elsewhere in the commentary); ത്വാഗൂത്ത് / ദുർമൂർത്തി "Taghut" / "the evil deity" (as Al-Baqarah 43 and An-Nisa' 11, 13, 15); റബ്ബാനികൾ "Rabbanis" (as Ali 'Imran 08 and part 09); വലിയ്യ് "waliyy" (transliterated, as the author discusses the word itself); കൈകാര്യകർത്തൃത്വം "management of affairs", കൈകാര്യ കർത്താവ് "manager of affairs": consistent. Kept.

## Checked and left as they are

- p. 1329 "by imitating the meaning that the Shi'ah adopted … some scholars, who are in the habit of justifying …": അനുകരിച്ചുകൊണ്ട് stands inside the relative clause ending ന്യായീകരിക്കാറുള്ള; the English attaches it there. Left.
- v. 61 "(As for the reality,)": the comma inside the bracket is the English's; no word added. Left.
- v. 59 table "do you find fault" (കുറ്റപ്പെടുത്തുന്നോ) and p. 1332 "to blame" (കുറ്റപ്പെടുത്തുവാനും): both fit; left.
- `part.json` verses "55-63", pages "1326-1335", PDF pages "107-116": correct. `checked_on` set; `status` left "draft" as the orchestrator instructed for this run.

## Open doubts for the reviewer

1. **Verse numbering**: as parts 01–10 (site numbering with TNs); offset 3, no split in this part.

No DOUBT markers in the files.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| വലിയ്യ് / വലിയ്യുകൾ | waliyy / awliya' | ‘waliyy’ / waliyys (transliterated where the author discusses the word; ബന്ധുമിത്രം stays "kin friend") |
| കൈകാര്യകർത്തൃത്വം / കൈകാര്യ കർത്താവ് | al-tasarruf | management of affairs / manager of affairs |
| കക്ഷി | hizb | party |
| ബാങ്ക് | adhan | the call to prayer |
| ത്വാഗൂത്ത് / ദുർമൂർത്തി | taghut | Taghut / the evil deity (as Al-Baqarah 43, An-Nisa' 11) |
| റബ്ബാനികൾ / പുണ്യപുരുഷന്മാർ | rabbaniyyun | Rabbanis / pious men (as part 09) |
| വേദശാസ്ത്രിമാർ | ahbar | scripture-scholars |
| പണ്ഡിതാചാരികൾ | — | scholar-preceptors |
| പണ്ഡിത പുരോഹിതന്മാർ | — | scholar-priests |
| രത്നച്ചുരുക്കം | — | précis (as Al-Baqarah 37, Ali 'Imran 12) |
| കോലം മറിക്കുക | maskh | change in form |
