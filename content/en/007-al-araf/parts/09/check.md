# Check: Al-A'raf part 09 (verses 90–105)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 85–95 (book pp. 1664–1674). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer.
- **Boundaries.** Part 08 ends on p. 1664 with "… മതത്തിൽ ഭിന്നിപ്പുണ്ടാക്കി എന്നുള്ള ആരോപണം തുടങ്ങിയതുമെല്ലാം." and carries the [p. 1664] marker. This part starts directly below it with panel «90», so it has no [p. 1664] marker. It ends on p. 1674 with "… അതുകൊണ്ടാണ് ആ പ്രവാചകവര്യന്റെ ചരിത്രത്തിന് അല്ലാഹു ഇത്രയധികം പ്രാധാന്യം കൽപിച്ചിരിക്കുന്നത്.", directly above panel «106». Nothing is missing at either end.
- **Groups.** [90], [91–92], [93], the Section 12 heading (വിഭാഗം - 12, p. 1667, before panel «94»), [94–95], [96], [97–99], the Section 13 heading (വിഭാഗം - 13, p. 1670, before panel «100»), [100], [101], [102], [103–105]. Each matches the book's panels, tables and commentary. The p. 1673 paragraph that introduces Musa (a) belongs to the [102] commentary and stands before panel «103», as printed.
- **Files.** `part.json`, `verses.json` (16 verses), `words.json` and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. There are no footnotes.
- **Numbering.** Panels «90»–«105» match `data/quran-uthmani.json` 7:90–105.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Kept as printed (mirrored quirks, no TN): panel «92» unspaced dashes (വ്യാജമാക്കിയവർ-അവർ); panel «93» closing ’ with no opening; panel «99» നഷ്ടപെട്ട with one പ (line-broken); panel «104» "‘ഫിർഔനേ!,"; v. 91 table "(കാലത്ത്)ആയി" unspaced; panel «105» "തെളിവും കൊണ്ട്" spaced (table തെളിവുംകൊണ്ട്). p. 1674 ഈസ്റാഈല്യരുടെയും (beside ഇസ്റാഈല്യർ elsewhere) is an obvious letter slip, rendered "the Israelites" without TN.
- **Word tables.** Set right to left. Every pairing was read in logical order and checked by sense against the Arabic, including the repeated Arabic in v. 92 (ٱلَّذِينَ كَذَّبُواْ alone, then with شُعَيۡبٗا) and v. 99 (مَكۡرَ ٱللَّهِ twice), and the v. 90 and v. 105 tables in full. Every `ar` is a byte-exact substring of its verse (`npm run check`).
- **Quran Arabic.** Byte-exact from the data file: 7:88 ٱلَّذِينَ ٱسۡتَكۡبَرُواْ, 7:90 ٱلَّذِينَ كَفَرُواْ, 7:91 ٱلرَّجۡفَةُ, 11:94 ٱلصَّيۡحَةُ, 7:101 بِمَا كَذَّبُواْ مِن قَبۡلُ. **الله اعلم** (p. 1666) bold and untranslated.
- **Page markers.** 1665–1674, each at the first commentary line of the page (every page from 1665 opens with a table or with commentary after one). Correct.
- **Honorifics.** Counted on the images, commentary only: (a) 15, ﷺ 2 (pp. 1673, 1674), (r) 1 (Hasan Basri, p. 1670). The English text has the same; the p. 1674 TN was reworded so that it adds no further (a) (correction 3).
- **Translator's points, decided on the images:**
  - p. 1665 "…will be lost’. Spreading it about in this way." The quotation has only a closing mark, as printed, and എന്നിങ്ങനെ പറഞ്ഞുപരത്തുക is a sentence of its own. Kept.
  - p. 1666 "Shu'aib (a) had prayed, had he not, that He bring about a decision between us": ഞങ്ങൾക്കിടയിൽ … ഉണ്ടാക്കിത്തരണേ എന്ന് is reported without quotation marks; "He" is the addressee implied by the request (Allah). "us" is kept as printed. Kept.
  - Supplied subjects (all active in the Malayalam): p. 1666 "He has said here", "In Su: Hud, He has said"; p. 1667 "which He has stated in the 79th verse", "we wish to point out", "We said before" (author); "We also pointed out" (നാം printed); p. 1668 "He will carry out a trial" (Allah, from the previous sentence), "they will not learn", "they will regret"; p. 1671 "just as We punished them" (with നമുക്ക് printed), "We have already explained" (നാം printed); p. 1672 "what He said". Kept. p. 1670 "He described before, did He not": DOUBT added, as part 06 did for the same വിവരിച്ചുവല്ലോ (correction 2).
  - p. 1668 colons. "What they will say will be such things as: joys and sorrows …" and "But, there will be no result: it is things such as these that are the gist …". The Malayalam closes each summary with എന്നൊക്കെ(യായിരിക്കും / യാണ്); English puts the frame first or links it with a colon, adding no word. Left, as Al-An'am part 08 left the same device (its check: "The colon makes the link clear without adding words").
  - Panel «99» "no one other than the people who have lost will be at peace": the Malayalam has no subject (… ജനങ്ങളല്ലാതെ സമാധാനപ്പെട്ടിരിക്കുകയില്ല); "no one … other than" is the English form of the exception. Kept.
  - p. 1673 "sent as a Rasul among the People of the Book now existing" (നിലവിലുള്ള വേദക്കാരിൽ). Kept.
  - Word-table ellipses ("then … seized them", "then are … at peace" and so on) follow part 07's v. 78 table and Al-An'am. Kept.

