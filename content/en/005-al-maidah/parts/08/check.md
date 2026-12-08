# Check: Al-Ma'idah part 08 (verses 41–44; the book's verses 44–47)

Checked on 2026-12-08 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 76–86 (book pp. 1295–1305), plus PDF p. 87 (book p. 1306, the next group's opening) and the text layer of PDF pp. 89 and 101 for the book's panels «50» and «54» (with a 150 dpi crop of the «54» Arabic). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer.
- **Boundaries.** PDF p. 76 (book p. 1295) opens with the book's panel «44» (يَـٰٓأَيُّهَا ٱلرَّسُولُ لَا يَحۡزُنكَ … وَمِنَ ٱلَّذِينَ هَادُواْ = the first part of site 5:41). Below it, the (*) footnote of part 07 runs on ("… അതാണ് ഇന്ന് അമേരിക്ക’."); it belongs to part 07 and is not in this part. This part ends on p. 1305 with "… (യഥാർത്ഥമായ ഒരു വാക്ക് അതുകൊണ്ട് അയഥാർത്ഥമായത് ഉദ്ദേശിക്കപ്പെട്ടിരിക്കുന്നു)." and the (*) Khawarij footnote. P. 1306 opens directly with the book's panel «48» (ആൾക്ക് ആളും … = site 5:45), with no heading. Nothing printed in between is missing.
- **Section heading.** "വിഭാഗം - 7" is printed at the top of p. 1302, directly above the book's panel «47», with no introduction. The file has "### Section – 7" before *[Verse 44]*, as parts 06 and 07. Right.
- Groups: *[Verses 41–43]* (book 44–46: panels pp. 1295–1298, tables pp. 1296–1298, commentary pp. 1298–1301) | *[Verse 44]* (book 47: panel and table pp. 1302–1303, commentary pp. 1303–1305). Right.
- Files: `part.json`, `verses.json` (verses 41–44), `words.json` (102 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. Three footnotes: (*) p. 1299 (Deuteronomy 22:21-26), (*) p. 1300 (اسماء المبالغة), (*) p. 1305 (Khawarij); all complete, each placed after the paragraph that holds its marker.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the v. 41 panel printed over pp. 1295–1296, "ഉദ്ദേശിച്ചിട്ടില്ലാത്തവരത്രെ", "അക്കൂട്ടർ-അവരുടെ"; v. 42 "നിന്ന്തിരിഞ്ഞു" (no space, as printed), "നീതി മുറയനുസരിച്ചു" (with space) beside "നീതിമുറ പാലിക്കുന്നവരെ"; v. 44 "‘റബ്ബാനീ’കളും [പുണ്യ പുരുഷന്മാരും]", "‘ആയത്തു’ [ലക്ഷ്യം]കൾക്ക്"; table glosses "അവിശ്വാസത്തിൽ(പതിക്കുവാൻ)" (no space), "യാതൊരുവരത്രെ", "അവർക്കുണ്ട്താനും", "സൂക്ഷിക്കു(കാക്കു)വാൻ ഏൽപിക്കപ്പെട്ടിരിക്കകൊണ്ട്". The stray raised mark after "അല്ലെങ്കിൽ" in the أَوۡ أَعۡرِضۡ gloss (p. 1298) is ignored, as part 07's stray colon on p. 1286. Every `ar` is in its verse (`npm run check`).
- `[p. N]` markers 1298–1305. P. 1295 is the first page (no marker, as parts 02–07); pp. 1296–1297 and 1302 hold only panels and tables (no marker). 1298 and 1303 stand at the first commentary line after the tables; 1299 "concerning these two *[p. 1299]* must be adopted" (ശിക്ഷ / കൈക്കൊള്ളണമെന്ന്); 1300 "for a lie *[p. 1300]* to be told" (കളവ് / പറഞ്ഞു പരത്തുവാൻ); 1301 "you are *[p. 1301]* by no means able" (കഴിയു / ന്നതേയല്ല); 1304 at the paragraph start (the page opens with a new paragraph); 1305 "Among these statements *[p. 1305]*," (പ്രസ്താവന / കളിൽ). Right.
- Paragraphing p. 1301: four paragraphs as printed (end of the quoted sentence; فتنة … through "… a hint like this is contained in it."; "Allah advises …"; "About the efforts …"). Right.
- Honorifics: ﷺ printed 16 times (p. 1298 two, p. 1299 six, p. 1300 six, p. 1301 two); (r) 16 (p. 1298 Muslim; p. 1299 'Abdullah ibn Salam, Ibn Kathir; p. 1301 Imam Razi; p. 1304 eight: Ibn Jarir, Ibn 'Abbas, Hakim, Tawus, Waki', Ibn Jarir, Ibn Kathir, Ibn Jarir; p. 1305 four: 'Ali and Mu'awiyah once, 'Ali three times). The second "തിരുമേനി" on p. 1299 ("The noble one asked him to lift his hand") and "ഇബ്നു അബ്ബാസ്" on p. 1305 have none in print, and none in English. The English has the same counts in the same places.
- Quran Arabic in the commentary: every bold phrase was checked by script against `data/quran-uthmani.json` (5:41, 5:42, 5:44, 5:45, 5:47; إِنِ ٱلۡحُكۡمُ إِلَّا لِلَّهِ in 6:57 and 12:40). سَمَّـٰعُونَ and أَكَّـٰلُونَ (p. 1300) are printed with a full alif; copied from the data file, the practice of earlier parts. Hand-typed Arabic kept plain as printed: الله اعلم, فتنة, علم النحو, اسماء المبالغة, ان شاء الله, كفر, الخوارج, كلمة حق اريد بها الباطل.
- No stray non-Malayalam, non-Arabic or non-Latin characters in any file of the part (scripted scan).

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «44» (يَـٰٓأَيُّهَا ٱلرَّسُولُ لَا يَحۡزُنكَ) = 5:41; «45» (سَمَّـٰعُونَ لِلۡكَذِبِ أَكَّـٰلُونَ لِلسُّحۡتِ) = 5:42; «46» (وَكَيۡفَ يُحَكِّمُونَكَ) = 5:43; «47» (إِنَّآ أَنزَلۡنَا ٱلتَّوۡرَىٰةَ) = 5:44; «48» = 5:45 is the next part. Offset 3 throughout; no split in this part.

- Commentary references: p. 1299 "48-ാം വചനത്തിലെ" = 5:45 (panel «48», PDF p. 87, the law of life for life); p. 1301 "46-ാം വചനത്തിൽ" and "46-ാം വചനത്തെയും" = 5:43; p. 1301 and p. 1304 "50-ാം വചനത്തി…" = 5:47 (panel «50», PDF p. 89, "ഇൻജീലിന്റെ ആൾക്കാർ … വിധിച്ചുകൊള്ളട്ടെ", and هُمُ ٱلۡفَٰسِقُونَ ends 5:47); p. 1304 "44 മുതൽ 54 വരെയുള്ള വചനങ്ങളിലെ" = 5:41–51 (panel «54», PDF p. 101, under "വിഭാഗം - 8", is يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ لَا تَتَّخِذُواْ ٱلۡيَهُودَ = 5:51). The "next verse" (هُمُ ٱلظَّـٰلِمُونَ, p. 1304) has no number and no TN. All six TNs use the reference form (the range in its plural form). Right.
- verses.json TNs (book 44–47) and the group-marker TNs use the forms of parts 01–07. Right.

## Corrections made (before → after)

### Meaning

1. `words.json` v. 41 لَا يَحۡزُنكَ "നിന്നെ വ്യസനിപ്പിക്കാതിരിക്കട്ടെ, വ്യസനിപ്പിക്കരുത്": "may you not be grieved, must not grieve" → "let (them) not grieve you, must not grieve (you)". The Malayalam is active with "you" (നിന്നെ) as object; the passive changed who does what. Wording as Ali 'Imran's "നിന്നെ വ്യസനിപ്പിക്കാതെയുമിരിക്കട്ടെ" = "and let (them) not grieve you, either".

### Renderings aligned with earlier parts

2. നീതിമുറ (v. 42 panel twice, table بِٱلۡقِسۡطِ and ٱلۡمُقۡسِطِينَ, p. 1301 commentary; 5 places): "the order of justice" → "the due measure of justice", as An-Nisa' parts 22–23 and Al-Ma'idah part 03 (the latest and same-surah rendering; "order of justice" was Ali 'Imran part 02's). "നീതികൊണ്ട്" stays "with justice".
3. v. 44 "എന്റെ ‘ആയത്തു’ [ലക്ഷ്യം]കൾക്ക്": "My ‘ayah’ [evidence]s" → "My ‘ayat’ [evidence]s", as Al-Ma'idah part 04 (v. 10) and An-Nisa' part 25 for the same printed form ‘ആയത്തു’ [ലക്ഷ്യം]കൾ. No DOUBT is added: since Al-Baqarah part 42 the verse tables of Ali 'Imran, An-Nisa' and Al-Ma'idah carry this rendering without the inline DOUBT (the open question "evidence / aim" stays with the reviewer from the Al-Baqarah parts).
4. p. 1305 "ഖവാരിജ് കക്ഷിയുടെ മുദ്രാവാക്യം": "the slogan of the Khawarij party" → "the watchword of the Khawarij party", as Al-Baqarah parts 03, 04 and 43 (മുദ്രാവാക്യം "watchword").

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found apart from the above.

## Rulings checked with special care

- **Stoning and Ibn Suriya (pp. 1298–1299).** The Torah's ruling is stoning; the Jews replaced it with whipping, branding, the donkey ride and parading; they came intending to accept a favourable ruling and reject the other; the Prophet ﷺ ruled stoning according to the law of the Torah; the Jews denied it was there; 'Abdullah ibn Salam (r) said it is (ഉണ്ടെന്നു … -ഉം, "too", in agreement with the Prophet's ruling); Ibn Suriya covered the verse with his hand; the second riwayah's confession (a concession for noble families, gradually adopted). All negatives and who-does-what right.
- **Retaliation (p. 1299).** Relaxation for the high class, full action for ordinary people; "agrees more with" the content of the book's v. 48; Ibn Kathir: no objection to more than one occasion. Right.
- **Judge or turn away (p. 1301).** "giving them a ruling or not giving may be done as one likes; but, in case a ruling is given, it may be given only according to the due measure of justice" (ഇഷ്ടം പോലെ ചെയ്യാം; … നീതിമുറയനുസരിച്ചേ കൊടുക്കാവൂ): the choice and the restriction "only" are intact; the verse (v. 42) and its table agree.
- **"They are the unbelievers" (pp. 1303–1305).** "not as a general principle in its literal meaning"; the two consequences that would follow (every ruling not stated in the Quran, even if right; a wrong ruling without denying a Quran ruling or counting one's own as a religious ruling); the four opinions ((1) the Jews; (2) the People of the Scripture, Ibn Jarir's; (3) those who deny any ruling of Allah, which is sheer disbelief; (4) كفر not as disbelief against true belief but ingratitude and a cause leading to it); Ibn 'Abbas's and Tawus's "not that disbelief / not disbelief that removes from the religion"; Ibn Jarir's passage (revealed about the unbelievers of the People of the Scripture; a general ruling about a people who denied; all who deny and do not judge by it are unbelievers). Right.
- **Khawarij (p. 1305).** Their contention (those who make a ruling not stated in the Quran are unbelievers, go out of Islam); the arbitration between 'Ali and Mu'awiyah; their charge against both parties; the clashes; the blood of Companions including 'Ali, and of Muslims including children and women; the watchword إِنِ ٱلۡحُكۡمُ إِلَّا لِلَّهِ and 'Ali's reply; the footnote (no longer existing; similar parties today; then religious aim, now political interest). Right.

## Points the translator asked about

- **Mappings 48 = 45, 46 = 43 ×2, 50 = 47 ×2, 44–54 = 41–51**: confirmed (see above; panels «48», «50», «54» found).
- **ലക്ഷ്യം in panel «47»**: no DOUBT, as the current practice; the transliteration aligned to ‘ayat’ (correction 3). On p. 1299 ("ഇതായിരുന്നു അവരുടെ ലക്ഷ്യം") and in the p. 1305 footnote ("മതപരമായ ലക്ഷ്യം") ലക്ഷ്യം plainly means "aim" and is so rendered.
- **Missing full stop p. 1303** after "… അടുത്ത ചില വചനങ്ങളും": confirmed on the image; the English mirrors the run-on ("… are connected the state of affairs …"), with no TN, as earlier missing stops.
- **Slips mirrored with no TN**: വെറുപ്പം (p. 1301, for വെറുപ്പും), കൊടുക്കാതിരിക്കുയോ (p. 1301), ഇബനു ജരീർ (p. 1304, "Ibn Jarir"), അവിശ്വാസകളാണ് (p. 1305), നിന്ന്തിരിഞ്ഞു (v. 42, kept in `ml`). Meaning is not affected; practice of parts 05–07.
- **Unclosed quotations and brackets mirrored**: p. 1300 "… listening with eagerness’" (closes with no opening); p. 1305 "(there is no ruling except for Allah. (6:57; 12:40)" (the first bracket is not closed); v. 41 panel "‘If this … be on guard." (not closed). Right.
- **താൽപര്യപൂർവ്വം (p. 1300) "with eagerness", no DOUBT**: kept. Here the word explains the intensive form سَمَّـٰعُونَ ("those who are in the habit of listening …"), so the sense of keen, eager listening is settled by the context; the part 07 DOUBT (p. 1288, where "with a vested interest" was also possible) is a different sentence and stays open there.
- **Honorifics ﷺ 16, (r) 16**: confirmed (see above).
- **p. 1301 paragraphing**: confirmed.
- **سَمَّـٰعُونَ / أَكَّـٰلُونَ from the data file**: kept.
- **New terms**: aligned (corrections 2 and 4); വിധി "ruling" as earlier parts.

## Checked and left as they are

- v. 41 "‘We have believed’" and the table's ٱلۡكَلِمَ "to words" (വാക്കുകളെ), matching the panel's "make change to words"; v. 44 table ٱلرَّبَّـٰنِيُّونَ "(and the meritorious ones, and religious leaders)" (പുണ്യവാന്മാർ) beside the panel's "[pious men]" (പുണ്യ പുരുഷന്മാർ): each faithful to its own Malayalam.
- p. 1304 "അക്രമികൾ" "wrongdoers" and "തോന്നിയവാസികൾ" "wayward", as earlier parts.
- p. 1299 footnote "Book of Deuteronomy chapter 22; verses 21-26 in the Bible this law can be seen even today." mirrors the printed run-on.
- `part.json` verses "41-44", pages "1295-1305", PDF pages "76-86": correct.

## Open doubts for the reviewer

1. **Verse numbering**: as parts 01–07 (site numbering with TNs); offset 3, no split in this part.
2. **ലക്ഷ്യം "evidence / aim"** beside ആയത്ത് (v. 44): the standing question of the Al-Baqarah parts, carried without an inline DOUBT as in the later parts.

No `[DOUBT: …]` marker is open in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| വിധി / വിധിക്കുക | hukm | ruling / judge |
| വിധികർത്താവാക്കുക | yuhakkimunaka | make the judge |
| നീതിമുറ | qist | the due measure of justice (as An-Nisa' 22–23, Al-Ma'idah 03) |
| എറിഞ്ഞുകൊല്ലുക | rajm | stone to death |
| വ്യഭിചാരം | zina | fornication (as earlier parts) |
| റബ്ബാനീകൾ / പണ്ഡിതന്മാർ | rabbaniyyun / ahbar | ‘Rabbani’s / scholars (as earlier parts) |
| കൈക്കൂലിയും കോഴയും | suht | bribes and graft |
| ഫിത്ന | fitnah | fitnah (disorder, trial …) |
| മദ്ധ്യസ്ഥന്മാർ | — | mediators |
| മുദ്രാവാക്യം | — | watchword (as Al-Baqarah 03, 04, 43) |
| ഖവാരിജ് | al-Khawarij | the Khawarij |
| നന്ദികേട് | kufr (in sense 4) | ingratitude |
