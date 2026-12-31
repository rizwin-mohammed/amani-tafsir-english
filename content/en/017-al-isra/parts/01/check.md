# Check: Al-Isra' part 01 (meta.json, intro, verses 1–3)

Checked by an independent checker session on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, with An-Nahl part 01 as the model.

## What was compared

- **Source.** `/mnt/project-files/17. Al-Israa'.pdf` (101 pages, 524×708 pt), PDF pp. 2–11 = book pp. 2653–2662 (book page = PDF page + 2651; PDF p. 101 prints 2752). I rendered every page myself at 150 dpi (gray) and compared every sentence of `intro.md` and `commentary.md`, all 7 footnotes, both panels and the word tables with the images, in order. I used 300–600 dpi crops for the cartouche, الاِسْرَاء, المِعْرَاج and عَبْد. The text layer (ml2uni) was used for spelling only.
- **Volume and range (meta.json).** The Vol. 5 contents (text layer of `/mnt/project-files/quran/00. Vol5_2537-2549.pdf`) list "ഇസ്‌റാഉ്‌ (രാവുയാത്ര) … 2653" and the range (2653-- -- 2752). So "Volume 5, pages 2653-2752" is right. title_ml സൂറതുൽ ഇസ്റാഉ് as in the heading.
- **Scope.** p. 2662 has the end of the v. 3 table, the v. 2–3 commentary ending "… അടുത്ത വചനങ്ങളിൽ ചൂണ്ടിക്കാട്ടുന്നത്:-", then the v. 4 panel. So the part ends after v. 3. Confirmed.
- **Headings.** p. 2653: cartouche سورة الاسرآء (madda on the alif, confirmed at 400 dpi), "17. സൂറതുൽ ഇസ്റാഉ്", the line മക്കയിൽ അവതരിച്ചത് - വചനങ്ങൾ 111 - വിഭാഗം (റുകൂഉ്) 12, then "ജുസ്ഉ് - 15" (right-aligned), then the bracketed note, the paragraph on the night recitation, the Bismillah panel and v. 1. No "വിഭാഗം - 1" is printed. The commentary heading on p. 2656 is "‘ഇസ്റാഉം’, ‘മിഅ്റാജും’. (രാവുയാത്രയും, വാനയാത്രയും)".
- **Page markers.** [p. 2653] in the intro heading line; [p. 2654]–[p. 2662] in the commentary, one per page, at the word that breaks across the page (ക്രിയയിൽ നിന്ന് | തന്നെ, അത്ഭു|തകരമായ, ‘കലീ|മായ’, പലരൂപത്തിലും | അവർ, രൂപം | നൽകപ്പെട്ടത്, മൃഗത്തിൻമേൽ | സവാരി, പരോഗമന | സാഹചര്യങ്ങളുടെയും) or at the page's first commentary words (p. 2654 bracket, p. 2662). Confirmed.
- **Quran Arabic (byte-exact check).** Script, plain `seg in verse`, no normalisation: Bismillah, 17:1 slices (سُبۡحَٰنَ ٱلَّذِيٓ أَسۡرَىٰ بِعَبۡدِهِۦ, سُبۡحَٰنَ, أَسۡرَىٰ, لَيۡلٗا, مِّنَ ٱلۡمَسۡجِدِ ٱلۡحَرَامِ, إِلَى ٱلۡمَسۡجِدِ ٱلۡأَقۡصَا, ٱلۡأَقۡصَا, ٱلَّذِي بَٰرَكۡنَا حَوۡلَهُۥ, لِنُرِيَهُۥ مِنۡ ءَايَٰتِنَآ, سُبۡحَٰنَ ٱلَّذِيٓ, أَسۡرَىٰ بِعَبۡدِهِۦ), 53:18, وَيَفۡعَلُ ٱللَّهُ مَا يَشَآءُ (14:27) and 4:113: 15 bold Quran segments, each found byte for byte. All 32 `ar` byte-exact in 17:1–3, in the author's order; each verse's join equals the verse apart from the dropped pause marks (vv. 1, 3). Other bold: cartouche, **والله اعلم**. Plain lexical Arabic as printed: الاِسْرَاء, المِعْرَاج (p. 2654), سدرة المنتهى (footnote p. 2657), الصديق (p. 2658), عَبْد (p. 2659); الخ plain.
- **Honorifics.** ﷺ 28 in the text (+1 inside a TN), (r) 20, (a) 13 (incl. Jibril (അ)നെ and Sulaiman (അ)ന്റെ, which the text layer splits), "noble Prophet" 19, "the noble Rasul ﷺ" 1. None added at the bare മൂസാനബിയുടെ (p. 2657) and നബിയുടെ പത്നി (p. 2660).
- **Site text (aid only).** `/mnt/project-files/site-text/017/017_001-022.txt`, used for the two TNs only.