## Corrections made (before → after)

1. p. 1665: "If they are not able to turn back … those who have accepted the truth, then, in order to hold the common people back" → "… those who have accepted the truth, in order to hold the common people back". No "then" is printed (… കഴിയുന്നില്ലെങ്കിൽ, പൊതുജനങ്ങളെ …).
2. p. 1670: "He described before, did He not, the experiences of many peoples of lands, and communities, who were disbelievers and followers of evil ways." → "He described before, did He not *[DOUBT: the subject of വിവരിച്ചുവല്ലോ … may be the author …]*, … who were disbelievers and misguided ones." The DOUBT follows part 06 (p. 1639); ദുർമാർഗികൾ "misguided ones" as part 03 and Ali 'Imran.
3. p. 1674 TN: "Yusuf (a) is the great-grandson of Ibrahim (a) (Ibrahim, Ishaq, Ya'qub, Yusuf)." → "in the line Ibrahim, Ishaq, Ya'qub, Yusuf, he is the great-grandson." The TN no longer adds honorifics that are not in the book, so the (a) count of the English matches the print.
4. v. 98 table, يَلۡعَبُونَ: "are playing" → "they will be playing" (അവർ കളിച്ചുകൊണ്ടിരിക്കും, future as printed).

## Open DOUBTs and TNs

- DOUBT p. 1668 അവനിൽ, rendered "in them". Kept as a DOUBT rather than a silent slip correction: അവനിൽ is clearly printed, and though അവരിൽ fits the sentence, a reading "in Him"/"towards Him" cannot be ruled out from the image alone.
- DOUBT p. 1670 subject of വിവരിച്ചുവല്ലോ (new, correction 2).
- DOUBT p. 1672 വ്യാജവാദം "false claims" or "making (the truth) out to be false". Kept.
- TN panel «103» ദൃഷ്ടാന്തവുമായി (singular; the Arabic and the table have the plural). Confirmed on the image. Kept.
- TN p. 1674 പൗത്രൻ "grandson" for Yusuf (a) (correction 3).

## New terms (for the reviewer)

- അവകാശപ്പെട്ടവൻ (حَقِيقٌ) "one rightfully bound", table "(obliged)" for (കടമപ്പെട്ട).
- സമാധാനപ്പെട്ടിരിക്കുക "be at peace"; നിർഭയൻ / നിർഭയമാകുക "free of fear" / "become secure".
- മുദ്രവെക്കുക "set a seal"; മുദ്ര കുത്തുക "stamp a seal" (kept apart).
- പൂർവ്വാഹ്നം [ഇളയുച്ച] "forenoon [late-morning]".
- തന്ത്രം (مَكۡر) "stratagem"; കഠിന കമ്പനം "severe quake", പ്രകമ്പനം "convulsion"; ഘോരശബ്ദം "awful sound"; ദുരിതം / കഷ്ടപ്പാട് "misery / hardship"; ‘ബർക്കത്തുകൾ’ "‘barakahs’"; അനുഗ്രഹാഭിവൃദ്ധികൾ "abundant blessings"; സംഘക്കാർ (v. 103 table) "men of the group".
- As earlier parts: തോന്നിയവാസി(കൾ) "the wayward (ones)" in verse, table and the Hasan Basri saying; മർക്കടമുഷ്ടി "obstinacy"; ക്വിബ്ത്വി (കൊപ്തി) "Qibtis (Copts)"; ശിക്ഷാനടപടി "punitive action"; നമ്മുടെ (ഞങ്ങളുടെ) "our (our)" as Ali 'Imran part 01's table.

## Points for the reviewer

- The p. 1668 അവനിൽ DOUBT: if Rizwin agrees it is a slip for അവരിൽ, the DOUBT can be removed.
- Whether the colon device on p. 1668 (two places) is acceptable for എന്നൊക്കെ summaries.
