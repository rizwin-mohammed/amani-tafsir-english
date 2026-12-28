# Check: Al-A'raf part 08 (verses 80–89)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 74–85 (book pp. 1653–1664). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. The Arabic names on pp. 1658–1659 (معان, يترون, رعوئيل) were also read on 300 dpi crops.
- **Boundaries.** Part 07 ends on p. 1653 with "… അതെന്നു മൊത്തത്തിൽ മനസ്സിലാക്കാം. الله اعلم" and carries the [p. 1653] marker. This part starts directly below it with panel «80», so it has no [p. 1653] marker. It ends on p. 1664 with "… മതത്തിൽ ഭിന്നിപ്പുണ്ടാക്കി എന്നുള്ള ആരോപണം തുടങ്ങിയതുമെല്ലാം.", directly above panel «90». Nothing is missing at either end.
- **End point.** The part starts on PDF p. 74, so the suggested end is PDF p. 84. The [85–87] group ends on PDF p. 82 and the [88–89] group ends on PDF p. 85. PDF p. 85 is the nearer of the two. Section 11 runs on past v. 93, which is further away still. Stopping at v. 89 is correct.
- **Groups.** The groups are [80–81], [82], [83–84], the Section 11 heading (വിഭാഗം - 11, p. 1656, before panel «85»), [85–87], the Juz' 9 heading (ജുസ്ഉ് - 9, p. 1661, before panel «88») and [88–89]. Each matches the book's panels, tables and commentary. The standalone "### Juz' – 9" heading follows An-Nisa' and Al-Ma'idah.
- **Files.** `part.json`, `verses.json` (10 verses), `words.json` and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are 3 footnotes: one on p. 1654 and two on p. 1658.
- **Numbering.** Panels «80»–«89» match `data/quran-uthmani.json` 7:80–89.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. These are kept as printed:
  - panel «85» അളത്തവും ("measure");
  - panel «88» "നിശ്ചയമായും- ശുഅയ്ബേ-നിന്നെയും", with its odd spacing;
  - panel «89» "നിങ്ങളുടെ മാർഗത്തിൽ, നിന്ന്", with its odd comma, rendered by sense as "If we return into your way after Allah has saved us from it".

  Where the text layer adds dashes that the image does not have (p. 1654 before എന്നും, p. 1660 before ഭൂമിയിൽ, p. 1663 before ഞങ്ങൾ നാട്ടിൽ), the image was followed. In the same way the image has യിത്രോ, not the text layer's യിത്രാ.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. The v. 81 table glosses إِنَّكُمۡ لَتَأۡتُونَ as one unit, നിശ്ചയമായും നിങ്ങൾ ചെയ്യുകതന്നെ ചെയ്യുന്നു ("surely you do indeed do"), and this is confirmed. Every `ar` is a byte-exact substring of its verse (`npm run check`: 1073 of 1073 for Al-A'raf).
- **Quran Arabic.** These are byte-exact from the data file:
  - 7:85 قَدۡ جَآءَتۡكُم بَيِّنَةٞ مِّن رَّبِّكُمۡ and ذَٰلِكُمۡ خَيۡرٞ لَّكُمۡ إِن كُنتُم مُّؤۡمِنِينَ;
  - 7:73 هَٰذِهِۦ نَاقَةُ ٱللَّهِ لَكُمۡ ءَايَةٗ;
  - 12:111 لَقَدۡ كَانَ فِي قَصَصِهِمۡ عِبۡرَةٞ لِّأُوْلِي ٱلۡأَلۡبَٰبِ. The book prints no reference for this one, and none was added.

  The non-Quran Arabic was transcribed from the image: بحر لوط, معان, قطورة, يترون, رعوئيل and **الله اعلم** ×2 (bold and untranslated).
- **Page markers.** There are markers for 1654, 1655, 1656, 1658, 1659, 1660, 1661, 1663 and 1664. Pp. 1657 and 1662 hold only panels and tables, so they have none.
  - 1654, 1656, 1658 and 1660 fall at the first commentary line of the page.
  - 1655 falls at the break പുരുഷന്മാരെയാണ് | സമീപിച്ചിരുന്നത് ("that they *[p. 1655]* used to approach").
  - 1659 falls at പുത്രന്റെ | സന്തതികളായിരുന്നു. The English sentence is reordered, and the marker is placed at the corresponding point.
  - 1661 falls inside the word ആശയക്കുഴപ്പ|ങ്ങളുണ്ടാക്കുക.
  - 1663 falls at the first commentary line.
  - 1664: the translator put this marker at the sentence end. It was moved to the word break, as in part 07 (see correction 12).
