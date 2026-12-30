# Check: Hud part 08 (verses 96–123; Sections 9–10, end of the surah)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Hud part 01–07 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/11. Hud.pdf`, PDF pp. 74–92 = book pp. 2220–2238 (524×708 pt, with a text layer). I rendered every page myself (150 dpi, gray) and compared every sentence of `commentary.md` with the images, in order. I used 400–600 dpi crops for the p. 2235 footnote, ليمتز on p. 2236 and the dua and colophon on p. 2238. Every `verses.json` `ml` was read against its panel and every `words.json` `ml` against its table; every `en` was read against its Malayalam. The text layer (ml2uni.py) was used for spelling only.
- **Scope.** From "വിഭാഗം - 9" at the top of PDF p. 74 (after part 07's last sentence on p. 2219) to the end of the surah. Groups [96–98], [99], [100], [101–102], [103–105], [106–108], [109] (Section 9); [110–111], [112–113], [114–115], [116–117], [118–119], [120–122], [123] (Section 10). Confirmed.
- **End of the surah (translator's point 1).** p. 2238 ends with the commentary on v. 123, the dua اللهم لك الحمد ولك المنة والفضل and the three-line colophon in ornate brackets. The rest of the page is blank, and p. 92 is the PDF's last page (pdfinfo: 92 pages). Nothing follows.
- **Page markers.** [p. 2220]–[p. 2238], one per page. Part 07 carries none of these. [p. 2221], [p. 2229], [p. 2231], [p. 2233], [p. 2235] and [p. 2236] fall inside sentences and stand at the nearest word boundary, with the author's order kept. [p. 2228] follows the sentence that the split word അനു|ഭവപ്പെടുത്തുക ends. Confirmed.
- **Footnote.** One, p. 2235 (Arabic only), after its paragraph.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation. All 19 bold Quran segments occur byte for byte: 11:98, 11:102, 11:103, 11:107 (three), 11:107/108 خَٰلِدِينَ فِيهَا, 11:108, 11:114 (two), 11:118, 11:119 (three, including the slice لِذَٰلِكَ), 51:56, 8:37, 11:120, 11:123 (the slice تَوَكَّلۡ). All 265 `ar` are byte-exact in their verses. Joined per verse, they give verses 96–123 in full, apart from the dropped pause marks. None needed re-copying.
- **TN checks.** p. 2225: Al-Ma'idah has 120 verses. 5:119 has خَٰلِدِينَ فِيهَآ أَبَدٗا, so the book's 5:122 is the site's 5:119 (the settled "the book's 5:N" wording). 9:22, 64:9, 4:169 and 72:23 all contain أَبَدًا/أَبَدٗا, as the author says. p. 2236: the 600 dpi crop shows (ليمتز الله الخبيث من الطيب). The other words are those of 8:37, so the TN stands.
- **Honorifics.** ﷺ 11 (pp. 2226 ×2, 2228, 2229, 2231 ×5, 2237 ×2), (r) 5 (Abu Musa, Ibn Mas'ud, 'Uthman, Mujahid–Dahhak–Qatadah, Ibn Jarir), (a) 2 (Musa, Adam). These match the print: (റ) 5 and (അ) 2 in the text layer, and ﷺ counted on the images. "the noble Prophet" 3 (bare തിരുമേനി on p. 2223; നബി തിരുമേനിﷺ on pp. 2226 and 2237).

## Corrections (before → after)

1. v. 98 panel: "(that) halting place that is come to" → "(that) abode that is come to". Table ٱلۡوِرۡدُ: "the halting place that is come to" → "the abode that is come to". താവളം is "abode", as settled in Hud 01 and Yunus 05.
2. v. 113 panel: "for then the Fire will touch you" → "for then Hell will touch you". The panel has നരകം; the table's "Hell, the Fire" is for നരകം, അഗ്നി.
3. v. 113 table تَرۡكَنُوٓاْ: "do not incline" → "do not venture" for തുനിയരുത്, as the earlier table gloss "venture, incline" for തുനിയുക, ചായുക.
4. v. 119 panel: "with all of (indeed) the jinn and men" → "with the jinn and men, all of them (indeed)". (തന്നെ) follows മനുഷ്യരിൽ നിന്നുമെല്ലാം.
5. v. 120 panel: "the truth (the true account)" → "the true (account)". The print brackets only വിവര in യഥാർത്ഥ(വിവര)വും.
6. v. 120 table فِي هَٰذِهِ: the second "in these" → "within these" (ഇവയിലായി, kept apart from ഇവയിൽ).
7. p. 2228: "returned to tawhid and to the right path" → "… and to right guidance" (സൻമാർഗം).
8. p. 2234: "a community that stands on the right path (أمة هداية)" → "… on right guidance" (സൻമാർഗത്തിൽ).
9. p. 2234: "its right guidance’ (Sajdah 13)" → "its right path’" (നേർമാർഗം). "together on right guidance" (An'am) → "together on the right path" (നേർമാർഗത്തിൽ). "the one single party of right guidance" → "… of the right path" (നേർമാർഗത്തിന്റെ). Corrections 7–9 follow the settled pair സന്മാർഗം "right guidance" and നേർമാർഗം "the straight way / the right path" (Al-Baqarah term tables, Yunus 05). The draft had swapped them.
10. p. 2231 hadith 3: "Then, the verse (this) ....**وَأَقِمِ ٱلصَّلَوٰةَ** was revealed" → "Then, (this) verse ....**…** was revealed" ((ഈ) വചനം).
11. p. 2235: "a pure nature such that they are able to do only good, like the angels" → "… able to do good, like the angels". The print has no word for "only" (നന്മ ചെയ്യാൻ സാധിക്കുമാറുള്ള).
12. p. 2235 footnote DOUBT: added that the final ه is most likely the abbreviation of انتهى (end of a quotation).
13. p. 2238 colophon: plain → bold. On the 400 dpi crop the colophon is clearly heavier than the dua above it. At-Tawbah 16, the most recent surah-end colophon, set its colophon bold because it was printed bold, in its ornate brackets. Hud now does the same. The DOUBT now says so and no longer says "ornamental".

## Translator's points decided

1. **After the colophon:** nothing (see above).
2. **Unvowelled print Quran words** (وكذلك أخذ ربك, عطاء غير مجذوذ, الا من رحم ربك, ولذلك خلقهم, وما خلقت الجن والانس الا ليعبدون) are bold in the data-file form, with no TN. This is settled practice: same letters, quoted from the verse.
3. **Slices** لِذَٰلِكَ (from وَلِذَٰلِكَ) and تَوَكَّلۡ (from وَتَوَكَّلۡ): kept, by precedent. Both are byte-exact.
4. **Plain Arabic:** ابدا, خلودية, أمة هداية, أمة ضلالة, مااختلف الليل والنهار، ما بدا كوكب and the footnote stay plain (non-Quran Arabic plain except formulas). The **closing dua** stays bold and untranslated with no DOUBT, as at the end of Yunus (part 05), the most recent surah end, and as settled-practice says for Arabic closing formulas. Earlier surah ends (Al-Ma'idah 19 through At-Tawbah 16) gave the dua a DOUBT and set its weight as printed. **Colophon:** bold as printed, with a DOUBT, as At-Tawbah 16 (correction 13). Al-An'am 17 also set it bold as printed. Al-Ma'idah 19 and Al-A'raf 19 set it plain because it was printed in regular weight there.
5. **Mirrored quote quirks** confirmed on the images: the opening ’ on p. 2223, the missing opening quote in hadith 5 (p. 2231) and in Sajdah 13 (p. 2234), and the missing space before "(" after إِلَّا مَن رَّحِمَ رَبُّكَ (p. 2235). No TN.
6. **p. 2225/2226:** p. 2225 ends with a comma ("… ചെയ്യുന്നുണ്ട്,"), but p. 2226 opens a new indented paragraph. The English ends the sentence with a full stop. Accepted.
7. **Slips by sense:** മദ്ധ്യഹ്നം "midday", ഒർമിച്ചു "remembering". Accepted.
8. **Supplied subjects** (He = Allah) where the verb is active and no subject is printed (e.g. "He has said" pp. 2221 and 2226, "He has stated" p. 2221, "He is pointing out" p. 2232, "He reminds" p. 2229). Kept.
9. **ആധാരം (p. 2235)** "basis": the basis of an interpretation, and the sense is certain. As part 07 decided, no DOUBT is needed. Kept without one.
10. **ലക്ഷ്യം (p. 2235)** "aim", beside യുക്തി "wisdom": plainly purpose, so it has no evidence DOUBT (as Hud 06–07).
11. **Markers:** confirmed (see above).
12. **Text layer vs image:** the image was followed. The table's ആത്മാക്കളെ (v. 101), ഹാജറുണ്ടാകുന്ന in the panel and ഹാജരുണ്ടാകുന്ന in the table (v. 103), and അവ ( ആയിരിക്കെ) with its space (v. 102) are as printed.
13. **Two-paragraph panels** (vv. 109, 110, 114, 123) are joined in `verses.json`. Accepted.
14. **Renderings:** രാജ്യങ്ങൾ "lands" (Yunus 05); താവളം "abode" (correction 1); പാരമ്പര്യം "heritage"; സുഖലോലുപത "luxurious ease"; സൂക്ഷിക്കുക "guard against" (hadith 1); ഭരമേൽപിക്കുക "rely" (as earlier tables), and "entrust (matters)" / "commit" where the print gives an object (കാര്യങ്ങൾ); സായാഹ്നം "eventide", beside വൈകുന്നേരം "evening"; നാഥൻ "Lord" (At-Tawbah 16); സ്വഹാബികൾ "the Sahabis"; (ജ.) "Ja." (with Bu; Mu; A; Ti; Na). Kept.
15. **Colophon digits:** read on the 400 dpi crop: ١٢ جمادى الاخرى سنة ١٣٩٧ هـ الموافق٣١ / ٥/ ٧٧ م … ١٠ ربيع الاول سنة ١٣٩٩ الموافق ٧ / ٦ / ٧٩ م. The file matches. I made no calendar claim.

## Open DOUBTs (2) and TNs (2)

- DOUBT, p. 2235: the Arabic-only footnote (likely يعنى for the printed بغى; likely meaning given; the final ه).
- DOUBT, p. 2238: the colophon has no Malayalam; the English offered is not the author's.
- TN, p. 2225: the book's 5:122 is 5:119.
- TN, p. 2236: the print has ليمتز for لِيَمِيزَ (8:37).

## New terms

- ദിവ്യദൗത്യങ്ങൾ "divine missions"; ശാശ്വതത്വം (خلودية) "everlastingness"; അനുഭാവവും അനുനയവും "sympathy and conciliation"; വിനയാർപ്പണങ്ങൾ "acts of humble devotion"; ദുഷ്പ്രേരണകൾ "evil promptings"; പരപ്രേരണകൾ "promptings of others".

## Points for the reviewer

- **Surah-end Arabic:** the dua is bold with no DOUBT (as Yunus 05), and the colophon is bold with a DOUBT (as At-Tawbah 16, because it is printed bold). Earlier surahs gave the dua a DOUBT. If you want one style for every surah end, say which.
- **സന്മാർഗം / നേർമാർഗം:** these are now kept apart as "right guidance" / "the right path" (corrections 7–9).
- **v. 115 panel** സൽഗുണം ചെയ്യുന്നവർ is "those who do good". The table glosses സൽഗുണം as "virtue" within its list.

## Script checks

- 28 of 28 verse `ml` and 265 of 265 table `ml` compared with the images.
- All 265 `ar` are byte-exact, and they join to verses 96–123. 19 of 19 bold Quran segments are byte-exact. The dua and the colophon are bold non-Quran lines, as described above.
- Honorific counts in the commentary: ﷺ 11, (r) 5, (a) 2, "noble Prophet" 3.
- `npm run check` passes (exit 0). For Hud, its "not found in the Quran" list holds only the expected non-Quran Arabic: the plain phrases, the footnote, the dua and the colophon.
