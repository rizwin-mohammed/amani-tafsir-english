# Check: Al-A'raf part 06 (verses 54–64)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 52–63 (book pp. 1631–1642). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer.
- **Boundaries.** Part 05 ends at the foot of p. 1630. P. 1631 opens with വിഭാഗം - 7 and panel «54», so nothing is missing at the start. This part ends on p. 1642 with "… ഹൃദയങ്ങളുടെ ഉൾക്കാഴ്ച നശിച്ചിരുന്നുവെന്നാണ് ഉദ്ദേശ്യം." and the 22:46 quotation "(فَإِنَّهَا … ٱلصُّدُورِ - الحج )". വിഭാഗം - 9 and panel «65» follow on the same page.
- **Scope (brief point 1).** Stopping at v. 59 would have ended the part on p. 1640 (10 pages). Stopping at v. 64 ends it at the end of Section 8 (12 pages). Both are whole groups, and the brief allows a longer part, so ending at v. 64 is acceptable. The next part starts cleanly with Section 9.
- **Groups (brief point 2).** The groups are *[Verse 54]*, *[Verses 55–56]*, *[Verse 57]*, *[Verse 58]*, Section 8 heading and its introductory paragraph, *[Verse 59]* and *[Verses 60–64]*. Panels «60»–«63» (p. 1640) and their table (p. 1641) have no commentary of their own. The book goes straight on to panel «64» and its table (p. 1641), and the only commentary is the short p. 1642 paragraph after them. This is the same pattern as part 05's *[Verses 52–53]*, so *[Verses 60–64]* is right.
- Files: `part.json`, `verses.json` (11 verses), `words.json`, `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There is one footnote, on p. 1639.
- **Verse numbering.** Panels «54»–«64» match `data/quran-uthmani.json` 7:54–64. No numbering TNs are needed.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. The following are kept as printed (brief point 11): മെച്ചപെട്ട (single പ, v. 58 table; the panel has മെച്ചപ്പെട്ട), ആജ്ഞപ്രകാരം (v. 54 table), നക്ഷത്രങ്ങളേയും (panel «54»; the table has നക്ഷത്രങ്ങളെയും), "(തന്നെ)ഇല്ല" with no space (panel «61»), and അവനത്രെ (panel and table «57»). ചെയ്‌വാൻ (panel and table «63») keeps its ZWNJ because the image shows a separated virama. The slip അറിഞ്ഞിരിക്കുയില്ല (p. 1636, commentary only) is rendered by sense ("will have known") without a TN.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. Every `ar` is a substring of its verse (`npm run check`).
- **Quran Arabic (brief point 16).** All quotations are byte-exact substrings of the data file, with pause marks dropped: 42:11 (twice, once short and once to ٱلۡبَصِيرُ), 112:4, ٱسۡتَوَىٰ عَلَى ٱلۡعَرۡشِ ×3 (7:54 / 10:3), يُدَبِّرُ ٱلۡأَمۡرَ (10:3), 7:55 ×2, 19:3 and 22:46. The non-Quran Arabic was transcribed from the image: عَرش, الاستواء معلوم والكيفية مجهولة, ربوبية, الوهية, الخوف و الرجاء, انزل، اخرج, انزلنا، اخرجنا, شيخ الانبياء and **الله اعلم** ×2 (bold and untranslated, as settled).
- **Unglossed Arabic (brief point 9).** The 22:46 quotation on p. 1642 has no Malayalam rendering and its reference is "- الحج" with no verse number. It is kept as printed, with no translation and no added number. الاستواء معلوم والكيفية مجهولة follows its own Malayalam rendering (‘സിംഹാസനാരോഹണമെന്നത് … അജ്ഞാതമാകുന്നു.’), so no further English is needed.
- **Page markers (brief point 3).** No marker is given for p. 1631 (heading, panel and table only) or p. 1641 (panels and tables only). This follows settled practice: one marker per page, none for a page holding only panels and tables (as part 03 left out [p. 1604] and part 04 left out [p. 1615]). The 1632, 1633, 1635, 1637, 1638 and 1642 markers are at the first commentary line of the page. Split-word markers were confirmed on the images:
  - 1634: "…great attributes of Allah, *[p. 1634]* is that path" (the page breaks inside എന്നു|ള്ളതാണ്).
  - 1636: the marker sits at the end of the sentence, "sincere and devout *[p. 1636]*." (the page breaks inside ലക്ഷണമാ|കുന്നു).
  - 1639: "when rain *[p. 1639]* and other facilities" (മഴയും | മറ്റു സൗകര്യങ്ങളും).
  - 1640: "deceased *[p. 1640]* great souls" (മരണപ്പെട്ട | മഹാത്മാക്കളുടെ).
- **Honorifics (brief point 16).** Counted on the images: ﷺ 2 (p. 1635); (r) 8 (Ibn Kathir and Raghib, p. 1632; Ishaq and Ibn Kathir, p. 1633; Nu'aym ibn Hammad, p. 1634; Abu Musa, p. 1635; Hasan Basri and Ibn Jarir, p. 1636); (a) 3 (Zakariyya, Adam, Nuh). The English has the same. അബൂമുസൽ അശ്അരീ is rendered "Abu Musa al-Ash'ari (r)" (brief point 12). That is the name the book means; the -ൽ is the Malayalam joining of the article.
- **Mirrored print quirks, no TN (brief point 10).** All confirmed on the images:
  - ‘അർശ് is opened and never closed (p. 1632).
  - Ibn Kathir's quotation is opened on p. 1633 and never closed on p. 1634.
  - There is no stop after the 112:4 bracket (p. 1633).
  - The leading dash "- അവൻ കാര്യം …" is never closed (p. 1633).
  - Hasan Basri's report has a closing ’ with no opening mark (p. 1636).
  - Panel «58» prints ‘ആയത്തു [ദൃഷ്ടാന്തം]കളെ.
  - Panel «59» opens a quotation and never closes it.
  - P. 1640 has one more unclosed dash: നബിമാരുടെ കാരണവർ -അഥവാ ഗുരുവര്യൻ (correction 12).
- **Footnote (brief point 15).** "(*) പടം 3 നോക്കുക" → "> **Note:** (\*) See picture 3.", placed after the paragraph that carries the (*) (Babylon). Right.
- **TNs (brief point 5).** All three are kept.
  - P. 1632: the book prints 49:9-12. The four days and two days are in 41:9-12.
  - P. 1634: the book prints ക്വുസാഈ for al-Khuza'i. A TN is warranted: earlier parts give TNs on name spellings (Bala, Ahabi, Jezebel, Tilkiah), and here the printed letter (ക്വ, ق) differs from the name (خ). The book writes ز as സ, as in ഔസാഈ "Awza'i" on p. 1633, so the printed form reads al-Quza'i.
  - P. 1640: the book prints (28 : 14). The 950 years are in 29:14.
- **p. 1632 "crores of years" sentence (brief point 14).** Checked word by word. It is faithful, and the dash aside is kept with the printed dashes. നീക്ക് പോക്ക് is rendered "adjustments" (see New terms).
- **v. 54 renderings (brief point 7).**
  - "Nay (know)!" for അല്ലാ (അറിയുക)! follows Al-An'am part 05 ("nay (know)").
  - "upon the ‘'Arsh’ [upon the throne]" follows the printed ‘അർശി’ൽ [സിംഹാസനത്തിൽ].
  - സൃഷ്ടിപ്പ് is "creation" (panel), and the bracket's സൃഷ്ടിക്കൽ is "creating". The table's സൃഷ്ടിപ്പ്, സൃഷ്ടി is "creation, creating". Kept, so that the two words read differently.
  - The تَبَارَكَ gloss follows the printed brackets and dashes.
- **v. 62 table ചെയ്യാം (brief point 8).** The table prints ഞാനറിയുകയും (എനിക്കറിയുകയും) ചെയ്യാം. The panel has അറിയുകയും ചെയ്യുന്നു, and the Arabic أَعۡلَمُ is a plain present. The table form is taken as a slip and rendered by sense ("and I know (and I have knowledge)") without a TN, as settled for slips that do not reverse the meaning. It is listed for the reviewer.
- **Supplied subjects (brief point 6).**
  - Kept: "Here we describe" (p. 1632, the author's വിവരിക്കുന്നു), "that He describes" (Section 8 intro), "He has pointed that out here" (p. 1636, ഉണർത്തിയതാണ്), "He proves … He is pointing out" (p. 1637) and "one will keep seeing" (p. 1639, an impersonal subject).
  - Corrections 1 and 3 make two more active verbs active.
  - P. 1639 "He described the story of the Prophet Adam (a) before": Allah is taken as the subject. The sentence before says the verses (Allah) describe the histories, and Adam's story is told in verses 11–25. The author is possible ("we described"), so a DOUBT is added (correction 11).
- `part.json`: verses "54-64", pages "1631-1642" and pdf_pages "52-63" are correct. `status` is set to "checked" and `checked_on` to 2026-12-28.

## Corrections made (before → after)

1. p. 1632: "…, and that afterwards He ascended upon the 'Arsh, has been stated in many places in the Quran." → "…, He has stated in many places in the Quran." പ്രസ്താവിച്ചിരിക്കുന്നു is active, and Allah is the implied subject (settled practice).
2. p. 1632: "about the day of Qiyamah" → "about the Day of Qiyamah". Earlier parts use "Day of Qiyamah" in 79 places.
3. p. 1633: "In this verse too, continuing, it has indeed been said that" → "In this very verse too, continuing, He has said that". പറഞ്ഞിരിക്കുന്നു is active (Allah). The emphatic തന്നെ belongs to ഈ വചനത്തിലും ("in this very verse").
4. p. 1635: "it must not be a muttering without touching the heart" → "an uttering". "There is no benefit in muttering a number of prayer phrases" → "uttering". ഉരുവിടുക is to utter or recite. "Muttering" suggests a low voice, which confuses the passage's contrast between loud and soft prayer.
5. p. 1635: "That good deeds such as prayer are performed privately is a sign" → "Performing good deeds such as prayer privately is a sign". The verb നടത്തുന്നത് is active; the Malayalam has no passive.
6. p. 1636 (Hasan Basri): "accustomed to praying for a long time" → "accustomed to performing the prayer for a long time". The book has നമസ്കരിക്കുക (the ritual prayer) here, not പ്രാർത്ഥന ("prayer", supplication), which the passage uses throughout. Al-Baqarah tables render നമസ്കരിക്കുക "perform the prayer".
7. p. 1636: "That what was said as **إِنَّهُۥ لَا يُحِبُّ ٱلۡمُعۡتَدِينَ** (…) is indeed a general principle" → "What was said as …". The leading "That" made the sentence ungrammatical.
8. p. 1637: "(lordship, and being the One worshipped)" → "(lordship, and being the object of worship)". ആരാധ്യത follows ആരാധ്യൻ "object of worship" (Al-Baqarah, Al-An'am, and panel «59» here).
9. p. 1639: "Whatever indeed evil humans see" → "corrupt humans". This is ദുഷിച്ച, as the v. 58 table's ദുഷിച്ച "corrupted".
10. Panel «58» and its table: "Thus do We describe the ‘ayah [sign]s in various forms" → "Thus do We explain the ‘ayat [sign]s in various forms". The table's نُصَرِّفُ "We describe in various forms" → "We explain in various forms". This follows Al-An'am parts 04 and 06 (വിവിധ രൂപത്തിൽ വിവരിക്കുന്നു "explain in various forms"; ആയത്തു [ലക്ഷ്യം]കളെ "the ayat [evidence]s"). The panel's opening ‘ is kept unclosed, as printed.
11. p. 1639: a DOUBT is added after "He described the story of the Prophet Adam (a) before, did He not". The subject of വിവരിച്ചുവല്ലോ is not printed: it may be Allah or the author.
12. p. 1640: "he is called the elder -or eminent teacher- of the prophets (**شيخ الانبياء**)" → "he is called the elder of the prophets -or eminent teacher (**شيخ الانبياء**)". Only one dash is printed (നബിമാരുടെ കാരണവർ -അഥവാ ഗുരുവര്യൻ). The closing dash had been added, and "of the prophets" belongs with കാരണവർ.
13. Panel «59» and the v. 59 table: "a huge day" → "a mighty day", and عَظِيمٖ "huge" → "mighty". This follows Al-An'am part 02 (6:15 വമ്പിച്ച ഒരു ദിവസം "a mighty day"; table വമ്പിച്ച "mighty").
14. Panel «60»: "The chief ones from among his people" → "The chiefs from among his people". The table's قَالَ ٱلۡمَلَأُ "the chief (leading) ones (the prominent body) said" → "the chiefs (leading ones) (the prominent body) said". This follows Al-Baqarah (പ്രധാനികളെ "the chiefs").
15. v. 57 table, future tense as printed: فَأَنزَلۡنَا بِهِ "then We send down in it, We sent down" → "then We will send down in it, We sent down" (ഇറക്കും). فَأَخۡرَجۡنَا "then We bring forth (We produce)" → "then We will bring forth (We will produce)" (പുറപ്പെടുവിക്കും (ഉൽപാദിപ്പിക്കും)).
16. v. 58 table يَخۡرُجُ: "comes forth, comes out" → "will come forth, comes out" (പുറപ്പെടും, വെളിക്കുവരുന്നു).

## Open doubts

3 DOUBT markers, 3 TNs.

1. Panel «54» രാത്രിയിൽ ("In the night") — kept. The table has രാത്രിയെ (രാവിനെക്കൊണ്ട്), and the p. 1634 commentary has രാത്രിയെ പകലിനു മൂടിയിടുന്നു -അഥവാ രാവിനെക്കൊണ്ട് പകലിനെ മൂടി, so the panel's -യിൽ may be a slip for "With the night".
2. v. 63 table ذِكۡرٞ … ഉദ്ദേശ്യം — kept. It is confirmed on the image. ഉദ്ദേശ്യം means "purpose, intent", which is not a usual sense of ذكر, so it may be a slip for ഉപദേശം ("counsel").
3. p. 1639: the subject of വിവരിച്ചുവല്ലോ, Allah or the author (correction 11).

TNs: p. 1632 (49:9-12 printed for 41:9-12), p. 1634 (ക്വുസാഈ for al-Khuza'i) and p. 1640 ((28 : 14) printed for 29:14).

## Points for the reviewer

1. v. 62 table ചെയ്യാം ("may") is rendered by sense as "and I know", without a TN.
2. The p. 1642 quotation from 22:46 is printed with no Malayalam rendering and with the bare reference "- الحج". It is kept as printed, with no English translation.
3. The p. 1634 name-spelling TN (al-Quza'i / al-Khuza'i) may be dropped if the reviewer prefers to silently use the standard form.
4. In the v. 54 table, ٱلۡخَلۡقُ സൃഷ്ടിപ്പ്, സൃഷ്ടി is rendered "creation, creating" so that the two Malayalam words read differently.
5. ٱلۡمَآءَ വെള്ളം, ജലം is rendered "water, water": both Malayalam words mean "water".

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ഇസ്റാഈലീ വാർത്തകൾ | isrāʾīliyyāt | Isra'ili reports |
| റുബൂബിയ്യത്ത് / ഉലൂഹിയ്യത്ത് | rubūbiyyah / ulūhiyyah | ‘rububiyyah’ / ‘uluhiyyah’ |
| രക്ഷാകർതൃത്വം / ആരാധ്യത | — | lordship / being the object of worship |
| നീക്കുപോക്ക് | — | adjustments |
| പന്തൽ | ʿarsh (vine) | trellis |
| അതിരുവിടൽ / അതിരുകവിച്ചൽ | iʿtidāʾ | overstepping the bounds / exceeding the limits |
| ദ്രുതഗതി / ധൃതഗതി | ḥathīth | swift motion / hurried motion |
| കുഴപ്പം | fasād | mischief |
| സുകൃതവാന്മാർ | muḥsinūn | those who do good |
| പ്രധാനികൾ | al-malaʾ | the chiefs (as Al-Baqarah) |
| ആരാധ്യൻ | ilāh | object of worship (as earlier parts) |
| വമ്പിച്ച | ʿaẓīm | mighty (as Al-An'am) |
| സൂക്ഷിക്കുക | ittaqā | observe caution (as Al-An'am part 16) |
| മന്ത്രം | — | whisper |
| കാർമേഘങ്ങൾ | — | dark clouds |
| പൊറ്റ പ്രദേശങ്ങൾ | — | barren regions |
| ഉരുവിടുക | — | utter |
