# Check: Al-A'raf part 03 (verses 26–32)

Checked on 2026-12-22 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 20–30 (book pp. 1599–1609). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300 dpi crops: panel «29» കീഴ്‌വണക്കം and (കല്‌പിച്ചിരിക്കുന്നു) (p. 1604); the v. 29 table (p. 1605); the v. 32 table ഉല്‌പാദിപ്പിച്ച (p. 1608).
- **Boundaries.** Part 02 ends on p. 1599 with "… അടുത്ത രണ്ടു വചനങ്ങളിൽ അല്ലാഹു പറയുന്നത് നോക്കുക:". This part starts with "വിഭാഗം - 3" and panel «26» below it. It ends at the foot of p. 1609 with "… മനഃസ്ഥിതി എത്തിച്ചേർന്നിരിക്കുകയാണ്! അല്ലാഹുവിൽ ശരണം!". Panel «33» starts p. 1610. Nothing is missing.
- Groups: *[Verses 26–27]* (panels and table pp. 1599–1600, commentary pp. 1600–1603) | *[Verses 28–30]* (panel «28» p. 1603, tables and panels pp. 1604–1605, commentary pp. 1605–1606) | *[Verse 31]* (panel p. 1606–1607, table and commentary p. 1607, commentary to p. 1608) | "Section – 4" heading, then *[Verse 32]* (panel and table pp. 1608–1609, commentary p. 1609). Right.
- Files: `part.json`, `verses.json` (7 verses), `words.json` (106 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote (p. 1601) is present as "> **Note:** (\*) …" after its paragraph.
- **Verse numbering.** Panels «26»–«32» match `data/quran-uthmani.json` 7:26–32. No numbering TNs.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. This includes the v. 28 table നിശ്ചയമായം, kept as printed. **ZWNJ**: കല്‌പിച്ചിരിക്കുന്നു (panel «29») and ഉല്‌പാദിപ്പിച്ച (v. 32 table) show a separated chandrakkala on the 300 dpi crops, unlike the chillu forms (കൽപിച്ചിരിക്കുന്നു) elsewhere, so the ZWNJ stays. കീഴ്‌വണക്കം (panel «29», v. 29 table) shows a visible chandrakkala on ഴ, so it is kept.
- **Word tables.** The tables are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. p. 1599: both ذَٰلِكَ are glossed അത്, and خَيۡرٞ is ഉത്തമമാണ്, കൂടുതൽ നല്ലതാണ്, so the ذَٰلِكَ / خَيۡرٞ / ذَٰلِكَ line pairs correctly. p. 1600: يَرَىٰكُمۡ هُوَ is one item (അവൻ നിങ്ങളെ കാണും). pp. 1604–1605 (vv. 28–30): right. The v. 29 table has عِندَ كُلِّ and مَسۡجِدٖ as separate items; the v. 31 table glosses عِندَ كُلِّ مَسۡجِدٖ together. Every `ar` is a byte-exact substring of its verse, in order (script).
- **Quran Arabic** (script): **يَٰبَنِيٓ ءَادَمَ**, **وَلِبَاسُ ٱلتَّقۡوَىٰ ذَٰلِكَ خَيۡرٞ** (7:26); **فَإِنَّ خَيۡرَ ٱلزَّادِ ٱلتَّقۡوَىٰ** (2:197); **كَمَآ أَخۡرَجَ أَبَوَيۡكُم مِّنَ ٱلۡجَنَّةِ**, **يَنزِعُ عَنۡهُمَا لِبَاسَهُمَا**, **إِنَّهُۥ يَرَىٰكُمۡ هُوَ وَقَبِيلُهُۥ** (with the book's "….") and the longer form with **مِنۡ حَيۡثُ لَا تَرَوۡنَهُمۡ**, **قَبِيلُهُۥ**, **إِنَّا جَعَلۡنَا ٱلشَّيَٰطِينَ أَوۡلِيَآءَ لِلَّذِينَ لَا يُؤۡمِنُونَ**, **أَوۡلِيَآءَ** (7:27); **أَفَتَتَّخِذُونَهُۥ … عَدُوُّۢ** (18:50); **وَجُنُودُ إِبۡلِيسَ أَجۡمَعُونَ** (26:95); **كَمَا بَدَأَكُمۡ تَعُودُونَ** (7:29); **وَيَحۡسَبُونَ أَنَّهُم مُّهۡتَدُونَ** (7:30); **وَكُلُواْ وَٱشۡرَبُواْ وَلَا تُسۡرِفُوٓاْ** (7:31). All are byte-exact data-form substrings, and the book's hand-typed wording is the same as the verses. The book prints قَبِيلُهُ without و, and the data form **قَبِيلُهُۥ** is the bare word inside وَقَبِيلُهُۥ. Cited words are unvowelled as printed: **ريش** ×2, **فاحشة**, **مسجد**, **دين**. For ريش, the book's yeh is the medial form, which looks the same in Arabic and Farsi, so Arabic ي is right.
- **References**: Su: Al-Baqarah 197; Su: Al-Kahf … (Al-Kahf 50); Su: Shu'ara' 95; the 39th ayah of Al-Baqarah (no "Su:" printed); Su: As-Saffat; (Bu); (A; Na; Ja). All as printed.
- **Page markers.** There is no 1599 marker, because part 02 carries it. 1600 is at the commentary's first line, below the table. 1601 is at "the other living *[p. 1601]* species": ഇതരജീവി ends p. 1600 and വർഗങ്ങളിൽ opens p. 1601. 1602 is at "*[p. 1602]* This too is indeed an advice like that.": അതുപോലെയുള്ള ends p. 1601, and every other word of the English sentence (ഒരു ഉപദേശം തന്നെയാണ് ഇതും) is on p. 1602. 1603 is at "invisible *[p. 1603]* beings" (അദൃശ്യജീവി|കളായ). There is no 1604 marker: the page holds only the v. 28 table and the panels «29»–«30» with the start of the v. 29 table, and no commentary. 1605 is at the commentary below the table. 1606 is at the page's first line. 1607 is at the commentary below the table. 1608 is at "Eat *[p. 1608]*, and drink" (തിന്നുക|യും). 1609 is at the commentary below the table. Right.
- **Honorifics** on the images: ﷺ 2 (pp. 1605, 1607). (r) 6: Raghib (p. 1601); Muslim and Ibn 'Abbas (p. 1605); Ibn 'Abbas, Bukhari and Ibn Kathir (p. 1608). (a) 7: pp. 1600 ×2, 1601 ×2, 1602 ×2, 1603 ×1. The hadith on p. 1606 is "ഒരു നബി വചനത്തിൽ" with no ﷺ, rendered "a saying of the Prophet". The English has the same counts.
- **Mirrored print quirks, no TN:** panel «27» ";-"; panel «28» "Say surely," (no colon); panel «29» opens a quote it never closes; the 7:26 gloss bracket on p. 1601 has no stop after it; p. 1602 the Al-Kahf gloss bracket closes only with "(Al-Kahf 50)."; p. 1603 "…named Satan here’ This ought to be specially noted.’" (no stop, extra closing quote) and "**أَوۡلِيَآءَ** but," (no stop); p. 1608 Ibn 'Abbas's saying ending "; excess and conceit’".
- **Slips rendered by sense, no TN:** പലിക്കേണ്ടതുണ്ടെന്ന് (for പാലിക്കേണ്ടതുണ്ടെന്ന്, p. 1609) and അതിരുകവിച്ചലും (for അതിരുകവിയലും, p. 1609), rendered as "exceeding of bounds". In the v. 28 table, നിശ്ചയമായം is kept in `ml` and rendered "surely".
- `part.json`: verses "26-32", pages "1599-1609", pdf_pages "20-30" are correct. `status` is set to "checked" and `checked_on` to 2026-12-22.

## Corrections made (before → after)

1. v. 31 table يَٰبَنِيٓ ءَادَمَ (ആദമിന്റെ സന്തതികളേ (മക്കളേ)): "O children of Adam (O offspring)" → "O offspring of Adam (O children)". The bracket gives മക്കളേ as an alternative for സന്തതികളേ. In the v. 26 table, the same two words are glossed സന്തതികളേ "O offspring" and മക്കളേ "O children", and earlier tables render മക്കളേ "children" (Al-Baqarah "എന്റെ മക്കളേ, പുത്രൻമാരേ" "my children, sons") and സന്തതികൾ alone "offspring / descendants / progeny". Rendering മക്കളേ as "offspring" swapped the two words. In the set phrase without an alternative (panels «26», «27», «31»; the v. 27 table; the commentary), ആദമിന്റെ സന്തതികളേ stays "O children of Adam", as part 02 and the Al-Baqarah "Children of Isra'il".
2. p. 1601: "On account of that, man also ought always to be ones who are grateful" → "man ought also always to be ones who are grateful". The -ഉം of നന്ദിയുള്ളവരായിരിക്കേണ്ടതുമാകുന്നു goes with the predicate ("and he ought also …"), not with മനുഷ്യൻ.
3. p. 1602, Al-Kahf 50 gloss: "even though he -Iblis too- and his offspring" → "even though he -Iblis- and his offspring". In അവനും -ഇബ്ലീസും-, the second -ഉം only repeats the "and" of അവനും in apposition. "too" read as if Iblis were added to someone else.
4. p. 1606: "you will be brought to life again, just as you were created from nothingness" → "just as He created and made you from nothingness". The Malayalam is active (സൃഷ്ടിച്ചുണ്ടാക്കിയതുപോലെ). In the same list, the passive "just as you were created from the soil" stays, because it is printed passive (സൃഷ്ടിക്കപ്പെട്ടതുപോലെ).
5. p. 1609: "That is why it is stated about this in so strong a tone." → "That is why He makes a statement about this in so strong a tone." The verb പ്രസ്താവിക്കുന്നത് is active, and Allah is the subject from the context, so this follows the settled practice (active where active, with the subject supplied).
6. p. 1603: a DOUBT was added on സത്യത്തിൽ (see open doubts).

## Points the brief asked about

1. **Page markers**: confirmed (above). The four markers inside split words are placed where the English words fall. There is no 1604 marker, because that page holds only panels and tables.
2. **സന്തതികളേ / മക്കളേ**: correction 1. Panels and the set phrase stay "O children of Adam". The v. 26 table "O offspring, O children" stands.
3. **Slips**: confirmed on the images and rendered by sense without TN (above).
4. **ZWNJ**: confirmed on 300 dpi crops (above).
5. **Mirrored quirks**: confirmed (above).
6. **Quran quotations and lexical words**: all byte-exact (above). The p. 1602 "…." after the bold 7:27 quotation mirrors the book's "....)".
7. **ഇങ്ങോട്ട് / അങ്ങോട്ട്**: printed in brackets in panel «27» and without brackets in the commentary on pp. 1602–1603. Kept as printed.
8. **Supplied subjects**: "He has warned" (p. 1602, താക്കീത് ചെയ്തിരിക്കുന്നു, active with no subject; Allah). "He says in Su: Al-Kahf" and "He says in Su: Shu'ara' 95" (പറയുന്നു). Panel «30» "(He has put them into error too)" (ആക്കിയിരിക്കുന്നു; the panel's subject അവൻ). p. 1607 "He has also advised" and "He commands" (കൽപിക്കുന്നു, present as printed). On p. 1609, "Allah asks:" was moved to the front: the Malayalam puts "എന്ന് അല്ലാഹു ചോദിക്കുന്നു" after the question, and English cannot follow the question with "Allah asks" and keep it one sentence. No word was added. All are right. Two more were made active (corrections 4 and 5). The p. 1603 passives in the opponents' paraphrases ("have been set up as guardians", "have been named Satan here") stand, because no subject is printed in those quoted sentences.
9. **Renderings**: see New terms. നേർമാർഗം "the right way" has precedent (Al-An'am parts 09, 13, 14), though Al-An'am parts 03–08 mostly have "the straight path". In this part, "the straight path" renders നേരായ മാർഗം (p. 1606), so keeping "the right way" for നേർമാർഗം keeps the two apart. സന്മാർഗം "right guidance" is as Al-An'am and Al-Baqarah ("attain right guidance"). ദുർമാർഗം "misguidance" and വഴിപിഴവ് "error" are as the earlier tables. രക്ഷാധികാരി "guardian" is as the earlier tables. ഉപമാലങ്കാരം "simile" is as part 01. കാര്യകർത്താക്കൾ "ones in charge of affairs" follows settled practice.
10. **Table pairings**: confirmed (above).
11. **Long sentences**: p. 1601 "When one also considers that …", the p. 1606 وَيَحۡسَبُونَ sentence and the p. 1605 closing sentence each keep the author's single sentence and order.
12. **Honorifics and footnote**: confirmed (above).

## Open doubts

1. p. 1603: "‘It is the guardians of those who do not believe in the truth that the Quran has named Satan here’". സത്യത്തിൽ വിശ്വസിക്കാത്തവരുടെ can be read two ways: "of those who do not believe in the truth" (as rendered), or with സത്യത്തിൽ meaning "in reality" and opening the sentence. When the book repeats the sentence a few lines later, it has no സത്യത്തിൽ. The DOUBT is in the text.

1 DOUBT marker. 0 TNs.

## Points for the reviewer

1. Correction 1: in tables, ആദമിന്റെ സന്തതികളേ (മക്കളേ) is now "O offspring of Adam (O children)", while the set phrase elsewhere is "O children of Adam".
2. നേർമാർഗം is rendered "the right way" here; earlier parts use both "the straight path" and "the right way" (point 9). A glossary entry would settle it.
3. p. 1609: "Allah asks:" stands before the question, where the Malayalam has it after the question (point 8).
4. p. 1602: in the gloss "(as he expelled them, removing their garment from them)" and in panel «27» "(just as he expelled them)", the object "them" is needed in English; the Malayalam has only പുറത്താക്കിയതുപോലെ.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| നേർമാർഗം | hudā / muhtadūn | the right way (precedent mixed, see point 9) |
| സന്മാർഗം | — | right guidance |
| ദുർമാർഗികൾ | — | misguided ones |
| വഴിപിഴവ് | al-ḍalālah | error |
| മറിമായങ്ങൾ | — | tricks |
| രക്ഷാധികാരികൾ | awliyāʾ (opponents' reading) | guardians |
| വ്യാഖ്യാനക്കുറിപ്പ് | — | explanatory note |
| അമിതത്വം / അമിതമാക്കുക | isrāf | excess / be excessive |
| പത്രാസ് | — | show |
| അന്തസ്സ് | — | prestige |
| പെരുമ | — | pomp |
| ബന്ധുമിത്രങ്ങൾ | awliyāʾ | kin friends |
