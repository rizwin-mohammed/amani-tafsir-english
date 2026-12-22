# Check: Al-A'raf part 05 (verses 44–53)

Checked on 2026-12-22 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 41–51 (book pp. 1620–1630). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300 dpi crop: the hadith reference (ബു.മു) on p. 1628.
- **Boundaries.** Part 04 ends on p. 1620 with "… എന്നെയും സ്വർഗത്തിൽ പ്രവേശിപ്പിക്കുകയില്ല’ (ബു, മു).". Panel «44» follows directly, with no heading above it. This part ends at the foot of p. 1630 with "… എനി, അവർ എങ്ങിനെ രക്ഷപ്പെടുവാനാണ്?!". P. 1631 (PDF p. 52) opens with വിഭാഗം - 7 and panel «54». Nothing is missing.
- Groups: *[Verses 44–45]* (panels pp. 1620–1621, table and commentary p. 1621, commentary p. 1622) | *[Verses 46–47]* (panels and table pp. 1622–1623, commentary pp. 1623–1625) | "Section – 6" heading on p. 1625, then *[Verses 48–49]* (panels p. 1625, table and commentary p. 1626) | *[Verses 50–51]* (panels pp. 1626–1627, table and commentary p. 1627, commentary pp. 1628–1629) | *[Verses 52–53]* (panels p. 1629, tables pp. 1629–1630, commentary p. 1630). Panel «52» and its table have no commentary of their own. The book goes straight on to panel «53», and the p. 1630 commentary covers both verses ("ഈ വചനങ്ങളിൽ"). So the grouping *[Verses 52–53]* is right.
- Files: `part.json`, `verses.json` (10 verses), `words.json` (134 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes.
- **Verse numbering.** Panels «44»–«53» match `data/quran-uthmani.json` 7:44–53. No numbering TNs.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Slips kept as printed: രണ്ടുനുമിടയിൽ (panel «46»), തിരിക്കപെട്ടാൽ (single പ, v. 47 table; the panel has തിരിക്കപ്പെട്ടാൽ), കെട്ടച്ചമക്കും (v. 53 table), അവർനോക്കി(ക്കാത്തു)കൊണ്ടിരിക്കുന്നുവോ (no space, panel «53»). **Line-broken words:** വളവു|(ണ്ടാകണമെന്ന്) (panel «45»), അറിഞ്ഞും|കൊണ്ടു(തന്നെ) (panel «52») and യഥാർത്ഥവും|കൊണ്ട് (panel «53») are each one word split at a line end. They are joined, as the tables print the same forms joined (അറിഞ്ഞുംകൊണ്ട്, ഗ്രന്ഥവുംകൊണ്ട്, യഥാർത്ഥംകൊണ്ട്) and as earlier parts join line-broken words. Right.
- **Word tables.** Set right to left. Every pairing was read in logical order and checked by sense against the Arabic. v. 44: أَن قَدۡ (ഉണ്ടായിട്ടുണ്ടെന്ന്) and وَجَدۡنَا are separate; the second حَقّٗا (യഥാർത്ഥമായ) is "truly", by sense. v. 52: the book glosses وَلَقَدۡ جِئۡنَا and هُمۡ separately, so they are two items, and `ar` جِئۡنَٰ / هُم are substrings of the verse. v. 53: each of the 24 items was checked against the image (p. 1630), including فَهَل لَّنَا (എനി (അപ്പോൾ) ഞങ്ങൾ (നമു)ക്കുണ്ടോ), مِن شُفَعَآءَ, the two-way glosses of فَيَشۡفَعُواْ and فَنَعۡمَلَ, and وَضَلَّ / عَنۡهُم. All right. Every `ar` is a substring of its verse (`npm run check`).
- **Quran Arabic:** 57:13 (فَضُرِبَ … ٱلۡعَذَابُ, the end of the verse, as typed in the book), 7:46 (بَيۡنَهُمَا, حِجَابٞ, وَعَلَى ٱلۡأَعۡرَافِ رِجَالٞ, لَمۡ يَدۡخُلُوهَا وَهُمۡ يَطۡمَعُونَ ×2, سَلَٰمٌ عَلَيۡكُمۡ, يَعۡرِفُونَ كُلَّۢا بِسِيمَىٰهُمۡ), 7:47 (لَا تَجۡعَلۡنَا مَعَ ٱلۡقَوۡمِ ٱلظَّـٰلِمِينَ), 101:6 (فَأَمَّا مَن ثَقُلَتۡ مَوَٰزِينُهُۥ), 34:34 (وَمَآ أَرۡسَلۡنَا … مُتۡرَفُوهَآ): all byte-exact data-form substrings, with the same wording as the book's hand-typed Arabic. Non-Quran Arabic transcribed from the image: سور, عرف, اعراف, زقوم، غسلين، حميم، ضريع, **الله اعلم** (bold, untranslated, as settled).
- **References as printed:** "- الحديد : ١٣)" (opening bracket missing; mirrored, no TN), "….-الآيتين" after 34:34 (not bold, as the book), (34:34, 35), (80:38-42), (44:43; 69:36; 88:6), (3:133; 57:21), (Ibn Jarir), (Mu)., (Bu.Mu) (correction 11).
- **Page markers.** No 1620 marker (part 04 carries it). 1621, 1623, 1625, 1626, 1627 and 1630 are at the first commentary line of the page. Split-word markers: 1622 "On this occasion *[p. 1622]* a third spokesman" (the page break falls after ഈ അവസരത്തിൽ); 1624 "Among the commentators of the Quran *[p. 1624]* many opinions" (വ്യാഖ്യാതാക്കൾക്കി|ടയിൽ); 1628 "they do not avail *[p. 1628]*" (ഉത|കുന്നതല്ലെന്നും); 1629 "In that situation *[p. 1629]* in the matters of the Hereafter" (ആ സ്ഥിതിക്ക് | ഈ ലോകത്ത്). One marker per page. Right.
- **Honorifics** on the images: ﷺ 2 (p. 1628 ×2). (r) 8 (Imam Razi, Sa'id ibn al-Musayyib, Ibn Mas'ud, "(ഇബ്നു മസ്ഊദ് - റ)" → "(Ibn Mas'ud - (r))" as the settled bracket form, Ibn Kathir, Hudhayfah, Ibn 'Abbas, Ibn Mas'ud). (a) 0. The English has the same.
- **Mirrored print quirks, no TN:** panel «44» quotation opened at ഞങ്ങളുടെ and never closed before ‘അതെ’; panel «44» second quotation never closed (the speech runs on into «45»); panel «46» closing ’ with no opening; panel «48» quotation opened and closed only at the end of «49»; panel «50» → «51» quotation closed at the end of the first sentence of «51»; p. 1624 Ibn Mas'ud's second quotation ‘അഅ്റാഫിലെ … never closed; p. 1625 Ibn Kathir's statement never opened or closed (only ‘അഅ്റാഫി’ is quoted, correction 7); p. 1627 ‘സക്ക്വൂം opened and never closed. Panel «51» ‘ആയത്തുക’ [ദൃഷ്ടാന്തങ്ങ]ളെ → "‘ayat’ [sign]s", as printed.
- **Slips rendered by sense, no TN:** രണ്ടുനുമിടയിൽ (panel «46»), യഥാർത്ഥമായ (second حَقّٗا, v. 44 table), പിന്നിട് (p. 1625, for പിന്നീട്), പ്രത്യേക ഓർമിപ്പിക്കാം (p. 1628, for പ്രത്യേകം), കെട്ടച്ചമക്കും (v. 53 table). None changes the meaning.
- `part.json`: verses "44-53", pages "1620-1630", pdf_pages "41-51" are correct. `status` is set to "checked" and `checked_on` to 2026-12-22.

## Corrections made (before → after)

1. p. 1623: "The having said ‘between those two’ (**بَيۡنَهُمَا**) may be" → "What was said as between those two (**بَيۡنَهُمَا**) may be". The book prints ആ രണ്ടിനുമിടയിൽ (بَيۡنَهُمَا) എന്നു പറഞ്ഞത് with no quotation marks, so none are added (as in part 04, correction 6).
2. p. 1623: "entreating ‘please take notice of us too’, will ask" → "entreating, please take notice of us too, will ask". No quotation marks are printed (ഞങ്ങളെയും ഗൗനിക്കണേ എന്നപേക്ഷിച്ചുകൊണ്ട്).
3. p. 1623 (Hadid 13 gloss): "a boundary screen which has a door -or a wall- will be set up" → "a boundary screen -or a wall- which has a door will be set up". In ഒരു വാതിലുള്ളതായ അതിർത്തി മറ-അഥവാ മതിൽ- the dash phrase glosses മറ ("screen"), not വാതിൽ ("door"). In the old order the English read "a door or a wall".
4. p. 1624: "the second opinion that has more reason to be more correct" → "… that has reason to be more correct". കൂടുതൽ ("more") is printed once, with ശരിയായിരിക്കുവാൻ.
5. p. 1624 (101:6 gloss): "(As for him whose weights weighed heavy….)" → "(He whose weights weighed heavy….)". The book's gloss is ആരുടെ തൂക്കങ്ങൾ ഭാരം തൂങ്ങിയോ…., with no "as for".
6. p. 1624: "Even so, he whose ‘ones’ outstrip his ‘tens’ has indeed perished’" → "Even so, he, those ‘ones’ of whom outstrip his ‘tens’, has indeed perished’". The printed ആ ("those", ആരുടെ ആ ‘ഒന്നു’കൾ) had been left out.
7. p. 1625: "What Ibn Kathir (r) states is thus: ‘The statements of the commentators about the people of the ‘A'raf’" → "… thus: The statements of the commentators about the people of the ‘A'raf’". The image has only one pair of marks, around അഅ്റാഫി (‘അഅ്റാഫി’ലെ ആൾക്കാരെപറ്റി). The extra opening quotation mark was not printed.
8. p. 1627: "something else from the provisions that you have received- and save us!: thus!" → "something else from the things that you have received- and save us: thus!". പദാർത്ഥങ്ങൾ means "things, substances", not "provisions". Only one "!" is printed, after എന്ന് (രക്ഷിക്കണേ എന്ന്!).
9. p. 1628: "It is not otherwise that partiality or injustice was shown towards them" → "It is not, otherwise, that He showed partiality or injustice towards them". കാണിച്ചതല്ല is active, and Allah (who makes the things unlawful in the sentence before) is its subject. Active as printed, per settled practice.
10. p. 1628: "A fact may be specially reminded of here;" → "We may specially call to mind a fact here;". ഓർമിപ്പിക്കാം is active. Its subject is the author, rendered "We" as in earlier parts ("We have explained").
11. p. 1628: "(Bu.-Mu)" → "(Bu.Mu)". The 300 dpi crop shows (ബു.മു) with no dash; the dash is only in the text layer. Three earlier parts have "(Bu.Mu)".
12. p. 1628: "if a stone is thrown downward from the edge of Hell" → "if one throws a stone downward …". കീഴ്പോട്ടിട്ടാൽ is active with an impersonal subject.
13. p. 1630: "If we were returned once more to the life of this world" → "If He returned us once more …". മടക്കിത്തന്നെങ്കിൽ is active ("if (He) gave back"), and Allah is the subject implied. The passive was kept in panel «53» (ഞങ്ങൾ മടക്കപ്പെടുമോ), where it is printed.
14. Panel «49» `en`: "‘(Here,) are these" → "‘(Here) are these". No comma is printed inside the bracket (‘(ഇതാ) ഇക്കൂട്ടരാണോ).
15. v. 48 table مَآ أَغۡنَىٰ (എന്തു ധന്യമാക്കി): "what has enriched" → "what has made self-sufficient". This follows Ali 'Imran parts 02 and 12 (ധന്യമാക്കുക "make self-sufficient").
16. v. 53 table إِلَّا تَأۡوِيلَهُۥ: "(interpretation-real meaning-final outcome)" → "(interpretation-inner meaning-final outcome)". This follows Ali 'Imran part 01, where the same ta'wil set വ്യാഖ്യാനം / പൊരുൾ / പര്യവസാനം is "interpretation / inner meaning / final outcome".
17. v. 53 table أَنفُسَهُمۡ (തങ്ങളെതന്നെ, അവരുടെ സ്വന്തങ്ങളെ): "their own selves, their own selves" → "themselves, their own selves". The two different Malayalam glosses now read differently.

## Points the brief asked about

1. **Boundaries and heading**: confirmed (above).
2. **Panel «52»**: confirmed (above).
3. **Split-word markers**: confirmed (above).
4. **Hadid 13**: the gloss comes before the Arabic, as on the image. The reference "- الحديد : ١٣)" is kept as printed with no TN; correction 3 was made in the gloss.
5. **p. 1626**: "….-الآيتين" is non-bold, as printed. The double negative അയച്ചിട്ട് … പറയാതിരുന്നിട്ടില്ല ("having sent …, (they) have not failed to say") is rendered "There has been no case of Our sending … without … saying". It keeps the meaning (in every case the luxury-loving ones said it) and the active "Our sending". Kept. The second clause's "and they will say that" stands before its words in English, where the book prints അവർ പറയും at the end. Kept for readability; the meaning is the same.
6. **Slips**: confirmed (above).
7. **Line-broken words**: confirmed (above).
8. **Single പ**: തിരിക്കപെട്ടാൽ (v. 47 table) and നഷ്ടപെട്ടിട്ടുണ്ടായിരിക്കയില്ല (p. 1624) are confirmed on the images. The second is commentary only, so no `ml` is involved.
9. **Mirrored quirks**: confirmed (above), except that the p. 1625 Ibn Kathir opening mark was not printed (correction 7).
10. **Table pairings**: confirmed (above).
11. **Renderings**: താക്കീതുകാരൻ "warner" as Al-Ma'idah part 05; പുലർച്ച "fulfilment" as settled; പര്യവസാനം "final outcome" as An-Nisa' part 12 and Al-An'am part 01; പൊരുൾ "inner meaning" (correction 16); ധന്യമാക്കി (correction 15); കപടവിശ്വാസികൾ "hypocrites" as earlier parts (50 files); ബഹുദൈവവിശ്വാസം "belief in many gods" as earlier ‘shirk’ glosses; ദൈവനിഷേധം "atheism" and നിർമതവാദം "a doctrine of no-religion", both as earlier parts. The panels' സ്വർഗത്തിലെ / നരകത്തിലെ ആൾക്കാർ are "the people in Paradise / Hell", and the tables' സ്വർഗത്തിന്റെ / നരകത്തിന്റെ ആൾക്കാർ are "the people of Paradise / Hell". "(Ibn Mas'ud - (r))" follows the settled bracket honorific form. The rest have no earlier occurrence (see New terms).
12. **Possible additions**: "-this may be one or other of the angels-" renders ഇത് വല്ല മലക്കുകളുമായിരിക്കാം (വല്ല … -ഉം "some … or other"), within the printed dashes: no addition. "here, We have given" renders the printed ഇതാ: no addition.
13. **Supplied subjects and passives**: p. 1626 "Our sending" (നാം അയച്ചിട്ട്, printed); p. 1630 "We have given" (നാം, printed). Corrections 9, 10, 12 and 13 make four more active verbs active. Passives are kept where printed: "are given entry" (p. 1625), "ten good deeds are recorded" (p. 1624), "nothing will be given" (p. 1627), "the command has been given" (കൽപനയുണ്ടായത്, p. 1626; literally "the command came about"). One active verb stays passive in English: p. 1624 "only one evil deed will be recorded" (രേഖപ്പെടുത്തുകയുള്ളൂ). Its subject (Allah or the recording angels) is not named, so no subject was supplied (reviewer point 2).
14. **p. 1628**: the hadith sentence keeps the book's order. The reference is corrected to "(Bu.Mu)" with no stop, as printed (correction 11).

