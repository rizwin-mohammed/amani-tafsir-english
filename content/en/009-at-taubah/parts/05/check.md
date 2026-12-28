# Check: At-Tawbah part 05 (verses 30–33, Section 5)

Checked on 2026-12-28 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 1933–1943 are PDF pp. 38–48 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. 300, 600 and 1200 dpi crops were used for the non-Quran Arabic, the two Arabic footnotes of p. 1938, the ZWNJ spots and the closing formula on p. 1939. The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 04 ends on p. 1932 with "… എന്ന് ചുരുക്കം الله اعلم" and the dirham footnote. This part starts at the top of p. 1933 with "വിഭാഗം - 5" and panel «30». It ends at the top of p. 1943 with "… സൂറ-|ത്തുൽ അഹ്സാബ് 40-ാം വചനത്തിന്റെ വ്യാഖ്യാനത്തിൽ ഉദ്ധരിച്ച ഏതാനും ആയത്തുകളും ഹദീഥുകളും ഇവിടെ സ്മരണീയമാകുന്നു.", just above panel «34». Nothing in between is missing and nothing is added.
- **Groups.** "### Section – 5", then [30], [31] and [32–33], as the panels and commentary blocks show. The commentary follows the tables of 30 (p. 1933), 31 (p. 1936) and 32–33 (p. 1940).
- **Page markers.** There is one marker on each page from [p. 1933] to [p. 1943]. Every page has commentary text, so none is skipped.
  - 1934 falls inside "the general merits and demerits of the … community". The print's സമുദായത്തിന്റെ is still on p. 1933, but English word order puts it after the words that open p. 1934.
  - 1935 was moved. p. 1935 opens with the end of മന|സ്സിലായി ("it was understood"), which is the last word of the sentence. The marker now stands after that sentence ("… was indeed correct. *[p. 1935]* He is …") (correction 1).
  - 1937 was moved to just before "the Prophet ﷺ", since p. 1937 opens with നബിﷺ (correction 2).
  - 1938 stands before "you will follow". p. 1938 opens with നിങ്ങൾ പിൻപറ്റുമെന്ന്.
  - 1942 stands after "(dividing).", because the page break splits ചെയ്യ|രുത്, the last word of that sentence.
  - 1943 stands at the start of the last sentence. Only സൂറ- of that sentence is on p. 1942.