## Translator's points, decided

1. **Slug and title:** the folder slugs follow the data file names (017-al-isra from "Al-Isra"), and the titles add the hamza apostrophe in the same way as "An-Nisa'" (data "An-Nisa"). Accepted.
2. **Juz' heading:** printed after the surah line and before the bracketed note. Accepted.
3. **Scope:** confirmed (above). Section 1 continues to v. 8 in the next part.
4. **TNs:** p. 2654: the print's sentence "പ്രസ്തുത രണ്ട് സംഭവങ്ങളെക്കുറിച്ചും വിശദവിവരം നമുക്ക് ലഭിക്കുന്നത് പരിശോധിക്കാം." is verified on the image; the site has the two sentences as quoted. Kept. p. 2656: the image has പ്രവാചകൻമാർ (***) with no -ക്ക്; the site has (***)ക്ക്. The TN's own interpretation was removed, so it now says only what the print and the site have (correction 27).
5. **v. 1 panel "Supremely Holy is the One who!":** the print has യാതൊരുവൻ മഹാപരിശുദ്ധൻ! with the exclamation mark, and the correlative അവൻ in the next clause. The repo has no earlier panel with this construction. The rendering keeps the printed order and the printed "!" without added words. Accepted; reviewer point.
6. **v. 1 table:** "Supremely Holy, I praise" (ഞാൻ സ്തോത്രം ചെയ്യുന്നു is printed); "the One who caused the night journey" for ചെയ്യിച്ചവനെ; "We have bestowed barakat (…)" for ബർക്കത്ത് … ചെയ്തിരിക്കുന്നു. Accepted.
7. **Renderings:** ആശീർവദിക്കുക "bless" (repo: "blessed", "bless"), ആശീർവ്വാദം "benediction" (repo once), അനുഗ്രഹിക്കുക "favour"; ഭരമേൽപിക്കപ്പെടുന്നവൻ "one relied upon" (repo: "One relied upon"); കൈകാര്യക്കാരൻ "manager" (repo); അലംഘനീയ "unbreachable" (repo); വിജ്ഞാനം "wisdom" for الحكمة (repo); രിവായത്തുകൾ "riwayahs" (repo 15); മഹാൻമാർ "great ones" (repo has "great ones" and "great men"); Bait al-Muqaddas (repo 53), Masjid al-Haram/al-Aqsa, Umm Hani, Sidratul Muntaha, Baitul Ma'mur as in earlier parts. രാപ്രയാണം "night journey", രാവുയാത്ര "night travel", ആകാശാരോഹണം "ascension to heaven", വാനയാത്ര "sky journey", തെളിവ് "proof", Kalim: new, used consistently. Accepted.
8. **"sister Umm Hani (r)":** സഹോദരി is printed with no possessive. Accepted; reviewer point.
9. **"led the prophets (whom he saw there) in prayer":** the bracket (അവിടെ വെച്ചുകണ്ട) is printed. പ്രവാചകൻമാരെയും കൊണ്ട് നമസ്കരിക്കുക is literally "performed prayer with the prophets", the usual phrase for leading them in prayer. Accepted; reviewer point.
10. **Slips:** വിരുപ്പിൽ (p. 2655, for വിരിപ്പിൽ "bedding"), പരോഗമന (p. 2660, for പുരോഗമന "progressive"), ഇത് ബാഹ്യലോകത്തിനപ്പുറം (p. 2661, for ഈ "this") rendered by sense, no TN. Accepted.
11. **ٱلۡأَقۡصَا:** printed الاقصى; it is a hand-typed Quran word equal to the verse, so bold in the data form, no TN. Accepted.
12. **Mirrored print quirks:** confirmed on the images: the unclosed ‘ of the Ibn Kathir summary (p. 2656–2657), the unclosed ‘ before "ഒരു രാത്രി കൊണ്ട്" and before തസ്ബീഹിന്റെ (pp. 2658, 2659), the stop after "ചൂണ്ടിക്കാട്ടിക്കൊണ്ട്." (p. 2658), no stop before ഇതിനെപ്പറ്റി in the p. 2657 footnote, the split "… എന്നാണ്. ‘ബൈതുൽ മഅ്മൂർ’ …" footnote. Accepted.
13. **ZWNJ:** none used; no separated virama in the `ml` fields. Accepted.
14. **Clause order and readability:** checked on every page. Restored in corrections 3, 5, 6, 19, 20, 21, 22, 24; the rest is accepted.
15. **Supplied subjects** ("one", "we", "He"): implied by context for active verbs. In the v. 3 bracket [നിങ്ങളോടാണ് ഇങ്ങിനെ കൽപിച്ചത്.] "He" is supplied (no subject printed); reviewer point.
16. **Page markers:** confirmed (above).
17. **Table joins:** checked against the images (എന്നെ|ക്കൂടാതെ, (അങ്ങേ| അറ്റത്തുള്ള), (കയറ്റിയ) വരുടെ with the printed space, നൂഹിന്റെ| ഒപ്പം). Right.

