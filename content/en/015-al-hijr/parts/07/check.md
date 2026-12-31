# Check: Al-Hijr part 07 (boxed note on the author's death, from Vol. 2 of the 2nd edition)

An independent checker session checked this part on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md.

## What was compared

- **Source.** `/mnt/project-files/15. Al-Hijr.pdf`, PDF pp. 75–76 = book pp. 2511–2512 (book page = PDF page + 2436). I rendered both pages myself at 150 dpi (gray) and read them in full. I used a 300 dpi crop for the date line, the first paragraph and the Arabic. I used the text layer (ml2uni) for spelling only.
- **Scope.** The note fills p. 2511 from the boxed heading down, and p. 2512 down to "… പ്രാപിക്കും; പ്രാപിക്കട്ടെ. ആമീൻ.". The rest of p. 2512 is blank. Part 06 ends on p. 2510, so the scope is complete.
- **Every sentence.** I compared the boxed heading, the name heading, the date line, the 4 paragraphs on p. 2511 and the 4 paragraphs on p. 2512 (the page begins mid-sentence), plus the footnote, one by one and in order. Nothing is added or missing. Negatives, the conditional ("If this tafsir … had been composed … he would have become"), tenses and who does what all match.
- **Dates and numbers.** I checked these against the image: Hijrah 14-9-1329; :10-3-1408; 2-11-87, 4 o'clock; 1964 September 10; 1976 May 19; 1960 September 17; 1985 February (twice); two o'clock; 4 volumes, 2nd volume. All are as printed, with no conversions.
- **Footnote.** (\*) after രണ്ടാംവാല്യം. The footnote reads "4 വാല്യങ്ങളായി പ്രസിദ്ധീകരിച്ചതിലെ 2-ാം വാല്യം", with no stop. Its Note follows paragraph 1, which holds the marker. Accepted.
- **Page markers.** 2511 (after the headings, as in parts 04 and 06) and 2512. Part 06 ends with 2510, so no marker is repeated.
- **Quran Arabic (byte-exact).** There is 1 bold segment, إِنَّا لِلَّهِ وَإِنَّآ إِلَيۡهِ رَٰجِعُونَ. I tested it with plain `seg in verse` and no normalisation, and it occurs byte for byte in 2:156. The page prints انالله وانا اليه راجعون: unvowelled, but with the same words as the verse. So it takes the data-file form with no TN, under settled practice. There is no other Arabic.
- **Honorifics.** None are printed (no ﷺ, (r) or (a)), and none are in the English. ജനാബ് is "Janab" ×3, the same count as the print.

## Translator's points, decided