- **Honorifics.** Counted on the images, commentary only: (a) 33, ﷺ 4 (pp. 1659, 1661 ×2, 1664) and (r) 1 (Sayyid Qutb (റ), p. 1654, as printed). The English has the same.
- **Footnotes.** p. 1654 (\*) "Su: Shu'ara'" is placed after its paragraph. The two p. 1658 footnotes, (\*) Elath and (\*\*) picture 1 / Midian, are placed after the paragraph that ends on p. 1659 with "Allah knows the reality." Each footnote now has its own "**Note:**" label, as in earlier parts.
- **Mirrored print quirks, no TN.** All confirmed on the images:
  - the unbalanced quotes in panels «80», «81», «82» and «88»;
  - the p. 1655 dashes "-Lut (a) and his folk -from";
  - no stop after മദ്‌യൻ(\*\*) on p. 1658;
  - the unclosed opening quote of the 7:85 phrase on p. 1660.
- **Slips rendered by sense, no TN.** ഉപക്ഷിച്ചു (p. 1663, for ഉപേക്ഷിച്ചു) and അഭിമൂഖികരിച്ചു (p. 1664, for അഭിമുഖീകരിച്ചു).
- **Supplied subjects.** Each of these is active in the Malayalam, and Allah is the subject implied by the context:
  - p. 1654 "He usually describes", "what He stated in the 4th verse" and "He described this event here";
  - p. 1656 "that He has pointed out here";
  - p. 1660 "One can see Allah quoting" (Allah is printed).

  The printed passives are kept as passives (വിവരിക്കപ്പെട്ടിരിക്കുകയാണ്, വിവരിക്കപ്പെടുന്നത്, പ്രസ്താവിക്കപ്പെട്ടിട്ടുണ്ട്, പറയപ്പെട്ടിട്ടില്ല). Each is kept, and no unprinted words were found beyond those corrected below.
- **Names.** Bible names policy of Al-Baqarah parts 09–10: the usual English name where the author gives no gloss of his own. So യിത്രോ (يترون) is "Jethro", രെയുവേൽ (رعوئيل) is "Reuel", and മിദ്യാൻ is "Midian". These names are introduced as "in the Bible". കൊതൂറ (قطورة) is not introduced as a Bible name, so it is given from the printed Arabic as "Qatura", with no TN.
- **Renderings.** These were checked against earlier parts:
  - തോന്നിയവാസം "licentiousness";
  - നീചവൃത്തി "vile conduct";
  - ദുർവൃത്തി "evil conduct";
  - ദുർന്നടപ്പുകൾ "evil ways";
  - ഗുണദോഷിക്കുക "admonish";
  - ഭരമേൽപിക്കുക "rely";
  - പ്രധാനികൾ "the chiefs";
  - നബി തിരുമേനി / തിരുമേനി "the noble Prophet";
  - ആൾക്കാർ "folk";
  - രത്നച്ചുരുക്കം "précis";
  - രക്ഷിതാവ് "Lord" (p. 1659) as against റബ്ബ് "Rabb" in the panels;
  - ദുരാചാരങ്ങൾ "evil customs";
  - അക്രമം "wrongdoing";
  - ആലോചിച്ചു നോക്കുക "reflect and see".
- `part.json`: verses "80-89", pages "1653-1664" and pdf_pages "74-85" are correct. `status` is set to "checked" and `checked_on` to 2026-12-28.

## Corrections made (before → after)

