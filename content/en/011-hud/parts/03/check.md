# Check: Hud part 03 (verses 25–41; Section 3 and the start of Section 4)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Hud part 01 and 02 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/11. Hud.pdf`, PDF pp. 21–33 = book pp. 2167–2179. PDF pp. 21–28 (book 2167–2174) were read in 300 dpi crops (each page in three overlapping strips). PDF pp. 29–33 (524×708 pt, with a text layer) were read at 150 dpi, with the `ml2uni.py` text for spelling. I compared every sentence of `commentary.md` with the page images, in order, and every `verses.json` and `words.json` `en` with its Malayalam.
- **Image-transcribed Malayalam.** PDF pp. 21–28 have no Malayalam text layer. I compared every word of the verse `ml` for vv. 25–36 and the table `ml` for vv. 25–35 with the 300 dpi crops. All of them match the print, including the print's own forms: എനി (v. 32 panel and table, v. 36 panel), the opening ’ in v. 31 ’അവർക്ക്, the separated virama in വഹ്‌യ്, and the space in "മുക്ക(മുക്കി നശിപ്പിക്ക)പ്പെടുന്ന വരാകുന്നു." (v. 37 table). The vv. 37–41 Malayalam was compared with the images and the text layer, and also matches. The site text (`/mnt/project-files/site-text/011/`) was used only as a cross-check.
- **Boundaries.** The part starts on p. 2167 with "വിഭാഗം-3" and "നബിﷺയെയും, ഖുർആനെയും നിഷേധിക്കുന്ന …", directly below the end of part 02's v. 24 commentary. It ends on p. 2179 with "… സ്ഥാപിതമായതാണ് താനും." above panel «42». The groups are [25–27], [28], [29–31], [32], [33–34], [35] (Section 3) and [36–37], [38–39], [40–41] (Section 4), each a panel, a word table and its commentary. Confirmed.
- **Page markers.** [p. 2168]–[p. 2179], one per page, each where the page's commentary starts. The *[p. 2167]* at the start was removed, because part 02 already carries it (correction 1). One marker was moved (correction 4).
- **Footnotes.** None on these pages.
- **Quran Arabic (byte-exact check).** A script checked every bold segment with plain `seg in text`, no normalisation. All 11 Quran segments occur byte for byte: رَحۡمَةٗ, بِأَعۡيُنِنَا وَوَحۡيِنَا, ذَاتِ أَلۡوَٰحٖ وَدُسُرٖ (54:13), جَآءَ أَمۡرُنَا, وَفَارَ ٱلتَّنُّورُ, فَارَ ٱلتَّنُّورُ, ٱحۡمِلۡ فِيهَا مِن كُلّٖ زَوۡجَيۡنِ ٱثۡنَيۡنِ, إِلَّا مَن سَبَقَ عَلَيۡهِ ٱلۡقَوۡلُ, مَجۡرٜىٰهَا, ٱرۡكَبُواْ فِيهَا, بِسۡمِ ٱللَّهِ. The 12th bold segment is the formula **الله اعلم** (p. 2174), which stays bold and untranslated. All 202 `words.json` `ar` are byte-exact. Joined per verse, they give verses 25–41 in full, apart from the pause marks and the ۞ before v. 41, which are dropped. Non-Quran Arabic (جملة معترضة, تَنُور, وَطِيس, حمى الوطيس, مَجْرَاهَا) is plain.
- **Honorifics.** Printed ﷺ 7 (p. 2167 1; p. 2168 3; p. 2169 1; p. 2174 2), (റ) 6 (p. 2168 Abu Sufyan ×2; p. 2174 Qatadah, Razi; p. 2178 Ibn 'Abbas, Ibn Kathir), (അ) 17. The English has ﷺ 7, (r) 6, (a) 17.

## Translator's points, decided

1. **Image transcription.** Confirmed word by word (see above). No differences were found.
2. **Print quirks kept.** എനി is rendered by sense ("now", "any more"), as in earlier parts. The ’ used as an opening quote (v. 31, v. 37, p. 2178) is kept in the `ml`. The missing closing quotes and the missing stop in the v. 40 panel after "(കയറ്റിക്കൊള്ളുക)" are mirrored with no TN (settled practice).
3. **p. 2174 പറഞ്ഞുണ്ടാക്കുന്നതാകയാൽ.** The 300 dpi crop clearly shows ആകയാൽ ("since"). Read literally, the sentence has the Prophet Nuh (a) say that he *is* making it all up, which reverses the meaning. The verse it explains says "if I have fabricated it", and the site text reads പറഞ്ഞുണ്ടാക്കുന്നതായാൽ (I checked this in `011_028-049.txt`). Settled practice says a slip that reverses meaning gets a TN. So "If" with the TN is kept. I verified the TN's wording and it is accurate.
4. **Stray stop on p. 2174** ("… അഭിപ്രായത്തിൽ ഈ വചനം. നൂഹ് (അ)നെയും …"). The sentence runs on to "… ഇടവാക്യ(جملة معترضة)മാണിത്.", and the site has a comma there. It is read across, with no TN (a mirrored punctuation slip that leaves the meaning certain).
5. **54:13 ذات الواح ودسر.** The print is unvowelled and has the same letters as the verse. The print's ا for أ and its full ا for the dagger alif are spelling forms, not added or dropped letters. Part 02 treated الاشهاد for ٱلۡأَشۡهَٰدُ the same way. So it is bold in the data-file form, with no TN.
6. **فَارَ ٱلتَّنُّورُ sliced inside وَفَارَ.** The print itself quotes فَارَ التَّنُّورُ without the و. It is a byte-exact substring of 11:40, as Yunus 05's مَا تُغۡنِي was. Kept.
7. **ZWNJ in വഹ്‌യ്.** The image shows a separated virama (v. 36 and v. 37 panels, the tables, and p. 2175). Kept.
8. **Supplied subjects.** "He goes on to describe" (p. 2167, വിവരിക്കുന്നത്, Allah), "He also specially reminded him" (p. 2175, ഉണർത്തുകയും ചെയ്തു, Allah) and "I see no way" (p. 2173, Nuh's own speech): each stands for an active verb with no printed subject, and the subject is clear from the context. In the v. 31 table, لِلَّذِينَ تَزۡدَرِيٓ "about those they disregard": "they" is the eyes of the next entry, and English needs a subject for the relative clause. Kept. The v. 38 table's "whenever they walk" is kept on the same ground. Passives are kept where no subject is printed ("it is stated" for the Bible, "have been explained").
9. **Renderings.**
   - അഹന്ത: "egotism", as settled in Al-Baqarah part 44 and Al-A'raf (the draft had "haughtiness") (corrections 2, 4, 8). ഔദ്ധത്യം is now "haughtiness", as that same term table has it (the draft had "insolence").
   - ദുരഭിമാനം "conceit": kept, as Hud part 01 has അഹങ്കാരവും ദുരഭിമാനവും "arrogance and conceit".
   - Kept: ധിക്കാരി "defiant one" and ധിക്കാരം "defiance" (as earlier parts); യോഗ്യത "merit"; ആരോപണം "accusation"; ആക്ഷേപം "objection"; മഹാനുഭാവൻ "great personage" and മഹാത്മാക്കൾ "great souls" (as earlier checks); ഇടവാക്യം "interjected sentence" (as earlier); ഇസ്‌റാഈലീ വാർത്തകൾ "Isra'ili reports"; രിവായത്തുകൾ "riwayahs" (as earlier); ഖജാനകൾ "treasuries"; നിങ്ങളുടെ മേൽ "upon you" (v. 26 panel and table, literal as the tables' "upon").
10. **Page markers.** Part 02's commentary already has *[p. 2167]* (before "He has likened …"). At-Tawbah parts 02–05 and Al-A'raf part 07, which also start mid-page, carry no repeated marker. So the marker was removed here (correction 1).
11. **References.** Checked: 43:23 (the affluent of every town clung to their fathers' ways), 29:14 (950 years), Su: Nuh, Suratul Qamar (54:13, planks and nails), "the 40th verse" (11:40), Su: Tahrim v. 10 (the wives of Nuh and Lut). Genesis 6:14–16: v. 15 gives 300 × 50 × 30 cubits and v. 16 gives three decks. "(ഉൽപത്തി 6 ൽ 14- 16)" is now "(Genesis 6, at 14- 16)", the form of "(Genesis: 2, at 9)" in earlier parts (correction 9).
12. **Print over site.** The image was followed everywhere. For example, the site has (സ്വ) for ﷺ and reads ഇമാം റാസീ (റ) without "ഇമാം റാസിയും"; the print was followed.

**مَجۡرٜىٰهَا TN (p. 2179).** The print types مَجْرِيهَا: vowelled, with the same letters as the verse. Its ي and the data file's ى are two spellings of the same letter yā', not an added or dropped letter, as with ا/أ and the dagger alif in point 5. By the settled rule (hand-typed Quran words equal to the verse take the data-file form with no TN), I removed the TN (correction 10). The bold data form is the Hafs reading Majriha that the author names.

## Corrections made (before → after)

1. p. 2167: "*[p. 2167]* Like these mushriks …" → "Like these mushriks …" (part 02 carries [p. 2167]).
2. p. 2168, അവരുടെ അഹന്തയും മൂഢതയും: "their haughtiness and their stupidity" → "their egotism and their stupidity".
3. p. 2168, അതാകട്ടെ, … ധരിച്ചുവശായതുമാണ്: "and that too is because they have been deluded into believing" → "and that, moreover, is by their having been deluded into believing" ("because" was not printed; അതാകട്ടെ is "and that, for its part").
4. p. 2168, അഹന്തയും ദുരഭിമാനവും: "the haughtiness and the conceit" → "the egotism and the conceit".
5. p. 2168/2169: "those who believed in the Prophet Nuh (a) *[p. 2169]* were shoemakers and the like; Allah knows." → "… were shoemakers and the like *[p. 2169]*; Allah knows." (p. 2169 starts at "-യിരുന്നുവെന്നാണ് പറയപ്പെടുന്നത്; അല്ലാഹുവിനറിയാം").
6. p. 2170, അദ്ദേഹം തുടരുന്നു:-: "He continues:-" → "he continues:-" (the Prophet Nuh (a), not Allah).
7. p. 2172, (5) … ഒരിക്കലും ഉണ്ടാകാവതല്ല: "no one will ever come to have either of those two" → "no one can ever have either of those two".
8. p. 2172, അഹന്തയും, ഔദ്ധത്യവും, പരിഹാസവും: "Their haughtiness, and insolence, and mockery" → "Their egotism, and haughtiness, and mockery".
9. p. 2176: "(Genesis 6, 14- 16)" → "(Genesis 6, at 14- 16)".
10. p. 2179: removed the TN "the print types this word مَجْرِيهَا; the bold form is the word as it stands in verse 41." (see above).
11. `verses.json` v. 33, (അവനെ) അശക്തരാ(ക്കി തോൽപി)ക്കുന്നവരല്ലതാനും: "you are not ones who can render (Him) powerless (and defeat Him)" → "you are not ones who render (Him) powerless (and defeat)" ("can" and the final "Him" were not printed; as part 02's v. 20).
12. `words.json` v. 40 سَبَقَ عَلَيۡهِ (അവരുടെമേൽ മുൻകഴിഞ്ഞിരിക്കുന്നു): "has gone before against them" → "has gone before upon them" (settled: "upon" for … മേൽ in tables, as part 02's correction 23).

## Open doubts and TNs

- 0 DOUBTs.
- 1 TN: p. 2174 പറഞ്ഞുണ്ടാക്കുന്നതാകയാൽ, rendered "If".

## New terms

- അഹന്ത "egotism" and ഔദ്ധത്യം "haughtiness" (settled earlier, first used in Hud here).
- ഇടവാക്യം (جملة معترضة) "interjected sentence".
- വത്വീസ് / حمى الوطيس "(the oven seethed)".

## Points for the reviewer

- p. 2174: the print's ആകയാൽ ("since") is rendered "If", with a TN. The literal text would have Nuh (a) admit fabrication.
- مَجۡرٜىٰهَا (p. 2179): no TN for the print's مَجْرِيهَا (same letters; ي/ى treated as spelling). If the reviewer prefers the print's spelling to be noted, the TN can be restored.
- v. 31 and v. 38 tables: the supplied "they" ("those they disregard", "whenever they walk") is English grammar for a Malayalam participle with no subject.

## Script checks

- 17 of 17 verse `ml` (vv. 25–41) and 202 of 202 table `ml` compared word by word with the images (vv. 37–41 also against the text layer).
- All 202 `ar` are byte-exact and joined to verses 25–41. 11 of 11 bold Quran segments are byte-exact, plus the bold formula الله اعلم.
- Honorific counts: ﷺ 7, (r) 6, (a) 17.
- `npm run check` passes (exit 0).
