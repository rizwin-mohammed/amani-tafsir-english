# Check: Al-A'raf part 11 (verses 128–140)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 106–117 (book pp. 1685–1696). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. A 300 dpi crop was used for the end of the v. 138 table.
- **Boundaries.** Part 10 ends on p. 1685 with "… മൂസാ (അ) അവരെ സമാധാനിപ്പിക്കുകയും ധൈര്യപ്പെടുത്തുകയും ചെയ്തു അതെ,-" and carries the [p. 1685] marker. This part starts directly below it with panel «128», so it has no [p. 1685] marker. It ends on p. 1696 with "… അല്ലാഹു മുസ്‌ലിം സമുദായത്തിന് നേർമാർഗവും തന്റേടവും നൽകട്ടെ. ആമീൻ", directly above panel «141». Nothing is missing at either end.
- **Groups.** [128], [129], the Section 16 heading (വിഭാഗം - 16, p. 1686, before panel «130»), [130–131], [132], [133], [134–135], [136], [137], [138–140]. Each matches the book's panels, tables and commentary.
- **Files.** `part.json`, `verses.json` (13 verses), `words.json` and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. The one footnote (p. 1696, Amaliqa) is present.
- **Numbering.** Panels «128»–«140» match `data/quran-uthmani.json` 7:128–140.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, apart from correction 9. Kept as printed: unclosed quotations in panels «128», «129», «134» and «138»; panel «133» വ്യക്തമാ)ക്കപെട്ട (one പ); panel «138» "നിങ്ങൾ, … ഒരു(മൂഢ)"; panel «139» [ആമാർഗം]; panel «140» "പറഞ്ഞു :" and "അന്വേഷിക്കുന്നത് ?’"; v. 134 table കാരാറ്; v. 138 table മുഢൻമാരായ. Panel «134» കരാറു | നൽകിയ breaks at the line end, so it is kept joined.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. Every `ar` is a byte-exact substring of its verse (`npm run check`).
- **Quran Arabic.** The four bold quotations in `commentary.md` had been saved in Unicode-normalised form (shadda and vowel signs reordered), so none of them matched the data file byte for byte. All four now hold the exact data-file text (correction 1): ءَايَٰتٖ مُّفَصَّلَٰتٖ (7:133, unvowelled in print), ٱلۡأَرۡضِ ٱلَّتِي بَٰرَكۡنَا فِيهَا (21:71/21:81 form, see the TN), وَتَمَّتۡ كَلِمَتُ رَبِّكَ (7:137, printed with round ة), إِنَّكُمۡ قَوۡمٞ تَجۡهَلُونَ (7:138, unvowelled in print). The hand-typed ذات انواط and عمالقة are kept as printed.
- **Page markers.** [p. 1686] at the word break അല്ലാഹുവിങ്ക | ലാണ്; [p. 1687]–[p. 1692] and [p. 1695] at the first commentary line of each page; [p. 1693] at the break അല്ലാഹു | പറഞ്ഞതിന്റെ; [p. 1696] at the break ഇസ്റാഈ | ല്യർക്ക്. P. 1694 holds only panels and tables, so it has no marker. Correct.
- **Honorifics.** Counted on the images, commentary only: (a) 17, ﷺ 3 (p. 1689 ×2, p. 1696), (r) 2 (Ibn Jarir and Abu Waqid al-Laithi, p. 1696; the text layer drops one). The English has the same. On p. 1688, മൂസാ നബി is printed without (അ) and the English has none.
- **Translator's points, decided on the images:**
  1. p. 1688 "There will be no thought that it is a favour …": the "when good comes" clause is indeed not printed. The sense is clear from the verse and the next sentence, so it is translated as printed with no TN (reviewer point).
  2. Panel «134» (നിശ്ചയ)പ്രകാരം: the bracket placement "according to (the settlement by which)" is kept. കരാർ is "pact" in every earlier part (ഉടമ്പടി is "covenant"), so the panel and the table were changed (correction 2). The table's കാരാറ് is an obvious letter slip, rendered by sense without TN.
  3. Panel «137»: the full stop after "…അവകാശപ്പെടുത്തിക്കൊടുക്കുകയും ചെയ്തു." and the comma after "…ഭാഗങ്ങളെ," are printed (confirmed). Mirrored, the English cuts the object ("the eastern and the western parts …") off from its verb. A TN was added to point this out (correction 3).
  4. Panel «130» കൊല്ലങ്ങളും "with (drought-stricken) years": kept. തകർക്കുക "demolish" and അവകാശപ്പെടുത്തിക്കൊടുക്കുക "make over as a right": kept.
  5. Panel «139» [ആമാർഗം] "[that way]": kept.
  6. Panel «140» spaces before ":" and "?": kept in ml and en.
  7. Unclosed quotations «128», «129», «134», «138»: mirrored, no TN.
  8. pp. 1695–1696 "അതല്ല-പിന്നീട് ഇസ്റാഈല്യർക്ക് ഏറ്റുമുട്ടേണ്ടിവന്ന - അമാലിക (\*) വർഗത്തിൽ…": the English relative clause has to follow its noun, so the second dash comes after "confront". No dash is added or dropped. Kept.
  9. p. 1693 "..... وَتَمَّتۡ": on the image the dots stand at the left end of the Arabic, which in the right-to-left run is the end of the phrase. They mark the quotation as abridged after رَبِّكَ, so they were moved after the Arabic (correction 4).
  10. p. 1696 ":,", "........... ?", "(…)എന്നു" and "Allahu Akbar, thus!" (for "അല്ലാഹു അക്ബർ എന്ന്!"): kept.
  11. Supplied subjects (all active verbs in the Malayalam): p. 1688 "that He stated", "He also goes on to state"; p. 1691 "He has described this incident"; p. 1692 "He has described the regions of Sham", "He made all the places …"; p. 1693 "He describes"; p. 1695 "That He said", "He said there", "He has said here". Passives kept where printed: "after Fir'aun and the army were destroyed" (നശിപ്പിക്കപ്പെടുകയും), "It is seen said" (പറയപ്പെട്ടു കാണുന്നു), "is regarded as a merit" (കരുതപ്പെടുകയും). Kept.
  12. Renderings: ബിംബം "image" (Al-An'am "images (idols)"); ഭജനമിരിക്കുക "sit in devotion" (Al-Baqarah); വേദക്കാർ "People of the Scripture"; തന്റേടം "firmness of mind" (An-Nisa'); ദാക്ഷിണ്യം "graciousness" (Ali 'Imran, An-Nisa'). പൂർത്തിയാകുക: p. 1693 "was fulfilled" made "was also completed", as in panel «137», the table and the same page's gloss (correction 5). ഒഴിവ് നൽകുക is "give respite" in earlier parts (Ali 'Imran, Al-An'am, Al-A'raf part 01), so p. 1690 "gave them relief" became "gave them respite" (correction 6). The new terms are listed below. Transliterations and "Surat al-Qasas" (സൂറത്തുൽ ക്വസ്വസ്) are kept.
  13. Table splits v. 138 and v. 140: correct. തജ്ഹലൂൻ gloss മുഢൻമാരായ is kept as printed, and its printed final stop was added (correction 9).
  14. Panel «129» "then, He (may) also look": kept. നോക്കുകയും (ചെയ്തേക്കാം) carries the bracketed auxiliary.
  15. DOUBT p. 1688 കണക്കാക്കുന്നതാകുന്നു "determines": kept (reviewer point). TN p. 1692: the quoted words match 21:71 and 21:81 exactly, so the data-file form is used. The printed reference 17:1 has different wording, so the TN is right. It now names 21:81 too (correction 7). Footnote p. 1696: present, after its paragraph.
  16. Page markers and honorifics: confirmed (see above).

