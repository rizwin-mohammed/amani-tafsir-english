# Check: At-Tawbah part 09 (verses 61–72; end of Section 8 and Section 9)

Checked on 2026-12-28 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 1975–1987 are PDF pp. 80–92 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. Crops at 300–1200 dpi were used for: അവരിൽചിലർ in «67» (p. 1980); അവർ on p. 1981; ആക്രമിക്കുക and ചെയ്‌വാൻ in the v. 70 table (p. 1984); الْمُؤْتَفِكَات (p. 1984); بَعْضُهُمْ مِنْ بَعْضٍ, مِنْهُمْ اَوْلِيَاء بَعْض, يَأْمُرُونَ بِالْمُنْكَرِ, وَيَقْبِضُونَ أَيْدِيَهُمْ, يَأْمُرُونَ بِالْمَعْرُوفِ, وَيُقِيمُونَ الصَّلَاةَ, (نسوا الله) and (ويطيعون الله) (p. 1986); the 9:72 ellipsis, وَرِضْوَانٌ مِنَ اللَّهِ أَكْبَر and ذَلِكَ هُوَ الْفَوْزُ الْعَظِيمُ (p. 1987); هُوَ أُذُنٌ (p. 1976); and the ZWNJ spots (see Malayalam). The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 08 ends on p. 1975 with "… എല്ലാം യുക്തിപൂർവം പ്രവർത്തിക്കുന്ന അഗാധജ്ഞനാണ്." This part starts just below it with panel «61», with no [p. 1975] marker (part 08 has it). It ends on p. 1987 with "… മഹാഭാഗ്യവാന്മാരിൽ ഉൾപ്പെടുത്തി അനുഗ്രഹിക്കേണമേ! ആമീൻ.", above "വിഭാഗം - 10" and panel «73». Nothing in between is missing and nothing is added. 13 pages.
- **Groups.** [61] (pp. 1975–1976), [62–63] (pp. 1976–1977), [64] (p. 1978), [65–66] (pp. 1978–1980), then "വിഭാഗം - 9" on p. 1980, after the paragraph ending "… ചില രിവായത്തുകളിൽ വന്നിട്ടുണ്ട്." and before panel «67», as "### Section – 9", then [67] (pp. 1980–1981), [68–69] (pp. 1981–1983), [70] (pp. 1983–1984), [71–72] (pp. 1984–1987). The groups follow the panels.
- **Page markers.** 1976–1981, 1983, 1984, 1986, 1987. Pages 1982 and 1985 hold only panels and word tables, so they have no marker. 1976, 1977, 1978, 1979, 1981, 1983, 1984 and 1986 stand at the start of the commentaries of [61], [62–63], [64], [65–66], [67], [68–69], [70] and [71–72]. Each of those pages opens with a panel or table. 1980 stands inside "that it was play *[p. 1980]* and jest" (p. 1979 ends with കളിയും, p. 1980 opens with തമാശയും). 1987 stands before "As for the men and women who are true believers" (p. 1987 opens with സത്യവിശ്വാസികളായ പുരുഷന്മാർക്കും).
- **Footnotes.** None on these pages.
- **Malayalam.** Every `verses.json` `ml` (12 verses) and every `words.json` `ml` (195 entries) was compared with the images. They match. These are confirmed as printed: the unclosed ‘ in «64»; the square brackets in «61», «63», «65», «67», «68», «71» and «72»; അവരിൽചിലർ with no space («67», 300 dpi); "ആദിന്റെയും ഥമൂദിന്റെയും" with no comma («70»); the stray stop in ".ജാഗ്രത കാണിക്കുന്നു,ഭയപ്പെടുന്നു" (v. 64 table); "നല്ലതായ., വിശിഷ്ടങ്ങളായ" (v. 72 table); "അവയുടെഅടിയിലൂടെ" and "ചെയ്തേക്കും,വഴിയേ" with no space; "‘ജന്നാത്തു-അദ്‌നി‘ൽ" with its inverted closing quote. ZWNJ is kept in മത്‌സരിക്കുന്നപക്ഷം (v. 63 table), മദ്‌യൻകാരുടെയും («70»), മദ്‌യന്റെ (v. 70 table), ചെയ്‌വാൻ (v. 70 table) and അദ്‌നി («72»): the 300 dpi crops show a separated virama in each. Words broken at a line end are joined, as in earlier parts.
- **Word tables.** For each verse, the `ar` entries joined in order equal the verse in `data/quran-uthmani.json`, with the pause marks dropped (checked by script). Every pairing was checked against the gloss that follows it on the image.
- **Quran Arabic (byte-exact check).** A script (`ck-009-p09/quran.py` in the scratch folder) checked every bold Arabic segment and every `words.json` `ar` with plain `seg in text`, with no normalisation. All 12 bold Quran segments are byte-exact in their verses: هُوَ أُذُنٞ (9:61); إِنَّمَا كُنَّا نَخُوضُ وَنَلۡعَبُ (9:65); بَعۡضُهُم مِّنۢ بَعۡضٖ, يَأۡمُرُونَ بِٱلۡمُنكَرِ, وَيَقۡبِضُونَ أَيۡدِيَهُمۡ and نَسُواْ ٱللَّهَ (9:67); يَأۡمُرُونَ بِٱلۡمَعۡرُوفِ, وَيُقِيمُونَ ٱلصَّلَوٰةَ and وَيُطِيعُونَ ٱللَّهَ (9:71); وَعَدَ ٱللَّهُ ٱلۡمُؤۡمِنِينَ وَٱلۡمُؤۡمِنَٰتِ جَنَّـٰتٖ and ذَٰلِكَ هُوَ ٱلۡفَوۡزُ ٱلۡعَظِيمُ (9:72). The 9:71 wording in the p. 1986 TN is also byte-exact. All 195 `ar` are byte-exact in their verses. **معاذ الله** (p. 1976) is a bold formula with no translation, as settled practice says.
- **Bold or plain (translator's point 7).** The rule used is the one in settled-practice.md and the parts 05–08 checks. Hand-typed Quran words that equal the verse take the data-file form in bold. Unvowelled print with the verse's own letters counts as equal (Al-An'am parts 06 and 14: تبسل, ذلكم فسق). A vowelled print whose vowels differ from the verse is kept plain, as printed (part 08: الْمُؤَلَّفَة with no kasra; part 07: جُنُود). So:
  - (نسوا الله) and (ويطيعون الله) (p. 1986) are unvowelled, with the verse's letters. They stay bold in the data-file form.
  - الْمُؤْتَفِكَات (p. 1984) is vowelled but has no final kasra (600 dpi), while the verse has وَٱلۡمُؤۡتَفِكَٰتِ. It is now plain, as printed (correction 5).
  - وَرِضْوَانٌ مِنَ اللَّهِ أَكْبَر (p. 1987) is vowelled. The 1200 dpi crop shows a fatha over the ب and no vowel on the final ر, while the verse has أَكۡبَرُ. It is now plain, as printed (correction 7). Like part 08, no TN is added for a missing final vowel.
  - مِنْهُمْ اَوْلِيَاء بَعْض (p. 1986) stays plain, with its TN (see Open doubts).
  - The other segments are printed with the verse's vowels (crops) and stay bold.
- **Honorifics.** ﷺ 14: p. 1976 6, p. 1977 2, p. 1979 2, p. 1980 2, p. 1986 2. (r) 4: p. 1977 (Ibn al-Mundhir, Qatadah), p. 1987 (Abu Sa'id al-Khudri, Imam Malik). (a) 4: p. 1984 (Hud, Salih, Shu'aib, Lut). The English has the same counts. നബി തിരുമേനിﷺ (p. 1976) is "the noble Prophet ﷺ".

## Translator's points, decided

1. **Scope.** Confirmed: verses 61–72, 13 pages (see Boundaries).
2. **Groups and heading.** Confirmed (see Groups).
3. **Markers.** Confirmed. 1982 and 1985 hold only panels and tables. [p. 1980] is correctly placed between "play" and "and jest".
4. **v. 70 table ആക്രമിക്കുക.** Confirmed at 300 dpi: the print has ആക്രമിക്കുക ("attack"). The panel has അക്രമിക്കുക, and the Arabic لِيَظۡلِمَهُمۡ means "to wrong them". So this is an obvious one-letter slip. Settled practice is to render such a slip by sense with no TN, so the DOUBT is removed and the gloss is now "to wrong them" (correction 9). The `ml` keeps the printed form.
5. **TN p. 1981.** The 300 dpi crop confirms അവർ ("they") as the subject of "അവരുടെ നേരെ അവർ കാരുണ്യവും കനിവും കാണിക്കുവാൻ പോകുന്നില്ല". The English follows the print and the TN stays. Its wording was tightened (correction 4).
6. **TN p. 1986.** Confirmed at 600 dpi: the print is مِنْهُمْ اَوْلِيَاء بَعْض (kasra on م, sukun on ن, damma on ه, sukun on م; fatha on the first alif, sukun on و, kasra on ل, fatha on ي, then ا ء; fatha on ب, sukun on ع, no vowel on ض). The transcription in the text matches this. The TN is correct: the verse has بَعۡضُهُمۡ where the print has مِنْهُمْ. It is kept.
7. **Bold or plain.** Decided as above. Two segments are now plain.
8. **Print quirks in ml.** Confirmed and kept (see Malayalam).
9. **ZWNJ.** Confirmed (see Malayalam).
10. **p. 1977 താൻ as "you".** Kept. The Muslim is addressing the hypocrite ("താൻ കഴുതയെക്കാൾ മോശക്കാരനുമാകുന്നു"), and in that use താൻ is a second-person pronoun.
11. **Supplied subjects.** One active participle had been made passive. It is now active with its implied subject (correction 2). These are kept: "He speaks" (പറയുന്നത്), "What He said" (എന്നു പറഞ്ഞത്), "He points out" (ചൂണ്ടിക്കാട്ടുന്നു), "(He has promised)" in «72». The printed passives stay passive ("has been narrated").
12. **Renderings.** Kept, as earlier parts: ദുരാചാരം "evil custom" and സദാചാരം "good custom"; തോന്നിയവാസി "wayward" and തെമ്മാടി "rogue"; മൽസരിക്കുക "oppose"; ബന്ധുമിത്രം / ബന്ധുമിത്രാദികൾ "kin friends (and the like)"; പ്രതാപശാലി "Majestic"; അഗാധജ്ഞൻ "Profoundly Knowing"; യുക്തിമാൻ "Sagacious"; ‘ആയത്തു’ [ലക്ഷ്യം]കൾ "‘ayat’ [evidence]s"; റബ്ബേ "O Rabb"; റസൂൽ "Rasul"; സ്വഹാബികൾ "the Sahabis"; രിവായത്ത് "riwayah"; ഉദ്ധരിക്കുക "quote"; കപടൻമാർ "the hypocrites". രക്ഷാശിക്ഷകൾ "protection and punishments" is reviewer point 1.
13. **"and" only for -ഉം.** All glosses and panel renderings were checked. Two fixes were made: «70» "of the people of Ibrahim" now has its "and" (ഇബ്റാഹീമിന്റെ ജനതയുടെയും; correction 10), and «71» "And as for" loses an "And" that is not printed (-ആകട്ടെ; correction 11). In the tables, എന്നിട്ട് "and then" is as in earlier tables.
14. **Line-by-line ml check, esp. «69», «70», «72».** Done. All match (see Malayalam).
15. **Honorifics.** Confirmed: ﷺ 14, (r) 4, (a) 4.
16. **Quran segments, tables, معاذ الله.** Confirmed by script (see above).

## Corrections made (before → after)

1. p. 1976: "hypocrites- after explaining in the previous verse, as the occasion called for it- the channels of distribution of the obligatory charities" → "hypocrites- in the previous verse, as the occasion called for it- after explaining the channels of distribution of the obligatory charities". The printed dashes enclose only "കഴിഞ്ഞ വചനത്തിൽ സന്ദർഭവശാൽ". വിവരിച്ചശേഷം stands after the second dash.
2. p. 1977: "All the warnings given to the hypocrites" → "All the warnings that He gave to the hypocrites". The print has നൽകിയ, which is active with no subject printed. Allah is the implied subject.
3. p. 1980: "conquer the fortresses and bastions and all of Sham?" → "conquer the fortresses, and the bastions and so on, of Sham?". The print has ശാമിലെ കോട്ടകളും, കൊത്തളങ്ങളുമൊക്കെ: the fortresses and bastions *of* Sham, not "all of Sham".
4. p. 1981 TN: "the print has അവർ ("they") in this sentence, clear on a 300 dpi crop; …" → "the print has അവർ ("they") as the subject of this sentence; …". The sentence also has അവരുടെ, so the TN now names which അവർ it means.
5. p. 1984: "( **ٱلۡمُؤۡتَفِكَٰتِ** )" → "( الْمُؤْتَفِكَات )". Now plain, transcribed as printed (see Bold or plain).
6. p. 1987: "everlasting, too ... **وَعَدَ … جَنَّـٰتٖ**..." → "everlasting, too **وَعَدَ … جَنَّـٰتٖ**...". The image has only one ellipsis. It stands at the left end of the Arabic, which in a right-to-left run is the end of the quotation (as part 08, correction 3).
7. p. 1987: "( **وَرِضۡوَٰنٞ مِّنَ ٱللَّهِ أَكۡبَرُ** )" → "( وَرِضْوَانٌ مِنَ اللَّهِ أَكْبَر )". Now plain, transcribed as printed (see Bold or plain).
8. p. 1987 hadith: "‘Are you satisfied?’" → "‘Have you become satisfied?’" (തൃപ്തിപ്പെട്ടുവോ is past, and the settled rule is tenses as printed). "(favours) such as You have not given" → "(favours) to an extent that You have not given" (കൊടുത്തിട്ടില്ലാത്തത്ര, "as much as").
9. v. 70 table (لِيَظۡلِمَهُمۡ) `en`: "to do wrong to them, to attack them *[DOUBT: ആക്രമിക്കുക …]*" → "to do wrong to them, to wrong them" (point 4).
10. «70» `en`: "and of 'Ad and of Thamud, of the people of Ibrahim," → "and of 'Ad and of Thamud, and of the people of Ibrahim,".
11. «71» `en`: "And as for the true believers" → "As for the true believers".

## Open doubts

DOUBT: 0. TN: 2.

- p. 1981: അവർ printed where the sense suggests അവൻ (Allah). The English follows the print.
- p. 1986: مِنْهُمْ اَوْلِيَاء بَعْض, where 9:71 has بَعۡضُهُمۡ أَوۡلِيَآءُ بَعۡضٖ. Plain, as printed.

## Points for the reviewer

1. **രക്ഷാശിക്ഷകൾ "His protection and punishments"** (p. 1981). This is literal. "salvation and punishment" appears elsewhere on the site, and "His rewards and punishments" is the usual sense of the compound.
2. **v. 70 table ആക്രമിക്കുക** is rendered by sense as "to wrong them" (the panel's അക്രമിക്കുക and the Arabic). The `ml` keeps the printed ആ.
3. **Plain vs bold.** الْمُؤْتَفِكَات (p. 1984) and وَرِضْوَانٌ مِنَ اللَّهِ أَكْبَر (p. 1987) are now plain because their printed final vowels differ from the verse. The print sets them bold like the others. (نسوا الله) and (ويطيعون الله) are unvowelled and stay bold in the data-file form.
4. **"the Sahabis"** for സ്വഹാബികൾ (p. 1980). This is an open point from recent parts.

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| രക്ഷാശിക്ഷകൾ | — | protection and punishments (reviewer point 1) |
| ബന്ധുമിത്രാദികൾ | أَوۡلِيَآءُ | kin friends and the like |
| ദുരാചാരം / സദാചാരം | ٱلۡمُنكَر / ٱلۡمَعۡرُوف | evil custom / good custom |
