# Check: Hud part 04 (verses 42–60; the end of Section 4 and Section 5)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Hud part 01–03 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/11. Hud.pdf`, PDF pp. 33–47 = book pp. 2179–2193. I rendered every page at 150 dpi, with 300–400 dpi crops for the hard spots (the v. 44 and v. 54 quote marks, the v. 59 panel, the Arabic brackets on pp. 2183–2184 and the v. 50 panel). I compared every sentence of `commentary.md` with the page images, in order, and every `verses.json` and `words.json` `en` with its Malayalam. The `ml2uni.py` text layer was used for spelling only; the site text (`011_028-049.txt`, `011_050-076.txt`) was not needed.
- **Malayalam.** All 19 verse `ml` were compared with the images and, by script, with the text layer (normalised for chillu and vowel-sign encoding). Two differences from the print were found and fixed (corrections 1 and 2). The rest match, including the print's own forms: v. 43 ‘വെള്ളത്തിൽ നിന്നും’ (stray ’), v. 44 table ഭൂമിയെ, v. 45 (പ്രർത്ഥിച്ചുകൊണ്ട്), v. 48 പറയപ്പട്ടു, v. 46 പ്രവൃത്തി (ക്കാരൻ), v. 57 എനി, v. 59 അതത്രെ (the text layer reads അതത്ര; the 400 dpi crop shows അതത്രെ). All 241 table `ml` were compared with the images; they match.
- **Boundaries.** The part starts on p. 2179 with panel «42» below "… സ്ഥാപിതമായതാണ് താനും." (end of part 03) and ends on p. 2193 with the v. 60 word table ("… ഹൂദിന്റെ ജനതയായ"), just above "വിഭാഗം - 6". The groups are [42–43], [44], [45–47], [48], [49] (Section 4) and [50–52], [53–57], [58], [59], [60] (Section 5). Confirmed.
- **Page markers.** [p. 2180], [p. 2181], [p. 2183]–[p. 2188], [p. 2190]–[p. 2192], each where the page's commentary starts. None for 2179 (part 03 carries it; the part starts mid-page) and none for 2182, 2189 and 2193 (panels and tables only). Confirmed.
- **Footnotes.** 3, all present: p. 2181 (\*) maps 4 and 5, (\*\*) the newspaper quotation after Su: Anbiya'; p. 2187 (\*) picture 5.
- **Quran Arabic (byte-exact check).** A script checked every bold segment with plain `seg in text`, no normalisation. All 5 occur byte for byte: 54:11 فَفَتَحۡنَآ … مُّنۡهَمِرٖ, 29:15 فَأَنجَيۡنَٰهُ … لِّلۡعَٰلَمِينَ, 11:40 وَأَهۡلَكَ and إِلَّا مَن سَبَقَ عَلَيۡهِ ٱلۡقَوۡلُ, 11:46 إِنَّهُۥ لَيۡسَ مِنۡ أَهۡلِكَ. All 241 `words.json` `ar` are byte-exact, and joined per verse they give verses 42–60 in full (pause marks dropped).
- **Honorifics.** Printed ﷺ 4 (p. 2185 ×3, p. 2188 ×1), (റ) 4 (Ibn Kathir, Qatadah ×2, Ibn 'Abbas), (അ) 14. The English has ﷺ 4, (r) 4, (a) 14 (plus two (a) inside the p. 2191 DOUBT).

## Translator's points, decided

1. **Print slips** പ്രർത്ഥിച്ചുകൊണ്ട് (v. 45), പറയപ്പട്ടു (v. 48), ഭൂമിയെ (v. 44 table): confirmed on the images, kept in `ml`, rendered by sense with no TN (obvious letter slips).
2. **v. 43 stray quote.** The print has ‘വെള്ളത്തിൽ നിന്നും’ എന്നെ … കൊള്ളാം.’. The English mirrors the stray ’ at the words it follows ("from the water’.’"), as part 03 mirrored the print's quote marks in the English. Kept, no TN.
3. **Unclosed quotes and brackets** (vv. 43, 46, 50, 51, 53 panels; the p. 2184 "(إِنَّهُۥ لَيۡسَ مِنۡ أَهۡلِكَ" with no closing bracket, checked at 300 dpi; the 54:11 gist with no stop after ")"): mirrored with no TN. On p. 2183 the "(" after إِلَّا مَن سَبَقَ عَلَيۡهِ ٱلۡقَوۡلُ is the font's closing bracket, so that bracket is closed.
4. **Spacing.** v. 54: the 300 dpi crop and the text layer both show ‘ ഞാൻ with a space; restored (correction 2). v. 50 ‘ആദ്’ has no space (300 dpi). v. 53 matches the print.
5. **ZWNJ.** Only in വഹ്‌യ് (v. 49 panel and table), where the image shows a separated virama. Confirmed.
6. **Renderings.**
   - നെറുക "crown", കുടുമ "forelock", മൂർദ്ധാവ് "top of the head": kept (no earlier occurrence).
   - രക്ഷ "safety" throughout the commentary; v. 43 രക്ഷനൽകുന്ന is now "gives safety" too (correction 5).
   - ശാന്തി "tranquillity", സമാധാനം "peace", as in all earlier parts (Al-Baqarah, An-Nisa', Al-An'am, Yunus); the draft had "safety"/"peace" (corrections 3, 4, 8).
   - സങ്കടപ്പെട്ടു "grieved to Allah" and സങ്കടം ബോധിപ്പിച്ചത് "making known his grief": kept.
   - ഏറ്റം (വലിയ) വിധികർത്താവ് "the most (great) judge": kept, literal with the printed bracket.
   - പ്രവൃത്തി (ക്കാരൻ) "a deed (-doer)": kept.
   - വിദൂരം / വിദൂരത "remoteness": kept.
   - സ്വേച്ഛാധികാരി "despot": as Al-Ma'idah part 05.
   - Place names: al-Jazirah (Mesopotamia), Mosul, Armenia, Ararat, Judi, Shudi, Ahqaf, Yemen: kept.
   - "(Genesis: 8, at 4.)" for (ഉൽപത്തി: 8ൽ4.), the form of "(Genesis: 2, at 9)" and part 03's "(Genesis 6, at 14- 16)". Genesis 8:4 has the ark resting on the mountains of Ararat (checked).
   - "– Al-'Ankabut : 15" for "– العنكبوت : 15": the reference is transliterated, as the author's references are elsewhere; 29:15 is the verse quoted (checked).
   - പടം "picture" (p. 2187 footnote), distinct from ഭൂപടം "maps" (p. 2181 footnote): kept.
7. **Supplied subjects.** "He has described him" (p. 2187), "He describes" (p. 2186, twice), "He has also reminded" (p. 2185), "He will … put an end" (p. 2185), "you must adopt patience" (p. 2185, the gist addresses the Prophet ﷺ): each stands for an active verb with no printed subject, clear from context. Kept.
8. **v. 46 എന്നതിനാൽ** "Because you would come to be …": kept, as Al-An'am part 16 and Al-Ma'idah part 05 render -ുമെന്നതിനാൽ "because you would …". The table keeps the literal "because you will become".
9. **p. 2187 തന്റെ → ഞാൻ switch** ("by his propagation … I do not intend any reward"): mirrored, no TN; the meaning is certain.
10. **54:11 abridged** (print gives only فَفَتَحۡنَا … مُّنۡهَمِرٍ followed by "...."; the gist covers 54:11–12): the printed words have the same letters as the verse and the dots are the print's own, so data-file form, no TN (settled, as part 02).
11. **p. 2186 TN removed** (correction 7). The print reads "… വചനങ്ങളിൽ വിവരിക്കുന്നതു ഹൂദ് നബി (അ)യുടെയും …" with no stop; the meaning is certain, and settled practice (part 03 point 4) reads a missing stop by sense with no TN.
12. **v. 60 TN kept.** Checked on p. 2193: the v. 60 table is followed directly by "വിഭാഗം - 6" and the Section 6 introduction; no v. 60 commentary is printed. Part 02 kept the same kind of TN for the missing v. 24 table in this PDF, so the note is kept so readers know nothing was left out. The `*[Verse 60]*` heading with only the TN follows part 02's v. 24 layout.
13. **DOUBTs.** p. 2185 ആധാരം: kept (standing DOUBT; I confirmed An-Nisa' 21, Al-Ma'idah 13 and Hud 02 carry it). p. 2191 പറഞ്ഞിരിക്കുന്നത്: kept; the verb is active with no subject, and both Hud (a) (the speaker of v. 56) and Allah (who relates it) fit.

## Corrections made (before → after)

1. `verses.json` v. 44 ml: "പറയപ്പെട്ടു: ‘ഭൂമിയേ" → "പറയപ്പെട്ടു: ’ഭൂമിയേ" (the print opens with ’, 300 dpi and text layer); en "It was said: ‘O earth" → "It was said: ’O earth" (mirrored, as part 03 v. 31).
2. `verses.json` v. 54 ml: "അദ്ദേഹം പറഞ്ഞു: ‘ഞാൻ" → "അദ്ദേഹം പറഞ്ഞു: ‘ ഞാൻ" (space as printed).
3. `verses.json` v. 48 en, ശാന്തിയോടെ: "go down with peace from Us" → "go down with tranquillity from Us".
4. `words.json` v. 48 بِسَلَٰمٖ (സമാധാനത്തോടെ, ശാന്തിയുമായി): "with safety, with peace" → "with peace, with tranquillity".
5. `verses.json` v. 43 en, രക്ഷനൽകുന്ന: "gives protection" → "gives safety".
6. `verses.json` v. 53 en, ഉപേക്ഷിക്കുന്നവരല്ല: "ones who will abandon" → "ones who abandon" (no future printed; as the table).
7. p. 2186: removed the TN on വിവരിക്കുന്നതു with no full stop (point 11).
8. p. 2185, സമാധാനവും ശാന്തിയും: "received safety and peace from Allah" → "received peace and tranquillity from Allah".
9. p. 2185, ശിക്ഷ തന്നെയായിരിക്കും ആധാരം: "punishment that is their support" → "punishment that is the support" ("their" not printed).
10. p. 2183, ധാരണപ്പിഴവ് തിരുത്തിയതോടൊപ്പം തന്നെ … അല്ലാഹു അദ്ദേഹത്തെ ഉപദേശിച്ചു: "Along with correcting …, Allah also advised him" → "Right along with correcting …, Allah advised him" ("also" not printed; തന്നെ rendered).
11. `words.json` v. 51 إِنۡ أَجۡرِيَ (എന്റെ പ്രതിഫലം ഇല്ല(അല്ല)): "my reward is not (is none)" → "my reward is none (is not)" (the order of ഇല്ല and the bracketed അല്ല).

## Open doubts and TNs

- 2 DOUBTs: p. 2185 ആധാരം; p. 2191 subject of പറഞ്ഞിരിക്കുന്നത് (Hud (a) or Allah).
- 1 TN: no commentary printed for v. 60.

## New terms

- നെറുക "crown", കുടുമ "forelock", മൂർദ്ധാവ് "top of the head" (v. 56, p. 2191).
- പടം "picture" (footnote, p. 2187).

## Points for the reviewer

- v. 43: the print's stray ’ after വെള്ളത്തിൽ നിന്നും is mirrored in the English ("from the water’.’"). It could instead be dropped from the English.
- v. 44: the panel opens its quotation with ’; mirrored in `ml` and `en`.
- v. 46 "Because you would come to be in the company of the (unknowing) fools": the sense is "lest you be"; kept literal as earlier parts.
- p. 2191 DOUBT: "he has said in the 56th verse" (Hud (a)) or "He has said" (Allah).

## Script checks

- 19 of 19 verse `ml` compared with the images and the text layer; 241 of 241 table `ml` compared with the images.
- All 241 `ar` byte-exact and joined to verses 42–60; 5 of 5 bold Quran segments byte-exact.
- Honorific counts: ﷺ 4, (r) 4, (a) 14.
- `npm run check` passes (exit 0).
