# Check: Yusuf part 02 (verses 15–29; Section 2 from v. 15, Section 3)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I took settled decisions from the Yusuf part 01 and Hud part 01–08 checks.

## What was compared

- **Source.** `/mnt/project-files/12. Yusuf.pdf`, PDF pp. 12–26 = book pp. 2250–2264. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I also read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table, and checked every `en` against its Malayalam. I made 300–400 dpi crops of the v. 15 panel (p. 2250) and of the v. 21 table (ഹിതം, p. 2256).
- **Scope.** The part starts at the v. 15 panel on p. 2250, below the end of the vv. 13–14 commentary. It ends after the Bible paragraph on p. 2264, before "വിഭാഗം - 4". The groups are [15], [16–18], [19–20], then "വിഭാഗം - 3" on p. 2255, then [21–22], [23], [24], [25], [26–28] and [29]. The [26–28] group has only the bridge line "അനന്തരം രണ്ടാളോടുമായി അദ്ദേഹം പറഞ്ഞു:-". Confirmed.
- **Page markers.** *[p. 2251]* and *[p. 2253]*–*[p. 2264]*, one per page. There is none for p. 2252, which holds only panels and the vv. 16–18 table, and none for p. 2250, which part 01 already carries. Some words are split across pages. In those cases the marker stands at the nearest word boundary: p. 2260 after "good deed" (നന്മ|യായി) and p. 2264 inside "a little consideration" (അൽപമായ|ഒരാലോചന). Confirmed.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation.
  - All 17 bold Quran segments occur byte for byte: 28:7 وَأَوۡحَيۡنَآ إِلَىٰٓ أُمِّ مُوسَىٰٓ; 12:15 (four segments); 12:20 مَعۡدُودَةٖ and شَرَوۡهُ; 12:19 أَسَرُّوهُ بِضَٰعَةٗ; 12:30 ٱلۡعَزِيزِ; 12:22; 12:23; 12:24 (five segments); 12:26.
  - All 188 `ar` are byte-exact in their verses and in order. Joined per verse, they give vv. 15–29 in full, apart from the dropped pause marks. None needed re-copying.
  - The formulas **الله اعلم** (pp. 2251, 2256) and **إِنْ شَاءَ الله** (p. 2260) are bold. The names زُلَيْخَا, رَاعِيل and the terms مُرَاوَدَة, رَاوَدَ and الآية are plain.
- **Site text (aid only).** I used `/mnt/project-files/site-text/012/012_007-020.txt` and `012_021-029.txt`. The site also has ഹിതം in the v. 21 table (I checked this).
- **Honorifics.** ﷺ 0, (r) 4, (a) 18. These match the text layer of pp. 2251–2264: (അ) 18, (റ) 4. The four (r) are Bukhari-Muslim (one (റ)), Zamakhshari, Ibn Kathir and Ibn Jarir. There is no bare തിരുമേനി.

## Translator's points, decided

