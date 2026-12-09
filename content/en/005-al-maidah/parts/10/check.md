# Check: Al-Ma'idah part 10 (verses 49–54; the book's verses 52–57)

Checked on 2026-12-08 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 98–107 (book pp. 1317–1326). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer.
- **Boundaries.** Part 09 ends at the top of p. 1317 with "… സത്യത്തെ സത്യമായി കാണുവാൻ തൗഫീക്വ് നൽകട്ടെ. آمين"; directly below it is the book's panel «52» (وَأَنِ ٱحۡكُم بَيۡنَهُم بِمَآ أَنزَلَ ٱللَّهُ = site 5:49), where this part starts. This part ends on p. 1326 with "… പ്രവചനം കൂടിയാണ് ഈ വചനമെന്ന് പറയാവുന്നതാണ്. الله اعلم"; directly below it on the same page is the book's panel «58» (إِنَّمَا وَلِيُّكُمُ ٱللَّهُ وَرَسُولُهُۥ = site 5:55), the next group. Nothing printed in between is missing.
- **Section heading.** "വിഭാഗം - 8" is printed at the top of p. 1320, directly above the book's panel «54», with no introduction. The file has "### Section – 8" before *[Verses 51–53]*, as parts 06–08. Right.
- Groups: *[Verses 49–50]* (book 52–53: panels and table p. 1317, table and commentary pp. 1318–1319) | *[Verses 51–53]* (book 54–56: panels pp. 1320–1321, tables pp. 1320–1321, commentary pp. 1322–1324) | *[Verse 54]* (book 57: panel and table pp. 1324–1325, commentary pp. 1325–1326). Right.
- Files: `part.json`, `verses.json` (verses 49–54), `words.json` (103 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes in this part.
- `verses.json` and every `words.json` gloss match the images in the printed order, including v. 51 "[തമ്മതമ്മിൽ]"; v. 52 "‘ഖേദക്കാരായിത്തീർന്നേക്കും." (opening quote not closed in print); v. 53 "‘തങ്ങൾ നിങ്ങളുടെ കൂടെത്തന്നെയാണ് എന്ന്." (stop after എന്ന്, quote not closed); v. 54 "ഒരു ജനതയെകൊണ്ടുവരും" (no space, twice), "[ഗൗരമുള്ളവരും]"; table glosses "നീ പിൻപറ്റുകയും ചെയ്യരുത്(എന്നും)" (no space), "യൊതൊരു കൂട്ടർ" (printed so), "(സർവ്വ)ജ്ഞനാണ്." (with the printed stop). Table entries printed across a line or page break (ജാഗ്രതയോ-ടെ, മിത്ര-ങ്ങൾ, ഗൗര-മുള്ളവർ, ഭ്ര-ഷ്ടായിപ്പോകുന്ന, ഉദ്ദേശിക്കുകതന്നെയാ-ണെന്ന്, തോന്നിയവാ-സികൾ) are joined, as earlier parts. The displaced Arabic chunks in the tables (pp. 1317–1318, 1321, 1324–1325) pair clearly with their glosses; the pairings in the file are right. Every `ar` is in its verse (`npm run check`).
- `[p. N]` markers 1318, 1319 and 1322–1326. P. 1317 is the first page (no marker, as parts 02–09); pp. 1320 (heading, panels and table) and 1321 (table, panel and table) hold no commentary (no marker, as part 08's p. 1302 and part 09's p. 1313). 1318, 1322 and 1325 stand at the first commentary line after the tables; 1319 "Those calamities *[p. 1319]* the Jews did experience" (ആ ആപത്തുകൾ / യഹൂദികൾ അനുഭവിക്കുകയും ചെയ്തു); 1323 "a stop was *[p. 1323]* put" (വിരാമ / മിട്ടു); 1324 "(…....), *[p. 1324]* is very noteworthy" (എന്നു പറഞ്ഞ / വാക്യം വളരെ ശ്രദ്ധേയമാകുന്നു); 1326 "will they *[p. 1326]* take into account" (വക / വെക്കുകയില്ല). Right.
- Honorifics: ﷺ printed 9 times (p. 1318 five, p. 1319 two, p. 1323 one, p. 1326 one); (r) 15 (p. 1318 Ibn Abi Hatim, Ibn 'Abbas; p. 1319 six: Hasan, Ibn Abi Hatim, Tabarani, Ibn 'Abbas, Bukhari, Abu al-Yaman; p. 1323 'Ubadah twice, Ibn Jarir; p. 1326 four: Abu Bakr, 'Umar, the Siddiq, 'Umar). The English has the same counts in the same places.
- Quran Arabic in the commentary: every phrase was checked by script against `data/quran-uthmani.json` (5:49 وَإِنَّ كَثِيرٗا مِّنَ ٱلنَّاسِ لَفَٰسِقُونَ; 5:51 بَعۡضُهُمۡ أَوۡلِيَآءُ بَعۡضٖ and وَمَن يَتَوَلَّهُم مِّنكُمۡ; 48:29 أَشِدَّآءُ عَلَى ٱلۡكُفَّارِ رُحَمَآءُ بَيۡنَهُمۡ, "Su: Fath" as printed); all byte-exact. Hand-typed Arabic kept plain as printed: قريضة والنضير, الجاهلية, حكم الجاهلية, كما فى ابن كثير, الله اعلم.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «52» (وَأَنِ ٱحۡكُم بَيۡنَهُم) = 5:49; «53» (أَفَحُكۡمَ ٱلۡجَٰهِلِيَّةِ) = 5:50; «54» (يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُواْ لَا تَتَّخِذُواْ ٱلۡيَهُودَ) = 5:51; «55» (فَتَرَى ٱلَّذِينَ فِي قُلُوبِهِم مَّرَضٞ) = 5:52; «56» (وَيَقُولُ ٱلَّذِينَ ءَامَنُوٓاْ) = 5:53; «57» (مَن يَرۡتَدَّ مِنكُمۡ عَن دِينِهِۦ) = 5:54; «58» = 5:55 is the next part. Offset 3 throughout; no split in this part.

- Commentary reference p. 1318 "ഈ വചനങ്ങൾ (52, 53)" = 5:49–50; TN in the reference form (plural). "47:38" and "Su: Fath" are other surahs. The verses.json TNs (book 52–57) and the group-marker TNs use the forms of parts 01–09. Right.

## Corrections made (before → after)

### Renderings aligned with earlier parts

1. വേണ്ടാ (p. 1323 "വേണ്ടാ, മുസ്‌ലിം ലോകത്തിന് …"): "Leave that aside:" → "Let that be;", as Al-Ma'idah part 06, Ali 'Imran parts 17 and 20 and Al-Baqarah part 07 (all "Let that be;").

### Wording

2. `verses.json` v. 52 "അങ്ങനെ, അവർ … ‘ഖേദക്കാരായിത്തീർന്നേക്കും": "so that they may become ‘regretful" → "so, they may become ‘regretful". അങ്ങനെ is "so / thus" (what follows as a result), not a purpose clause; "so that" made the regret Allah's purpose. The table's فَيُصۡبِحُواْ "അങ്ങനെ അവരായിത്തീരും" = "so they will become" already had it so.

### Formatting

3. The four Quran quotations in the commentary (5:49, 5:51 twice, 48:29) were plain; now bold, as all earlier Al-Ma'idah parts set Quran Arabic in the commentary (the hand-typed non-Quran Arabic stays plain).

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Rulings checked with special care

- **Judging by what Allah sent down (v. 49, p. 1318).** The command is emphasised not because the Prophet ﷺ might act against it, but so that the enemies give up hoping to make him deviate; the narration of Ka'b ibn Sa'd ("കഅ്ബുബ്നുസഅദ്", printed so) and three Jewish leaders (Ibn Jarir and Ibn Abi Hatim from Ibn 'Abbas): a ruling in their favour in return for their belief; "The Prophet ﷺ rejected this demand". If they turn away, some consequences of their sins here, the full punishment in the Hereafter; the Nadir banished, the Quraizah's "വലിയവർ" killed by the decision of the mediator they themselves appointed. Right.
- **The ruling of the Jahiliyyah (v. 50, p. 1319).** Jahiliyyah = the age of ignorance before Islam under the reign of shirk; the mushriks' only bases are ancestral customs and superstitions, their judges' only qualification lineage and strength of arm; People of the Scripture rejecting their Scripture's ruling degenerate into that system; "not only" the pre-Islamic rulings but "all rulings against the laws of Allah and of the Scripture" are the ruling of the Jahiliyyah; Hasan's saying and the hadith (the most hated: one who seeks the practice of the Jahiliyyah in Islam, and one who seeks to shed blood without justice; Tabarani from Ibn 'Abbas, Bukhari from Abu al-Yaman). All negatives right.
- **Not taking Jews and Christians as allies (vv. 51–53, pp. 1322–1324).** The hypocrites' bonds with the enemy side, especially the Jews, as a precaution for their future; the two readings of "Are these the ones who swore …"; works fruitless includes their alliances collapsing and their outward prayer and fasting becoming vain. The prohibition covers the Jews and the Christians in the same manner, the reason being "some of them are the kin friends of others" against Islam; "whoever takes them as friends is one of them" shows the mind's closeness to the enemies of Islam. The final distinction is kept exactly: harmony and amity with all non-Muslims (not only the People of the Scripture) is one ruling; not taking as friends those who keep grudge and enmity towards Islam is another; "they are separate, and one is not against the other". Right.
- **Apostasy and the people Allah loves (v. 54, pp. 1325–1326).** If some abandon Islam for kufr, no harm comes to Allah or His religion; Allah will bring a better group in their place (47:38). The six features (Allah loves them; they love Allah; lowly towards believers; dignified and majestic towards unbelievers, Su: Fath; they struggle in Allah's way, counting no loss of self or wealth; they fear no one's reproach, only Allah's). "Allah has not stated that … some group … will go back to kufr … or that they will not"; only that if it happens He will bring a better group; the Ridda under Abu Bakr (r), all except those around Madinah, the Quraish in Makkah and the Thaqif in Ta'if; 'Umar (r) and all at first of the opposing opinion. Right.

## Points the translator asked about

- **DOUBT p. 1319 അവരിൽ വലിയവരെല്ലാം**: kept. The image is clear; വലിയവർ can mean "the grown-ups (adults)" or "the great ones (leaders)"; the English reads "all the grown-up ones" with both options in the DOUBT.
- **TN p. 1325 മുസ്‌ലിംകളുമായി**: confirmed on the image ("മുസ്‌ലിംകളുമായി സ്നേഹബന്ധവും കൂട്ടുകെട്ടും പുലർത്തിപ്പോരുന്ന കപടവിശ്വാസികൾ"). The previous verses and their commentary (p. 1322 "ശത്രുവിഭാഗത്തോട് … സ്നേഹബന്ധവും മൈത്രിയും") speak of the hypocrites' bond with the enemies; an evident slip. TN kept.
- **Word tables with displaced Arabic chunks**: pairings confirmed (see above). The v. 53 bracketed combined gloss "[جَهۡدَ أَيۡمَٰنِهِمۡ തങ്ങളുടെ കഴിവു പ്രകാരമുള്ള സത്യം]" is printed inside the أَيۡمَٰنِهِمۡ entry; kept there, as printed.
- **Page markers (none for 1320 and 1321)**: confirmed (see above); the section heading stands on a page with no commentary, as part 08's p. 1302.
- **Slips mirrored with no TN**: മുസ്ലികളെ (p. 1323, "the Muslims"), രജ്ഞിപ്പിലും (p. 1324, "harmony"), യൊതൊരു (v. 53 table, kept in `ml`), قريضة (p. 1319, as printed for قريظة, kept plain). Meaning is not affected; practice of parts 05–09.
- **Unclosed quotes** in the v. 52 and v. 53 panels: mirrored in `ml` and `en`. **Panel «56» full stop** after എന്ന്: mirrored.
- **Renderings**: വേണ്ടാ aligned (correction 1); ബന്ധുമിത്രം "kin friend" as An-Nisa' part 17; പോരാ "Not only that"; ചൂട്ടുപിടിച്ചു കൊടുക്കുക "holding up torches for them" (literal) kept.
- **Reference (52, 53)** = 49–50: confirmed.
- **Honorifics ﷺ 9, (r) 15**: confirmed.
- **End**: confirmed (p. 1326 "… പറയാവുന്നതാണ്. الله اعلم", panel «58» = 5:55 follows on the same page).

## Checked and left as they are

- v. 49 table عَنۢ بَعۡضِ "ചിലതിനെ വിട്ട്, ചിലരിൽ നിന്ന്" ("away from some, from some"): the second gloss is printed ചിലരിൽ ("from some (persons)"), probably for ചിലതിൽ; the English "from some" keeps it neutral. Left.
- v. 54 table يَأۡتِي ٱللَّهُ "അല്ലാഹു വരും" "Allah will come" and بِقَوۡمٖ "ഒരു ജനതയെക്കൊണ്ട്" "with a people": literal word glosses, as printed. Left.
- p. 1325 "in their place … in their stead": the Malayalam has both അവർക്ക് പകരം and തൽസ്ഥാനത്ത്. Left.
- p. 1318 the narration's order: the conspirators' words open the quotation in print (‘നമുക്ക് മുഹമ്മദിനെ …’ എന്ന് … പറഞ്ഞുറച്ചു); the English opens the quotation with the narrator's clause and keeps every word. Left.
- `part.json` verses "49-54", pages "1317-1326", PDF pages "98-107": correct.

## Open doubts for the reviewer

1. **അവരിൽ വലിയവരെല്ലാം** (p. 1319): "all the grown-up ones (adults)" or "all the great ones (leaders)" among the Quraizah.
2. **Verse numbering**: as parts 01–09 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ബന്ധുമിത്രം / ബന്ധുമിത്രങ്ങൾ | wali / awliya' | kin friend(s) (as An-Nisa' 17) |
| മൈത്രി / മൈത്രീബന്ധം | tawalli | friendship / bond of friendship |
| ജാഹിലിയ്യത്ത് / അജ്ഞാനകാലം | al-jahiliyyah | the Jahiliyyah / the age of ignorance |
| മതഭ്രംശം | riddah | apostasy |
| എളിയവർ / വിനീതന്മാർ | adhillah | lowly ones / meek ones |
| പ്രതാപശാലികൾ / പ്രതാപവാന്മാർ / ഗൗരമുള്ളവർ | a'izzah | majestic ones / ones having dignity |
| സമരം ചെയ്യുക | jihad | struggle (as Al-Baqarah 49) |
| വേണ്ടാ, | — | Let that be; (as earlier parts) |
| പോരാ, | — | Not only that, |
