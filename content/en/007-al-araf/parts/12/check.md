# Check: Al-A'raf part 12 (verses 141–145)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 117–128 (book pp. 1696–1707). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300–400 dpi crops were used for the v. 142 table (സഹോദൻ), the 50:22 and 39:47 lines on p. 1702, the Arabic word forms on pp. 1704–1705 and the 6:91/39:67 quotation on p. 1705.
- **Boundaries.** Part 11 ends on p. 1696 with "… നേർമാർഗവും തന്റേടവും നൽകട്ടെ. ആമീൻ" and carries the [p. 1696] marker. This part starts directly below it with panel «141», so it has no [p. 1696] marker. It ends at the top of p. 1707 with "… അവരെ വെറുതെ വിട്ടേക്കുമെന്ന് അവർ ധരിക്കേണ്ട എന്നുള്ള ഒരു താക്കീതാണ് അവസാനത്തെ വാക്യം.", directly above panel «146». The top of p. 1707 is the end of the v. 145 commentary, so ending at v. 145 is right. Ending at v. 144 (foot of p. 1705) would have cut the v. 145 group off from its commentary. Nothing is missing at either end.
- **Groups.** [141], the Section 17 heading (വിഭാഗം - 17, p. 1697, before panel «142»), [142], [143–144], [145]. Each matches the book's panels, tables and commentary.
- **Files.** `part.json`, `verses.json` (5 verses), `words.json` and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. Both footnotes on p. 1698 ((\*) Harun the elder brother; (\*\*) the forty days and nights in the Bible) are present, each after its paragraph.
- **Numbering.** Panels «141»–«145» match `data/quran-uthmani.json` 7:141–145.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Kept as printed: panel «143» "(അതായത്:)" before എന്നിട്ട്; panel «144» "[റബ്ബ്]പറഞ്ഞു", "[സ്വീകരിച്ചു ]" and no final stop; panel «145» "അതായത്.,"; v. 142 table സഹോദൻ (confirmed at 300 dpi); v. 143 table പർവ്വത്തിന്.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. Every `ar` is a byte-exact substring of the data file.
- **Quran Arabic (byte-exact check).** A script confirmed that every bold Arabic segment in `commentary.md` occurs byte for byte (plain `seg in text`, no normalisation) in the verse it quotes: 7:143 (×11), 7:144, 50:22, 39:47, 75:22, 75:23, 83:15, 2:55, 7:155 (ٱلرَّجۡفَةُ). The 6:91 form was changed to the 39:67 form (correction 6). الله اعلم (p. 1699) and معاذ الله (p. 1705) are bold formulas, untranslated. The p. 1706 فَخُذۡ مَآ ءَاتَيۡتُكَ is printed partly unvowelled. Its wording matches 7:144, so it has no TN. The dots of the abridged quotations are placed as printed: after 50:22, 7:143 وَلَٰكِنِ…, فَلَمَّا تَجَلَّىٰ…, فَلَمَّآ أَفَاقَ… and 2:55, and before 39:47 (which starts mid-verse).
- **Unbolded Arabic word forms.** Checked on 300–400 dpi crops. p. 1698: لَيۡلَةٌ, يَوۡمٌ, نَهَار. p. 1704: صَاعَقَة (fatha on the ع, as the TN says) and رَجۡفَةُ. p. 1705: اَرِنِي، اَنْظُرْ / اَرِهِمْ، يَنْظُرُوا / اَرِنَا، نَنْظُرْ. The vowels match the print.
- **Page markers.** [p. 1697]–[p. 1700], [p. 1702], [p. 1704]–[p. 1706] are at the first commentary line of each page. [p. 1701] is at the word break ഏറ്റുവാ | ങ്ങുവാൻ ("in order to | receive"), [p. 1703] at ക്വുർആൻ വചന | ങ്ങൾ ("some Quran | verses") and [p. 1707] at പറഞ്ഞു | കാണുമെങ്കിലും ("saying | many things"). All are correct.
- **Honorifics.** Counted on the images: (a) 34 (the text layer gives 7+4+2+2+5+9+4+1 for pp. 1698, 1700–1706), (r) 8 (Ibn Juraij, Ibn 'Abbas, Abu Sa'id al-Khudri, Muslim, Ibn Jarir, Anas, Hakim, Imam Razi), ﷺ 2 (pp. 1701, 1703). The English has the same.

## Translator's points, decided on the images

