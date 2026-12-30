# Check: Hud part 06 (verses 69–83; Section 7)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Hud part 01–05 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/11. Hud.pdf`, PDF pp. 52–63 = book pp. 2198–2209 (524×708 pt, with a text layer). I rendered every page myself (170 dpi, gray, in two halves) and compared every sentence of `commentary.md` with the images, in order, with 300–500 dpi crops for the hard spots (the v. 79 table, the Arabic citation on p. 2201). Every `verses.json` and `words.json` `ml` was read against the images, and every `en` against its Malayalam. The site text (`011_050-076.txt`, `011_077-100.txt`) was used only as a cross-check.
- **Scope.** The whole of Section 7. It starts on p. 2198 with "വിഭാഗം - 7" / "ഇബ്റാഹീം നബി (അ)യുടെയും, …", below the end of part 05. It ends on p. 2209 with "… എഴുതിചേർക്കുവാൻ മടി തോന്നുന്നു?!", directly above "വിഭാഗം - 8". The Madyan footnote (*) on p. 2209 belongs to Section 8 (next part). Groups [69], [70], [71], [72–73], [74–76], [77], [78–80], [81], [82–83]. Confirmed.
- **Page markers.** [p. 2199]–[p. 2209], one per page. None at the start, because part 05 already carries *[p. 2198]*. Each one is at the page break or the nearest English word boundary. Confirmed.
- **Footnotes.** None in this part.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation. All 11 bold Quran segments occur byte for byte: ضَيۡفِ إِبۡرَٰهِيمَ (51:24), بَشَّرۡنَٰ (11:71), يَٰوَيۡلَتَىٰٓ (11:72), يُجَٰدِلُنَا (11:74), وَلَمَّا جَآءَتۡ رُسُلُنَآ إِبۡرَٰهِيمَ (29:31), وَضَاقَ and ذَرۡعٗا (11:77), بَنَاتِي (11:78), وَلَقَدۡ رَٰوَدُوهُ عَن ضَيۡفِهِۦ فَطَمَسۡنَآ أَعۡيُنَهُمۡ (54:37), إِلَّا ٱمۡرَأَتَكَ (11:81), مُّسَوَّمَةً عِندَ رَبِّكَ (11:83). All 162 `ar` are byte-exact in their verses. Joined per verse, they give verses 69–83 in full, apart from the dropped pause marks. None needed re-copying.
- **Formulas and plain Arabic.** **الله اعلم** (pp. 2201, 2208) and **معاذ الله** (p. 2209) are bold formulas with no translation. Plain: طال ذرعا، وسع ذرعا (p. 2204), - الايتين (p. 2202), and now (كما في ابن كثير وغيره) (p. 2201; correction 1).
- **Honorifics.** ﷺ 0, (r) 2 (Ibn 'Abbas p. 2206; Sayyid Qutb p. 2209), (a) 37, as printed. Counted by script.

## Corrections (before → after)

1. p. 2201: "(**كما في ابن كثير وغيره**)" → "(كما في ابن كثير وغيره)". It is a source citation, not a formula. The 500 dpi crop shows it in plain-weight type, and Hud parts 01–05 keep non-Quran Arabic plain.
2. p. 2203: "(Ankabut: 31, 32)" → "('Ankabut: 31, 32)", to match "'Ankabut" in the section intro and on p. 2202.
3. p. 2207: "They were not human beings; they were messengers whom Allah had sent … (they were angels)" → "They are not human beings; they are messengers whom Allah sent … (they are angels)". The Malayalam is present tense (മനുഷ്യരല്ല, ദൂതന്മാരാണ്, മലക്കുകളാണ്, with the past participle അയച്ച), and the rest of the same reported speech stays in the present and future ("you need not be afraid", "will not be able").
4. p. 2207: "but your wife may turn and look back-" → "but your wife may well turn and look back-". തിരിഞ്ഞുനോക്കിയേക്കും expresses likelihood. A bare "may" could be read as permission.

## Translator's points decided

1. **Scope:** the whole of Section 7. Confirmed.
2. **بَشَّرۡنَٰ cut from فَبَشَّرۡنَٰهَا:** the print gives بَشَّرْنَا as the verb the author is explaining. The cut is byte-exact, following the substring precedent (Yunus 05, Hud 03). Kept.
3. **وَضَاقَ ذَرۡعٗا without بِهِمۡ:** the author cites the idiom as a phrase ("the word"), using the verse's own two words. Each bold piece is byte-exact, and they are two adjacent segments. No TN, following the Hud 02 practice for abridged quotations. (The same pair occurs in 29:33.) Reviewer point.
4. **يَاوَيْلَتَا printed, data form يَٰوَيۡلَتَىٰٓ:** these are spelling forms of the same word (final alif vs alif maqsura with dagger alif), like the ي/ى and ا/أ cases in Hud 03. Data form, no TN.
5. **(كما في ابن كثير وغيره):** made plain (correction 1).
6. **തന്റെ "your"** (v. 76 verse; p. 2206 തന്റെ/തനിക്ക്): here താൻ is the familiar second person. The v. 76 table has നിന്റെ for رَبِّكَ, and the p. 2206 sentence is the people's reply to Lut. Kept.
7. **v. 71 അവർക്ക് "her":** no DOUBT is needed. The Arabic is فَبَشَّرۡنَٰهَا ("her"), and the author's own table glosses it അവൾക്ക്. So അവർക്ക് is the respectful singular. The p. 2200 DOUBT (അവരെ) is a different case: there, "she herself and her husband" stand just before it, so "them" is possible. It is kept.
8. **Print slips rendered by sense:** confirmed. None reverses the meaning except the v. 79 table (see the TN below).
9. **Punctuation mirrored:** "!." (v. 74), the unclosed "(Gist:" brackets (pp. 2202, 2206), and "(73)." are as printed. Confirmed.
10. **Supplied subjects:** "He has described" (p. 2198), "He goes on to say" (p. 2199), "He has said thus" (p. 2201), "In Suratul 'Ankabut He says" (p. 2202), and "that He had appointed" (p. 2208). Each stands for an active verb with no printed subject, and in each the subject is Allah. Kept. Passives are kept where the Malayalam is passive.
11. **Renderings:** ലക്ഷ്യം "aim" (p. 2199; it plainly means purpose here, beside ഉദ്ദേശ്യം, so it needs no evidence DOUBT); സൂക്ഷിക്കുക "guard against"; വേദക്കാർ "People of the Scripture"; അനുഗ്രഹങ്ങൾ "favours" and ആശീർവാദങ്ങൾ "blessings" (v. 73 table, for بَرَكَٰت); തെമ്മാടികൾ "rogues"; ഘടകം "party"; തന്റേടമുള്ള "sound-minded"; ധർമസങ്കടം "predicament"; മുഴങ്കൈ "forearm"; ചൂളവെച്ച ഇഷ്ടിക "kiln-fired brick"; സദൂം-ഗമുരിയ "Sadum-Ghamuriya"; ലൂത് കടൽ "Lut Sea"; ഉൽപത്തി: അ: 18 "(in Genesis: ch. 18)". None of them is in the glossary. All kept (new terms, below).
12. **References:** (Dhariyat: 26, 27), (Dhariyat 29), ('Ankabut: 31, 32), (Qamar: 37), 7: 83; 29: 32, 51: 36 and "Genesis, the 19th chapter" are as printed. Each fits its content: the 54:37 quotation is byte-exact, 29:31 matches the quotation, and 51:36 is the verse about the one house.
13. **Table spellings kept; dashes in the text layer that are not in the image dropped:** confirmed on the images. Examples are നിശ്ചമായും (v. 73 table, as printed) and എന്നിട്ട്പോയപ്പോൾ (v. 74 table).

## Open DOUBTs (4) and TN (1)

- v. 75 (മനസ്സ്) മടക്കം: kept. The site text has the same wording, and the sense is genuinely open.
- p. 2200 അവരെ "her"/"them": kept (point 7).
- p. 2206 വേദാന്തം "preaching": kept. The rendering fits the colloquial sense, and the DOUBT lets the reviewer confirm it.
- p. 2209 subject of ഉദ്ധരിച്ചതിൽ: kept. The author did refer to Genesis ch. 18 on p. 2203 but did not quote it at length, so "its" (the Bible's relating) is also possible.
- TN, v. 79 table مَا لَنَا: the 300 dpi crop clearly shows നിങ്ങൾക്കില്ല എന്ന് ("you have not"). The Arabic and the author's verse translation (ഞങ്ങൾക്ക് … ഇല്ലെന്ന്) both mean "we have not". The slip changes who is meant (one letter, നി for ഞ), so the TN stays. The English follows the sense.

## New terms

- ധർമസങ്കടം "predicament"; തന്റേടമുള്ള "sound-minded" (with തന്റേടവും വിവേകവും "self-possession and good sense", p. 2206); മുഴങ്കൈ "forearm"; ചൂളവെച്ച ഇഷ്ടിക "kiln-fired brick"; ആശീർവാദങ്ങൾ "blessings" beside അനുഗ്രഹങ്ങൾ "favours"; വേദാന്തം "preaching" (with DOUBT); ലൂത് കടൽ "Lut Sea", ചാവുകടൽ "Dead Sea".

## Points for the reviewer

- **وَضَاقَ ذَرۡعٗا** as two bold pieces without بِهِمۡ and with no TN (point 3). If you prefer, a TN can note that the verse reads وَضَاقَ بِهِمۡ ذَرۡعٗا.
- **v. 79 TN** (above): settled practice renders obvious letter slips by sense with no TN. I kept this TN because the slip changes the person ("you" for "we"). It can be dropped if you count it as a plain letter slip.
- **"may well turn and look back"** (correction 4): തിരിഞ്ഞുനോക്കിയേക്കും could also be "will likely turn and look back".

## Script checks

- All 162 `ar` are byte-exact and joined to verses 69–83. 11 of 11 bold Quran segments are byte-exact. The formulas الله اعلم ×2 and معاذ الله are bold.
- Honorific counts: ﷺ 0, (r) 2, (a) 37.
- `npm run check` passes (exit 0). Its only notes for this part are the two plain non-Quran phrases كما في ابن كثير وغيره and طال ذرعا، وسع ذرعا, both of which are meant to be plain.
