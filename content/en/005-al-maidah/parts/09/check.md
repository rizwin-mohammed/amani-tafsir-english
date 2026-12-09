# Check: Al-Ma'idah part 09 (verses 45–48; the book's verses 48–51)

Checked on 2026-12-08 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 87–98 (book pp. 1306–1317), and the text layer of PDF p. 80 (book p. 1299, part 08) for the Malayalam behind part 08's "retaliatory action". Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer.
- **Boundaries.** Part 08 ends on p. 1305 with the (*) Khawarij footnote. P. 1306 opens directly with the book's panel «48» (وَكَتَبۡنَا عَلَيۡهِمۡ فِيهَآ أَنَّ ٱلنَّفۡسَ بِٱلنَّفۡسِ … = site 5:45), with no heading. This part ends at the top of p. 1317 with "… സത്യത്തെ സത്യമായി കാണുവാൻ തൗഫീക്വ് നൽകട്ടെ. آمين"; directly below it is the book's panel «52» (وَأَنِ ٱحۡكُم بَيۡنَهُم بِمَآ أَنزَلَ ٱللَّهُ = site 5:49, the next part). Nothing printed between is missing.
- **Section heading.** None in this part ("വിഭാഗം - 8" stands later, above the book's panel «54», PDF p. 101, as part 08 found). The author's own heading "തൗറാത്ത്, ഇൻജീൽ, സബൂർ എന്നിവയെപ്പറ്റി ക്രിസ്തീയ പാതിരിമാരുടെ പ്രചാരണം" (p. 1310) is in the file as "### Christian priests' propaganda about the Torah, the Injil and the Zabur", at its printed place (after the fasiq paragraph). Right.
- Groups: *[Verse 45]* (book 48: panel, table and commentary pp. 1306–1307) | *[Verses 46–47]* (book 49–50: panels pp. 1307–1308, tables and commentary pp. 1308–1312) | *[Verse 48]* (book 51: panel pp. 1312–1313, table pp. 1313–1314, commentary pp. 1314–1317). Right.
- Files: `part.json`, `verses.json` (verses 45–48), `words.json` (88 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. Two footnotes: (*) p. 1309 (Su: Saff 6) and (*) p. 1312 (‘ബൈബ്ളിന്റെ വിശ്വസനീയത’); both complete, each placed after the paragraph that holds its marker.
- `verses.json` and every `words.json` gloss match the images in the printed order, including v. 45 "ആൾക്ക് ആളും [ജീവനു ജീവനും]", "മുറിവു(കൾക്കു മുറിവു)കളും", "[യഹൂദന്മാരുടെ]മേൽ" (no space); v. 46 "ഉണ്ടായിക്കൊണ്ടും,അതിന്റെ" (no space); v. 48 "നിങ്ങളുടെയെല്ലാംമടങ്ങിവരവ്" (no space); table glosses "ആൾ (ജീവൻ-ആത്മാവ്-ദേഹം)", "ചെവിയും, കാതും", "പ്രാശ്ചിത്തമാണ്" (printed so), "ഗന്ഥത്തിൽ നിന്നും" (printed so), "നിങ്ങൾ ഭിന്നാഭിപ്രായത്തിലായിരിക്കും, വ്യത്യാസപ്പെട്ടുകൊണ്ടിരിക്കും." (with the printed stop). Table entries printed across a line break (ഗന്ഥ-ത്തിൽ, ഇച്ഛ-കളെ, മട-ങ്ങിവരവ്, മുൻകട-ന്നുവരുവിൻ, ബോധ്യ-പ്പെടുത്തും, ഭിന്നാഭി-പ്രായത്തിലായിരിക്കും) are joined, as earlier parts. Every `ar` is in its verse (`npm run check`).
- `[p. N]` markers 1307–1312 and 1314–1317. P. 1306 is the first page (no marker, as parts 02–08); p. 1313 holds only the v. 48 panel and table (no marker). 1307 at the end of the sentence whose last word turns the page (നിയമിച്ചിട്ടു / ള്ളത്; the English puts "what has been laid down" first); 1308 and 1314 at the first commentary line after the tables; 1309 "Mainly *[p. 1309]* it was" (പ്രധാ / നമായും); 1310 at "That is, not what many wrote up …" (the page opens with അഥവാ); 1311 "those names - *[p. 1311]* how can it be thought?!"; 1312 "belonging to the *[p. 1312]* Protestant division" (the page opens with പ്രൊട്ടസ്റ്റന്റ്); 1315 "give religious *[p. 1315]* rulings" (മതവി / ധികൾ); 1316 "that you *[p. 1316]* ought to do" (നിങ്ങൾ / വേണ്ടത്); 1317 "The language in that description *[p. 1317]* even" (ഭാഷ / പോലും). Right.
- Honorifics: ﷺ printed 6 times (p. 1309 two, p. 1314 three, p. 1315 one); (a) 13 (p. 1308 four, p. 1309 four, p. 1311 two, p. 1312 three); (r) 3 (p. 1314 Ibn Kathir; p. 1315 Abu Hurairah, Bukhari and Muslim). The English has the same counts in the same places.
- Quran Arabic in the commentary: every bold phrase was checked by script against `data/quran-uthmani.json` (5:43, 5:44, 5:45, 5:47, 5:48). Hand-typed Arabic kept plain as printed: فاسق, مهيمن, شرعة, منهاج, الخ, آمين.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «48» (وَكَتَبۡنَا عَلَيۡهِمۡ) = 5:45; «49» (وَقَفَّيۡنَا عَلَىٰٓ ءَاثَٰرِهِم) = 5:46; «50» (وَلۡيَحۡكُمۡ أَهۡلُ ٱلۡإِنجِيلِ) = 5:47; «51» (وَأَنزَلۡنَآ إِلَيۡكَ ٱلۡكِتَٰبَ بِٱلۡحَقِّ) = 5:48; «52» = 5:49 is the next part. Offset 3 throughout; no split in this part.

- Commentary references (p. 1310): "46ലും" with وَعِندَهُمُ ٱلتَّوۡرَىٰةُ فِيهَا حُكۡمُ ٱللَّهِ = 5:43; "14-ാം വചനത്തിൽ" (the Israelites distort words, forgot a portion) = 5:13; "15-ാം വചനത്തിലും" (the Christians forgot a portion) = 5:14; "16-ാം വചനത്തിലും" (the People of the Scripture conceal many things) = the first part of 5:15, because the book splits 5:15 into its «16» (to وَيَعۡفُواْ عَن كَثِيرٖ) and «17» (part 04's mapping). The 16 TN now says so (correction 4). "Al-Baqarah 79", "Ali 'Imran 71", "Ali 'Imran 50" and "Su: Saff 6" are other surahs. The TN forms follow parts 01–08.

## Corrections made (before → after)

### Renderings aligned with earlier parts

1. തോന്നിയവാസം (p. 1306 "ഒരു തോന്നിയവാസം"; p. 1310 "നോന്നിയവാസവും", a slip for തോന്നിയവാസവും): "waywardness" → "licentiousness" (2 places), as Al-Baqarah parts 32 and 50 and Al-Ma'idah parts 02, 04 and 06. തോന്നിയവാസി(കൾ) stays "wayward", as part 08 and the fasiq word list.
2. പ്രതിക്കൊല (p. 1306): "the counter-killing" → "the retaliatory killing", as Al-Baqarah part 27 and An-Nisa' part 17 (14 places).
3. പ്രതികാര നടപടി: this part's "retributive action" (v. 45 panel, table قِصَاصٞ, p. 1307) is the rendering of Al-Baqarah part 27 and Ali 'Imran part 02. Part 08's single "retaliatory action" (p. 1299, Malayalam "പ്രതികാര നടപടിയിൽ", checked on the text layer of PDF p. 80) → "retributive action" in `parts/08/commentary.md`.
4. TN for the book's verse 16: "the book's verse 16 is verse 15 in this site's numbering" → "the book's verse 16 is the first part of verse 15 in this site's numbering" (see the numbering section).
5. `verses.json` v. 48 "നൽകിയിട്ടുളളതിൽ" → "നൽകിയിട്ടുള്ളതിൽ": the text layer gives ളള, but no file of Al-Ma'idah parts 01–08 or An-Nisa' has ളള; ള്ള is the practice (the image does not show a difference).

### TN removed

6. p. 1310 TN "the Malayalam word സുവിശേഷം is rendered “good news” where it means the message, and “gospel(s)” where it means the books so named" removed. It points out no printed slip (TRANSLATING.md 4.6); the two renderings follow the sense (p. 1309 "The meaning of the word ‘Injil’ itself is indeed good news"; pp. 1310–1311 "the first four gospels", "under the name of gospels"). Noted under new terms instead.

### Wording

7. p. 1311 (3) "They are what were written up by many, many years having passed after he was raised from the earth" → "by many people, many years having passed …": the first "many" is പലരാലും "by many (people)", the second പല കൊല്ലങ്ങൾ "many years"; the run-together read as "many, many years".

### DOUBT extended

8. p. 1306 തെണ്ടം: the standing DOUBT now adds "Here, in the context of killing, it may mean blood-money (diyah)." (exemption of high-class killers from retaliatory killing and relaxation in paying തെണ്ടം), as An-Nisa' part 17 noted for دية.

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Rulings checked with special care

- **Qisas (v. 45, pp. 1306–1307).** Life for life, eye for eye, nose for nose, ear for ear, tooth for tooth, wounds (for wounds): panel, table and commentary agree. The Torah's law: kill the one who killed; the same in return for the loss of limbs; a wound back in the same manner; no distinction of worthy/unworthy or notables/low class. The Jews' practice: relaxation for men of standing in fornication; exemption of the high class from retaliatory killing and relaxation in paying തെണ്ടം. "This same law in the Torah … is in force in Islam even now". Right.
- **Charity as expiation (v. 45).** "whoever makes it [the retributive action] a charity (pardons it), it will be an atonement for him" (അതവനു പ്രായശ്ചിത്തമായിരിക്കും: the atonement is for the one who pardons, as printed); the commentary: giving up the right to retribution and exempting the wrongdoer "is a meritorious deed and one that becomes a cause for the forgiveness of sins". The "it has also been ruled" (വിധിക്കപ്പെട്ടിട്ടുണ്ട്) is kept. Right.
- **Kafirun / zalimun / fasiqun.** The previous verse "unbelievers" because they in reality deny the Scripture; this verse "wrongdoers" because the new system is an injustice to those wronged; v. 47 "wayward". The fasiq paragraph: used in the Quran for all who commit grave offences including kufr; the narrower sense (grave offence below kufr, habitual small offences) is a later technical meaning. Right.
- **Injil and the Torah (pp. 1308–1310).** 'Isa (a) and the Injil did not push aside or remove the Torah; except for some few matters he followed the Torah's laws; the Injil not a legal authority like the Torah but mainly good counsels and good news, though some laws are in it; the people of the Injil are not excused from the Torah or the Quran; accepting the Injil in the due manner makes belief in the Prophet ﷺ and the Quran inevitable; "the real Injil … not what many wrote up under the name of gospels". All negatives right.
- **Muhaimin (pp. 1313–1314).** "keeping oversight over it"; the Quran does not deny or refute the former Scriptures, endorses them, and is an oversight and protection over them, bringing out defects and hidden portions; the other meanings (guards, keeps faithfulness, bears witness, pronounces judgement); Ibn Kathir (r): all agree in principle. The command to judge only by the book and not yield to the self-wills of the People of the Scripture "or of others"; outwardly to the Prophet ﷺ, it affects the community in general and scholars and judges in particular. Right.
- **Shir'ah and minhaj (p. 1315).** Basic principles one; each community a legal procedure and a clear way of practice according to its growth and the conditions of time and place; not different in values, foundations or aims; the hadith (Bukhari and Muslim, from Abu Hurairah). The test (who comes forward more towards the goal); "it is not that Allah was unable". Right.

## Points the translator asked about

- **References 46 = 43, 14 = 13, 15 = 14, 16 = first part of 15**: confirmed; the 16 TN reworded (correction 4).
- **തെണ്ടം "ransom" DOUBT (p. 1306)**: kept, with the blood-money note (correction 8).
- **സുവിശേഷം TN (p. 1310)**: removed (correction 6).
- **"14th century" for Luther (p. 1311)**: printed "ക്രിസ്ത്വബ്ദം 14-ാം നൂറ്റാണ്ടിൽ" on the image; an evident slip (the Reformation was in the 16th century). TN kept.
- **തോന്നിയവാസം / പ്രതികാര നടപടി**: aligned (corrections 1 and 3).
- **സഭ "denomination"** (p. 1310 "ക്രിസ്തീയ സഭകളുടെ", p. 1311 "ക്രിസ്തീയ സഭക്കാർ", p. 1312 "ലൂഥറൽ സഭക്കാരുടെ"): kept, as Al-Ma'idah part 04 (each a separate church body; An-Nisa' part 27's "Church" is the Church as one body). "ക്രൈസ്തവ സഭാചരിത്ര ഗ്രന്ഥങ്ങൾ" (p. 1312) stays "the books of the history of the Christian church". Listed for the reviewer.
- **ളള**: aligned (correction 5).
- **Slips mirrored with no TN**: പ്രാശ്ചിത്തമാണ് (v. 45 table, kept in `ml`), ഗന്ഥത്തിൽ (v. 48 table, kept in `ml`), നോന്നിയവാസവും (p. 1310), ലൂഥറൽ (p. 1312, "Lutheran"), ആണന്നും (p. 1312), വ്യതിചലിച്ചിരിക്കുയാണ് (p. 1309), വിശ്വാസ്ഥത (p. 1314, "faithfulness"). Meaning is not affected; practice of parts 05–08.
- **p. 1312 awkward sentence** ("saying, in the Bible - … - that those three scriptures … are also some books in the Bible"): the Malayalam itself names the Bible twice (ബൈബ്ളിൽ … ബൈബ്ളിലെ ചില പുസ്തകങ്ങളാണന്നും); literal rendering kept.
- **Unclosed quotation p. 1316**: the description that opens ‘ചിന്ത, കഴിവ് … is not closed in print; the English mirrors it. Right.
- **v. 45 table ചെവിയും, കാതും "and the ear, and the ear"**: the two Malayalam words are synonyms (ചെവി, കാത്); English has one word for ear; kept as two glosses, as printed.
- **v. 48 table entries split**: joined (see above).
- **Heading p. 1310, two footnotes, page markers (none for 1313), ﷺ 6**: confirmed.
- **End**: confirmed (top of PDF p. 98, panel «52» = 5:49 follows).

## Checked and left as they are

- Quotation marks around reported speech that has none in print (p. 1309 ‘We have a Scripture, it is that which we follow’; p. 1316 ‘come forward eagerly to good things’): the author's എന്ന് clauses; no word is added. Left.
- p. 1316 a stray full stop is printed after the bracketed rendering of وَلَوۡ شَآءَ ٱللَّهُ ("…വേണ്ടിയാണ്). എന്ന വാക്യങ്ങളുടെ"); the English joins the sentence.
- Exodus 21:23-25 (p. 1307) and Matthew 5:17-19 (p. 1309) quotations: complete, with the printed dots.
- `part.json` verses "45-48", pages "1306-1317", PDF pages "87-98": correct.

## Open doubts for the reviewer

1. **തെണ്ടം** "ransom" (p. 1306): the standing doubt of earlier parts; here it may mean blood-money.
2. **സഭ** "denomination" (pp. 1310–1312) against An-Nisa' part 27's "Church".
3. **Verse numbering**: as parts 01–08 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| പ്രതികാര നടപടി | qisas | retributive action (as Al-Baqarah 27, Ali 'Imran 02; part 08 aligned) |
| പ്രതിക്രിയ / പ്രതിക്കൊല / പ്രതികാരം | qisas | retaliation / retaliatory killing / retribution (as Al-Baqarah 27) |
| തോന്നിയവാസം / തോന്നിയവാസി | fisq / fasiq | licentiousness / wayward (as earlier parts) |
| പ്രായശ്ചിത്തം | kaffarah | atonement |
| മേൽനോട്ടം ചെയ്യുന്നത് | muhaimin | keeping oversight |
| നടപടിക്രമം / തുറന്ന (കർമ) മാർഗം | shir'ah / minhaj | (legal) procedure / open way (of practice) |
| സുവിശേഷം | — | good news (the message) / gospel(s) (the books so named) |
| സഭ | — | denomination (as Al-Ma'idah 04) |
| പഴയ നിയമം / പുതിയ നിയമം | — | the Old Testament / the New Testament |
| ന്യായപ്രമാണം | — | the Law |
