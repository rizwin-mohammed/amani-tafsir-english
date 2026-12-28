# Check: Al-A'raf part 17 (verses 175–186)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 168–178 (book pp. 1747–1757), plus the top of PDF p. 179 for the end. Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300–600 dpi crops were used for the v. 175–176 table (p. 1748), the v. 178 table (p. 1751), بَلْعَام بِنُ بَاعُورَا and أَمَيَّة بن ابي الصلت (p. 1749) and الحَاد (p. 1754).
- **Boundaries.** Part 16 ends on p. 1747 with "… (42:11).......’ (في ظلال القرآن)" and carries the [p. 1747] marker. This part starts directly below it, with panel «175», so it has no [p. 1747] marker. It ends at the foot of p. 1757 with "… അവസാനം പിടിച്ചു ശിക്ഷിക്കുകയും ചെയ്യും." Panel «187» starts at the top of p. 1758.
- **Groups.** [175–177] (panels pp. 1747–1748, table pp. 1748–1749, commentary pp. 1749–1750), [178] (panel p. 1750, table and commentary p. 1751), [179] (panel and table pp. 1751–1752, commentary pp. 1752–1753), [180–181] (panels, table and commentary pp. 1753–1755), the Section 23 heading (വിഭാഗം - 23, p. 1755), [182–183] (p. 1755), [184] (panel p. 1755, table and commentary p. 1756), [185] (panel and table pp. 1756–1757, commentary p. 1757) and [186] (p. 1757). They match the book.
- **Files.** `part.json`, `verses.json` (12 verses), `words.json` and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. The one footnote (p. 1749, Balaam in the Bible) is present, after the paragraph that carries its (\*), which runs on to p. 1750.
- **Numbering.** Panels «175»–«186» match `data/quran-uthmani.json` 7:175–186.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, except the one corrected below (v. 178 table). Kept as printed: v. 186 table എതൊരുവനെ and കവിച്ചലിൽ; panel «177» ചീത്തയത്രെ (split ചീത്തയ | ത്രെ at the line end, joined in the file); panel «183» stray comma after താമസം; panel «182» no closing stop; spacing in panel «179» (the spaced colon after സൃഷ്ടിച്ചുണ്ടാക്കിയിട്ടുണ്ട്).
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. In particular, «176»: مِنَ ٱلۡغَاوِينَ = ദുർമാർഗികളിൽപെട്ട (വൻ), وَلَوۡ شِئۡنَا = നാം ഉദ്ദേശിച്ചിരുന്നെങ്കിൽ; «185»: فِي مَلَكُوتِ = രാജാധിപത്യത്തിൽ, ٱلسَّمَٰوَٰتِ = ആകാശങ്ങളുടെ, وَٱلۡأَرۡضِ = ഭൂമിയുടെയും. All as in the file.
- **Quran Arabic (byte-exact check).** A script confirmed that every bold Arabic segment in `commentary.md` occurs byte for byte in `data/quran-uthmani.json` (plain `seg in text`, no normalisation): إِنَّكَ لَا تَهۡدِي مَنۡ أَحۡبَبۡتَ (28:56), وَلَقَدۡ ذَرَأۡنَا لِجَهَنَّمَ كَثِيرٗا (7:179), ٱلۡأَسۡمَآءُ ٱلۡحُسۡنَىٰ (7:180). The other bold segment is آمِين, a closing formula. Every `words.json` `ar` is a byte-exact substring of its verse. The second يَلۡهَث in v. 176 is the data-file word with its pause mark ۚ dropped, as settled practice says; ذَّـٰلِكَ is the data-file form (with tatweel). None needed re-copying.
- **References.** 57:21, 3:133, 2:24, 3:131, 46:26, 51:52, 23:25, 26:27, 68:51, An'am 44 (6:44) and Qasas 56 (28:56) were read in the data file; each verse says what the author cites it for.
- **Unbolded Arabic.** بَلْعَام بِنُ بَاعُورَا, أَمَيَّة بن ابي الصلت (fatha on the first letter, confirmed at 600 dpi), موأب and الحَاد (fatha on ح, 600 dpi) match the images.
- **Page markers.** P. 1748 holds only panels and tables, so it has no marker. [p. 1749]–[p. 1757] are present. [p. 1750] is at പറഞ്ഞി | രിക്കുന്നത്; [p. 1753] was moved to the split അല്ലാ | ഹുവിലും (correction 5); [p. 1754] at ഓരോ നാമവും; [p. 1755] at എന്നാൽ | മറ്റൊരു വിഭാഗം; [p. 1749], [p. 1751], [p. 1752], [p. 1756] and [p. 1757] at the start of the commentary on those pages.
- **Honorifics.** Counted on the images: ﷺ 11 (pp. 1750, 1751, 1754, 1755 ×1 each; 1756 ×3; 1757 ×4); (r) 5 (Abu Hurairah, Bukhari and Muslim, Ibn Kathir on p. 1754; Qatadah, Ibn al-Mundhir on p. 1756); (a) 3 (Musa p. 1749; Nuh and Musa p. 1756). The English has the same. On p. 1750 "നബിയുടെ കാലത്ത്" and on p. 1754 "നബി വചനത്തിൽ" have no ﷺ in the print, and the English has none either.

