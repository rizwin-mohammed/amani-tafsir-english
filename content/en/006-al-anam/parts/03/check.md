# Check: Al-An'am part 03 (verses 29–39)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 21–31 (book pp. 1429–1439). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable on these pages, apart from the Arabic); hard spots (the v. 30 table on p. 1429) were read on 300 dpi crops.
- **Verse numbering.** The book's panels «29»–«39» match `data/quran-uthmani.json` 6:29–39 one to one («40» on p. 1439 is 6:40). No numbering TNs are needed.
- **Boundaries.** Part 02 ends on p. 1429 with "… അത്രയും ദുഷിച്ചുപോയിരിക്കുന്നു അവർ എന്ന് താൽപര്യം."; directly below it is the panel «29», where this part starts. It ends on p. 1439 with "… അവൻ നല്ലവണ്ണം അറിയുന്നവനാണ്. (6:117)."; directly below it is the panel «40», which belongs to the next part. Nothing printed in between is missing.
- Groups: vv. 29–30 (panels and table p. 1429, no commentary) | "### Section – 4" (no introduction, top of p. 1430) | *[Verse 31]* (panel, table and commentary p. 1430) | *[Verse 32]* (panel pp. 1430–1431, table and commentary p. 1431) | *[Verses 33–34]* (panels pp. 1431–1432, table and commentary p. 1432, commentary p. 1433) | *[Verses 35–36]* (panels pp. 1433–1434, table and commentary p. 1434, commentary p. 1435) | *[Verse 37]* (panel, table and commentary p. 1435, commentary p. 1436) | *[Verse 38]* (panel, table and commentary p. 1437, commentary p. 1438) | *[Verse 39]* (panel and table pp. 1438–1439, commentary p. 1439). Right.
- **Verses 29–30 without commentary.** As An-Nisa' part 24 (v. 152): the author goes from the v. 29–30 table straight to the Section 4 heading. The site shows every verse of a part in its verse table whatever the markers are, so both verses are fully shown; no group marker and no `[p. 1429]` marker (there is no commentary on p. 1429). Accepted.
- Files: `part.json`, `verses.json` (11 verses), `words.json`, `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, including the printed forms "[തന്നെ]" and "(സത്യം)!‘" (panel «30»), "ശക്ഷയെ" (v. 30 table, confirmed on a 300 dpi crop), "(ആസ്വദിക്കു)വിൻ", "അല്ലാതെ (അതെ)", "-ഭൂമിയിൽ" with its unclosed dash and "[അവഗണന]" (panel «35»), "ചെയ്തിരുന്നു." with its stop (v. 35 table), "‘ആയത്ത്’ [ദൃഷ്ടാന്തം]കളെ" and "നേരെ (ചൊവ്വാ)യുള്ള" (panel «39»).
- **Punctuation as printed** (confirmed on the images): panels «30» and «37» close a quotation with an opening-shaped ‘; panel «35» opens a dash before ഭൂമിയിൽ and never closes it; Akhnas's words open "പറഞ്ഞു:‘" without a space and close "ആരുമില്ലല്ലോ’:"; the bracket on p. 1436 ends "(പേജ് 76 - 81)) … ഉണ്ട്.]"; in the Abu Hurairah report the inner quotation ‘ഹാ! … is not closed separately (only the final ’); the Malayalam renderings of 2:26, 14:27 and 6:117 on p. 1439 open "(" and are not closed before the reference. All mirrored in `en`.
- **Slips by sense, no TN** (as earlier parts treat letter slips): "ശക്ഷയെ" (v. 30 table) "the punishment"; "ദഷ്ടാന്തങ്ങൾ" (p. 1436) "the signs". Both confirmed on the images.
- `[p. N]` markers 1430, 1431, 1432, 1433, 1434, 1435, 1436, 1437, 1438, 1439. 1430, 1431, 1432, 1434, 1437 and 1439 stand at the first commentary line after a table; 1433 "Allah *[p. 1433]* knows" (അറിയു / ന്നുണ്ട്); 1435 at the end of the sentence "… be made to believe *[p. 1435]*." (the turn falls inside the final verb നിശ്ചയി / ച്ചിട്ടില്ല); 1436 "the camel of Salih Nabi (a) *[p. 1436]*," (ഒട്ടകം / പോലെയോ); 1438 "small and big *[p. 1438]* matters" (വലുതുമായ / കാര്യങ്ങളും). The second `[p. 1435]` at the start of the v. 37 commentary was a duplicate (correction 1).
- Honorifics counted on the images: ﷺ 13 (p. 1432 ×2, p. 1433 ×2, p. 1434 ×3, p. 1435 ×3, p. 1436 ×3); (r) 6 (p. 1433: Ali, Suddi, Ibn Jarir; p. 1438: Muslim, the one (റ) after Ibn Abi Hatim, Abu Hurairah); (a) 2 (p. 1435: Musa Nabi, Salih Nabi). The English has the same, in the same places. "നബി വചനത്തിൽ" (p. 1438) has no ﷺ and none is added.
- Arabic (checked by script against `data/quran-uthmani.json`): **فَرَّطۡنَا فِيهَا** (6:31), **بَلۡ تُؤۡثِرُونَ … وَأَبۡقَىٰٓ** (87:16 and 87:17 joined with one space, no reference printed; `npm run check` lists it as not found because it spans two verses, as in the earlier Al-Baqarah case), **وَمَا مِن دَآبَّةٖ** (6:38), **يُضِلُّ بِهِۦ كَثِيرٗا وَيَهۡدِي بِهِۦ كَثِيرٗا** (2:26), **يُثَبِّتُ ٱللَّهُ ٱلَّذِينَ ءَامَنُواْ** (14:27), **إِنَّ رَبَّكَ هُوَ أَعۡلَمُ مَن يَضِلُّ عَن سَبِيلِهِۦ** (6:117): all byte-exact. اللوح المحفوظ and الله اعلم (p. 1438) are not Quran quotations and are kept plain as printed. Every `ar` in `words.json` is in its verse, byte-exact, in the printed order and paired with the right gloss.
- `part.json` verses "29-39", pages "1429-1439", PDF pages "21-31": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Corrections made (before → after)

### Page markers

1. Verse 37 commentary: "*[p. 1435]* Many of the signs …" → "Many of the signs …". The marker for p. 1435 already stands in the 35–36 commentary above (p. 1435 begins inside that commentary), so this second one was a duplicate.

### Renderings aligned with earlier parts

2. p. 1431 സജ്ജനങ്ങൾ: "for the good people who observe caution" → "for the righteous who observe caution", as the earlier term tables (Al-Baqarah) render സജ്ജനങ്ങൾ "the righteous".
3. p. 1431 ദുർജ്ജനങ്ങൾ (the contrasting word in the same sentence): "for the evil people who do not observe caution" → "for the wicked who do not observe caution", so that the pair stays a pair.

### Wording

4. p. 1433 "Once, al-Akhnas ibn Shariq" → "Once, Akhnas ibn Shariq": the book prints അഖ്നസുബ്നു ശരീക്വ് with no article; nothing is added to a name.

### DOUBT added

5. v. 30 "‘Not otherwise!" for അല്ലാതേ!: added *[DOUBT: അല്ലാതേ is literally "other than (that)"; it is taken as an affirming reply ("not otherwise!", "of course!"), as the word table glosses it (അതെ) "(yes)". Please confirm the rendering.]*, as the earlier parts carry a DOUBT on the related ഇല്ലാതെ for بَلَىٰ (Al-Baqarah parts 13, 16, 45 and 2:260; Ali 'Imran 125).

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **Vv. 29–30 without commentary**: confirmed and accepted (see above).
2. **87:16–17**: byte-exact, joined with a space, no reference printed; the "not found" line in `npm run check` is expected.
3. **Mirrored punctuation**: all confirmed on the images (see above).
4. **Slips**: ശക്ഷയെ and ദഷ്ടാന്തങ്ങൾ confirmed; rendered by sense, no TN.
5. **Wording.** p. 1433 "I have made known to you" for ഞാൻ … അറിയിച്ചു തന്നിട്ടുണ്ടല്ലോ: the book prints ഞാൻ ("I") after നാം ("We") in the same paraphrase of Allah's words; kept as printed, no TN (a change of person is not an evident misprint). "Denial and enmity of this kind - this is not at all the first" (ഇത് ആദ്യത്തേതൊന്നുമല്ല): faithful; the dash marks the resumptive ഇത്, as the " - is the import" pattern of parts 01–02. v. 30 "Not otherwise!": DOUBT added (correction 5). v. 30 oath "By our Rabb indeed (I swear)!": as part 02 v. 23; kept. v. 32 "do you not use reason (and grasp by it)?!" for കൊടു(ത്തുഗ്രഹി)ക്കുന്നില്ലേ: the bracket covers what the author's bracket adds; kept. വീഴ്ച വരുത്തുക "fall short" and പോരായ്മ "shortfall": consistent in panels, table and commentary; kept. മൊട്ടയായ (കൊമ്പില്ലാത്ത) "bald (hornless)": literal, with the author's own bracket explaining it; kept.
6. **ലക്ഷ്യങ്ങൾ DOUBT (p. 1439)**: matches the standing practice for ലക്ഷ്യങ്ങൾ beside തെളിവുകൾ (Al-Baqarah, An-Nisa' parts 20, 23, 25); kept. In panel «33» and the v. 33 table ‘ആയത്തു’ (ലക്ഷ്യം)കളെ "‘ayat’ (evidence)s" carries no inline DOUBT, as the current practice for verse tables.
7. **Arabic**: confirmed (see above).
8. **Honorifics**: ﷺ 13, (r) 6, (a) 2 confirmed.
9. **Page markers**: confirmed, one duplicate removed (correction 1).
10. **New terms**: see the table; two aligned (corrections 2–3).

## Checked and left as they are

- "Musa Nabi (a)", "Salih Nabi (a)" for മൂസാ നബി(അ), സ്വാലിഹ് നബി(അ): the usual form for a named prophet (e.g. "'Isa Nabi (a)", "Musa Nabi (a)" in An-Nisa' and Al-Ma'idah). നബി alone is "the Prophet" throughout, as the follow-up to part 02 established.
- നബി ﷺ തിരുമേനി "the Prophet ﷺ, the noble one", and തിരുമേനി alone "the noble one": as part 02 and An-Nisa' part 28.
- സന്മാർഗം "the right path", നേർമാർഗം "the straight path", ദുർമാർഗം "the wrong path": used consistently within the part; earlier parts vary between "right guidance" and "right path" for സന്മാർഗം.
- v. 38 "is not (anything else) except some communities like you" and v. 32 "is not (anything else) except play and amusement": literal for -അല്ലാതെ (മറ്റൊന്നും) അല്ല; kept.
- p. 1438 "recite the (this) verse وَمَا مِن دَآبَّةٖ...": the dots follow the Arabic in reading order on the image; kept.

## Open points for the reviewer

1. **v. 30 അല്ലാതേ "Not otherwise!"** (DOUBT, correction 5).
2. **p. 1439 ലക്ഷ്യങ്ങൾ "evidences"** (DOUBT, standing question).
3. **p. 1433 ഞാൻ "I"** after "We" in the paraphrase of Allah's words, kept as printed (see point 5).

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| സജ്ജനങ്ങൾ / ദുർജ്ജനങ്ങൾ | — | the righteous (as earlier parts) / the wicked |
| സാക്ഷാൽക്കാരം | — | realisation |
| ദുർബുദ്ധി / ദുർവാശി | — | evil-mindedness / obstinacy (as earlier) |
| ജീവശ്ശവങ്ങൾ / മൃതപ്രായം | — | living corpses / as good as dead |
| ഹൃദയ ചൈതന്യം | — | vitality of the heart |
| ഉൽകണ്ഠ / മനോവേദന / അക്ഷമ | — | anxiety / heartache / impatience |
| സാഹസപ്പെടുക / തെര്യപ്പെടുത്തുക | — | exert oneself / make understand |
| ആക്ഷേപസ്വരം | — | tone of reproach |
| മാളം (മട) | nafaq | tunnel (burrow) |
| കോണി, ഏണി | sullam | ladder, stairway |
| യുക്തി രഹസ്യങ്ങൾ | hikmah | wise secrets (as earlier) |
| മാരണം / ജാലവിദ്യ | sihr | witchcraft / jugglery (as earlier) |
| അമാനുഷിക / ബുദ്ധിപരമായ / പ്രകൃതി ദൃഷ്ടാന്തം | — | superhuman (as earlier) / rational / natural sign |
| സത്യനിഷേധികൾ | — | deniers of the truth |
| മത്സര ബുദ്ധി / മർക്കടമുഷ്ടി | — | spirit of rivalry / obstinacy (both as part 02) |
| പ്രതികാര നടപടി | qisas | retaliatory action |
| മൊട്ടയായ (കൊമ്പില്ലാത്ത) | — | bald (hornless) |
| വീഴ്ച (പോരായ്മ) വരുത്തുക | farrata | fall short (make a shortfall) |
