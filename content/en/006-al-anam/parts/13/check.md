# Check: Al-An'am part 13 (verses 138–144)

Checked on 2026-12-21 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 126–135 (book pp. 1534–1543). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable apart from the Arabic). Hard spots were read on 300–600 dpi crops: p. 1535 നഷ്ടപ്പെട്ടു (panel «140» and its table) and വിഡ്‌ഢിത്തമായി (v. 140 table).
- **Verse numbering.** Panels «138»–«144» match `data/quran-uthmani.json` 6:138–144 one to one. No numbering TNs.
- **Boundaries.** Part 12 ends on p. 1534, line 3, with "… ആയത്തിന്റെ അന്ത്യഭാഗം ചെയ്യുന്നത്’."; panel «138» follows directly. This part ends on p. 1543 with "… തയ്യാറാകാത്ത കാലത്തോളം അവർക്ക് രക്ഷയില്ലതന്നെ." directly above "വിഭാഗം - 18" and panel «145». Nothing in between is missing.
- Groups: *[Verses 138–140]* (panels pp. 1534–1535, tables 138 p. 1534, 139–140 p. 1535, commentary pp. 1535–1536) | "### Section – 17" (p. 1537, no introduction) | *[Verses 141–142]* (panel and table 141 p. 1537, panel and table 142 p. 1538, commentary pp. 1538–1541) | *[Verses 143–144]* (panels pp. 1541–1542, joint table and commentary p. 1542, commentary p. 1543). Right.
- Files: `part.json`, `verses.json` (7 verses), `words.json` (130 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Confirmed as printed: panel «138» the dash after ഭക്ഷിച്ചുകൂടാ never closed, and അവർക്ക്(വഴിയെ) with no space; «139» the closing ’ after നിഷിദ്ധമാക്കപ്പെട്ടതുമാകുന്നു with no opening quote, and അതുചത്തതായിരുന്നാൽ joined; «143» "അതല്ല -രണ്ടു" (space before the dash), "അതല്ല-(ആ)" and "അറിയിക്കുവിൻ-"; «144» "അതല്ല-രണ്ടു", "അതല്ല-(ആ)"; tables: 141 table ends with a stop, the 143–144 joint table ends "അക്രമികളായ.", the others have no end stop.
- **Text-layer dashes.** The text layer has "(-വഴിയെ)" (panel «138»), "നിഷിദ്ധ(-നിരോധിക്ക)-പ്പെട്ടിരിക്കുന്നു" (v. 138 table), "(-ഹാജരു-ണ്ടായി)-" (panel «144») and "(എന്നാൽ--- എന്നിരിക്കെ)" (v. 144 table). The images show അവർക്ക്(വഴിയെ), നിഷിദ്ധ(നിരോധിക്ക)പ്പെട്ടിരിക്കുന്നു, സാക്ഷികളായി(ഹാജരുണ്ടായി)രുന്നുവോ and (എന്നാൽ-എന്നിരിക്കെ) with one dash. The files follow the images.
- **ZWNJ.** The 300 and 600 dpi crops of നഷ്ടപ്പെട്ടു show the ഷ്ട form that every earlier part writes without ZWNJ (ദൃഷ്ടാന്തം, സൃഷ്ടി…; no ZWNJ for ഷ്ട anywhere in the repo), so നഷ്ടപ്പെട്ടുപോയിരിക്കുന്നു, നഷ്ടപ്പെട്ടിട്ടുണ്ട്, ഇഷ്ടപ്പെടുക and the സ്ത/സ്പ forms stay without ZWNJ. വിഡ്‌ഢിത്തമായി (v. 140 table) shows a clear separate chandrakkala on ഡ at 400 dpi, so the ZWNJ is kept there (the only one in the part). Earlier parts write വിഡ്ഢി- without ZWNJ (Al-Baqarah 11, 20, 50; An-Nisa' 05; Al-An'am 03, 05): point for the reviewer 4.
- **Word tables.** Each pairing was checked on the images. Every `ar` is a byte-exact substring of its verse, in verse order (`npm run check`: 1830 of 1830 Al-An'am entries match).
- `[p. N]` markers 1535, 1536, 1538–1543; none for 1534 (part 12 carries it) and none for 1537 (heading, panel and table only). 1535, 1538 and 1542 stand at the first commentary line (those pages open with panels or tables); 1536 at its first line. Mid-word: 1539 "the date palm *[p. 1539]*" (ഈത്തപ്പന / യിലെ); 1541 "when He spoke *[p. 1541]* about the cattle" (പറ / ഞ്ഞപ്പോൾ); 1543 "among them *[p. 1543]*" (അവ / യിൽ). 1540: p. 1539 ends "… ഒരവകാശം കൊടുത്തു തീർക്കേണ്ടുന്ന കടമയുണ്ട്" and p. 1540 begins "എന്നാണ് അതിൽ നിന്ന് വ്യക്തമാകുന്നത്."; the English "That, … there is a duty to give in full … a right to the poor and the needy *[p. 1540]* is what becomes clear from it." puts exactly "is what becomes clear from it" on p. 1540. Right.
- Honorifics counted on the images: ﷺ 0; (r) 4 (Bukhari and Ibn 'Abbas p. 1536; after Sa'id ibn Jubair and after Dahhak p. 1540); (a) 0. The English has the same.
- **Quran Arabic** (checked by script): **قَدۡ خَسِرَ ٱلَّذِينَ قَتَلُوٓاْ** (6:140, the printed الخ kept outside the bold); **كُلُواْ مِن ثَمَرِهِۦٓ إِذَآ أَثۡمَرَ**, **وَءَاتُواْ حَقَّهُۥ يَوۡمَ حَصَادِهِۦ**, **وَلَا تُسۡرِفُوٓاْ**, **إِنَّهُۥ لَا يُحِبُّ ٱلۡمُسۡرِفِينَ** (6:141); **كُلُواْ مِمَّا رَزَقَكُمُ ٱللَّهُ** (twice), **وَلَا تَتَّبِعُواْ خُطُوَٰتِ ٱلشَّيۡطَٰنِ إِنَّهُۥ لَكُمۡ عَدُوّٞ مُّبِينٞ** (6:142). All byte-exact data-form substrings; the printed forms differ only orthographically (no TN). Single words discussed as words, kept unvowelled as printed: **فرش**, **حمولة**, **انعام** (twice).
- **References.** "Suratun Nisa' 8" (p. 1540) = site 4:8 (relatives, orphans and the poor present at the division): right, no TN. "Suratul Qalam" (68:17–33): the story is there; no verse number printed.
- **Print quirks mirrored without TN** (confirmed): «138» unclosed dash and "them(in due course)"; «139» closing quote with no opening; «143»/«144» dash spacing; p. 1536 "-if it has life -" (space before the closing dash); p. 1541 "(Allah knows)" with no stop; p. 1543 "reproach; and ridicule" (semicolon printed).
- **Slips rendered by sense, no TN** (confirmed on the images): p. 1536 വിഗ്രങ്ങൾക്കുള്ളതാകകൊണ്ട് (വിഗ്രഹങ്ങൾക്കുള്ളതാകകൊണ്ട്) "belong to the idols"; p. 1539 നിഘണ്ടുകളിലും (നിഘണ്ടുക്കളിലും) "in the dictionaries"; p. 1540 പാടില്ലത്തതാകുന്നു (പാടില്ലാത്തതാകുന്നു) "must not". None changes the meaning.
- **p. 1540 Qalam story.** "ഒരു തോട്ടക്കാരൻ" (a gardener, singular) is followed by തങ്ങളുടെ തോട്ടത്തിൽ, അവർ തോട്ടത്തിൽ ചെന്നപ്പോഴേക്കും, അവരുടെ തോട്ടം (plural). The English mirrors this ("a gardener … their garden … they went … their garden"). Kept without TN: തങ്ങൾ/അവർ can be read as the gardener with his people, and nothing is reversed.
- `part.json` verses "138-144", pages "1534-1543", PDF pages "126-135": correct. `status` set to "checked", `checked_on` 2026-12-21.

## Corrections made (before → after)

### Subject, voice and person

1. Panel «138»: "according to their babble, they may not be eaten except by those whom we will-" → "according to their babble, none may eat them except those whom we will-". ഭക്ഷിച്ചുകൂടാ is active, with അവ as its object (the table: "will not eat them, may not eat them"); the subject is "(anyone) other than those whom we will".
2. p. 1536 (1): "with their public use being barred, and fixing that it may not be eaten except by certain people whom they will" → "with public use being barred, and fixing that none may eat it except certain people whom they will". No "their" is printed (പൊതു ഉപയോഗം), and ചില ആളുകൾക്കല്ലാതെ ഭക്ഷിക്കുവാൻ പാടില്ല is active, as in correction 1.
3. Panel «141»: "and on the day it is reaped and (the yield) taken" → "and on the day you reap it and take (the yield)". അത് കൊയ്ത് (വിളവ്) എടുക്കുന്ന ദിവസം is active; the subject is the "you" addressed throughout the verse.
4. p. 1539: the quoted rendering "(On the day it is harvested, you give in full its due)" → "(On the day you harvest it, you give in full its due)" (അതുകൊയ്തെടുക്കുന്ന ദിവസം, active, as correction 3).
5. p. 1539: "What makes a spread by its hair being taken, small kinds of animals’" → "That whose hair one takes to make a spread, small kinds of animals’". രോമമെടുത്തു വിരിപ്പുണ്ടാക്കുന്നത് is the animal from which a spread is made by taking its hair; the old English made the animal the one that makes the spread.
6. p. 1543: "What else have they to say, other than that, seeing their forefathers doing so, they too imitated?!" → "… seeing our forefathers doing so, we too imitated?!". The print gives their words in the first person (ഞങ്ങളുടെ പൂർവ്വികന്മാർ … ഞങ്ങളും അനുകരിച്ചു).
7. p. 1543: "Allah is not silencing them by asking questions full of reproach; and ridicule: Allah is challenging them that, …" → "Not silencing them by asking questions full of reproach; and ridicule, Allah is challenging them that, …". The print names Allah once, as the subject of both (… ഉത്തരം മുട്ടിക്കുകയല്ല, … എന്ന് അവരെ അല്ലാഹു വെല്ലുവിളിക്കുകയാണ്); the semicolon is printed.

### Tense

8. Panel «140»: "they were not ones who had attained the right path" → "they were not ones who attained the right path" (പ്രാപിച്ചവരായിരുന്നതുമില്ല; no pluperfect printed; the table has "ones who attained").
9. Panel «144»: "what the wombs of (those) two females have enclosed" → "what the wombs of (those) two females enclosed". «144» prints ഉൾപെടുത്തിയതിനെ (simple past), unlike «143» ഉൾപെടുത്തിയിട്ടുള്ളതിനെ ("have enclosed", kept).

### Wording

10. Panel «141»: "gardens raised up (spread) on trellises, and gardens not raised up (spread) on trellises" → "gardens raised up (spread) on trellises and not raised up (spread) on trellises". The print has തോട്ടങ്ങളെ once (… ഉയർത്തപ്പെട്ടതും, … ഉയർത്തപ്പെടാത്തതുമായ തോട്ടങ്ങളെയും); the second "gardens" was unprinted.
11. p. 1536 (4): "evil customs that they themselves have fabricated and made up and keep attributing to Allah" → "… and keep foisting in the name of Allah" (അല്ലാഹുവിന്റെ പേരിൽ വെച്ചുകെട്ടി വരുന്ന; the next paragraph renders the same verb "foisted in the name of Allah").
12. p. 1538: "That one must make use of them, giving in full at its time the right in them that ought to be given to the poor, without misusing, or misspending, all the rest" → "That, giving in full at its time the right in them that ought to be given to the poor, one must make use of all the rest without misusing, or misspending". ബാക്കിയെല്ലാം is the object of പ്രയോജനപ്പെടുത്തേണ്ടതാണ്; the old order made it the object of "misspending".
13. p. 1539: the quoted rendering "(When it yields fruit, you eat of its fruit)" → "(When it yields fruit, you eat its fruit)". Here the author writes അതിന്റെ ഫലം നിങ്ങൾ തിന്നുകൊള്ളുവിൻ, not the panel's ഫലത്തിൽ നിന്നും.
14. p. 1540: "this obligation has become abrogated" → "this obligation has become annulled" (ദുർബ്ബലപ്പെട്ടുപോയിരിക്കുന്നു; earlier parts' new-term tables give ദുർബ്ബലപ്പെടുക "become annulled").

### Word tables (grammar with the separate اللَّهُ entry)

15. v. 140 مَا رَزَقَهُمُ: "what has given them" → "what … has given them".
16. v. 142 مِمَّا رَزَقَكُمُ: "of what has given you" → "of what … has given you".
17. v. 144 إِذۡ وَصَّىٰكُمُ: "when gave you wasiyyah (commanded)" → "when … gave you wasiyyah (commanded)".
    The Malayalam glosses (അവർക്ക് നൽകിയതിനെ, …) leave the subject to the next entry, اللَّهُ "Allah". Without a mark, the English read as "the thing that gave them". The ellipsis is An-Nisa' part 09's form for the same case (مِمَّا رَزَقَهُمُ "from what … has given them") and adds no word. Al-Ma'idah part 14 has "from what has given you" without it: point for the reviewer 3.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics or silently corrected misprints were found apart from the above.

## Points the brief asked about

1. Page markers: confirmed (above).
2. ZWNJ: confirmed (above).
3. Text-layer dashes dropped in favour of the image: confirmed (above).
4. Print quirks mirrored: confirmed (above).
5. Slips by sense: confirmed (above).
6. Qalam story singular/plural: kept (above).
7. Commentary Arabic, unvowelled words, An-Nisa' 8, Suratul Qalam: confirmed (above).
8. (ആ) in «143»/«144»: "(those) two females" kept. (ആ) modifies രണ്ടു പെണ്ണ് "two females", a plural in English, so the settled "(that)" would be ungrammatical here; "(those)" is the plural of the same demonstrative. Settled "(that)" still holds for a singular noun.
9. Renderings: "the right path" (സന്മാർഗം) / "the right way" (നേർമാർഗം) kept apart, as in earlier Al-An'am parts (26 and 5 uses); "the temple pujaris" (ക്ഷേത്രപൂജാരികൾ); "discrimination" for പന്തി വിരോധം (literally "prohibition at the dining row", i.e. discrimination in partaking; acceptable, reviewer point 5); ‘zait oil’ (സൈത്തെണ്ണ, in the author's quote marks); ‘farsh’ (ഫർശ്); "has become annulled" (correction 14); "sheep, cattle and camels" for ആടുമാടൊട്ടകങ്ങൾ (Al-Ma'idah part 01 has "goats, cows and camels"; ആട് covers sheep and goats, the author naming both in the next sentence; reviewer point 6); "sheep" ചെമ്മരിയാട് / "goat(s)" കോലാട്; "fat-tailed sheep" for (നെയ്യാടിൽ). Kept.
10. Wording p. 1543: corrections 6–7. «138» "them(in due course)": the print has no space, mirrored; bracket after "them" as printed. «141»: correction 10.
11. Tenses: «138» "They say" (പറയുകയാണ്), "will give … recompense" (നൽകുന്നതാണ്), "keep fabricating" (കെട്ടിച്ചമച്ചു കൊണ്ടിരിക്കുന്നതിന്): right. «139» "They said" (പറഞ്ഞു), "will also be partners" (… ആയിരിക്കും): right. «140» "have come to loss" (നഷ്ടപ്പെട്ടുപോയിരിക്കുന്നു), "went astray" (വഴിപിഴച്ചുപോയി): right; correction 8.
12. Supplied subjects: p. 1536 "they have foisted" (the mushriks, the subject of the paragraph); p. 1541 "He specially reminded" (Allah, the subject of the preceding sentences); p. 1543 "you do it" (the "you" of the preceding sentence): kept. Tables: corrections 15–17.
13. Honorifics: ﷺ 0, (r) 4, (a) 0, confirmed.

## Open points for the reviewer

1. No DOUBT markers and no TNs in this part.
2. Panel «143»/«144» "(those) two females" for (ആ) രണ്ടു പെണ്ണ്: grammar requires the plural; please confirm.
3. Word tables "what … has given them" (ellipsis for the subject given in the next entry, اللَّهُ): Al-Ma'idah part 14 writes "from what has given you" without it. One form should be chosen for all surahs.
4. ZWNJ: വിഡ്‌ഢിത്തമായി keeps it here (separate chandrakkala on the image), while six earlier entries write വിഡ്ഢി- without it.
5. "discrimination" for പന്തി വിരോധം (p. 1536).
6. ആടുമാടൊട്ടകങ്ങൾ: "sheep, cattle and camels" here and in Al-An'am; Al-Ma'idah part 01's table has "goats, cows and camels".
7. Panel «140» വിവരവുമില്ലാതെ "without any knowledge", while the table glosses (വിവരവും) as "(information)"; kept as the translator had it.

0 DOUBT markers. 0 TNs.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ഫർശ് | farsh | ‘farsh’ (small kinds of animals) |
| (ഭാരം) ചുമക്കുന്നവ | hamulah | ones that carry (loads) |
| ക്ഷേത്രപൂജാരികൾ | — | the temple pujaris |
| പന്തി വിരോധം | — | discrimination |
| സൈത്തെണ്ണ | zait | ‘zait oil’ |
| ചെമ്മരിയാട് / കോലാട് / നെയ്യാട് | da'n / ma'z | sheep / goats / fat-tailed sheep |
| ദുർബ്ബലപ്പെടുക | — | become annulled (as earlier parts) |
