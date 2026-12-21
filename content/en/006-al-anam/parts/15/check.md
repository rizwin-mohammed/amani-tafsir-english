# Check: Al-An'am part 15 (verses 150–153)

Checked on 2026-12-21 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 147–157 (book pp. 1555–1565). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer (usable apart from the Arabic; it drops ﷺ and adds stray dashes). Hard spots were read on 300–500 dpi crops: the v. 151 table end on p. 1558, the whole v. 152–153 table on p. 1559, the p. 1556 table line with ലക്ഷ്യ(ദൃഷ്ടാന്ത)ങ്ങളെ, and the p. 1565 reference after the 6:65 quotation.
- **Verse numbering.** Panels «150»–«153» match `data/quran-uthmani.json` 6:150–153 one to one. No numbering TNs.
- **Boundaries.** Part 14 ends on p. 1555 with "… അവിടെ നോക്കിക്കൊള്ളട്ടെ. والله الموفق للصواب"; panel «150» follows directly. This part ends on p. 1565 with "… പിശാച് ഉണ്ടായിരിക്കും’. (അ; ഹാ; ന; ജ.)" directly above panel «154». Nothing in between is missing.
- Groups: *[Verse 150]* (panel pp. 1555–1556, table and commentary p. 1556) | "### Section – 19" (no introduction) | *[Verses 151–153]* (panels pp. 1557–1559, tables pp. 1557–1559, joint commentary pp. 1559–1565). Right.
- Files: `part.json`, `verses.json` (4 verses), `words.json` (83 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. One footnote (p. 1562), present after its paragraph, before heading (4).
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Confirmed as printed: panel «150» the quote opening inside the bracket "(‘നിങ്ങൾ നിഷിദ്ധമാക്കിയ)" and closing after "കൊണ്ടുവരുവിൻ!’", ‘ആയത്ത്’ [ലക്ഷ്യം]കളെ; panel «151» ‘വരുവൻ! (slip for വരുവിൻ), നാമത്രെ (the text layer has നാമത്ര), the dashes round "അവയിൽ നിന്ന് … പരോക്ഷമായതിനെയും", "[ആളെ]ന്യായ" with no space, ബുദ്ധികൊടു(ത്ത് ഗ്രഹി)ക്കുവാൻ, ‘വസ്വിയ്യത്ത്’ in quotes; panel «152» opens with ‘ and has ‘വസ്വിയ്യത്ത്’ in quotes; panel «153» no stop after "(സ്ഥിതി ചെയ്യുന്നു)" and വസ്വിയ്യത്ത് without quotes. Neither the «151» nor the «152» quotation is closed. Table end stops: v. 150 none ("സമപ്പെടുത്തുന്നു"), v. 151 "ബുദ്ധികൊടുക്കും.", v. 152 "ഓർമവെക്കും.", v. 153 none ("സൂക്ഷ്മത പാലിക്കുക"); the files have the same. v. 152 table നിങ്ങളാകുവാൻവേണ്ടി (no space) and v. 153 നിങ്ങളാകുവാൻ വേണ്ടി (with space), as printed.
- **Text-layer dashes.** The text layer has "ഇച്ഛ(-തന്നിഷ്ടം)-കളെ", "ലക്ഷ്യ(-ദൃഷ്ടാന്ത)-ങ്ങളെ", "(മറ്റു-)മാർഗങ്ങളെ", "ന്യായ (മുറ---അവകാശ)-പ്രകാരമല്ലാതെ", "(നിഷിദ്ധ-മാക്കിയ---പരിപാവനമാക്കിയ)", "(-മുറ)-പ്രകാരം", "കഴിവ(-നുസരിച്ച)-ല്ലാതെ", "(ആത്മാവിനോ--ആളോ)ടും". The images show no dashes or single hyphens: ഇച്ഛ(തന്നിഷ്ടം)കളെ, ലക്ഷ്യ(ദൃഷ്ടാന്ത)ങ്ങളെ, (മറ്റു)മാർഗങ്ങളെ, ന്യായ (മുറ-അവകാശ)പ്രകാരമല്ലാതെ, (നിഷിദ്ധമാക്കിയ-പരിപാവനമാക്കിയ), നീതി (മുറ)പ്രകാരം, കഴിവ(നുസരിച്ച)ല്ലാതെ, ദേഹത്തോ (ആത്മാവിനോ-ആളോ)ടും. The files follow the images. The text layer's ദാരിദ്യ്രം is ദാരിദ്ര്യം on the images (files right).
- **ZWNJ.** None in the files. The only Malayalam outside `verses.json`/`words.json` is the DOUBT note (ലക്ഷ്യങ്ങളും ദൃഷ്ടാന്തങ്ങളും), with no separated virama. വിഡ്‌ഢികളും (p. 1556) occurs only in the Malayalam source; the English renders it "fools", so no ZWNJ question arises in the files.
- **Word tables.** The tables are set with the Arabic inside Malayalam lines, so an Arabic item that begins a line is pushed to the right end of the line (bidi). Every pairing was read on 300 dpi crops in the logical order (Arabic, then its gloss): p. 1556 (قُلۡ … يَعۡدِلُونَ), p. 1557–1558 (قُلۡ تَعَالَوۡاْ … تَعۡقِلُونَ; e.g. line-initial ٱلۡفَوَٰحِشَ → നീചവൃത്തികളെ, line-final وَمَا بَطَنَ → പരോ/ക്ഷമായത്), p. 1559 (وَلَا تَقۡرَبُواْ «152» … تَتَّقُونَ; line-initial حَتَّىٰ يَبۡلُغَ → അവൻ പ്രാപിക്കുന്നതുവരെ with line-final وَأَوۡفُواْ → next line's നിങ്ങൾ നിറവേറ്റുകയും ചെയ്യുവിൻ; line-initial وَلَوۡ كَانَ → അവനായിരുന്നാലും (ശരി); line-initial وَصَّىٰكُم بِهِۦ → അതിനെപറ്റി … ചെയ്തിരിക്കുന്നു with line-final لَعَلَّكُمۡ → next line's നിങ്ങളാകുവാൻ വേണ്ടി, ആയേക്കാം). Every pairing in `words.json` is right. Every `ar` is a byte-exact substring of its verse, in verse order (`npm run check`).
- `[p. N]` markers: 1556 at the first commentary line; none for 1555 (part 14 carries it), 1557 and 1558 (panels and tables only); 1559 at the first commentary line; 1560 "the innate *[p. 1560]* sense" (split word നൈസർഗി / കമായ); 1561 "do good to parents *[p. 1561]*" (മാതാപിതാ / ക്കളോട്); 1562 before "He states in Suratul Isra' 31" (p. 1562 begins സൂറത്തുൽ ഇസ്റാഉ് 31 ൽ പ്രസ്താവിക്കുന്നുണ്ട്); 1563 at heading (5), which begins the page; 1564 "mankind *[p. 1564]* rise up" (split word മനു / ഷ്യർ); 1565 after "Here," (p. 1564 ends "പറയുന്നു:- ഇതാ,"). All right.
- **Honorifics** counted on the images: ﷺ 6 (pp. 1556, 1559, 1561, 1562, 1564, 1565, one each); (r) 8 (p. 1561 Ibn Mas'ud; p. 1562 Ibn Mas'ud; p. 1563 Ibn Mas'ud, Muslim, 'A'ishah, Abu Hurairah; p. 1565 Ibn Mas'ud, Jabir); (a) 1 (p. 1564 Shu'aib). The English has the same.
- **Quran Arabic** (checked by script; all byte-exact data-form substrings): **قُلۡ تَعَالَوۡاْ أَتۡلُ مَا حَرَّمَ رَبُّكُمۡ عَلَيۡكُمۡ** (6:151; printed to عَلَيۡكُمۡ); **وَإِن جَٰهَدَاكَ … مَعۡرُوفٗا** (31:15, one segment with its internal ۖ, "- لقمان" outside the bold); **نَّحۡنُ نَرۡزُقُكُمۡ وَإِيَّاهُمۡ** (6:151); **نَّحۡنُ نَرۡزُقُهُمۡ وَإِيَّاكُمۡ** (17:31); **أَلَا يَظُنُّ أُوْلَـٰٓئِكَ أَنَّهُم مَّبۡعُوثُونَ** **لِيَوۡمٍ عَظِيمٖ** **يَوۡمَ يَقُومُ ٱلنَّاسُ لِرَبِّ ٱلۡعَٰلَمِينَ** (83:4–6, one segment per verse); **لَا نُكَلِّفُ نَفۡسًا إِلَّا وُسۡعَهَا** (6:152); **وَأَوۡفُواْ بِعَهۡدِ ٱللَّهِ إِذَا عَٰهَدتُّمۡ** (16:91); **ذَٰلِكُمۡ وَصَّىٰكُم بِهِۦ** ×2, **لَعَلَّكُمۡ تَعۡقِلُونَ**, **لَعَلَّكُمۡ تَذَكَّرُونَ**, **لَعَلَّكُمۡ تَتَّقُونَ**, **وَأَنَّ هَٰذَا صِرَٰطِي مُسۡتَقِيمٗا**, **فَٱتَّبِعُوهُ**, **وَلَا تَتَّبِعُواْ ٱلسُّبُلَ فَتَفَرَّقَ بِكُمۡ عَن سَبِيلِهِۦ**, **وَأَنَّ هَٰذَا صِرَٰطِي مُسۡتَقِيمٗا فَٱتَّبِعُوهُ** (6:151–153; "...... الخ" kept outside the bold); **ٱنظُرۡ كَيۡفَ نُصَرِّفُ ٱلۡأٓيَٰتِ لَعَلَّهُمۡ يَفۡقَهُونَ** (6:65). The printed wording of each equals the verse; no wording TNs needed.
- **Other Arabic, as printed:** **عهد الله**, **عهد** (p. 1564, lexical words); the reference "-الأنعام: ٢٥" (p. 1565).
- **References.** Exodus 20, Deuteronomy 5; Su: Luqman (31:15); Suratul Isra' 31 = 17:31; Su: Furqan 68 = 25:68; Suratun Nur 2, Su: Nisa' 93, Su: Nisa' 135 and 16:91: all match the content; Su: Mutaffifin (83:4–6); Su: Shu'ara'. Hadith references as printed: (Bu; Mu) ×3, (Bu; Mu.), (Da; Na), (Ja; Ti), (A; Ha; Na; Ja.).
- **TNs (3), all confirmed**: p. 1563 "36th verse of Su: Ma'idah" = site 5:33 (as Al-Ma'idah part 07's TNs for the book's 36); p. 1564 "Ma'idah:9" = site 5:8 (as Al-Ma'idah part 03's TN for the book's 9); p. 1565 the reference is printed الأنعام: ٢٥ (500 dpi crop: ٢ then ٥) while the quoted words are the end of 6:65 (6:25 has no such words). Wording of the first two as the "verse N of Al-Ma'idah" TNs already in Al-An'am.
- **Print quirks mirrored without TN** (confirmed): panel «150» quote opening inside the bracket; panels «151»/«152» quotations never closed; panel «153» no stop before "therefore"; p. 1560 the Jehovah quotation ends "…’" with no full stop; p. 1561 Luqman gist bracket and p. 1564 "(When you make a covenant … (16:91)" closed only by the reference, no stop after it; p. 1562 "Russia-strive" (single dash), ".(\*)" spacing; p. 1563 "(Ja; Ti)" spacing; p. 1564 "Here," before the page break; p. 1565 the dash pair "- in this way-to this extent-" and ‘…’. (A; Ha; Na; Ja.)" as printed.
- **Slips rendered by sense, no TN** (confirmed on the images): panel «151» ‘വരുവൻ! (വരുവിൻ) "Come!"; p. 1560 മുഖന (മുഖേന) "through"; p. 1560 ദിർഘായുസ്സ് (ദീർഘായുസ്സ്) "long life"; p. 1564 തോന്നിവാസം (തോന്നിയവാസം) "licentiousness" (as part 14). None changes the meaning.
- **Supplied subjects** (all implied by an active Malayalam verb and the context): p. 1556 "Allah is challenging" (വെല്ലുവിളിക്കുകയാണ്), "He also reminds" (ഉണർത്തുകയും ചെയ്യുന്നു); p. 1559 "He explained", "He also spoke" (Allah, named in the next sentences); p. 1560 "what He has done is to explain", "the matter He has spoken of"; p. 1561 "He has also reminded", "Following His statement" (പ്രസ്താവിച്ചതിനെത്തുടർന്ന്); p. 1562 "He states in Suratul Isra' 31" (Allah, named in the preceding sentence); p. 1563 "He has specially mentioned it"; p. 1564 "He reminds of this", "we have explained many times before" (the author, as elsewhere); p. 1565 "He explains to you". Passives kept where printed: "has been given" (p. 1564), "has been narrated" (pp. 1563, 1565), "made unlawful" (p. 1560), "are slain" (p. 1561), "has been stated" (p. 1562).
- **Headings** (1)–(9) bold (coloured on the print), worded as printed: prohibitions "Do not …" (ചെയ്യരുത്, കൊല്ലരുത്, കൊലപ്പെടുത്തരുത്, സമീപിക്കരുത്), "One may not approach" (സമീപിച്ചുകൂടാ), obligations "One must …" (ചെയ്യണം, കൊടുക്കണം, പാലിക്കണം, നിറവേറ്റണം).
- **Footnote** p. 1562: the (\*) follows "… worth stating." on p. 1562 and the note is at the foot of the same page; placed after that paragraph as "> **Note:** (\*) …"; wording checked.
- `part.json` verses "150-153", pages "1555-1565", PDF pages "147-157": correct. `status` set to "checked", `checked_on` 2026-12-21.

## Corrections made (before → after)

1. p. 1560 (Jehovah quotation): "I, who am Jehovah (Allah), am your God; you must not have other gods." → "… am your God, you must not have other gods." The print has a comma (… നിന്റെ ദൈവം, അന്യദൈവങ്ങൾ …).
2. p. 1561 (the list of motives): "Lack of faith that He will fulfil the obligation Allah has undertaken, that He will give food to all living beings, the illusion …" → "… the obligation Allah has undertaken that He will give food to all living beings, the illusion …". The comma made "that He will give food" read as a second item of the list; in the Malayalam it is the content of the obligation (സകല ജീവികൾക്കും ആഹാരം നൽകുന്നതാണെന്ന് അല്ലാഹു ഏറ്റിട്ടുള്ള ബാധ്യത). The rest of the list keeps its printed commas.
3. p. 1565 (hadith): "(Here, My path that is straight and right....)" → "(Here, My path that is directly straight....)". The print has only നേരെ ചൊവ്വെയുള്ള ("directly straight", as panel «153» "(directly) straight"); "and right" was unprinted.
4. v. 152 table إِلَّا وُسۡعَهَا: "except its ability (capacity)" → "except its convenience (capacity)". സൗകര്യം is "convenience" in the earlier tables (e.g. "except its means (convenience- ability)"); കഴിവ് is "capacity" in panel «152» and the commentary.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics or silently corrected misprints were found apart from the above.

## Points the brief asked about

1. Page markers: confirmed (above).
2. DOUBT p. 1556 kept (standing ലക്ഷ്യം question); the 3 TNs confirmed.
3. Panel «151» ‘വരുവൻ! kept in `ml`, "Come!" without TN (letter slip); quote marks mirrored; ‘വസ്വിയ്യത്ത്’ quoted in «151» and «152», bare in «153», as printed.
4. Panel «150» "that Allah has made this (which you have made unlawful) unlawful!": the printed bracket qualifies ഇത് "this"; placing it right after "this" is the natural English position. Kept.
5. Image readings over the text layer: confirmed (above); ZWNJ: none needed.
6. p. 1559 table pairings: all right (above).
7. Table end stops: as printed (above).
8. Renderings, kept: ദേഹം "self", ആത്മാവ് "soul", ആൾ "person" (panel «152» ഒരാത്മാവിനോടും [ആളോടും] "any soul [any person]"); ശാസിക്കുക "charge"; നീചവൃത്തികൾ "vile deeds", ദുർവൃത്തികൾ "evil deeds"; പാത "path", മാർഗം "way"; (വക) "(own)"; ബുദ്ധികൊടുക്കുക "use reason"; ഉറ്റാലോചിക്കുക "reflect intently"; സൂക്ഷ്മത പാലിക്കുക "observe caution"; വസ്വിയ്യത്ത് ചെയ്യുക "make wasiyyah to"; നീതിമുറ "due order of justice" (panel), നീതി (മുറ) "justice (due order)" (table, as earlier parts); സന്താന നിയന്ത്രണം "birth control"; റസൂൽ തിരുമേനി "the noble Rasul", തിരുമേനി "the noble one" (as earlier parts); നബി വചനം "saying of the Prophet". The Ibn Mas'ud hadiths (pp. 1561, 1562, 1563) follow the print closely.
9. Supplied subjects and passives: confirmed (above).
10. Headings: confirmed (above).
11. Quran Arabic: confirmed (above).
12. Slips by sense: confirmed (above).
13. Print quirks: confirmed (above); p. 1561 list: correction 2.
14. Footnote and hadith references: confirmed (above).
15. Honorifics: ﷺ 6, (r) 8, (a) 1, confirmed.

## Open points for the reviewer

1. **DOUBT p. 1556** (kept): ലക്ഷ്യങ്ങളും ദൃഷ്ടാന്തങ്ങളും rendered "evidences and signs"; "aims and signs" is the other option (the standing ലക്ഷ്യം question).
2. **p. 1562 footnote "Population poverty"**: a literal rendering of ജനസംഖ്യാ ദാരിദ്ര്യം (the newspaper's phrase for a shortage of people); kept literal.
3. **p. 1564 "the meaning ‘the covenant of Allah’"**: the quotation marks are the translator's way of marking the meaning given (അല്ലാഹുവിന്റെ കരാർ എന്ന് അർത്ഥം); the print has none. Kept as a common practice; please say if such marks should be dropped.
4. **"nafs" renderings**: the table has ദേഹത്തെ (ആളെ-ആത്മാവിനെ) "the self (the person-the soul)" and ഒരു ദേഹത്തോ (ആത്മാവിനോ-ആളോ)ടും "any self (soul-person)", following earlier parts' "self"/"soul"; the panels use [ആളെ] "[the person]" and [ആളോടും] "[any person]".

1 DOUBT marker. 3 TNs.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| നീതിമുറ | qist | due order of justice (table: justice (due order)) |
| സന്താന നിയന്ത്രണം | — | birth control |
| ഉറ്റാലോചിക്കുക | tadhakkur | reflect intently |
| ബുദ്ധികൊടുക്കുക | 'aql | use reason |
| സൂക്ഷ്മത പാലിക്കുക | taqwa | observe caution |