## Corrections made (before → after)

1. `commentary.md`, all four Quran quotations: the Unicode-normalised Arabic (e.g. مُّفَصَّلَٰتٖ with shadda after damma) was replaced by the byte-exact data-file text (7:133, 21:71, 7:137, 7:138).
2. Panel «134» en: "your Rabb has given covenant with you" → "your Rabb has given a pact with you"; v. 134 table بِمَا عَهِدَ: "according as He gave covenant (order) …" → "according as He gave a pact (order) …". This follows the earlier parts' കരാർ "pact".
3. Panel «137» en: after "We made over as a right." added "*[TN: the book prints a full stop after അവകാശപ്പെടുത്തിക്കൊടുക്കുകയും ചെയ്തു and a comma after ഭാഗങ്ങളെ; by the Arabic and the word table, the eastern and the western parts of the land are what was made over to that people.]*".
4. p. 1693: "that ..... **وَتَمَّتۡ كَلِمَتُ رَبِّكَ** (" → "that **وَتَمَّتۡ كَلِمَتُ رَبِّكَ** ..... (".
5. p. 1693: "With the destruction of Fir'aun and his army, all this was fulfilled." → "… all this was also completed." (പൂർത്തിയാകുകയും ചെയ്തു, as in panel «137»).
6. p. 1690: "Allah gave them relief" → "Allah gave them respite" (ഒഴിവ് നൽകി).
7. p. 1692 TN: "in this form in 21:71" → "in this form in 21:71 and 21:81". Also the gloss "(the land to which We gave barakah-that is, the land We blessed)" → "(… -that is, which We blessed)". "the land" is printed only once (… അനുഗ്രഹിച്ച ഭൂമി).
8. p. 1693, the Qasas 5–6 quotation: "that which they were being wary of from them" → "… they are being wary of …" (ജാഗരൂകരായിക്കൊണ്ടിരിക്കുന്നുവോ, present as printed).
9. v. 138 table تَجۡهَلُونَ: ml "… മുഢൻമാരായ)" → "… മുഢൻമാരായ)." and en "… dull-witted)" → "… dull-witted)." The final stop is printed (300 dpi crop).
10. v. 138 table ٱجۡعَل لَّنَآ: "you (sir) appoint for us" → "you (you) appoint for us". This is Al-Ma'idah's rendering of നീ (താങ്കൾ). "(sir)" is used nowhere else.
11. v. 139 table يَعۡمَلُونَ: "they doing." → "they do." (അവർ പ്രവർത്തിക്കുക.).
12. p. 1695: "he warned that you are indeed utmost fools" → "he alerted that …" (ഉണർത്തി; ഉണർത്തുക is "alert" in the earlier term tables).