## Corrections (before → after)

1. intro: "(night-journey)" → "(night journey)" (same rendering as elsewhere).
2. p. 2654 bracket: "he who made him travel" → "He who made him travel" (Allah).
3. p. 2654: "For those who do not know about them at least generally to be in the Muslim community is difficult." → "That those who do not at least generally know about them should be in the Muslim community is difficult." (the draft read as if it were difficult for them).
4. p. 2654: "(He who made his servant travel …)" → "(He who made His servant travel …)".
5. p. 2655–2656: "Indeed it can be understood generally that the wondrous … will be what is meant by it." → "That the wondrous … will be what is meant by it can generally be understood." ("Indeed" not printed; author's order).
6. p. 2656: "That he was able to reach and return from a place of a month's road-distance in some time of one night," → "That in some time of one night he was able to reach a place of a month's road-distance and return," (author's order).
7. p. 2656: "the one who knows hearing and seeing" → "the one who knows by hearing and by seeing" (കേട്ടും കണ്ടും അറിയുന്നവൻ).
8. p. 2656: "slight some differences" → "some slight differences".
9. p. 2657: "Very many great things" → "Many very great things" (അതിമഹത്തായ പല).
10. p. 2657: "the Prophet Ibrahim (a), the founder of the ‘Ka'bah’ on earth, sitting" → "the Prophet Ibrahim (a) who is the founder of the ‘Ka'bah’ on earth sitting" (commas not printed).
11. p. 2657: "(in a riwayah)" → "(in riwayah)" (bracket (രിവായത്ത്); "a" not printed).
12. footnote p. 2656 (*): "Tahiyyah is the prayer that is to be performed as a courtesy before Allah when entering the mosque." → "It is the prayer that is to be performed when entering the mosque before Allah as though a courtesy that is Tahiyyah." (author's order; ഒരു ഉപചാരമെന്നോണം).
13. footnote p. 2655 (*): "the place which, not being included" → "the place which not being included" (comma not printed).
14. footnote p. 2657 (*): "Suratun Najm, 14-18 and in the Hadiths" → "Suratun Najm, 14-18, and in the Hadiths" (printed comma).
15. p. 2657: "expressing wonder, thus in many forms" → "expressing wonder thus in many forms" (comma not printed).
16. p. 2658: "it was from this that he came to be called" → "it was from this onwards that he came to be called" (ഇത് മുതൽക്കാണ്).
17. p. 2658: "so and so on the Prophet ﷺ replied" → "and so on the Prophet ﷺ replied" (എന്നൊക്കെ).
18. p. 2658: "Suratun Najm too, likewise indicating its aim, in Suratun Najm" → no commas (not printed).
19. p. 2659: "there is no such thing, moreover, as a law" → "there is moreover no such thing as a law" (commas not printed).
20. p. 2659: "the vast majority of scholars including predecessors and successors from the Sahabis up to recent times - are of the first opinion." → "from the Sahabis up to recent times-including predecessors and successors - the vast majority of scholars are of the first opinion." (author's order and both printed dashes).
21. p. 2659: "Although a third opinion too is current, that the Isra' was bodily and the Mi'raj spiritual (or in a dream too), it needs" → "Although a third opinion too that the Isra' was bodily and the Mi'raj spiritual (or in a dream) is current, it needs" (author's order; the -ഉം of സ്വപ്നത്തിലും pairs with ശാരീരികവും … ആത്മീയവും, not "too").
22. p. 2660: "travelling a month's distance in that night" → "travelling in that night a month's distance" (author's order).
23. p. 2660: "either to learn anything from some school, or under the training of others or otherwise." → "either from some school, or under the training of others or otherwise to learn anything." (author's order).
24. p. 2661: "Then, in Allah, the Almighty, and All-knowing, revealing to the prophets" → "Then, in the Almighty, and All-knowing Allah's revealing to the prophets" ("in Allah" misread; unprinted commas removed).
25. p. 2661: "thought to be impossible, have today" → "thought to be impossible have today" (comma not printed).
26. p. 2662: "called ‘Isra'’, He is reminding" → "called ‘Isra'’ He is reminding" (comma not printed); "in the said fulfilment of the task" → "in the said carrying out of the duty" (കൃത്യനിർവഹണം; "fulfilment" is settled for പുലർച്ച).
27. p. 2656 TN: ", so it does not mark who said salam to whom" and ", so that the Prophet ﷺ said salam to the prophets" removed; the TN now gives only the print and the site wording.

## Open DOUBTs and TNs

- 0 DOUBTs.
- 2 TNs: p. 2654 the print's sentence vs the site's two sentences (verified on the image); p. 2656 പ്രവാചകൻമാർ (***) without -ക്ക് (verified on the image).

## New terms

- രാപ്രയാണം "night journey", രാവുയാത്ര "night travel", ആകാശാരോഹണം "ascension to heaven", വാനയാത്ര "sky journey"; ‘Kalim’ (bracketed gloss printed); തെളിവ് "proof"; ആശീർവ്വാദം "benediction".

## Points for the reviewer

- v. 1 panel "Supremely Holy is the One who! His servant … He has made to travel by night.": the printed "!" after മഹാപരിശുദ്ധൻ splits the correlative യാതൊരുവൻ … അവൻ; a smoother "Supremely Holy is the One who made His servant travel …" would drop the printed mark and the resumptive അവൻ.
- v. 3 bracket "[It is to you that He commanded thus.]": "He" supplied; "We" or a passive are the alternatives.
- p. 2655 "sister Umm Hani (r)" (സഹോദരി as printed).
- p. 2657 "led the prophets (whom he saw there) in prayer" for പ്രവാചകൻമാരെയും കൊണ്ട് നമസ്കരിക്കുക (literally "prayed taking the prophets along").
- p. 2657 "it has come (in riwayah)": "in" placed to fit the printed bracket (രിവായത്ത്).
- Pause marks inside the 4:113 quotation are kept, as in Al-Hijr parts 04–06.

## Script checks

- 3 of 3 verse `ml` and 32 of 32 table `ml` compared with the images.
- 15 bold Quran segments (incl. Bismillah) and all 32 `ar` byte-exact; tables join.
- Honorifics: ﷺ 28 (+1 in a TN), (r) 20, (a) 13, noble Prophet 19, noble Rasul 1.
- `npm run check`: see the usage log row.