1. End at v. 145 (top of PDF p. 128): confirmed (see Boundaries).
2. Quran quotations: all byte-exact. The 6:91 form was replaced by the 39:67 form (correction 6). The 50:22 and 2:55 quotations are abridged only by the printed dots, and their wording matches the verse, so they have no TN, as in earlier parts.
3. Unbolded word forms: the vowels match the print (see above).
4. Word tables: the pairings are right. സഹോദൻ and പർവ്വത്തിന് are kept in `ml` and rendered by sense.
5. Panel quirks «143», «144», «145»: confirmed on the image. They are mirrored with no TN.
6. Letter slips പറഞ്ഞിരിക്കകൊണ്ട്, ശ്രഷ്ഠത, നിശ്ചത, അസംഭ്യവം, പരോഗമിച്ചു, മാദ്ധ്യ: rendered by sense with no TN. None of them reverses the meaning.
7. Unclosed brackets on pp. 1702–1703 (the 50:22, 39:47, 75:22–23 and 83:15 glosses): mirrored, no TN.
8. Supplied subjects: "He sent him to Fir'aun as a Rasul" (p. 1700), "we do not intend … We will quote" (p. 1704), "that He will let them off freely" (p. 1707) and "He states about this in Su: Taha" (p. 1698) are kept. Each verb is active in the Malayalam and the subject is clear from the context. On p. 1704, "that the mountain was made dust upon dust" was made active (correction 3).
9. Renderings: "your female (children)" matches Al-Baqarah 2:49. "wasiyyah", "the Mu'tazilah" and "rationalists" match the earlier parts. ദൗത്യങ്ങൾ "missions" matches Al-A'raf parts 07–08. തോന്നിയവാസികൾ "the wayward" matches Ali 'Imran, Al-Ma'idah and Al-Baqarah. അക്രമികൾ "the wrongdoers" matches Al-An'am. "Supremely Holy [praise to You]" follows the printed bracket; earlier parts also use "Supremely Holy" for സുബ്ഹാനക glosses. "Surat al-Baqarah 55" (സൂറത്തുൽ ബക്വറഃ, in full), "Al-Baqarah 55" (അൽബക്വറഃ), "Su: Qaf" and "Su: Shura" (abbreviated) are all kept.
10. p. 1704: the thunderbolt sentence keeps the printed order. "dust upon dust" for പൊടി പൊടിയാക്കി / പൊടി പൊടിയായി is kept (reviewer point).
11. p. 1705: the cleft sentence "it was not that … that he ought to have said" is kept. It mirrors "… അല്ല അദ്ദേഹം പറയേണ്ടിയിരുന്നത്".
12. DOUBTs and TNs, all kept:
    - Panel «143» അതു: the Arabic and the table have "He".
    - v. 143 table തുരുമ്പ് "crumbs": തുരുമ്പ് also means a speck or scrap, so "crumbs" is likely right. The DOUBT is left for Rizwin.
    - p. 1703 "… എന്നല്ല എന്നും": read literally, it reverses the argument. The English follows the print.
    - p. 1704 run-on attribution.
    - TN p. 1704 صَاعَقَة: the fatha is confirmed at 400 dpi.
    - TN p. 1705: reworded for the 39:67 form (correction 6).
13. Footnotes: both are present. "(Exodus : 7, at 7)" and "(Exo:34, at 28)" follow the printed full and abbreviated forms (പുറപ്പാട് / പുറ:). Pharaoh, Moses, Aaron and Jehovah follow the Bible names policy of the earlier parts (usual English forms in Bible passages).
14. Page markers and honorifics: confirmed (see above).

## Corrections made (before → after)

1. p. 1701: "Give this humble one too the great good fortune of seeing You once !" → "Give this humble one the great good fortune of seeing You once as well !". The കൂടി ("also") goes with the good fortune (in addition to the speech), not with "this humble one".
2. p. 1703: "will You destroy us for what the fools among us did" → "do You destroy us …". This keeps the printed present നശിപ്പിക്കുന്നുവോ.
3. p. 1704: "and what was said in this verse, that the mountain was made dust upon dust" → "… that He made the mountain dust upon dust". The Malayalam is active (മല പൊടി പൊടിയാക്കി, جَعَلَهُۥ).
4. p. 1704: "it is certain that the Prophet Musa (a) did not have so much stupidity" → "… does not have so much stupidity". This keeps the printed present (ബുദ്ധിമോശം … ഇല്ലെന്ന്).
5. p. 1705: "One more matter connected with the context also seems to need to be pointed out here." → "… also seems to need alerting about here." ഉണർത്തുക is "alert" (part 11, correction 12). ചൂണ്ടിക്കാട്ടുക ("point out") is a different word.
6. p. 1705: **وَمَا قَدَرُواْ ٱللَّهَ حَقَّ قَدۡرِهِۦٓ** (6:91 form) → **وَمَا قَدَرُواْ ٱللَّهَ حَقَّ قَدۡرِهِۦ** (39:67 form, copied byte for byte from the data file). At 400 dpi the print has قَدْرِهِ with no maddah, which is the 39:67 form. The TN now reads: "no reference is printed. These words stand in 39:67 and 6:91 (6:91 has قَدۡرِهِۦٓ), and without وَ in 22:74; the form of 39:67 is given, as it matches the print."

## Open DOUBTs and TNs

- DOUBT panel «143» അതു ("it") as the subject of പൊടിയാക്കി, against جَعَلَهُۥ / the table's (അവൻ).
- DOUBT v. 143 table دَكّٗا തുരുമ്പ് "crumbs".
- DOUBT p. 1703 "… കഴിയുകയില്ല എന്നല്ല എന്നും" (reads as the reverse of the argument).
- DOUBT p. 1704 run-on sentence (who says the two എന്നും clauses).
- TN p. 1704 صَاعَقَة printed with a fatha on the ع.
- TN p. 1705 unreferenced quotation, given in the 39:67 form.

## New terms (for the reviewer)

- ഇടിത്തീ "thunderbolt" (as earlier parts); കമ്പനം "quake"; ഭൂകമ്പം "earthquake".
- മുഅ്തസിലികൾ / മുഅ്തസലികൾ "the Mu'tazilah"; യുക്തിവാദികൾ / യുക്തിവാദക്കാർ "rationalists".
- പൊടി പൊടിയാകുക "become dust upon dust"; തരിപ്പണമാകുക "be shattered to pieces".
- കൊള്ളരുതായ്മകൾ (of an argument) "absurdities" (part 11 has "misconduct" for conduct).
- Transliterations: lailah, yawm, nahar (in Arabic script), wasiyyah.

## Points for the reviewer

- "dust upon dust" for പൊടി പൊടിയായി: Rizwin may prefer "turned to fine dust".
- p. 1703 DOUBT: if Rizwin agrees that the sense is "the intent … is only that you cannot see Me in this world", the English could follow the sense with a TN.
- v. 143 table തുരുമ്പ്: if "crumbs" (speck, scrap) is accepted, the DOUBT can be removed.
- The 39:67 form chosen for the unreferenced quotation on p. 1705 (6:91 differs only by the maddah).