## Open doubts

None. 0 DOUBT markers, 0 TNs.

## Points for the reviewer

1. p. 1626, the 34:34–35 gloss: the double negative is rendered "There has been no case of Our sending … without … saying" (point 5).
2. p. 1624: രേഖപ്പെടുത്തുകയുള്ളൂ is active with no subject printed and none clear from the context. It is rendered "will be recorded" beside the printed passive രേഖപ്പെടുത്തപ്പെടുന്നു ("are recorded") just before it.
3. p. 1628: the author's ഓർമിപ്പിക്കാം is rendered "We may specially call to mind" (the author as "We").

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| സുഖലോലുപന്മാർ | mutrafūn | the luxury-loving ones |
| അഹംഭാവം (നടിക്കുക) | istakbara | (show) arrogance |
| വലുപ്പം നടിക്കുക | — | put on bigness (v. 48 table) |
| ശേഖരണം / ഒരുമിച്ചുകൂട്ടൽ | jamʿ | amassing / gathering together |
| അതിർത്തി മറ / അതിർത്തിമതിൽ | sūr | boundary screen / boundary wall |
| അൽപജ്ഞർ | — | people of little knowledge |
| ശാസനാ നിയമങ്ങൾ | — | laws of command |
| ജനസ്വാധീനം | — | influence over the people |
| ഭൗതികവാദം | — | materialism |
| നരകവാസികൾ / സ്വർഗവാസികൾ | — | inmates of Hell / dwellers of Paradise |
