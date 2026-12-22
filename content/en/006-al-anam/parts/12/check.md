# Check: Al-An'am part 12 (verses 126–137)

Checked on 2026-12-21 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 115–126 (book pp. 1523–1534). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable apart from the Arabic). Hard spots were read on 300–400 dpi crops: p. 1532 بِجَعْمِهِمْ (ج with its dot below, not ز) and മുശ്‌രിക്കുകളിൽപെട്ട in panel «137» (separated virama); p. 1533 the v. 137 table gloss of قَتۡلَ (printed വിധിക്കുന്നതിനെ; see correction 8).
- **Verse numbering.** Panels «126»–«137» match `data/quran-uthmani.json` 6:126–137 one to one. No numbering TNs.
- **Boundaries.** Part 11 ends on p. 1523, line 2, with "… സൽക്കർമങ്ങൾ പ്രവർത്തിക്കുകയും ചെയ്യുക എന്നുസാരം)."; panel «126» follows directly. This part ends on p. 1534, line 3, with "… ആയത്തിന്റെ അന്ത്യഭാഗം ചെയ്യുന്നത്’." directly above panel «138». Nothing in between is missing.
- **End point.** `next-part.py` suggested PDF p. 125 (start 115 + 10). The v. 136 group ends at the foot of PDF p. 124, a whole page short of the end of p. 125; the v. 137 group ends three lines into PDF p. 126. The 137 ending is the nearer one, so the scope is right.
- Groups: *[Verses 126–127]* (panels, joint table, commentary p. 1523) | *[Verse 128]* (panel pp. 1523–1524, table and commentary p. 1524, commentary p. 1525) | *[Verse 129]* (panel, table, commentary p. 1525, end p. 1526) | "### Section – 16" (p. 1526, no introduction) | *[Verse 130]* (panel p. 1526, table pp. 1526–1527, commentary p. 1527) | *[Verse 131]* (panel p. 1527, table and commentary p. 1528) | *[Verses 132–134]* (panels p. 1528, tables pp. 1528–1529, one commentary p. 1529) | *[Verse 135]* (panel p. 1529, table and commentary p. 1530) | *[Verse 136]* (panel p. 1530, table and commentary p. 1531, commentary p. 1532) | *[Verse 137]* (panel pp. 1532–1533, table and commentary p. 1533, end p. 1534). Right.
- Files: `part.json`, `verses.json` (12 verses), `words.json` (150 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, apart from correction 8. Confirmed as printed: panel «126» ‘ആയത്ത്’ [ലക്ഷ്യം]കൾ; «127» സമാധാനത്തിന്റെ [ശാന്തി]യുടെ; «128» അധികരി(ച്ചു പിഴ)പ്പിച്ചിരിക്കുന്നു’; «130» പറയപെടും (single പ); «132» അവ(രവ)ർ (no hyphen) and പ്രവർത്തിച്ചത്മൂലം (the break falls at the line end after പ്രവർത്തിച്ചത്; no space can be seen, so the translator's joined form is kept; the table has പ്രവർത്തിച്ചതുമൂലം); «135» [നിലപാടനുസരിച്ചു]; «136» "-(അതെ)" with the dash never closed; «137» അവവരുടെ (അവ at a line end, വരുടെ on the next line: a repeated syllable) and നീ (അങ്ങു). Tables: v. 134 വരുന്നത്തന്നെ; v. 135 "(ഈ) ഭവനത്തിന്റെ വീടിന്റെ" with no comma (the English comma between the two glosses kept); v. 136 ഏർപെടുത്തി, അത്ചേരുന്നു; table end stops as printed (v. 128, 129, 134, 136 with a stop; the others without).
- **ZWNJ.** മുശ്‌രിക്കുകളിൽപെട്ട (panel «137») and മുശ്‌രിക്കുകളിൽ (its table) show a separated virama (300 dpi), so the ZWNJ is kept.
- **Word tables.** Each pairing was checked on the images. Every `ar` is a byte-exact substring of its verse, in verse order (`npm run check`: 1700 of 1700 Al-An'am entries match).
- `[p. N]` markers 1524–1534, none for 1523 (part 11 carries it). 1524, 1527, 1528, 1529, 1530, 1531, 1533 stand at the first commentary line (those pages open with panels or tables); 1532 at its first line. Mid-sentence: 1525 "into *[p. 1525]* confusion" (വിഭ്രാ / ന്തിയിലാക്കുമല്ലോ); 1526 "the Ansaris *[p. 1526]* are kin friends" (അൻസ്വാ / രികളും); 1534 "Therefore *[p. 1534]* thinking" (അതുകൊണ്ട് / അവർ ചെയ്യുന്നത്). Right.
- Honorifics counted on the images: ﷺ 1 (p. 1534); (r) 2 (Ibn Jarir p. 1525, Dahhak p. 1527); (a) 0. The p. 1525 "പല നബി വചനങ്ങളിൽ" has no ﷺ. The English has the same.
- **Quran Arabic** (checked by script): **صِرَٰطُ رَبِّكَ**, **دَارُ ٱلسَّلَٰمِ** (6:126–127); **خَٰلِدِينَ فِيهَآ إِلَّا مَا شَآءَ ٱللَّهُ** (6:128); **أَلَمۡ يَأۡتِكُمۡ رُسُلٞ مِّنكُمۡ** (6:130); **سَآءَ مَا يَحۡكُمُونَ** (6:136); **لِيُرۡدُوهُمۡ وَلِيَلۡبِسُواْ عَلَيۡهِمۡ دِينَهُمۡ** (6:137). All byte-exact data-form substrings; the printed forms differ only orthographically (no TN). Not Quran text, kept as printed: **ان شاء الله**, **رسل**, **شركاء**, and the misprint **بِجَعْمِهِمْ** (with a TN).
- **TNs (2), both confirmed and kept**: p. 1532 بِجَعْمِهِمْ printed with ج for ز (300 dpi crop); p. 1532 "സൂ: മാഇദഃ 106": the book's Al-Ma'idah 106 is site 5:103 (Al-Ma'idah part TNs: from the book's v. 26 on, the book is three ahead), and bahirah, sa'ibah, ham, wasilah are in 5:103. Worded as the Al-Ma'idah parts.
- **p. 1525 "(5:51)" (no TN).** The book's own Al-Ma'idah verse 51 is site 5:48 (the Al-Ma'idah parts: "the book's verse 51; in this site's numbering it is verse 48"), which is not about allies. The content cited, that the Jews and the Christians are allies of one another, is site 5:51 (the book's «54»: "the book's verse 54 is verse 51 in this site's numbering"). So the printed reference already leads the site's reader to the right verse; a TN would only point out that the author here did not use his own book's numbering. I agree with the translator: no TN (point for the reviewer 2).
- **Punctuation as printed** (confirmed, mirrored without TN): panel «136» dash before (അതെ) never closed; p. 1530 "… രണ്ടു പ്രകാരത്തിൽ വ്യാഖ്യാനിക്കപ്പെടാവുന്നതാണ്;" ending in a semicolon; p. 1532 ‘ബഹീറത്ത് … opened and never closed; p. 1534 "… ചെയ്യുന്നത്’." closed but never opened; p. 1525 "നരകമാണ്…." (four dots). p. 1533 "ദയയോ തോന്നാത്ത": the text layer has a dash after ദയയോ; the image has none, and the English has none.
- **Slips rendered by sense, no TN** (confirmed): «137» അവവരുടെ "their"; p. 1525 and p. 1527 എനി (ഇനി) "now", "any more"; p. 1527 അഭീമുഖീകരിച്ചു (അഭിമുഖീകരിച്ചു) "facing"; p. 1527 വ്യാഖ്യനക്കുറിപ്പിൽ (വ്യാഖ്യാനക്കുറിപ്പിൽ) "explanatory note"; v. 137 table വിധിക്കുന്നതിനെ (വധിക്കുന്നതിനെ) "the slaying" (correction 8).
- **Subjects supplied**: p. 1523 "it was said, ‘We explain …’" (the quoted വിവരിക്കുന്നു has no subject; Allah's own "We", as the panel); p. 1525 "More details we will explain" (വിവരിക്കാം, the author); p. 1532 "We have stated … in Su: Ma'idah 106" (പ്രസ്താവിച്ചുവല്ലോ, the author); p. 1533 "that it speaks" (പറയുന്നത്, the verse); p. 1534 "you need only ignore them" (the Prophet ﷺ, named in the next sentence). Panel «130» "(it will be said to them)" stays passive (പറയപെടും). Kept; p. 1526 see correction 4.
- `part.json` verses "126-137", pages "1523-1534", PDF pages "115-126": correct. `status` set to "checked", `checked_on` 2026-12-21.

## Corrections made (before → after)

### Tense

1. Panel «128»: "and we have also reached the term that You had fixed for us" → "and we reached the term that You had fixed for us". The print is simple past (പ്രാപിക്കുകയും ചെയ്തു), and -ഉം … ചെയ്തു is rendered "and …" elsewhere in this part (panels «130», «133»).
2. v. 130 table شَهِدۡنَا: "we have borne witness" → "we bore witness" (ഞങ്ങൾ സാക്ഷ്യം വഹിച്ചു; the panel's perfect വഹിച്ചിരിക്കുന്നു keeps "have borne").

### Wording

3. v. 128 table مَثۡوَىٰكُمۡ: "is your dwelling(-place of residence)" → "is your dwelling-place (place of residence)". The bracket in പാർപ്പിട(വാസസ്ഥല)മാണ് gives വാസസ്ഥലം as an alternative to പാർപ്പിടം ("dwelling-place", as the panel); the old English read as one compound.

### Subject / unprinted words

4. p. 1526: "it was stated in the previous verse too that they too are kin friends" → "He stated in the previous verse too …". പ്രസ്താവിച്ചു is active, and its subject is Allah, named in the sentence before ("such things Allah has stated").
5. p. 1532: "To Allah's (share) not so much attention will be paid." → "About Allah's, not that much attention will fall." The print has no "(share)" (അല്ലാഹുവിന്റെതിനെപറ്റി അത്രയൊന്നും ശ്രദ്ധ പതിക്കുകയില്ല; "Allah's" stands alone, as "the gods'" does in the next sentences).
6. p. 1532: "offering acts of worship (to them)" → "offering acts of worship" (no "(to them)" printed: ആരാധനകളർപ്പിക്കുക).
7. p. 1533: "that it was said that they -those partners- (did so) in order to make them fall into ruin, and to make their religion unrecognizable to them" → "that it was said, in order that they -those partners- may make them fall into ruin, and make their religion unrecognizable to them". "(did so)" is not printed; the print reports the purpose clause itself (അവർ -ആ പങ്കാളികൾ- അവരെ നാശത്തിൽ പതിപ്പിക്കുവാനും, … തിരിച്ചറിയാതാക്കുവാനും (…) എന്ന് പറഞ്ഞത്), worded as the panel.

### Malayalam as printed

8. v. 137 table قَتۡلَ: `ml` "കൊലയെ, വധിക്കുന്നതിനെ" → "കൊലയെ, വിധിക്കുന്നതിനെ". A 400 dpi crop shows വിധി at the line end. It is a slip for വധിക്കുന്നതിനെ (the first gloss കൊലയെ and قَتۡلَ show the sense), so the English "the killing, the slaying" stays and no TN is added, as the settled practice says for slips that do not reverse the meaning.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics or silently corrected misprints were found apart from the above.

## Points the translator asked about

1. End point: 137 confirmed (above).
2. p. 1525 "(5:51)": no TN (above; reviewer point 2).
3. DOUBT «137» (അങ്ങു): kept, worded as part 10's «112». The author uses അങ്ങു adverbially, unbracketed, on p. 1529 ("അതങ്ങു വിട്ടേക്കുക", "just give that up"), which supports the main reading "(just)"; the bracket placed straight after നീ still allows the honorific "you (Sir)". It stays open for the reviewer.
4. TNs p. 1532: both warranted (above).
5. Panel «128» "you have increased (by leading astray) (people) from among mankind": kept. It reads both forms of the infixed bracket, അധികരിപ്പിച്ചിരിക്കുന്നു "have increased" and അധികരിച്ചു പിഴപ്പിച്ചിരിക്കുന്നു "have led astray in great numbers", like part 11's "(in slaughtering it)". «132» പ്രവർത്തിച്ചത്മൂലം kept joined; അവ(രവ)ർ "they (respectively)" kept. «135» "Surely, the matter;" kept literal (നിശ്ചയമായും കാര്യം; the table glosses إِنَّهُۥ "surely it (the matter)").
6. Slips: confirmed (above), plus correction 8.
7. Print quirks: confirmed (above).
8. Subjects supplied: confirmed (above), plus correction 4. «130» passive is right.
9. Quran Arabic: confirmed (above).
10. Renderings: കാരുണ്യശാലി "full of mercy" (panel «133», v. 133 table) and കാരുണ്യശീലൻ "merciful in disposition" (p. 1529): new, used consistently; ധന്യൻ "Self-Sufficient" with (പരാശ്രയമില്ലാത്ത) "(without dependence on others)", as Al-Baqarah 46 and Ali 'Imran 10; "Surah: Hud" for സൂറ: ഹൂദ് (the word written out, with a colon, as Al-An'am part 05's "Surah: Hud"), "Su: Ma'idah" for the abbreviated സൂ:; "Suratus Saffat" (as 2 earlier uses); "Rasul(s)" for റസൂൽ / റസൂലുകൾ; "the Prophet ﷺ" for നബി ﷺ; അഗാധജ്ഞൻ "Profoundly Knowing", യുക്തിമാൻ "Sagacious", സർവ്വജ്ഞൻ "All-Knowing"; "manager of affairs" (കൈകാര്യകർത്താവ്, settled), "manager" (കൈകാര്യക്കാരൻ, table); "kin friends" (ബന്ധുമിത്രങ്ങൾ); "licentiousness" / "licentious practices" (തോന്നിയവാസം); "evil customs" (ദുരാചാരം); "babble" (ജൽപനം); "those to whom vows are made" (നേർച്ചക്കാർ); "the priestly class". Kept.
11. Tenses: «127» right (ഉണ്ടായിരിക്കും "there will be", ആകുന്നു "is", പ്രവർത്തിച്ചുകൊണ്ടിരുന്നത് "had been doing"); «128» see correction 1.
12. Page markers and honorifics: confirmed (above).

## Checked and left as they are

- p. 1532 "Even if they faced conditions of compulsion such as famine, they would not take and use anything except from Allah's share; from the gods' share -…- they would not." The print is one clause (… നിന്നല്ലാതെ, ദൈവങ്ങളുടെ ഓഹരിയിൽ നിന്ന് -…- അവർ എടുത്തു പറ്റുമായിരുന്നില്ല); the English splits it and repeats "they would not", but the meaning is the same. Left.
- p. 1525 "keep yielding to their evil counsels and wishes too" (വഴങ്ങിക്കൊണ്ടിരിക്കുകയും ചെയ്യുന്നു). Left.
- v. 126, 127, 129 tables: "they will reflect intently", "they do" for -ും forms and "because of what they have been" for അവരായിരുന്നത് നിമിത്തം, as parts 08 and 11. Left.

## Open points for the reviewer

1. Panel «137» (അങ്ങു): "(just)" or "(Sir)" (DOUBT; see above).
2. p. 1525 "(5:51)": the author's reference matches this site's 5:51 but not his own book's Al-Ma'idah numbering (where it is «54»); left without a TN because the reference already leads to the right verse. Please confirm.
3. Panel «128» "you have increased (by leading astray) (people)" for അധികരി(ച്ചു പിഴ)പ്പിച്ചിരിക്കുന്നു: please confirm the form (same question as part 11's point 1).
4. Panel «135» "Surely, the matter; the wrongdoers will not succeed" (literal for നിശ്ചയമായും കാര്യം;): "the fact is" would be freer.
5. ‘Mahshar’ (p. 1524) and ‘barakah’ (p. 1531) kept as the transliterated words in the author's quote marks.

1 DOUBT marker. 2 TNs (listed above).

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| കാരുണ്യശാലി | dhu al-rahmah | full of mercy |
| കാരുണ്യശീലൻ | — | merciful in disposition |
| ഉറ്റാലോചിക്കുക | yadhdhakkarun | reflect intently |
| നിത്യവാസികൾ / സ്ഥിരവാസികൾ | khalidin | permanent dwellers / permanent residents |
| ജൽപനം | za'm | babble |
| നേർച്ചക്കാർ | — | those to whom vows are made |
