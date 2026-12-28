# Check: Al-A'raf part 18 (verses 187–190)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 179–189 (book pp. 1758–1768). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300 dpi crops were used for the v. 188 table (p. 1762), the 7:188 quotation and its dots (p. 1763), panels «189»–«190» (p. 1763), and the unbolded Arabic on pp. 1758–1759.
- **Boundaries.** Part 17 ends at the foot of p. 1757 and has no [p. 1758] marker. This part starts with panel «187» at the top of p. 1758 and carries [p. 1758]. It ends on p. 1768 with "… അല്ലാഹുവിന് പങ്കാളികളെ ഏർപ്പെടുത്തിയ മാതാപിതാക്കളെപ്പറ്റി അല്ലാഹു ചോദിക്കുന്നു:", directly above panel «191».
- **Groups.** [187] (panels and table p. 1758, commentary pp. 1758–1761), [188] (panel pp. 1761–1762, table and commentary pp. 1762–1763), the Section 24 heading (വിഭാഗം - 24, p. 1763), and [189–190] (panels pp. 1763–1764, table and commentary pp. 1764–1768). They match the book.
- **Files.** `part.json`, `verses.json` (4 verses), `words.json` (71 entries) and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. There are no footnotes in these pages.
- **Numbering.** Panels «187»–«190» match `data/quran-uthmani.json` 7:187–190.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Kept as printed: panel «187» second നിശ്ചമായും (the first is നിശ്ചയമായും) and പെട്ടന്നല്ലാതെ (the table has പെട്ടെന്നല്ലാതെ); panel «189» no stop after നടക്കുകയായി; v. 189 table "ഒരേ,.ഏക". Panel «189» "[ഭാര്യയെ] യും" and panel «190» "[നല്ല കു ട്ടിയെ]" have spaces only from line justification, so they are joined as [ഭാര്യയെ]യും and [നല്ലകുട്ടിയെ].
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. 187: لِوَقۡتِهَآ = അതിന്റെ സമയത്തേക്ക് (സമയത്ത്), إِلَّا هُوَ = അവനല്ലാതെ. 188 (300 dpi): نَفۡعٗا = ഒരു ഉപകാരത്തെയും, وَلَا ضَرًّا = ഉപദ്രവത്തെയുമില്ല. These are the same as in the file.
- **Quran Arabic (byte-exact check).** A script confirmed that every bold Arabic segment in `commentary.md` is in `data/quran-uthmani.json` byte for byte (plain `seg in text`, no normalisation): 7:187 ×4, 16:77, 47:18, 7:188, 7:189 ×3, 30:21, 7:190 ×5, 7:191 ×2, 12:82, 2:49. Every `words.json` `ar` is a byte-exact substring of its verse. None needed re-copying. Each hand-typed quotation has the same words as its verse and differs only in spelling and vowel marks: فَقَدْ جَاءَ أَشْرَاطُهَا (47:18), مِنْ نَفْسٍ وَاحِدَةٍ (7:189), وَاسْأَلِ الْقَرْيَةَ (12:82) and نَجَّيْنَاكُمْ مِنْ آلِ فِرْعَوْنَ (2:49). So they take the data-file form with no TN, as in Al-An'am part 05 (يَتَوَفَّاكُمۡ printed with an alif). The book gives no reference for 12:82 or 2:49, and the English gives none either. The data file was searched for نَجَّيۡنَٰكُم مِّنۡ ءَالِ فِرۡعَوۡنَ and the only match is 2:49 (7:141 and 14:6 have أَنجَيۡنَٰكُم and أَنجَىٰكُم).
- **References.** Nahl 77 (16:77), Muhammad : 18 (47:18) and (30:21) were read in the data file; each is the verse quoted. "The first verse of Surat al-Hajj": the words quoted are from 22:1 (its end) and 22:2. The TN that says so is kept.
- **Unbolded Arabic.** سَاعَة, السَّاعَة, ال (pp. 1758–1759), حَفِي, يوم القِيمة واليوم الآخر (p. 1759), ماالمسؤل عنها باعلم من السائل and بعثت انا والساعة كهاتين (p. 1761), نَفْس, من جنس واحد (p. 1764), الضمائر and the hypothetical dual عَمَّا يُشْرِكَانِ (p. 1766, not a Quran quotation, so not bold), and عبد العزى, عبد شمس, عبد الحسين, عبد النبى (p. 1766), عبد الحارث and ضمير (p. 1767) all match the images.
- **Page markers.** [p. 1758]–[p. 1768] are present, one per page. [p. 1758], [p. 1762] and [p. 1764] are at the start of the commentary on those pages, because those pages open with panels or tables. [p. 1759] was moved to the split before എന്ന് പറയുമ്പോൾ (correction 5). [p. 1760] is at ലോകാ | വസാനം, [p. 1761] before "when Jibril (a) asked", [p. 1763] at സംഭവി | ക്കുമെന്ന്, [p. 1765] at എന്ന | ത്രെ, [p. 1766] at "ones | that concern", [p. 1767] at "kept | making", and [p. 1768] at ശരിവെ | ക്കുകയും.
- **Honorifics.** Counted on the images: ﷺ 12 (p. 1759 ×1; 1760 ×2; 1761 ×5; 1762 ×2; 1767 ×1; 1768 ×1); (a) 11 (Jibril ×3, Adam and Hawwa' ×8); (r) 7 (Razi ×3, Ibn Kathir ×2, Ibn 'Abbas, Hasan Basri). The English has the same counts.

