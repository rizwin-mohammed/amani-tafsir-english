# Check: Al-An'am part 16 (verses 154–163)

Checked on 2026-12-21 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 157–167 (book pp. 1565–1575). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer (usable apart from the Arabic; it drops ﷺ, adds stray dashes, and sometimes drops the െ of ത്രെ). The v. 161 table line with നിശ്ചമായും and the p. 1574 line with താനുംഃ were read on 300 dpi crops.
- **Verse numbering.** Panels «154»–«163» match `data/quran-uthmani.json` 6:154–163 one to one. No numbering TNs.
- **Boundaries.** Part 15 ends on p. 1565 with "… പിശാച് ഉണ്ടായിരിക്കും’. (അ; ഹാ; ന; ജ.)"; panel «154» follows directly. This part ends on p. 1575 with "… അവർ വ്യത്യസ്ത മാർഗമുള്ളവരായിരിക്കും എന്നർത്ഥം." directly above panel «164». Nothing in between is missing.
- Groups: *[Verses 154–155]* (panel «154» p. 1565, Section 20 heading and panel «155» p. 1566, joint table and commentary p. 1566) | *[Verses 156–157]* (panels and table p. 1567, table end and commentary p. 1568) | *[Verse 158]* (panel and table pp. 1568–1569, commentary pp. 1569–1570) | *[Verse 159]* (panel and table p. 1570, commentary p. 1571) | *[Verse 160]* (panel and table pp. 1571–1572, commentary pp. 1572–1573) | *[Verses 161–163]* (panels p. 1573, table and commentary pp. 1574–1575). Right.
- Files: `part.json`, `verses.json` (10 verses), `words.json` (127 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes in these pages.
- **Section 20 heading.** "വിഭാഗം - 20" is printed at the top of p. 1566, after panel «154» (p. 1565) and directly above panel «155»; the word table and commentary for 154–155 follow on p. 1566, so the heading stands inside the group. As with Al-Ma'idah part 14's Juz' 7 heading, the only place in the files is before *[Verses 154–155]*, with a TN saying where the book prints it. The heading has no introduction. Kept.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Confirmed as printed: panel «154» (വേദ)ഗ്രന്ഥം (line break after the bracket, no space shown; joined) and panel «156» "(വേ/ദ) ഗ്രന്ഥം" (space after the bracket visible); panel «157» (വേദ)ഗ്രന്ഥം joined as «154»; panel «158» നോക്കി(ക്കാത്തു)ക്കൊണ്ടിരിക്കുന്നുവോ, റബ്ബ്(തന്നെ); panel «161» "മതം-ഋജുമാനസനായിക്കൊണ്ടുള്ള" with one dash (the text layer's "---" is a single dash on the image), the closing ’ with no opening quote; panel «162» the ’ after "കർമങ്ങളും" and no comma before എന്റെ ജീവിതവും; panel «163» the ’ after അപ്രകാരമത്രെ; v. 157 table അവതരിപ്പിക്കപെട്ടിരുന്നു(വെങ്കിൽ) with single പ, (പഠിപ്പിനെ)പറ്റി, അശ്രദ്ധർ(തന്നെ); v. 161 table നിശ്ചമായും (300 dpi crop: no യ; kept, English by sense). Table end stops: v. 155 none, v. 157 "തിരിഞ്ഞുപോകും.", v. 158 "…കാത്തിരിക്കുന്നവരാണ്.", v. 159 none, v. 160 none, v. 163 none; the files have the same. The text layer's dashes (പൂർത്തീകരണമാ(-പൂർണതയാ)-യിട്ട്, (-മാതിരി), (-വൻ), ഹജ്ജ്‌ഉംറ etc.) are not on the images; the files follow the images.
- **ZWNJ.** None in the files; no separated virama in the Malayalam that the files carry.
- **Word tables.** The tables set Arabic inside Malayalam lines, so an Arabic item that begins a line is pushed to its right end (bidi). Every pairing on pp. 1566–1569, 1570–1572 and 1574 was read in logical order against the text layer's order and the images: e.g. p. 1566 line-initial تَمَامًا → ഒരു പൂർത്തീകരണമാ(പൂർണതയാ)യിട്ട്, line-initial أَحۡسَنَ → നന്മചെയ്ത with line-final لِّكُلِّ شَيۡءٖ → എല്ലാ കാര്യ/ത്തിനും; p. 1567 line-initial عَن دِرَاسَتِهِمۡ (after «157» on the line before) and لَغَٰفِلِينَ → അശ്രദ്ധർ(തന്നെ); p. 1569 line-initial مِن قَبۡلُ → മുമ്പ്, മുമ്പേ with line-final فِيٓ إِيمَٰنِهَا → next line's അതിന്റെ വിശ്വാസത്തിൽ; p. 1574 line-initial مِّلَّةَ → അതായത് മാർഗം, line-initial لِلَّهِ → അല്ലാഹുവിനാണ്, അല്ലാഹുവിനുവേണ്ടിയത്രെ, line-final قُلۡ «162» → next line's നീ പറയുക. Every pairing in `words.json` is right. Every `ar` is a byte-exact substring of its verse, in verse order (`npm run check`).
- `[p. N]` markers: none for 1565 (part 15 carries it) or 1567 (panels and table only); 1566, 1568, 1569, 1572 and 1574 at the first commentary line after the tables; 1571 at the paragraph that opens the page; 1570 "The said *[p. 1570]* signs" (p. 1569 ends വരാനിക്കുന്ന പ്രസ്തുത, p. 1570 begins ദൃഷ്ടാന്തങ്ങൾ; see correction 2); 1573 "‘two *[p. 1573]* Muslims" (‘രണ്ടു / മുസ്ലിംകൾ); 1575 "these meanings *[p. 1575]* that many have given" (ഈ അർത്ഥങ്ങളാണ് / പലരും). All right.
- **Honorifics** counted on the images: ﷺ 18 (p. 1570 ×1, p. 1571 ×9, p. 1572 ×2, p. 1573 ×3, p. 1574 ×2, p. 1575 ×1); (r) 5 (p. 1570 Abu Hurairah; p. 1571 Ibn Kathir; p. 1572 Ibn 'Abbas, Ibn Kathir; p. 1575 Ibn Kathir); (a) 10 (p. 1566 Musa; p. 1574 Ibrahim ×2; p. 1575 Nuh, Ibrahim, Ya'qub, Yusuf, Musa, 'Isa, Adam). The English has the same, in the same places. The bare മൂസാ നബിക്ക് (p. 1566, no (അ)) is "the Prophet Musa" without (a).
- **Quran Arabic** (checked by script; all byte-exact data-form substrings): **ثُمَّ** (6:154); **لَوۡلَآ أُنزِلَ عَلَيۡنَا ٱلۡمَلَـٰٓئِكَةُ أَوۡ نَرَىٰ رَبَّنَا** (25:21); **أَوۡ تَأۡتِيَ بِٱللَّهِ وَٱلۡمَلَـٰٓئِكَةِ قَبِيلًا** (17:92); **لَا يَنفَعُ نَفۡسًا إِيمَٰنُهَا** (6:158, inside the hadith, "...." kept outside the bold); **مَن جَآءَ بِٱلۡحَسَنَةِ فَلَهُۥ خَيۡرٞ مِّنۡهَا** (27:89 = 28:84; printed partly unvowelled, wording the same, no TN); **وَأَنَا۠ أَوَّلُ ٱلۡمُسۡلِمِينَ** (6:163); **إِنَّ ٱلدِّينَ عِندَ ٱللَّهِ ٱلۡإِسۡلَٰمُ** (3:19); **هُوَ سَمَّىٰكُمُ ٱلۡمُسۡلِمِينَ** (22:78). The printed wording of each equals the verse.
- **Other Arabic, as printed (image):** **فمن رغب عن سنتى فليس منى**, **الحوض الكوثر**, **سحقا سحقا لمن غير بعدي** (p. 1571); **نسك** (p. 1574, unvowelled as printed).
- **References.** 25:21, 17:92, Naml:89; Qasas:84, Al-Baqarah : 261, 10:72, 2:132, 12:101, 10:84 all match the content; 5:114 is the book's Al-Ma'idah numbering (= site 5:111, the Hawariyyun's "وَٱشۡهَدۡ بِأَنَّنَا مُسۡلِمُونَ"; Al-Ma'idah part 18's check confirms book «114» = 5:111). Hadith references as printed: (Bu; Mu; Da; Ja; Na), (Bu; Mu) ×3, (A; Bu; Mu; Na), (A; Ja; Na; Ti), (Tabarani).
- **TNs (2), both confirmed**: Section 20 heading position; p. 1575 the book's 5:114 = 5:111 (wording as the earlier "the book's 5:N" TNs).
- **Print quirks mirrored without TN** (confirmed): panel «157» quotation closed after "കഴിഞ്ഞിരിക്കുന്നു’" though it spans two sentences; panel «158» quotation never closed; panel «161» "Surely I, my Rabb has guided me" (the broken construction ഞാൻ, എന്റെ റബ്ബ് … നയിച്ചു തന്നിരിക്കുന്നു) and the closing ’ with no opening; panels «162»/«163» quotation marks where printed; p. 1569 the 25:21 gloss bracket closed only by "(25:21)"; p. 1571 both "(Gist: …" brackets closed only by "(Bu; Mu)"; p. 1572 the Ibn Kathir quotation opened with ‘അറിയുക and never closed, and the inner ‘it is for My sake that he abandoned it never closed; p. 1574 താനുംഃ (visarga in place of a colon on the 300 dpi crop) rendered "moreover:"; "-yes, … that- that is the religion" dashes as printed; p. 1575 "That is -as Ibn Kathir (r) has pointed out-" as printed.
- **Slips rendered by sense, no TN** (confirmed on the images): p. 1569 അല്ലാഹൂവിനെയും "Allah", വരാനിക്കുന്ന (വരാനിരിക്കുന്ന) "yet to come"; p. 1572 കൊണ്ടാ (കൊണ്ടോ) "or because of", സമമായിക്കും (സമമായിരിക്കും) "will be equal"; p. 1574 ആജ്ഞപിക്കപ്പെട്ട (ആജ്ഞാപിക്കപ്പെട്ട) "commanded"; v. 161 table നിശ്ചമായും "surely". None changes the meaning.
- **Supplied subjects** (all implied by an active Malayalam verb and the context): p. 1566 "We remind you" (Allah speaking, നാം in the next sentence), "why did He send down"; p. 1572 "He will give" (×2), "He will record" (the hadith, "Your Rabb" its subject), "He records it" (Ibn Kathir); p. 1574 "He has already explained" (വിവരിച്ചു കഴിഞ്ഞു, the surah's speaker). Passives kept where printed: "has been sent down" (panels «156», «157»), "will be barred", "it will be said" (p. 1571), "will be done", "will be given" (p. 1572), "will be forgiven" (p. 1573), "has been commanded" (p. 1574–1575).
- **Order changes** (English word order only, nothing moved across sentences): p. 1568 "the gist is that it is so that those mushriks may not say thus" after the quoted words; p. 1571 the opening concessive ("Though, as far as that time is concerned, one may say …"); p. 1572 "This verse is an explanation of what has been said in some places: …". Each keeps the author's meaning.
- `part.json` verses "154-163", pages "1565-1575", PDF pages "157-167": correct. `status` set to "checked", `checked_on` 2026-12-21.

## Corrections made (before → after)

1. p. 1566: "The particle **ثُمَّ** (then) here does not, as usual, indicate chronological order." → "… here does not indicate chronological order as usual." The old wording could read as "as usual, it does not"; the Malayalam (സാധാരണപോലെ … കുറിക്കുന്നതല്ല) means it does not indicate it as it usually does.
2. pp. 1569–1570: "The yet-to-come said *[p. 1570]* signs, which all are they?" (on its own line) → "The said *[p. 1570]* signs that are yet to come, which all are they?" joined to its paragraph (the print runs on in one paragraph). The marker still stands between പ്രസ്തുത and ദൃഷ്ടാന്തങ്ങൾ, where the page turns.
3. Panel «156»: "…; and surely, we were heedless [unacquainted] …" → "…; surely, we were heedless [unacquainted] …". The panel has no "and" (…അവതരിപ്പിക്കപ്പെട്ടിരിക്കുന്നത്; നിശ്ചയമായും, …); താനും is already "moreover".
4. v. 159 table وَكَانُواْ (അവരായിരിക്കുകയും ചെയ്തു): "and they became" → "and they were". ആയിരിക്കുക is "be" (part 13's table: ആയതുമില്ല "did not become", ആയിരുന്നുമില്ല "were not").

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics or silently corrected misprints were found apart from the above.

## Points the brief asked about

1. Page markers: confirmed (above); p. 1570 reworded for readability (correction 2); p. 1572/1573 "‘two *[p. 1573]* Muslims" reads well and keeps the author's order. Kept.
2. TNs: both confirmed; the Section 20 placement follows the Al-Ma'idah part 14 precedent.
3. Panel «161»: broken construction and "upright-the way" (one printed dash) mirrored. Kept.
4. Quotes in panels «157», «158», «162», «163»: as printed (above).
5. ml spellings: നിശ്ചമായും, single പ in അവതരിപ്പിക്കപെട്ടിരുന്നു(വെങ്കിൽ), (വേദ) ഗ്രന്ഥം spacing in «156» and joined forms in «154»/«157»: as printed; text-layer dashes correctly dropped.
6. Word-table pairings pp. 1566–1569, 1574: every row right (above); correction 4 is a rendering, not a pairing.
7. Slips by sense, താനുംഃ "moreover:": confirmed.
8. Unclosed brackets/quotes pp. 1569, 1571, 1572: mirrored, confirmed.
9. Hadith Arabic and نسك: transcribed as printed, confirmed.
10. Quran quotations: all byte-exact (above).
11. Renderings, kept: "Ibrahim (a)" where no നബി is printed (p. 1574 ഇബ്റാഹീം (അ)), "Ibrahim" in panel «161» (ഇബ്റാഹീമിന്റെ, no honorific), "the Prophet Ibrahim (a)" where നബി is printed; "'Isa Nabi (a)"; "the Rasul ﷺ" (p. 1570); "the noble one" for തിരുമേനി (p. 1571); "the Sahabis"; "riwayahs"; "the People of the Scripture" for വേദക്കാർ; "the Most Compassionate and the Ever-Merciful" (glossary); ലോകരുടെ രക്ഷിതാവ് "the Lord of the worlds" (panel «162», glossary), ലോകരുടെ റബ്ബ് "the Rabb of the worlds" (table); സൂക്ഷ്മത പാലിക്കുക "observe caution" (panel «155», as part 15); ഋജുമാനസൻ "upright-minded"; ശരീഅത്ത് "the Shari'ah".
12. Supplied subjects and passives: confirmed (above).
13. Order changes pp. 1568, 1571: confirmed (above).
14. Honorifics ﷺ 18, (r) 5, (a) 10: confirmed.

## Open points for the reviewer

1. **Section 20 heading** printed inside the book's 154–155 group (TN in the file); the reviewer may prefer another placement.
2. **Panel «158» "Are they [those mushriks] looking (wait)ing?"** mirrors നോക്കി(ക്കാത്തു)ക്കൊണ്ടിരിക്കുന്നുവോ, where the bracket sits inside the verb. It reads awkwardly; "Are they [those mushriks] looking (waiting)?" would lose the continuous form. Kept as the translator had it.
3. **(ഇതാ)** is "(Here)" in panel «155» and "(lo)" in panel «157»; both forms occur in earlier Al-An'am verses ("(here)"/"(lo)" before a verb). Kept.
4. **v. 157 table وَصَدَفَ** "and he turned away (turned others away)": "others" makes explicit the object of the transitive തിരിച്ചുവിടുക; the reviewer may prefer "(diverted)".
5. **Table "and"**: several table glosses carry "and" for a وَ that the Malayalam gloss does not show (e.g. وَإِن كُنَّا "and surely we were", وَمَن جَآءَ "and if anyone comes", وَهُمۡ "and they, for their part"), as in earlier parts' tables. Kept.

0 DOUBT markers. 2 TNs.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| അവ്യയം | — | particle |
| ഹൗദ്വുൽ കൗഥർ | al-hawd al-kawthar | ‘Hawdul Kauthar’ (the pool) |
| ക്വുദ്സി | qudsi | ‘qudsi’ (hadith) |
| ഹവാരിയ്യുകൾ | hawariyyun | the ‘Hawariyyun’ |
| നുസുക് | nusuk | nusuk (‘acts of worship’) |
| ഋജുമാനസൻ | hanif | upright-minded |
