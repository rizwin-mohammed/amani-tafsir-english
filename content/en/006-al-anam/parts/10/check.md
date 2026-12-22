# Check: Al-An'am part 10 (verses 105–117)

Checked on 2026-12-21 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 93–104 (book pp. 1501–1512). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable apart from the Arabic). Hard spots were read on 300 dpi crops: p. 1503 (the order of the v. 108 word table across its last lines) and p. 1504 (the bracket around زَيَّنَّا لِكُلِّ أُمَّةٍ عَمَلَهُمۡ).
- **Verse numbering.** The book's panels «105»–«117» match `data/quran-uthmani.json` 6:105–117 one to one. No numbering TNs are needed.
- **Boundaries.** Part 09 ends on p. 1501 with "… ഹൃദയങ്ങൾക്കാണ് അന്ധത ബാധിക്കുന്നത് (ഹജ്ജ്:46).". Directly below it is the panel «105», where this part starts. It ends on p. 1512 with "… സൂ: നഹ്ൽ 125; ക്വസ്വസ്വ് 56, ക്വലം 7 എന്നിവിടങ്ങളിലും ഇതുപോലെയുള്ള വാക്യങ്ങൾ കാണാവുന്നതാണ്.". Directly below that is the panel «118», which belongs to the next part. Nothing printed in between is missing.
- Groups: *[Verse 105]* (panel and table p. 1501, commentary p. 1502) | *[Verses 106–107]* (panels p. 1502, tables pp. 1502–1503, commentary p. 1503) | *[Verse 108]* (panel and table p. 1503, table end and commentary p. 1504) | *[Verse 109]* (panel p. 1504, table and commentary p. 1505) | *[Verse 110]* (panel, table and commentary p. 1505) | "### Section – 14 · Juz' – 8" (p. 1506, no introduction) | *[Verse 111]* (panel, table and commentary pp. 1506–1507) | *[Verses 112–113]* (panels and table p. 1507, table end and commentary p. 1508) | *[Verse 114]* (panel, table and commentary p. 1509) | *[Verses 115–117]* (panel «115» p. 1509, panels «115» end–«117» and tables p. 1510, commentary pp. 1510–1512). Right.
- Files: `part.json`, `verses.json` (13 verses), `words.json` (151 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. This includes panel «105» ‘നീ പഠിച്ചുവെച്ചിരിക്കുന്നു’വെന്ന് and "(കൂടിയാണത്)"; panel «106» ‘മുശ്രിക്ക്’[ബഹുദൈവ വിശ്വാസി]കളിൽ; panel «107» "കാവൽക്കാരനാക്കിയിട്ടില്ല താനും" and "ഏൽപിക്കപ്പെട്ട)വനല്ലതാനും"; panel «108» അവ(രവ)രുടെ; panel «111» "ആകുന്നതല്ല-അല്ലാഹു"; panel «112» ഏർപെടുത്തിയിരിക്കുന്നു (single പ), തമ്മതമ്മിൽ and "നീ (അങ്ങ്)" at a line end before വിട്ടേക്കുക; panel «114» "വിധി കർത്താവായി" (with a space; the table has വിധികർത്താവായിട്ട്) and അവനത്രെ (the text layer's അവനത്ര is wrong); panel «116» അധികമാളുകളെയും beside the table's അധികമാളെയും; the v. 106 table's ബഹുദൈവ വിശ്വാസങ്ങളെപറ്റി; the v. 108 table's തെര്യപെടുത്തും; the v. 117 table's മാർഗത്തിൽ (the text layer's മൊര്‍ഗ is wrong).
- **Word tables.** Each pairing was checked on the images, including the last two lines of the v. 108 table on a 300 dpi crop (إِلَىٰ رَبِّهِم അവരുടെ റബ്ബിങ്കലേക്കാണ്, مَّرۡجِعُهُمۡ അവരുടെ മടങ്ങിവരവ്, then فَيُنَبِّئُهُم, whose gloss runs on to p. 1504). Every `ar` is a byte-exact substring of its verse, in verse order. The v. 115 table prints كَلِمَةُ; the `ar` is the data form كَلِمَتُ, as the rule for `ar` requires.
- **Slip rendered by sense, no TN** (as earlier parts treat letter slips), confirmed on the image: p. 1511 ഗൂണകരമോ "beneficial" (for ഗുണകരമോ).
- **Punctuation as printed** (confirmed on the images): the commentary on p. 1504 has no stop before "ഇങ്ങിനെയാണത്’" ("… father and mother this is how it is’"); p. 1506 "ഈ വചനവും, തങ്ങൾക്ക് …" (comma where a stop is expected); p. 1511 the quotation "‘അതാണ് നല്ലത്, … ഇന്നിന്നപ്രകാരമാണ്" opens ‘ and never closes; p. 1507 "(مَا كَانُوا …)" runs on into "അല്ലാഹു ഉദ്ദേശിച്ചിരുന്നെങ്കിൽ" without a comma, and the second bracket is printed with spaces inside, "( وَلَوۡ … أَشۡرَكُوا )". All mirrored without TN.
- **Brackets around Arabic.** p. 1504: on the 300 dpi crop the bracket on the right of زَيَّنَّا … is the opening one, with a gap after it, and the one on the left is the Arabic's closing bracket, drawn "(" in this font as on pp. 1486, 1495. The English has one pair "( **…**)", as part 09 has it. There is no stray bracket.
- `[p. N]` markers 1502–1512. P. 1501's turn belongs to part 09. 1502 stands at the page's first line ("That the signs …"); 1503, 1504, 1505, 1508, 1509 at the first commentary line after a table; 1510 at the commentary's first line, the last line of p. 1510 below the tables. Mid-sentence: 1507 "is widely *[p. 1507]* known" (പരക്കെ / അറിയപ്പെട്ടതാണ്); 1511 "His *[p. 1511]* commands" (അവന്റെ / കൽപനാ); 1512 "reasonable *[p. 1512]* arrangements" (യുക്തമായ / വ്യവസ്ഥകളുടെയും). **1506**: p. 1506 opens with the heading row "വിഭാഗം - 14 / ജുസ്ഉ് - 8", followed by panel «111» and its table; the page's first running text is the v. 111 commentary. The marker stays there, as on every other page of these parts that opens with panels or tables (1503, 1504 here; Al-Baqarah 42, Ali 'Imran 09, An-Nisa' 24 and Al-Ma'idah 14 put no marker on a heading). Right.
- **Heading.** p. 1506 prints "വിഭാഗം - 14" on the left and "ജുസ്ഉ് - 8" on the right of one row (the running head changes from ഭാഗം 7 to ഭാഗം 8). "### Section – 14 · Juz' – 8" follows Ali 'Imran part 09 and Al-Baqarah parts 22 and 42. Right.
- Honorifics counted on the images: ﷺ 7 (p. 1502 ×2, pp. 1503, 1504, 1508, 1509, 1511 ×1 each); (r) 0; (a) 0. The English has the same, in the same places.
- Arabic (checked by script against `data/quran-uthmani.json`): **وَلِيَقُولُواْ** (6:105; printed وَلِيَقُولُوا, followed by plain لخ, the abbreviation of الخ "etc.", kept as printed); **زَيَّنَّا لِكُلِّ أُمَّةٍ عَمَلَهُمۡ** (6:108); **مَّا كَانُواْ لِيُؤۡمِنُوٓاْ إِلَّآ أَن يَشَآءَ ٱللَّهُ** (6:111; printed مَا … unvowelled in part) and **وَلَوۡ شَآءَ ٱللَّهُ مَآ أَشۡرَكُواْ** (6:107; the closing ۗ is dropped), both equal to the verse words, so data form without TN; 6:117 in full **إِنَّ رَبَّكَ … عَن سَبِيلِهِۦۖ وَهُوَ أَعۡلَمُ بِٱلۡمُهۡتَدِينَ** with its internal ۖ, as part 07 kept internal marks. All are byte-exact substrings. Not Quran text, kept as printed: **ان شاء الله** (bold, as part 08's **الله اعلم**), **شَيَاطِين** (p. 1508, the word discussed as a term, without case ending; not the verse's شَيَٰطِينَ).
- **Rulings, negatives and conditions**: checked in full, including the vehicle-accident idiom (p. 1502), "Allah has not willed that all should be …" (p. 1503), the hadith on abusing parents (p. 1504), "even if they see a sign, they will not believe" (pp. 1505–1506), the three facts (1)–(3) and the interest example (p. 1511). No changes were needed apart from the corrections below.
- `part.json` verses "105-117", pages "1501-1512", PDF pages "93-104": correct. `status` is set to "checked" and `checked_on` to 2026-12-21.

## Corrections made (before → after)

### Text added that was not printed

1. Panel «105» അറിയാവുന്ന ജനങ്ങൾക്ക്: "explain this to a people who know" → "explain this to people who know". The panel has the plain plural ജനങ്ങൾ (the table's ഒരു ജനത is a separate gloss).

### Bracket placement

2. Panel «111»: "And (even if) We gathered (together) all things for them group by group (as a sign)," → "And (even if) We gathered (together) for them (as a sign) all things group by group,". The bracket is printed with അവർക്ക് ("അവർക്ക് (ദൃഷ്ടാന്തമായി) എല്ലാ വസ്തുക്കളെയും …").

### Doubt reading

3. Panel «112» (അങ്ങ്): "you (Sir) *[DOUBT: … taken as the respectful form of “you” …]* leave them" → "you (just) *[DOUBT: … taken in its adverbial sense … It can also be the respectful form of “you” (“you (Sir) leave them”) …]* leave them". The author's only other bracketed (അങ്ങ്) after a pronoun, Ali 'Imran v. 72 "നിങ്ങൾ (അങ്ങ്) അവിശ്വസിക്കുകയും", stands after the plural നിങ്ങൾ, where a respectful singular "you" cannot be meant; it is taken adverbially there ("outright"). With വിട്ടേക്കുക, "അങ്ങ് വിട്ടേക്കുക" is the everyday "just leave (it) be"; the author also addresses the Prophet ﷺ with നീ throughout. The DOUBT stays, with the respectful reading as the option (open point 1).

### Tense

4. Panel «114»: "is it other than Allah that I am to search (seeking) for as judge?" → "… that I search (seeking) for as judge?". The Malayalam is present (അന്വേഷിക്കുന്നത്); "am to" is not printed.

### Rendering consistency

5. p. 1504 റസൂലേ: "‘O Messenger, how will …" → "‘O Rasul, how will …".
6. p. 1511 (2) റസൂലും: "What Allah and the Messenger show" → "What Allah and the Rasul show".
7. p. 1511 (2) റസൂലിന്റെയും: "of Allah and of the Messenger -nay" → "of Allah and of the Rasul -nay".
   റസൂൽ is "the Rasul" in Al-An'am part 04 ("the words of Allah and of the Rasul") and throughout An-Nisa' (53) and Al-Ma'idah (19), and "O Rasul (of Allah)" in their hadiths.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **Page markers**: confirmed, including 1506 at the v. 111 commentary (see above) and mid-sentence 1507, 1511, 1512.
2. **Heading** "### Section – 14 · Juz' – 8": right.
3. **v. 106 table ബഹുദൈവ വിശ്വാസങ്ങളെപറ്റി**: confirmed on the image. It may be a slip for വിശ്വാസികളെപറ്റി ("about believers in many gods"), but the printed words give a sense of their own ("about polytheistic beliefs") and do not reverse the meaning, so the literal rendering without TN is kept (open point 3).
4. **دَرَسۡتَ / panel «105» "‘You have studied and kept it’"**: the Malayalam പഠിച്ചുവെച്ചിരിക്കുന്നു has no object, but "kept" needs one in English. "it" is kept as the grammatical object, as the settled practice supplies a subject implied by the context; the table gloss "you have studied and kept" has none. Open point 2.
5. **Commentary Arabic**: confirmed (see above).
6. **Print quirks**: all confirmed and mirrored (see above). v. 115 table كَلِمَةُ / data كَلِمَتُ and v. 116 അധികമാളെയും / panel അധികമാളുകളെയും: both as printed.
7. **Slip ഗൂണകരമോ**: confirmed; "beneficial" without TN.
8. **Renderings**: (അങ്ങ്) see correction 3. "the Sahabis" for സ്വഹാബികൾ as Al-An'am part 07 and Al-Ma'idah parts 15–18 (older parts have "the Companions"; open point 4). "The noble one" for തിരുമേനി, "the noble Prophet ﷺ" for നബി തിരുമേനി ﷺ, as earlier parts. റസൂൽ now "Rasul" (corrections 5–7). "father"/"mother" for വാപ്പ/ഉമ്മ (no contrasting പിതാവ് here, unlike part 07's "dad"). ‘Qada'-Qadr’: the image prints ‘ക്വദ്വാ-ക്വദ്ർ’ with a hyphen, as a title; earlier parts have 'qada'qadr' for an unhyphenated ക്വദ്വാക്വദ്ർ in running text; kept (open point 5). "Suratul Hadid" (സൂറത്തുൽ ഹദീദ്, as 2 earlier uses), "Suratus Saffat", "Surah: Hijr" (സൂറഃ in full), "Su: Nahl" (സൂ:): as printed. "the deniers of the truth" (സത്യനിഷേധികൾ, as 21 earlier uses); "estimate" (മതിപ്പ്) and "conjecture" (ഊഹം); "embellished speech" (മോടിവാക്ക്) and "private instruction" (സ്വകാര്യബോധനം); രക്ഷിതാവ് "Lord", റബ്ബ് "Rabb": kept.
9. **Brackets** «105» "(It is also)" at the sentence start (കൂടിയാണത് closes the sentence in Malayalam; English needs the subject first), «113» "(It) is also", «108» "their (respective) action", «107» "(the responsibility) (or one who has been entrusted)": kept. «111»: correction 2.
10. **Restructured sentences** pp. 1502 (×2), 1508, 1509: all clauses kept; the order follows the author where English allows. Kept.
11. **Honorifics**: ﷺ 7, (r) 0, (a) 0; English matches.
12. **Passives**: only where no subject is printed (p. 1506 "if some special sign is shown to them", "even if a gate is opened for them"; p. 1507 "it has been explained in detail"; p. 1508 "devils of men was said"; p. 1511 "to be understood"). Kept.
13. **ലക്ഷ്യങ്ങളിലും DOUBT** (p. 1505): the standing DOUBT for ലക്ഷ്യം in commentary. Kept.

## Checked and left as they are

- p. 1504 "those ignorant people will not be able to bear it; it will become a cause …": the print has a comma; the semicolon only separates two full clauses. Left.
- p. 1510 "The words of Allah will all be fully true; His *[p. 1511]* commands …": the same, comma in print. Left.
- Panel «109» "they swear by Allah (firmly) and say": the bracket (ഉറപ്പിച്ച്) stands between ചെയ്ത് and പറയുന്നു; mirrored. Left.
- Panel «116» "speak by estimate" (മതിപ്പിട്ടു പറയുക): literal. Left.

## Open points for the reviewer

1. **Panel «112» (അങ്ങ്)**: "(just)" (adverbial, as Ali 'Imran v. 72) or "(Sir)" (respectful "you")? DOUBT in the file.
2. **Panel «105» "kept it"**: "it" is not printed but English needs an object for "kept"; please confirm.
3. **v. 106 table ബഹുദൈവ വിശ്വാസങ്ങളെപറ്റി** "about polytheistic beliefs": possibly a slip for വിശ്വാസികളെ ("believers"); rendered as printed without TN.
4. **സ്വഹാബികൾ**: "the Sahabis" (recent parts) or "the Companions" (most older parts)? One rendering may be wanted.
5. **‘Qada'-Qadr’** here (title, hyphen printed) against 'qada'qadr' in earlier parts.

2 DOUBT markers in this part (p. 1505 ലക്ഷ്യങ്ങൾ, standing; panel «112» (അങ്ങ്)). No TNs.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| മോടിവാക്ക് / കൃത്രിമവാക്ക് / തങ്കമൊഴി | zukhruf al-qawl | embellished speech / artificial speech / gilded words |
| സ്വകാര്യബോധനം | — | private instruction |
| മതിപ്പ് / മതിപ്പിടുക | kharasa | estimate / speak by estimate |
| ഊഹം | zann | conjecture |
| സ്വഹാബികൾ | — | the Sahabis (as Al-An'am part 07) |
| മനുഷ്യപിശാചുകൾ / ജിന്നു പിശാചുകൾ | — | devils of men / jinn devils |
| ക്വദ്വാ-ക്വദ്ർ | qada' wa qadr | ‘Qada'-Qadr’ (title) |
