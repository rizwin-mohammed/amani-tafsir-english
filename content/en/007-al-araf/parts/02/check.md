# Check: Al-A'raf part 02 (verses 16–25)

Checked on 2026-12-22 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 11–20 (book pp. 1590–1599). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. Crops: panel «16» ഇരിക്കകൊണ്ട് (300 and 600 dpi); panel «18» and the v. 18 table (single പ, 300 dpi); the p. 1591 word table (200 dpi); **جَنَّة** on p. 1593 (800 dpi).
- **Boundaries.** Part 01 ends on p. 1590 with "… അല്ലാഹു ഇബ്ലീസിന് ആയുഷ്ക്കാലം നീട്ടിക്കൊടുത്തപ്പോൾ അവൻ പറഞ്ഞത് നോക്കുക:"; panel «16» follows directly. This part ends on p. 1599 with "… അടുത്ത രണ്ടു വചനങ്ങളിൽ അല്ലാഹു പറയുന്നത് നോക്കുക:", above "വിഭാഗം - 3" and panel «26». Nothing is missing.
- Groups: *[Verses 16–17]* (panel pp. 1590–1591, table and commentary p. 1591, commentary to p. 1592) | *[Verses 18–19]* (panels and table p. 1592, commentary p. 1593) | *[Verses 20–21]* (panels and table p. 1594, commentary pp. 1594–1595) | *[Verse 22]* (panel, table and commentary p. 1596, commentary to p. 1597) | *[Verse 23]* (p. 1597) | *[Verses 24–25]* (p. 1598, commentary to p. 1599). Right.
- Files: `part.json`, `verses.json` (10 verses), `words.json` (105 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes.
- **Verse numbering.** Panels «16»–«25» match `data/quran-uthmani.json` 7:16–25. No numbering TNs.
- **Malayalam.** Every `ml` matches the images, including: panel «16» ഇരിക്കകൊണ്ട് (the author's form; p. 1598 has പറഞ്ഞിരിക്കകൊണ്ട് the same way); single പ in panel «18» അപമാനിക്കപെട്ടവനും, ആട്ടപെട്ടവനുമായിക്കൊണ്ട്, and in the tables അപമാനിക്കപെട്ടവനായി, ആക്ഷേപിക്കപെട്ടവനായിട്ട്, ആട്ടപെട്ടവനായി, അക്രമികളിൽപെട്ട(വർ), മരത്തെപറ്റി, ആ വൃക്ഷത്തെപറ്റി, നഷ്ടപെട്ടവരുടെ; double പ where printed (panel «20» മറക്കപ്പെട്ടിരുന്ന, the v. 20 table മറക്ക(മൂടിവെക്ക)പ്പെട്ടത്, panel «23» നഷ്ടപ്പെട്ടവരുടെ); panel «22» second അവർ (see TN); (ചെയ്തില്ലേ?) in the v. 22 table.
- **Word tables.** The tables are set right to left, with line-final items whose gloss starts the next line; the bidi order of the image is confusing in places (p. 1591 أَيۡمَٰنِهِمۡ / شَمَآئِلِهِمۡ; p. 1592 the line holding مَذۡءُومٗا / مَّدۡحُورٗا). Every pairing was read in logical order (as the text layer gives it) and checked by sense against the Arabic: right/left, disgraced/driven away and the rest are all right. Every `ar` is a byte-exact substring of its verse, in order (script): one was not (correction 6).
- **Quran Arabic** (script): **فَوَسۡوَسَ … مِن سَوۡءَٰتِهِمَا** (7:20), **تَكُونَا مَلَكَيۡنِ أَوۡ تَكُونَا مِنَ ٱلۡخَٰلِدِينَ** (7:20), **سَوۡءَٰتِهِمَا** (7:20), **ٱلۡجَنَّةَ** (7:19), **وَفَضَّلۡنَٰهُمۡ … تَفۡضِيلٗا** (17:70), **ٱهۡبِطُواْ** (7:24), **يَٰبَنِيٓ ءَادَمَ** (7:26): all byte-exact data-form substrings. The book's hand-typed (الجنة), مَا وُورِيَ, (اهبطوا) and (يَا بَنِي آدَمَ) have the same wording as the verses, so the data forms stand with no TN. Cited terms as printed: **جَنَّة** (fatha on ج, shadda and fatha on ن, none on ة: 800 dpi crop), **عدن**, **فردوس**, **جنات عدن، جنات الفردوس**, **سوأة** ×2, all unvowelled as printed. **الله اعلم** (pp. 1593, 1595) bold, no translation, no DOUBT.
- **References**: Nisa' 118-120; Hijr 39; Hijr 42; Su: Ta-Ha 118, 119; the 24th verse; Genesis: 2ൽ9 (see correction 1); the Bible Dictionary p. 71; Su: Ma'idah:34 (TN); 17:70; 20:115; Su: Al-Baqarah 37 and Al-Baqarah 37; the 23rd verse. **Ma'idah 34**: Al-Ma'idah part 06 numbers the book's verses 3 higher than the site's there, and site 5:31 is the verse with سَوۡءَةَ أَخِيهِ. The TN "the book's 5:34 is 5:31 in this site's numbering" is right.
- **Page markers.** None for 1590 (part 01 carries it). 1591 at the commentary's first line below the table; 1592 "Allah did not deny or refute *[p. 1592]* this boast of Iblis" (ഈ വീരവാദത്തെ opens the page; ഇബ്ലീസിന്റെ ends p. 1591, and English puts "of Iblis" after "this boast"); 1593 at the commentary's first line (p. 1592 holds only the end of the 16–17 commentary, panels and table); 1594 at the commentary's first line below the table; 1595 "a kind of heavenly garment made of light *[p. 1595]*, and that …" (the page break falls inside വസ്ത്ര|മുണ്ടായിരുന്നവെന്നും; "garment" is the last word on p. 1594); 1596 at the commentary below the table; 1597 at "The angels are …" (the page's first line, a new paragraph); 1598 at the commentary below the table; 1599 at "From these incidents …". Right.
- **Honorifics** on the images: ﷺ 1 (p. 1597), (r) 4 (p. 1595 Wahb ibn Munabbih, Tirmidhi; p. 1597 Dahhak, Ibn Jarir), (a) 13 (p. 1593 ×6, p. 1594 ×1, p. 1595 ×2, pp. 1596, 1597, 1598, 1599 ×1 each). The English has the same.
- **Mirrored print quirks, no TN:** no closing quote at the end of panels «16», «17» and «25»; panel «23» closes a quote it never opens; panel «24»'s second sentence opens a new ‘; the 17:70 gloss bracket closed only by "(17:70)"; no stop after "(Allah knows)" (p. 1595); "( **عدن**-Aden)" and "( **جنات عدن، جنات الفردوس** )" spacing; "Yes,-" (p. 1597); tables with no end stop.
- **Slips rendered by sense, no TN:** മുണ്ടായിരുന്നവെന്നും (for ഉണ്ടായിരുന്നുവെന്നും, p. 1595), അതിന്റ (for അതിന്റെ, p. 1596), ഖേദക്കുകയായി (for ഖേദിക്കുകയായി, p. 1596). ശ്രേഷ്ഠ (p. 1595, ×6) is printed correctly; the text layer's ശ്രഷ്ഠ is the converter's error.
- `part.json`: verses "16-25", pages "1590-1599", pdf_pages "11-20": correct. `status` set to "checked", `checked_on` 2026-12-22.

## Corrections made (before → after)

1. p. 1593: "(Genesis: 2ൽ9) *[DOUBT: the reference is printed "2ൽ9" … The printed form is kept.]*" → "(Genesis: 2, at 9) *[TN: the words quoted are those of Genesis 2:8.]*". ൽ is the locative "in/at", and Al-An'am part 14 and Al-Baqarah part 10 render this form of Bible reference as "Leviticus: 11, at 4-8" and "1 Kings 19, at 8–10". Nothing is uncertain about the reading, so the DOUBT goes. The words quoted are those of Genesis 2:8 (the garden planted eastward in Eden, where the man was put); 2:9 is about the trees. That is an evident error in the book, so a TN.
2. p. 1593: "the Prophet Adam (a) and the wife, Hawwa' (a), to dwell" → "the Prophet Adam (a) and his wife Hawwa' (a) to dwell" (ഭാര്യ ഹവ്വാഉ്), as Al-Baqarah's "his wife Hawwa' (a)". English needs a determiner before "wife", and "his" says what the Malayalam means.
3. p. 1593: **جَنَّة** "(jannah)" → "(jannat)". The book prints ജന്നത്ത്, and Al-Baqarah parts 04–06 transliterate it 'jannat'.
4. Panel «22» TN: "*[TN: the panel prints അവർ (“they”) as the subject; the word table has അവൻ (“he”, Satan) for فَدَلَّىٰهُمَا.]*" → "*[TN: the panel prints അവർ ("they"); the word table has അവൻ ("he") for فَدَلَّىٰهُمَا.]*". This is the wording of the earlier panel/table TNs (An-Nisa', Ali 'Imran), and "Satan" was the translator's addition.
5. v. 18 table لَأَمۡلَأَنَّ TN: "*[TN: the table prints നാം (“We”); the Arabic is first person singular, and panel «18» has ഞാൻ (“I”).]*" → "*[TN: the table prints നാം ("We"); the verse panel has ഞാൻ ("I").]*". This is the earlier wording ("the table prints അവർ ("they"); the verse panel has അവൻ ("he")"); the remark on the Arabic was the translator's comment.
6. words.json v. 22, the second لَكُمَا (നിങ്ങൾ രണ്ടാൾക്കും, after إِنَّ ٱلشَّيۡطَٰنَ): `ar` "لَّكُمَآ" → "لَكُمَا". The entry had copied the earlier لَّكُمَآ of وَأَقُل لَّكُمَآ. That passed `npm run check`, since the string does occur in the verse, but it was not the word the author glosses: 7:22 has لَكُمَا (no shadda, no madda) at that place, and the table prints it so.

## Points the brief asked about

1. **Genesis**: corrections 1 (rendering "Genesis: 2, at 9") and TN on 2:8.
2. **TNs**: all three warranted. Panel «22» അവർ: confirmed on the image. It changes who does what (the table and the Arabic فَدَلَّىٰهُمَا have Satan alone as the subject), so a TN, not a silent fix. v. 18 table നാം: a gloss that differs from the panel and the Arabic, as the earlier table TNs. Ma'idah 34 → 5:31: confirmed (above). Wording aligned with earlier parts (corrections 4–5).
3. **Single പ**: confirmed on 300 dpi crops (above).
4. **ഇരിക്കകൊണ്ട്** (panel «16»): confirmed at 600 dpi and kept as printed. It is the author's form of -ഇരിക്കക്കൊണ്ട് ("since … has"), also on p. 1598 (പറഞ്ഞിരിക്കകൊണ്ട്). Rendered "since". Slips by sense and ശ്രേഷ്ഠ: confirmed (above).
5. **Page markers**: confirmed (above), including 1592 and 1595 at the splits.
6. **Arabic**: confirmed (above); correction 6.
7. **p. 1595 "He has also said"**: the Malayalam is one sentence: the quotation with its gloss, then "എന്നും പറഞ്ഞിരിക്കുന്നു". The printed stop after "(17:70)" sits inside it. English cannot put the verb after the quoted Arabic and its gloss without leaving "has also been said." hanging as a fragment. So the verb (with "He", Allah, the speaker of the verse) comes before the quotation, inside the same sentence. The order of sentences is unchanged. Kept; see point 2 for the reviewer.
8. **Run-on sentences**: p. 1595 (the سوأة / Ma'idah sentence) keeps the author's single sentence and order. p. 1598 "… you will be brought back to Allah a second time: since, addressing them with things like this, He has said …": the colon stands where എന്നൊക്കെ ("things like this") closes the paraphrase of Allah's address. The same device is used on p. 1591 ("…: it is things like this that that accursed one is saying"). Kept.
9. **Supplied subjects**: "You will not see most of mankind" (p. 1591, കാണുകയുള്ളൂ, Iblis addressing Allah); "His having commanded the angels" (p. 1595, Allah from the context); "He has also said" (p. 1595); "He is sending you there" (p. 1598, അയക്കുന്നത്, Allah from the previous sentence); "if they ate" (p. 1595). Passives are kept where no subject is printed or the verb is passive: "can be stated with certainty", "will be called", "it is not seen made clear", "has been described in it", "has been stated", "you will be brought back", "it can be understood".
10. **Renderings**: as earlier parts: ദുർമന്ത്രണം "evil counselling", ദുർമന്ത്രം / മന്ത്രം "evil counsel" / "counsel", റബ്ബ് "Rabb", ഇണ "mate", വിരോധിക്കുക "forbid", ‘tawassul’ (seeking an intermediary) for ‘തവസ്സുൽ’ (ഇടതേട്ടം) (Al-Ma'idah part 07, p. 1288: ഇടതേട്ടം "seeking an intermediary"), "the noble Prophet Muhammad ﷺ" for മുഹമ്മദ് നബിﷺ തിരുമേനി, "the Bible Dictionary" for ‘വേദപുസ്തക നിഘണ്ടു’, "the righteous" for സജ്ജനങ്ങൾ. Wahb ibn Munabbih for വഹബുബ്നു മുനബ്ബഹ് (the standard name, as the book's own spelling is a transliteration). "his wife Hawwa' (a)": correction 2.
11. **Print quirks**: confirmed (above).
12. **Honorifics** ﷺ 1, (r) 4, (a) 13: confirmed.
13. **Word-table pairings** pp. 1591, 1592: confirmed (above).

## Open points for the reviewer

1. **p. 1593 TN**: the book cites "Genesis: 2, at 9" for words that are Genesis 2:8.
2. **p. 1595**: "He has also said" is placed before the 17:70 quotation; in the Malayalam, "എന്നും പറഞ്ഞിരിക്കുന്നു" follows the quotation and its gloss (point 7).
3. **Panel «22» TN**: the panel prints അവർ ("they") as the subject of "lowered both of them"; the table and the Arabic have "he" (Satan). The English keeps "they".
4. **v. 18 table TN**: നാം ("We") is printed for لَأَمۡلَأَنَّ; the panel has ഞാൻ ("I").
5. **p. 1595 TN**: the book's Ma'idah 34 is 5:31 in this site's numbering.
6. p. 1593 പറുദീസാ is rendered "Paradise" (the Bible's word), the same word as സ്വർഗം. The reviewer may prefer the transliteration 'Paradisa' to keep the Bible Dictionary's word apart.
7. p. 1599 "calling O children of Adam (**يَٰبَنِيٓ ءَادَمَ**)": no quotation marks are printed, so none are added.

0 DOUBT markers. 4 TNs (p. 1593 Genesis; panel «22»; v. 18 table; p. 1595 Ma'idah).

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ഗുണകാംക്ഷികൾ | al-nasihin | well-wishers |
| ശാശ്വതവാസികൾ / ശാശ്വതന്മാർ | al-khalidin | everlasting dwellers / everlasting ones |
| വീരവാദം | — | boast |
| ഐതിഹ്യങ്ങൾ | — | legends |