- **Footnotes.** There are 8, and each is placed after its paragraph: p. 1934 (Taufiq 'Ali Wahbah), p. 1935 ×2 (Apocrypha, Bible Dictionary), p. 1936 (Sifanah, running on to p. 1937), p. 1938 ×2 (Arabic only), p. 1939 (bind/bound) and p. 1942 (Hirah).
- **Malayalam.** Every `verses.json` `ml` (4 verses) and every `words.json` `ml` (54 entries) was compared with the images, and they match. This includes വാക്കത്രെ (the text layer drops the െ) and the printed space in "(പറഞ്ഞുവരാറു) ള്ള" («30»). It also includes «31» with ന്മ in പണ്‌ഡിതന്മാരെയും and ൻമ in പുരോഹിതൻമാരെയും as printed. (റബ്ബാക്കി / വെച്ചു) is broken at the line end and is joined, as the parts so far do. The table also matches: പുരോഹിതന്മാരെയും with ന്മ, സൻമാർഗവുമായി with ൻമ, and the spacing "(പ്രത്യക്ഷപ്പെടുത്തു -വിജയിപ്പിക്കു)വാൻ".
- **ZWNJ.** പണ്‌ഡിത- keeps its ZWNJ («31» panel and the v. 31 table). The 600 dpi crops show ണ് separated before ഡ, as in part 03's ദണ്‌ഡിച്ചുണ്ടാക്കിയ. അതൃപ്തിപ്പെട്ടാലും (v. 32 table) has no ZWNJ. The image shows പ് separated, but this font never joins പ്ത, and all 49 earlier uses of പ്ത in the content have no ZWNJ. മുശ്‌രിക്കുകൾ keeps its ZWNJ, as parts 01–04.
- **Word tables.** Each verse's `ar` entries, joined in order, equal the verse in `data/quran-uthmani.json` with the pause marks dropped (script). Every pairing was checked against the gloss that follows it on the image.
- **Quran Arabic (byte-exact check).** A script (`ck-009-p05/quran.py` in the scratch folder) checked, with plain `seg in text` and no normalisation, every bold Arabic segment and every `words.json` `ar`. The one Quran quotation, **لِيُظۡهِرَهُۥ عَلَى ٱلدِّينِ كُلِّهِۦ** (9:33, p. 1941), is byte-exact in 9:33. All 54 `ar` are byte-exact in their verses. The 8:46, 3:139 and 58:21 quotations on pp. 1941–1942 are in Malayalam only, with no Arabic.
- **Non-Quran Arabic** (plain, not bold). It was checked on 600–1200 dpi crops:
  - قَاتَلَ, دَعْوَةُ الحَق and عُزَيْر.
  - عبْرَانِيَة: no vowel on ع, sukun on ب.
  - كَلْدَانِيَة: the stroke over ك is its fatha.
  - سَلَام بن مُشْكَم, عديّ بن حاتم الطائى رضـ, طَيِّىء (shadda with kasra), مغضوب عليهم, ضالون and حِيرَة ×2.
  - أَحْبَار and رُهْبَان: these are word forms, not the verse's أَحۡبَارَهُمۡ and رُهۡبَٰنَهُمۡ, so they stay plain.
- **Closing formulas.** **الحَمْد لله** (p. 1941) and **وإلى الله اشتكى** (p. 1939) stay bold, with no translation and no DOUBT. Settled practice treats such Arabic formulas this way (as والله المستعان in part 02). The 1200 dpi crop shows وإلى with hamza under the alif.
- **Honorifics.** ﷺ 13: p. 1935 1, p. 1936 4, p. 1937 4, p. 1939 1, p. 1942 3. (r) 18. (a) 4: 'Isa Masih, 'Isa Nabi, 'Uzair and 'Isa in the p. 1934 footnote. The English has the same counts. Bare തിരുമേനി, നബി തിരുമേനി and നബിവചനങ്ങൾ carry no ﷺ in the print or in the English.

## Translator's points, decided

1. **Boundary and the [p. 1943] marker.** Confirmed (see above).
2. **ഉസൈൻ (റ) on p. 1933.** The image shows ഉസൈൻ (chillu ൻ for ർ). This is an obvious letter slip and is rendered "'Uzair" with no TN. The honorific (റ) is printed there, and (അ) for 'Uzair a few lines later. Both are kept as printed.
3. **Panel «30».** Confirmed: വാക്കത്രെ, the space in "(പറഞ്ഞുവരാറു) ള്ള", the semicolon after the second പറയുന്നു, and "destroy [curse] them".
4. **Panel «31».** Confirmed (see Malayalam).
5. **ZWNJ.** Decided as above.
6. **Word-table renderings.** മകനാണ് is "is the son", not "is the child" (correction 3). മകൻ means "son", and the v. 31 table and every earlier table render it "son". (വെറുക്കുക) is "(dislikes)", as വെറുത്താലും is "dislike". The لِيُظۡهِرَهُۥ gloss and «33» "[make it prevail]" are kept.
7. **v. 32 "(blow) out".** Kept. "(ഊതി) കെടുത്തുവാൻ" is rendered with the bracket on the verb part, so that the unbracketed words still read as "put out" ("to out the light"). The commentary's ഊതിക്കെടുത്തുക is "blow out".
8. **Non-Quran Arabic.** Confirmed, with two corrections. The closing bracket of (سَلَام بن مُشْكَم) was given as "(". The 600 dpi crop shows a normal ")" (correction 4). The print has رضـ with its tail, as in earlier parts' رضـ, not رض (correction 5). It has no Malayalam (റ), so the English adds no (r).
9. **Bold formulas.** Confirmed (see above).
10. **9:33 quotation; tables join to verses.** Confirmed by script.
11. **Supplied subjects.** Each was checked against its context:
    - "He pointed out" and "What He points out" (p. 1933, Allah).
    - "She encouraged him" (p. 1937, the sister).
    - "The warning He states in the 34th verse" (p. 1938).
    - "His having said" ×2 (p. 1941).
    All are kept. ഉദ്ധരിച്ച with no printed subject stays passive: "a sentence quoted in their Scripture" (p. 1939) and "quoted in the commentary" (p. 1943). ഉദ്ധരിക്കുക with a printed narrator is now "quote" (corrections 6 and 7). In earlier parts "(r) quotes" is used 45 times and "(r) narrates" 7 times, and നിവേദനം ചെയ്യുക stays "narrated".
12. **Mirrored print quirks.** These are kept with no TN:
    - the opening quote ‘ before "What that great man …" (p. 1938);
    - the dashes "‘may He curse, may they perish’-on such occasions … protest-", "scholars-singly and- collectively", "Book-however … in them-" and "charity- occurred";
    - ” after "will indeed be conquered." and the colon after "Of Kisra, the son of Hurmuz";
    - the quote ‘ placed before "The noble Prophet said" (p. 1942);
    - "their food-vessel" (അവരുടെ, plural);
    - the missing stop in the Hirah footnote;
    - no closing quote after "( ضالون )."
13. **p. 1938 marker.** Confirmed (see above).
14. **Terms.** These are kept: Rabbs, object of worship (ആരാധ്യൻ), riwayah, Torah (തൗറാത്ത്), Bible (ബൈബ്ൾ, വേദപുസ്തകം), Yerushalem (യരുശലേം), "Lord" (കർത്താവ്, beside "God"), reprove (ഗുണദോഷിക്കുക), great souls (മഹാത്മാക്കൾ), ‘tariqah’ / ‘shaikhs’ / ‘murids’, release price (മോചനമൂല്യം), and ദേഹം "self" in the oath, as earlier parts ("in whose hand my self is"). The Bible references "(Matthew: 18, at 18.)" etc. are kept in the printed form. പല മാർഗങ്ങളിലൂടെയും is now "through many routes", as earlier parts use 18 times (correction 8).
15. **DOUBTs and TN.**
    - The standing ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ DOUBT (p. 1940) is kept. It now also covers the same word on p. 1941, which has no DOUBT of its own (correction 9).
    - The two Arabic-only footnotes on p. 1938 keep their DOUBTs, as settled. The Arabic matches the 300/600 dpi crops, and the likely meanings given are sound.
    - The TN on ا لدينا is verified. The 600 dpi crop shows ا لدينا (ي before ن). Razi's sense, and the author's own Malayalam ലോകത്തുള്ള മിക്കവരുടെ, point to الدنيا.
16. **Honorifics, footnotes, markers.** Confirmed (see above).

## Corrections made (before → after)

1. [p. 1935]: "was indeed *[p. 1935]* correct. He is" → "was indeed correct. *[p. 1935]* He is".
2. [p. 1937]: "Later the Prophet ﷺ *[p. 1937]* generously released" → "Later *[p. 1937]* the Prophet ﷺ generously released".
3. v. 30 table ٱبۡنُ ٱللَّهِ: "is the son of Allah, is the child (that)" → "is the son of Allah, is the son (that)".
4. p. 1935: "Salam ibn Mushkam (سَلَام بن مُشْكَم ( said" → "Salam ibn Mushkam (سَلَام بن مُشْكَم) said".
5. p. 1936: "( عديّ بن حاتم الطائى رض )" → "( عديّ بن حاتم الطائى رضـ )".
6. p. 1935: "Ibn Jarir (r) and others narrated from Ibn 'Abbas (r)" → "… quoted from …" (നിന്നുദ്ധരിച്ച).
7. p. 1942: "Thauban (r) narrates:" → "Thauban (r) quotes:" (ഉദ്ധരിക്കുന്നു).
8. p. 1936: "through many chains" → "through many routes" (പല മാർഗങ്ങളിലൂടെയും).
9. p. 1940 DOUBT: added "The same word on p. 1941 ("evidences and signs based on proof and on reason") is rendered the same way."
10. p. 1937: "(there is no object of worship except Allah)" → "(there is no object of worship at all except Allah)". This follows ആരാധ്യനേയില്ല, as in «31» "no object of worship at all".
11. p. 1941: "the Muslim community, which is the following of Islam" → "the Muslim community, who are the followers of Islam" (അനുയായികളാകുന്ന).

## Open doubts

1. p. 1940 (and p. 1941): ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ "evidences and signs" or "aims and signs" (standing).
2. p. 1938 footnote (\*): Arabic only, likely meaning given.
3. p. 1938 footnote (\*\*): Arabic only, likely meaning given.

TN: 1 (p. 1938 footnote, ا لدينا for الدنيا).

## Points for the reviewer

1. **p. 1938, "What is dangerous is the position that …".** The print has a full stop after അംഗീകരിച്ചുകൂടൂ: "ഇന്നിന്നവർ പറഞ്ഞതേ മതനിയമമായി അംഗീകരിച്ചുകൂടൂ. ക്വുർആനിലും … എന്നുള്ള നിലപാടാണ് ആപൽക്കരം." The English joins the two under "the position that …". If the stop were mirrored, the first clause would read as the author's own rule, which reverses his point.
2. **The 'Uzair honorific on p. 1933** is (റ), and (അ) a few lines later. Both are kept as printed.
3. **v. 32 "(blow) out"** (point 7).
4. **(പേർഷ്യാ ചക്രവർത്തിയായ) ഹുർമുസിന്റെ മകൻ കിസ്റാ (p. 1942).** The bracket may describe Kisra or Hurmuz. The English "Kisra, the son of Hurmuz (the Persian emperor)" keeps the same ambiguity.

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| പ്രതിമ | — | image (of saints) |
| വേദപുസ്തക നിഘണ്ടു | — | Bible Dictionary |
| മോചനമൂല്യം | — | release price |
| മഹാരഥന്മാർ | — | great champions |
| അപ്പൊക്രീഫാ | — | ‘Apocrypha’ |