## Open DOUBTs and TNs

- DOUBT p. 1688 കണക്കാക്കുന്നതാകുന്നു "determines" (ordains), or "reckons". Kept.
- TN panel «137» on the printed stop and comma (new, correction 3).
- TN p. 1692 on the quotation form (21:71 and 21:81) and the printed reference 17:1.

## New terms (for the reviewer)

- ദുഃശ്ശകുനം "ill omen"; ശകുനപ്പിഴ "evil omen"; ദുർലക്ഷണം "bad sign"; ദുഃശ്ശകുനമാക്കുക "take as an ill omen".
- കൊള്ളരുതായ്മ "misconduct"; ദുഃശ്ശാഠ്യം "wilful stubbornness"; ബുദ്ധിഹീനത "senselessness"; മൂഢ / മുഢൻമാർ "dull-witted"; വിഡ്ഢി "fool".
- ഇലന്തമരം "jujube tree"; ഉൽകൃഷ്ടസമുദായം "an exalted community"; ബിംബാരാധകർ "image-worshippers"; പശു പൂജ "cow worship".
- തുറവിയാക്കുക "open up" (with നീക്കുക "remove"); പ്രതികാര (ശിക്ഷാ) നടപടി "retributive (punitive) action".
- Transliterations: sinin, sanat, ta'ir, tufan, qummal, Dhatu Anwat, Amaliqa (Amalekites).

## Points for the reviewer

- p. 1688: the sentence "There will be no thought that it is a favour that Allah gave …" has no "when good comes to them" clause in print. It is translated as printed, with no TN.
- The p. 1688 DOUBT (കണക്കാക്കുന്നതാകുന്നു): "determines" fits the verse (طَـٰٓئِرُهُمۡ عِندَ ٱللَّهِ). If Rizwin agrees, the DOUBT can be removed.
- Panel «137»: whether the new TN is wanted, or whether the English should simply join the object to its verb.
- "Allahu Akbar, thus!" for "അല്ലാഹു അക്ബർ എന്ന്!" (p. 1696).
