# Check: Hud part 07 (verses 84–95; Section 8)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Hud part 01–06 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/11. Hud.pdf`, PDF pp. 63–73 = book pp. 2209–2219 (524×708 pt, with a text layer). I rendered every page myself (150 dpi, gray) and compared every sentence of `commentary.md` with the images, in order. I used 300–900 dpi crops for the hard spots: the Arabic on p. 2210, the v. 84–86 table, the ZWNJ spots on p. 2211, and the v. 92 panel line. Every `verses.json` and `words.json` `ml` was read against the images, and every `en` against its Malayalam. The text layer (ml2uni.py) was used for spelling only.
- **Scope.** The whole of Section 8. It starts on p. 2209 with "വിഭാഗം - 8", below the end of part 06. It ends on p. 2219 with "… വസ്തുത അല്ലാഹുവിനറിയാം." "വിഭാഗം - 9" (v. 96) begins at the top of PDF p. 74. Groups [84–86], [87], [88], [89–90], [91], [92], [93], [94–95]. Confirmed.
- **Page markers.** [p. 2210]–[p. 2219], one per page. None at the start, because part 06 already carries *[p. 2209]*. [p. 2210] falls inside the word രാജ്യമായിരു-ന്നു, so it stands after that sentence, at the nearest boundary. [p. 2212] stands at the exact break (after ചെയ്യാതെത്തന്നെ). The others stand where the commentary resumes after a panel or table. Confirmed.
- **Footnotes.** Two, both present after their paragraphs: p. 2209 (the Madyan region: pictures 2, 4, 5) and p. 2216 (Shu'aib after Lut; maps 2 and 4).
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation. All 7 bold Quran segments occur byte for byte: أَصۡحَٰبُ لۡـَٔيۡكَةِ (26:176), بَيِّنَةٖ and رَحۡمَةٗ (11:28/11:63), رِزۡقًا حَسَنٗا and وَرَزَقَنِي مِنۡهُ رِزۡقًا حَسَنٗا (11:88), ٱلصَّيۡحَةُ (11:94), عَذَابُ يَوۡمِ ٱلظُّلَّةِ (26:189). All 167 `ar` are byte-exact in their verses. Joined per verse, they give verses 84–95 in full, apart from the dropped ۞ and pause marks. None needed re-copying.
- **Formulas and plain Arabic.** **الله اعلم** (p. 2214) is a bold formula. Plain: خطيب الانبياء (p. 2212) and the word رِزْق (p. 2214).
- **Honorifics.** (a) 17 in the commentary, matching the 17 (അ) printed in Section 8. (r) 0, ﷺ 0. "the Prophet Lut" on p. 2216 has no (a) because the print has no (അ) there. The (a) in the footnote is printed. Counted by script.

## Corrections (before → after)

1. p. 2210 TN: "the print spells it اَصْحَابُ الاَيْكَةِ, the spelling of 15:78 and 50:14; …" → "the print has اَصْحَابُ الاَيْكَةَ, with the two alifs of the spelling in 15:78 and 50:14 (ٱلۡأَيۡكَةِ); Shu'ara' (26:176), which the author names, spells it لۡـَٔيۡكَةِ, without them." The 800 dpi crop shows a fatha on the final ة, not a kasra. The TN now says which letters differ.
2. p. 2210 DOUBT reworded. It no longer prefers one reading, and it gives both options (see below).
3. p. 2214: the quotation now comes first, as in the Malayalam: "We saw before, did we not, that Nuh (a) said … thus: ‘If I am … mercy from Himself........ ’." → "‘If I am … mercy from Him........ ’: we saw before, did we not, that Nuh (a) said thus to his people in the 28th verse, and Salih (a) to his people in the 63rd verse." അവങ്കൽനിന്നുള്ള is "from Him". The print has no stop after the closing quote.
4. p. 2214 item (1): "; and" → ", and", as printed (comma).
5. p. 2217: "they belonged to the ancient communities, and that they were on a lower step" → "they are among the ancient communities, and that they are on a lower step". The Malayalam is present (പെട്ടവരും … ഉള്ളവരുമാണെന്ന്).
6. p. 2217: ദുർന്യായങ്ങൾ "false arguments" → "specious arguments", the earlier rendering (Al-Baqarah checks).
7. p. 2219: "How that terrible sound (…) … was, has not been described" → "What that terrible sound (…) … was like has not been described" (എങ്ങിനെയുള്ളതായിരുന്നുവെന്ന്).
8. p. 2219: "in Su: Shu'ara' : 187- 189 verses" → "in the verses Su: Shu'ara' : 187- 189".
9. p. 2219: "The truth Allah knows." → "Allah knows the truth."
10. v. 84: "And surely, I also fear about the punishment of a day that encompasses (you) upon you." → "And surely, I fear for you the punishment of a day that encompasses (you)." The ും of ഭയപ്പെടുകയും is the connective "and". നിങ്ങളുടെ മേൽ goes with "fear" (عَلَيۡكُمۡ with أَخَافُ, table "upon you").
11. v. 88: "(with the heart returning)" → "(returning in heart)", so nothing is added inside the author's bracket (മനസ്സ് മടങ്ങി).
12. v. 89: "incite you, to the befalling (the coming about to befall) of you of what is like what befell …" → "incite you, for there to (come about to) befall you what is like what befell …". The bracket matches the printed ബാധിക്കു(വാൻ ഇടയാകു)ന്നതിന്.
13. v. 93: "Later you can know" → "Later you will know" (നിങ്ങൾക്കറിയാം; as Hud 39 and A'raf 123 "you will know"). "a punishment that disgraces" → "the punishment that disgraces" (no ഒരു in the panel; as Hud 39). "keep waiting (for what is to come)" → "keep waiting for (what is to come)" (the bracket is only വരാനിരിക്കുന്നത്).
14. v. 95: "as though they had never been" → "as though they had not been" (ഉണ്ടായിട്ടില്ലാത്ത; as Hud 68).

## Translator's points decided

1. **Scope:** the whole of Section 8. It stops at the section end. Confirmed.
2. **أَصۡحَٰبُ لۡـَٔيۡكَةِ:** kept as a cut from 26:176 with a TN. The author names Shu'ara', and the settled rule is to copy from the verse the author cites. The print's الايكة has letters that 26:176's ليكة lacks (the initial alif and the alif under the hamza). So this is more than a spelling form, and by the rule (TN when a letter is added or dropped) a TN is due. It is now accurate (correction 1). Cutting from 15:78 or 50:14 would match the print's letters but not the surah the author names.
3. **p. 2210 DOUBT:** kept, because the question is genuinely open. The three ‑എന്നും clauses come before "രണ്ടഭിപ്രായങ്ങളുണ്ട്", and the print does not show whether the first clause is common ground or part of the first opinion. The English keeps the structure without settling it.
4. **Madyan spellings:** മദയ്നിലേക്ക് (v. 84 panel) and മദയ്‌ൻകാരിലേക്കും (p. 2210) are kept in `ml` as printed and rendered "Madyan". Confirmed on the images.
5. **p. 2216 footnote:** the italic font drops the ണ്ട glyph (രാൾക്കുമിടയിൽ, ഉായിരുന്നില്ല, ര് രാജ്യങ്ങളും). I read these by sense as രണ്ടാൾക്കുമിടയിൽ, ഉണ്ടായിരുന്നില്ല, രണ്ട്, with no TN. The print's "2 ഉം 4 ഉം" is followed (the image is clear).
6. **Stray stop p. 2216** "ഓർമയുണ്ടല്ലോ. എന്ന്": read across ("…(\*): so he warns them."), as Hud parts 03 and 05 did. Confirmed.
7. **ml spacing and spelling:** confirmed on the images. ബാധിക്കു(വാൻ ഇടയാകു) ന്നതിന് (v. 89) keeps its space. വലയം ചെയ്തു (v. 92) is on a letter-spaced line; the text layer has a wider gap there, and the standard spacing is kept. കൂട്ടുകുംടുംബങ്ങൾ (v. 91 table) is kept as printed. The p. 2218 slip ബേദ്ധ്യപ്പെടും is rendered by sense ("become clear"). ZWNJ appears only in മദ്‌യ…, as in A'raf. Following Hud 01–06, combinations such as വസ്തു, ശുഅയ്ബ് and നമസ്കാരം are kept without ZWNJ.
8. **Unclosed quotes mirrored:** v. 85 (opening ‘ only), v. 88 ‘തൗഫീക്വ്,, v. 93 (no closing ’), and p. 2214 ‘കാരുണ്യവും. Confirmed.
9. **Supplied subjects:** "He has described" and "He has said" (p. 2210) and "He has stated" (p. 2219) stand for active verbs with no printed subject, where the subject is Allah. Kept. Passives are kept (e.g. "has not been described in the Quran").
10. **Literal renderings:** made readable in v. 84, v. 88, v. 89, v. 93 and v. 95 (corrections 10–14). v. 93's panel നിങ്ങൾക്കറിയാം and table നിങ്ങൾ അറിയും are both now "will know".
11. **Renderings:** കുഴപ്പം "disorder", നാശകാരികൾ "corrupters" (as A'raf), തോന്നിയവാസങ്ങൾ "licentious things" (as earlier "licentiousness"), ലക്ഷ്യം "aim" (p. 2215; plainly purpose, so it gets no evidence DOUBT, as in Hud 06), ദിവ്യപ്രബോധനങ്ങൾ "divine propagations", ദുർന്യായങ്ങളും ദുഃസ്സമർത്ഥനങ്ങളും "specious arguments and perverse justifications" (correction 6), കയ്യൂക്ക് "brute force", താൽപര്യം for وَدُود "fondness", പടം "picture(s)", ഭൂപടങ്ങൾ "maps". All kept.
12. **p. 2214 order:** restored as far as English allows (correction 3). The other sentences keep the printed order.
13. **v. 95 table:** checked. ധന്യമാകാത്ത "had not prospered" is as Hud 05.
14. **Markers:** p. 2210 and p. 2212 are at the nearest word boundary, with no clauses reordered. Confirmed.

## Open DOUBTs (1) and TN (1)

- DOUBT, p. 2210: which clauses form the "two opinions" (point 3).
- TN, p. 2210: the print's اَصْحَابُ الاَيْكَةَ against 26:176's لۡـَٔيۡكَةِ (point 2), verified at 800 dpi and against the data file.

## New terms

- ദിവ്യപ്രബോധനങ്ങൾ "divine propagations" (elsewhere പ്രബോധനം is "preaching" or "propagation"); ദുഃസ്സമർത്ഥനങ്ങൾ "perverse justifications"; കയ്യൂക്ക് "brute force"; കാര്യലാഭം "personal gain"; അന്ത്യശാസനം "ultimatum"; خطيب الانبياء "the orator among the prophets" (plain Arabic); മേഘത്തണൽ "cloud-shade".

## Points for the reviewer

- **أَصۡحَٰبُ لۡـَٔيۡكَةِ (p. 2210):** the bold text follows Shu'ara' (26:176), as the author names it, and a TN gives the print's spelling. If you prefer the print's own spelling, the bold could instead be cut from 15:78/50:14 (أَصۡحَٰبُ ٱلۡأَيۡكَةِ), with the TN changed to say that Shu'ara' spells it differently.
- **رَحۡمَةٗ (p. 2214):** the print is unvowelled (رحمة) with the same letters. It is bold in the data-file form with no TN, by settled practice.
- **ZWNJ:** the print shows a separated virama in വസ്തുക്കളെ (v. 85 table) as in other സ്+consonant words. Following Hud 01–06, it is not marked with ZWNJ.

## Script checks

- 12 of 12 verse `ml` and 167 of 167 table `ml` compared with the images (and the text layer for spelling).
- All 167 `ar` are byte-exact and joined to verses 84–95. 7 of 7 bold Quran segments are byte-exact. The formula الله اعلم is bold.
- Honorific counts in the commentary: (a) 17, (r) 0, ﷺ 0.
- `npm run check` passes (exit 0). Its only notes for Hud are the plain non-Quran phrases of earlier parts.