1. **Quote marks:** they follow the images only. ‘Dirham’, ‘Aziz’, ‘Zulaikha’, ‘Ra'il’ and the two Bible quotations are as printed. The v. 17 panel's lone closing ’ is mirrored. The text layer's extra ‘ ’ (p. 2257, p. 2260) are not in the images and were not added. Accepted.
2. **Word tables:** all are in Quran order (the script order check passed). I also spot-checked the v. 15 table against the image row by row. Accepted.
3. **ٱلۡعَزِيزِ (p. 2256, printed (الْعَزِيز)) and بُرۡهَٰنَ (p. 2260, printed (بُرْهَان)):** each has the same letters as the verse, with only the final vowel unprinted. By the settled rule (Hud 02, 03, 07, 08), they are bold in the data-file form with no TN. Accepted.
4. **Slices:** أَسَرُّوهُ بِضَٰعَةٗ and شَرَوۡهُ are cut from inside the وَ tokens, as the print quotes them. This follows the substring precedent of Hud 06. The print's leading dots ".....إِنَّهُۥ رَبِّيٓ" and "....وَهَمَّ بِهَا" are kept, as in Hud 08. Accepted.
5. **رَبِّيٓ / നാഥൻ:** the v. 23 panel uses അവൻ (the pronoun used for Allah) and അവൻ നന്നാക്കി തന്നിരിക്കുന്നു, so "He … my Lord" is kept. In the p. 2258 commentary, reading 1 is "my Lord" (Allah) and reading 2 is "my lord" (the husband), in lower case. The v. 23 table has "is my Lord, is my master". No earlier part has നാഥൻ for a human master. In v. 25, നാഥനെ [ഭർത്താവിനെ] is "her lord [husband]" and the table has "her lord (master)". These are consistent within the part. Kept (reviewer point).
6. **New renderings:** see "New terms". There is one change. Al-Anfal 02 settled ബോധനം as "inspiration" (in the commentary, the panel, and the table's "wahy (inspiration)"), and this part's own v. 15 table also has "wahy (inspiration)". So the translator's new "intimation" is now "inspiration" everywhere (correction 1). The other renderings are kept: തോന്നിപ്പിക്കുക "make it occur to", ബോധപ്പെടുത്തുക "make aware", സമാധാനിച്ചു "consoled himself", യുക്തികൾ "wisdoms" (as Hud 08 യുക്തി "wisdom"), ദൃഷ്ടാന്തം "sign", ദുർവൃത്തി "misconduct", നീചവൃത്തി "indecency" (as the v. 24 table for ٱلۡفَحۡشَآءَ), ദുർബ്ബലമത്രെ "weak indeed", "the Aziz", and വാചകം "wording".
7. **Supplied subjects:** the translator's subjects are kept: "He made known", "when He stated", "He will record", "He only says" and "he said" (p. 2264). Two more active verbs now take a subject: p. 2253 കിണറ്റിലിട്ട ശേഷം "after they cast him" (it was "after he was cast"), and p. 2256 വിവരിക്കുന്നുണ്ട് "We explain" (it was "is explained") (corrections 5 and 7). Passives are kept where the Malayalam is passive.
8. **Print slips read by sense:** these are rendered by their sense with no TN: ദിർഹുകൾ (dirhams), ശാരീരകവും, നിഷ്കളങ്കരാപ്പെട്ട (v. 24 panel), പാപമേചനം (v. 29 panel), the broken ഇ ൗ (p. 2260), and the p. 2259 stray stop after താൽപര്യം together with the missing stop before "....وَهَمَّ بِهَا". The `ml` keeps each slip as printed. Accepted.
9. **ml:** ZWNJ in മിസ്വ്‌റിൽ as in earlier parts. The double space in the v. 21 table ഒരു  സന്താനം is a visibly wider printed gap, so it is kept. In the v. 15 panel the 300 dpi crop shows no space after the colon in ചെയ്തു:അവരുടെ, so the `ml` now has none (correction 2). Panels that run across pages are joined. ഇത ് (v. 28) is joined as ഇത്,.
10. **p. 2260 opening sentence:** the author's order is kept, with the marker after "good deed". Accepted.
11. **p. 2256:** the wording is checked against the image. Corrected "Its meaning is explained" (correction 7). The rest is accepted.
12. **References:** "(Gen: 37, at 36)" for the abbreviated (ഉൽപ: 37ൽ 36), and "(Genesis 39, at 7-21)" for the full (ഉൽപത്തി 39 ൽ 7-21), which has no colon. Both follow the Yusuf 01 forms. Accepted.
- **DOUBT (v. 21 table ഹിതം):** the 400 dpi crop shows ഹിതം clearly, and the site has the same word. It is an unusual gloss for مَكَّنَّا ("established"). The bracket that follows, "(സൗകര്യം- സ്ഥാനം- ഇടം)", fits, but I cannot rule out a slip for another word. I kept the DOUBT for the reviewer.

## Corrections (before → after)

1. ബോധനം "intimation" → "inspiration" (as Al-Anfal 02 and this part's v. 15 table). This applies to the v. 15 panel ("And We gave him inspiration") and to the four places in the v. 15 commentary.
2. `verses.json` v. 15 `ml`: ചെയ്തു: അവരുടെ → ചെയ്തു:അവരുടെ, as printed.
3. p. 2253: "They made full use of what they had obtained before from the father's word: the excuse for them to tell later." → "They made full use of the excuse for them to tell later, which they had obtained before from the father's word." The colon was not printed, and the relative clause belongs to ഒഴികഴിവ്.
4. p. 2253: "will not be believable; what can we do?!" → "will not be believable, what can we do?!" (the print has a comma). Also "Yet he did not know what had really happened." → "Yet he does not know what really happened." (അറിഞ്ഞുകൂടാ is present tense).
5. p. 2253: "after he was cast into the well" → "after they cast him into the well" (കിണറ്റിലിട്ട is active).
6. p. 2254: "He called out: Ha! Joy! Here is a lad!: What …" → "Ha! Joy! Here is a lad! he called out: What …". This follows the print's order (… പയ്യൻ! എന്ന് വിളിച്ചു പറഞ്ഞു:).
7. p. 2256: "Its meaning is explained in its proper place." → "We explain its meaning in its proper place." (വിവരിക്കുന്നുണ്ട് is active).
8. p. 2258: "1. That He- that is, Allah- is my Lord; it is He …" → "1. That He- that is, Allah is my Lord, it is He …". The second dash was not printed (അവൻ- അതായത് അല്ലാഹു എന്റെ …), and the print has a comma after ആണെന്ന്.
9. p. 2259: "it is in holding back- deliberately, remembering the future consequence- even though …, that worthiness and excellence lie." → "it is when, even though … into action- remembering the future consequence, deliberately- he holds back, that worthiness and excellence lie." The dashed aside now stands where the print has it (… ചെയ്തിട്ടും- ഭവിഷ്യൽ ഫലം ഓർത്ത് മനപ്പൂർവ്വം- പിൻമാറി നിൽക്കുന്നതിലാണ് …).

## Open DOUBTs and TNs

- 1 DOUBT: the v. 21 table ഹിതം (see above).
- 0 TNs.

## New terms

ബോധനം "inspiration" (as Al-Anfal 02); തോന്നിപ്പിക്കുക "make it occur to"; സമാധാനിച്ചു "consoled himself"; കൃതാർത്ഥർ "satisfied"; യുക്തികൾ "wisdoms"; ദൃഷ്ടാന്തം "sign" (بُرۡهَٰن); ദുർവൃത്തി "misconduct"; നീചവൃത്തി "indecency"; ദുർബ്ബലമത്രെ "weak indeed"; അസീസ് "the Aziz"; വാചകം "wording"; നാഥൻ (human) "lord"; ഗൃഹനായിക "the lady of the house"; വിവക്ഷ "meaning"; മകുടം ചാർത്തുന്ന "that sets a crown on".

## Points for the reviewer

- **ബോധനം:** this part now uses "inspiration", as Al-Anfal 02 does. The author uses it here for a non-prophetic prompting (the mother of Musa). If you prefer another word for that sense, say so.
- **Lower-case "lord"** for the human master (p. 2258 reading 2, and v. 25 "her lord [husband]"), and "my Lord" for Allah. Please confirm.
- **ഹിതം** in the v. 21 table (DOUBT).
- **Context note (not applied):** the coordinator relayed Rizwin's wish about honorifics ("صلى الله عليه وسلم" for the Prophet Muhammad; "alaihi sallam" for the other Prophets). This part has no ﷺ. The printed (അ) stay "(a)", as in the other parts, until a site-wide decision is made.

## Script checks

- 15 of 15 verse `ml` and 188 of 188 table `ml` read against the images.
- All 188 `ar` are byte-exact, in order, and join to vv. 15–29. 17 of 17 bold Quran segments are byte-exact.
- Honorifics: ﷺ 0, (r) 4, (a) 18, bare തിരുമേനി 0.
- `npm run check`: see the usage-log row.