## Translator's points, decided on the images

1. Start, end, groups and the Section 24 heading: confirmed (see above).
2. Panel «187» നിശ്ചമായും and പെട്ടന്നല്ലാതെ, which differs from the table's spelling: confirmed as printed. Both are kept.
3. Joined brackets in «189»/«190», "ഒരേ,.ഏക", and no stop after നടക്കുകയായി: confirmed (see Malayalam).
4. Panel «190» ഉണ്ടാക്കി(ത്തീർത്തു.): the "and" in "(and set up.)" is not printed. Because of the English word order, the printed stop also fell in the middle of the sentence, and the verse then ran on with no stop before "But Allah". This was changed to the Malayalam order, with the bracket's stop at the end of the sentence (correction 3).
5. Table pairings: confirmed (see Word tables).
6. Unbolded Arabic: confirmed (see above).
7. Hand-typed quotations in data-file form: confirmed, and no reference is claimed that the book does not give. The 12:82 TN was removed for consistency (correction 9).
8. p. 1763 ellipsis: at 300 dpi the four dots are to the left of الۡغَيۡبَ, so they come after the Arabic in reading order. This matches the file.
9. Mirrored quirks: confirmed. These are the unclosed bracket after "nearness-speed-" (p. 1760), the missing stops after (Bu.Mu) (pp. 1760, 1761), the unclosed bracket after "(Muhammad : 18)" (p. 1761), the singular "among this sign" (ഈ അടയാളത്തിൽ, p. 1761), the missing stop after "Su: Nisa'" (p. 1764), the unclosed bracket after "(30:21)" (p. 1765), and the closing quotation mark after "....’" with no opening mark (p. 1768). The missing stop on p. 1759 after (يوم القِيمة واليوم الآخر) is now mirrored too (correction 6).
10. Supplied subjects: checked. One more was supplied: "we have also explained" on p. 1764, where the sentence before has നാം (correction 8). Other subjectless verbs about general word usage (ഉപയോഗിച്ചു വരുന്നു, ഉപയോഗിക്കാറുള്ളത്, ഉപയോഗിക്കുന്നത്, pp. 1758–1759) are left as "is used". See Points for the reviewer.
11. Renderings: "the final Hour" for അന്ത്യസമയം, as Al-An'am part 04. nazhika and vinazhika are transliterated, as in earlier parts. "the People of the Scripture" for വേദക്കാർ, "Tabi'is", "holy men" for ദിവ്യന്മാർ (as Ali 'Imran 15), and "installations" for പ്രതിഷ്ഠകൾ (settled) are kept. രാജ്യം is "country" for القرية; it stays because the Malayalam word is രാജ്യം. "end of time" for കാലാവസാനം and "common people" for പാമരന്മാർ are phrases that also appear in earlier parts. ലക്ഷണങ്ങൾ "indications" is kept apart from അടയാളം "signs". Yesudas, Suryadas and Chandradas are transliterated. See New terms.
12. DOUBTs ഗണിതക്കാർ (reworded: the old text said the word stands "beside astrologers", but astrologers are named only in the next sentence), താഴെ സൂറത്തുകളിൽ and വെളിപാട് are kept. The 22:1–2 TN is kept. The 12:82 TN was removed (correction 9).
13. Page markers and honorifics: confirmed (see above).
14. Sentence order in the long sentences on pp. 1759–1760, 1764 and 1766 was checked. Nothing is lost except ഭൂലോകത്തുള്ള on p. 1759 (correction 4).

## Corrections made (before → after)