1. **Title wording.** It is in the author's order, with no comma added. Accepted.
2. **انالله وانا اليه راجعون.** No earlier part of the repo carries this formula (grep found راجعون only in two words.json entries for 2:156). Settled practice for hand-typed Quran words equal to the verse is the data-file form, bold, with no TN. As an Arabic formula it gets no translation and no DOUBT. Accepted.
3. **പങ്കാളികളായിരുന്ന "who was a partner".** The plural is used of one named person, A. Alavi Moulavi, most likely as a mark of respect. The singular English is accepted (see the reviewer point).
4. **Clause order; "let us".** The order follows the print throughout. For സ്മരിക്കട്ടെ, "let us recall" takes its subject from നമ്മുടെ ("of ours") in the sentence before. Accepted.
5. **Mirrored spacing and punctuation.** I checked all of these on the image: "നിഷ്കളങ്കരും , ത്യാഗികളും , ഭക്തരുമായിരുന്ന"; "നൽകട്ടെ.... ആമീൻ" with no stop after ആമീൻ; "കണക്കെഴുത്തും ,പാക്കിംഗും"; "എല്ലാമെല്ലാം ."; "ചരമം :10-3-1408"; "അറബി ഇംഗ്ലീഷ്" with no comma; the unclosed ‘ before വിശുദ്ധ (the text layer has " there, but the image shows a single opening ‘); ‘കേരള നദ്വത്തുൽ മുജാഹിദീൻ’ closed. Accepted.
6. **Renderings.** Accepted: പരലോകം പ്രാപിച്ചു "attained the hereafter"; ഇഹലോകവാസം വെടിഞ്ഞത് "left their life in this world"; രണ്ട് വ്യാഴവട്ടം "two twelve-year cycles"; കൂട്ടുകാർ വിട്ടുപോയി "the companions had departed" (the pluperfect is needed after "By the time"); കുരുകുരുന്നനെ "in a close small hand"; കുത്തിയിരുന്നു "sat up"; ശിപായി "peon"; ബലിപെരുന്നാൾ "Feast of Sacrifice"; കൃതാർത്ഥതയോടെ "with a sense of fulfilment"; ജനാബ് "Janab"; ബൃഹദ് തഫ്സീർ ഗ്രന്ഥം "voluminous tafsir book"; "Muslim Kerala". "Kerala Nadvathul Mujahideen" matches Ali 'Imran part 10, and "Vishuddha Quran Vivaranam" matches about.md.
7. **പുറത്തിയിറങ്ങിയതിൽ.** The image prints this slip for പുറത്തിറങ്ങിയതിൽ. It is rendered by sense ("came out"), with no TN. Accepted.
8. **Marker [p. 2512].** p. 2512 begins with "രുന്നു വിരചിതമായിരുന്നതെങ്കിൽ". In the English, "had been composed" comes before "in some one world language", so the marker after "Arabic English" stands at the nearest point. Accepted.
9. **Running head.** The text layer has "വ്യാഖ്യാനക്കുറിപ്പ് / ആകാശത്തുനിന്ന് പിശാചുക്കളുടെ കട്ടുകേൾക്കൽ" on both pages. It is not on either image, so it is rightly ignored. Confirmed.
10. **Footnote.** "The 2nd volume of what was published as 4 volumes", with no stop, as printed. Accepted.

## Corrections (before → after)

None. I found no clear mistake.

## Open DOUBTs and TNs

- 2 DOUBTs, kept: p. 2511 ചെറുപ്പക്കാരൻ "the young one" (it may mean "the youngest"); p. 2512 the unclosed ‘വിശുദ്ധ ക്വുർആൻ വിവരണം, read as the book's title (it can also be read as the literal phrase).
- 0 TNs.

## New terms

- വ്യാഴവട്ടം "twelve-year cycle"; ശിപായി "peon"; ബലിപെരുന്നാൾ "Feast of Sacrifice"; പെരുന്നാൾ സമ്മാനം "Feast gift"; കൃതാർത്ഥത "sense of fulfilment"; ജനാബ് "Janab"; മേലന്വേഷകൻ "supervisor"; മൺമറയുക "go beneath the earth".

## Points for the reviewer

- p. 2511: "That Janab K.M Moulavi who was the guide and supervisor in this great service on 1964 September 10 and …". The author's order puts each date after the person's description. With no comma (none is printed), the English could be read as dating the "service" rather than the death. The Malayalam dates the death (… 1964 സപ്തംബർ 10 നും … ഇഹലോകവാസം വെടിഞ്ഞത്).
- p. 2511: "While the second volume(\*) was in print on 2-11-87 …". In the same way, the date belongs to the death, not to the printing. It is kept in the print's order, with no comma.
- p. 2511: മൂന്ന് പണ്ഡിതൻമാർക്കും has the inclusive -ഉം ("to all three"). The English "To the said three scholars" does not show it. "To all the said three scholars" would be closer.
- p. 2511: പങ്കാളികളായിരുന്ന is plural, but it is used of one person. The English uses the singular "who was a partner".

## Script checks

- 1 bold Quran segment, byte-exact in 2:156 (plain substring test, no normalisation).
- Honorifics: none printed and none in the English. Janab ×3.
- Markers 2511–2512, one each.
- `npm run check`: passes (exit 0).