## Translator's points, decided on the images

1. Start, end, groups and markers: confirmed (see above).
2. Table pairings: confirmed by sense (see Word tables).
3. v. 176 second يَلۡهَث and ذَّـٰلِكَ: confirmed. Byte-exact check passed (see above).
4. Printed slips rendered by sense with no TN, as settled practice says: v. 186 table എതൊരുവനെ, കവിച്ചലിൽ; p. 1750 കൃതിമ "fake"; p. 1749 footnote മരുഭൂമിയിലുടെ; p. 1757 നൽക്കുന്നവരെ "stand"; footnote ബെലയോറിന്റെ "Beor" (the main text on the same page prints ബെയോറിന്റെ, so it is an obvious letter slip, no TN).
5. Panel quirks: confirmed and kept (see Malayalam).
6. Mirrored punctuation on pp. 1750, 1751, 1752, 1755, 1756: confirmed (missing stops, the unclosed quotation after 46:26, the unclosed bracket after the 28:56 rendering).
7. Unbolded Arabic: confirmed. The TN on أَمَيَّة states only what is printed (the fatha; the Malayalam ഉമയ്യത്ത്); kept.
8. DOUBT on കഴിച്ചലായി: kept. The word does not occur in any earlier part or in the glossary.
9. Renderings: kept, consistent within the part (see Points for the reviewer on നേർമാർഗം). തന്ത്രം "stratagem" and ചങ്ങാതി "comrade" follow earlier tables. "Su: An'am" (printed സൂഃ) is right; "In Surat al-Qasas" was changed to "Surah:" because the print has സൂറഃ in full (correction 3).
10. Restructured sentences p. 1752 and v. 185: kept, nothing lost or added. v. 182: the unprinted "them" inside the bracket was taken out (correction 2).
11. References: verified (see above).
12. Dots after the 28:56 quotation mirror the print; آمِين stays bold as a closing formula.
13. Honorifics and footnote placement: confirmed (see above).

## Corrections made (before → after)

1. Panel «175» en: "(O Prophet) recite …" → "(O Prophet,) recite …" (settled rendering, as in parts 14–15).
2. Panel «182» en: "We will bring them on step by step (and punish them) by a way that they do not know" → "We will bring on (and punish) them step by step by a way that they do not know". The printed bracket is (ശിക്ഷിച്ചു) only; no word is now supplied inside it.
3. p. 1751: "In Surat al-Qasas" → "In Surah: Qasas" (സൂറഃ printed in full).
4. v. 178 table, هُمُ ml: "അവരത്രെ" → "അവരെത്രെ", as printed (300 dpi; the text layer agrees). The en "it is they alone" is unchanged.
5. p. 1752–1753 marker: "that it has *[p. 1753]* been prepared for those who believe in Allah" → "that it has been prepared for those who believe in *[p. 1753]* Allah" (page break is അല്ലാ | ഹുവിലും).
6. p. 1752: "Allah has given the two kinds means" → "Allah has given to both kinds means" (രണ്ട് വർഗങ്ങൾക്കും).
7. p. 1752: added a DOUBT on ആധാരം ("Hell becomes the basis for them").
8. p. 1754: "that must be known from Him, or from His Rasul themselves." → "that must indeed be known from Him, or from His Rasul." (തന്നെ is an emphatic; "themselves" read oddly for the Rasul).
9. `part.json`: status "checked", checked_on 2026-12-28.

## Open DOUBTs and TNs

- DOUBT v. 175 table കഴിച്ചലായി "got clear (got free, escaped)". Kept.
- DOUBT p. 1752 ആധാരം "basis" (new, correction 7).
- TN p. 1749 أَمَيَّة printed with a fatha. Kept.

## New terms (for the reviewer)

- ലക്ഷണം അറിയുന്നവൻ "one who knew omens"; വേദപുസ്തക നിഘണ്ടു "Bible Dictionary"; കൃത്രിമ ഫത്‌വകൾ "fake fatwas"; മർക്കട മുഷ്ടി "a monkey's grip"; പാടുമാറുക "turn about"; ജഗദീശ്വരൻ "Jagadishvaran" (transliterated; "Lord of the world"); ശഹീൻശാഹ് "Shahinshah"; ജാലവിദ്യക്കാർ "sorcerers"; ചങ്ങാതി "comrade" (as earlier tables).

## Points for the reviewer

- There is no glossary entry for നേർമാർഗം. In this part it is "the right path" throughout, സൻമാർഗം is "right guidance" (p. 1757) or "the right path" where it is walked or accepted (p. 1752), and നേർവഴി is "the right way". Al-A'raf parts 14–15 have നേർമാർഗം as "the right way", and earlier surahs also use "the straight path". One rendering should go into the glossary.
- Bible names in the footnote and on p. 1749 are given in English Bible form (Balaam, Beor, Moab, Numbers, Peter, Revelation, Jude), not transliterated from the Malayalam (ബിലെയാം, ബെയോർ).
- p. 1750: the run-on "giving fake fatwas … for selfish ends giving themselves deliberately …" mirrors the missing comma after കൊടുക്കുക.