1. Panel «187» en: "(O Prophet) they ask you as though" → "(O Prophet,) they ask you as though" (settled rendering, as in parts 15–17).
2. Panel «188» en: "(O Prophet) say :" → "(O Prophet,) say :".
3. Panel «190» en: "a good one [a good child], they made (and set up.) some partners for Him in what He had given them But Allah" → "a good one [a good child], in what He had given them, they made (up) some partners for Him. But Allah". The unprinted "and" was removed, and the stop now ends the sentence.
4. p. 1759: "even if all the scientists, mathematicians" → "even if all the scientists in the world, mathematicians" (ഭൂലോകത്തുള്ള was not translated).
5. p. 1758–1759 marker: "When السَّاعَة is said by adding also the particle ال (al), *[p. 1759]* it denotes" → "When, adding also the particle ال (al), السَّاعَة *[p. 1759]* is said, it denotes". The page break is between السَّاعَة and എന്ന് പറയുമ്പോൾ.
6. p. 1759: "(يوم القِيمة واليوم الآخر). It is intending" → "(يوم القِيمة واليوم الآخر) It is intending". The print has no stop here; it is mirrored, as settled practice says.
7. p. 1761: "Their meaning is not that the Prophet ﷺ had some foreknowledge" → "… has some foreknowledge" (ഉണ്ടെന്നല്ല, present). Also "will not say anything at all of the unseen" → "will not say any hidden matters at all" (മറഞ്ഞ കാര്യങ്ങളൊന്നും; elsewhere in the part "the unseen" stands for അദൃശ്യം).
8. p. 1762: "even to my own self" → "even to my own body" (എന്റെ സ്വന്തം ദേഹത്തിന്). p. 1764: "The purport of what He said, … ( **وَجَعَلَ مِنۡهَا زَوۡجَهَا** ), has also been explained there already." → "We have also explained there already the purport of what He said, … ( **وَجَعَلَ مِنۡهَا زَوۡجَهَا** )." (active വിവരിച്ചു കഴിഞ്ഞിട്ടുണ്ട്, with the subject നാം from the sentence before).
9. p. 1766: removed "*[TN: printed وَاسْأَلِ الْقَرْيَةَ, written with an alif; the words are from 12:82.]*". The printed words are the verse's words and differ only in spelling. The 2:49 quotation beside it has the same kind of difference (نَجَّيْنَاكُمْ with alif) and has no TN.
10. p. 1767: "that the two of them set up partners to Allah ( **جَعَلَا لَهُۥ شُرَكَآءَ** )" → "that the two of them made partners for Allah ( … )". The print has ഉണ്ടാക്കി here; "set up" is kept for ഏർപ്പെടുത്തി on pp. 1766 and 1768.
11. p. 1759 DOUBT on ഗണിതക്കാർ reworded (see point 12).
12. `part.json`: status "checked", checked_on 2026-12-28.

## Open DOUBTs and TNs

- DOUBT p. 1759 ഗണിതക്കാർ "mathematicians" (may mean horoscope-casters). Kept, reworded.
- DOUBT p. 1760 താഴെ സൂറത്തുകളിൽ "in the surahs below". Kept.
- DOUBT p. 1761 വെളിപാട് "appearance". Kept.
- TN p. 1760 "the words quoted are from 22:1–2". Kept.

## New terms (for the reviewer)

- കിണഞ്ഞന്വേഷിക്കുക "search hard" (panel and table 187, p. 1759); നാഴിക, വിനാഴിക "nazhika, vinazhika"; ഗുരുത്വപൊരുത്തം "grace and approval"; ചവിട്ടുപടി "stepping-stone"; നാമമാത്ര ശിർക്ക് "nominal shirk"; ഉണ്ടാക്കി(ത്തീർത്തു.) "made (up)".

## Points for the reviewer

- In the word-usage paragraph on pp. 1758–1759, three subjectless active verbs (ഉപയോഗിച്ചു വരുന്നു, ഖുർആനിൽ … ഉപയോഗിക്കാറുള്ളത്, ഉപയോഗിക്കുന്നത്) stay as English passives ("is used"). Their implied subject is general usage, the Quran, or Allah, and the context does not settle which.
- Panel «190»: "made (up)" for ഉണ്ടാക്കി(ത്തീർത്തു.) is the checker's choice. The bracket completes the compound ഉണ്ടാക്കിത്തീർത്തു ("made, brought about"). Another rendering may read better.
- രാജ്യം is "country" for القرية in 12:82, and രാജ്യക്കാർ is "the people of the country", following the Malayalam words as printed.