1. Panel «82»: "And the reply of his people was not …" → "The reply of his people was not …". The panel has no "and".
2. Panel «83»: "she became of those who passed away *[DOUBT: …]* (without being saved)." → "she (without being saved) became of those who passed away *[DOUBT: …]*.". The printed bracket now stands where the author put it, and the DOUBT follows its word.
3. Panel «85»: "And do not make mischief in it after the setting right of the earth." → "And after the setting right of the earth, do not make mischief in it.". This follows the author's order (ഭൂമിയെ നന്നാക്കിത്തീർത്തതിനു ശേഷം, നിങ്ങളതിൽ …).
4. Panel «89»: "Returning into it is (ever) not permissible for us" → "Returning into it is not (ever) permissible for us". The printed bracket is placed naturally.
5. v. 83 table, مِنَ ٱلۡغَٰبِرِينَ: "(one) of those who remained-of those who passed away-" → "of those who remained-of those who passed away-(one) belonging". The English now follows ശേഷിച്ചവരിൽ-കഴിഞ്ഞുപോയവരിൽ-പെട്ട(വൾ) and no longer ends in a hanging dash.
6. pp. 1655, 1660 ×3, 1661: അക്രമം was rendered as "wrongdoing", as in the earlier glossary tables, and p. 1664 of this part already used "wrongdoing". The changes:
   - "licentious deeds and wrongs" → "… and wrongdoings";
   - "the wrongful activities" → "the activities of wrongdoing";
   - "many wrongs such as" → "many wrongdoings such as";
   - "Such mischiefs and wrongs" → "Such mischiefs and wrongdoings";
   - "Wrongs and corruptions like these" → "Wrongdoings and corruptions like these".
7. p. 1660: "Then, think and consider how full of meaning" → "Then, reflect and see how full of meaning". ആലോചിച്ചു നോക്കുക is "reflect and see" (part 07); "think and consider" is ഓർത്തു നോക്കുക.
8. p. 1661: "just think and consider the condition of the people of today!" → "reflect and see the condition of the people of today itself!". This applies the same rendering, and തന്നെ is kept in "itself".
9. p. 1660/1661: "creating *[p. 1661]* confusion" → "creating *[p. 1661]* confusions" (ആശയക്കുഴപ്പങ്ങൾ is plural).
10. p. 1658: "Madyan was the region situated between … on the western side(\*\*) It is said" → "The region situated between … on the western side, was Madyan(\*\*) It is said". The book's footnote mark stands on മദ്‌യൻ(\*\*), at the end of the sentence. The English now follows that order, so the (\*\*) marks Madyan, the subject of the footnote. The missing stop after it is kept, as printed.
11. p. 1658 footnotes: "> (\*\*) See picture 1. …" → "> **Note:** (\*\*) See picture 1. …". Each footnote has its own label, as in earlier parts.
12. p. 1663/1664: "was an artificial way fabricated in the name of Allah *[p. 1664]*." → "was an *[p. 1664]* artificial way fabricated in the name of Allah.". The page turns at ഒരു | കൃത്രിമ മാർഗമായിരുന്നുവെന്നാണല്ലോ. The marker goes at the corresponding word break, as for the mid-sentence breaks in part 07, not at the sentence end.
13. p. 1664: "The noble one did not take part" → "The noble Prophet did not take part", and "reproach the noble one" → "reproach the noble Prophet". തിരുമേനി on its own is "the noble Prophet" in earlier parts.

## Open doubts

1 DOUBT marker, 0 TNs.

1. Panel «83» കഴിഞ്ഞുപോയവരിൽ "those who passed away" — kept. The v. 83 table glosses الغابرين with both ശേഷിച്ചവരിൽ ("those who remained") and കഴിഞ്ഞുപോയവരിൽ. The commentary says she "remained behind among them" (അവശേഷിച്ചു). കഴിഞ്ഞുപോകുക can mean "pass away / be gone". Whether the panel means "those who perished" or "those who stayed behind" should be settled by the reviewer.

## New terms

- കൃത്രിമം നടത്തൽ "cheating" (p. 1660);
- പ്രമാണിവർഗം "the eminent class" (p. 1663);
- പ്രമാണങ്ങൾ "the authoritative texts" (p. 1660; compare മതപ്രമാണങ്ങൾ "the authoritative sources of the religion" in an earlier table);
- കാമ പൂർത്തി "satisfaction of lust" (p. 1654).

## Points for the reviewer

- The v. 89 table glosses رَبُّنَا as ഞങ്ങളുടെ (നമ്മുടെ) റബ്ബ്. It is rendered literally as "our (our) Rabb", because the bracket gives the inclusive "our" (നമ്മുടെ) beside the exclusive one (ഞങ്ങളുടെ). English has no such distinction.
- "Qatura" (കൊതൂറ, قطورة) is given in its Arabic form. The Bible's form is Keturah. Please say if the Bible name should be used.
