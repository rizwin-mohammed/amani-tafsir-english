# Check: Al-An'am part 02 (verses 14–28)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 11–21 (book pp. 1419–1429). Each page was rendered at 150 dpi and read once in full; for PDF pp. 11–12 and the partly usable p. 19 beside the `ml2uni.py` text layer. The text layer is unusable for PDF pp. 13–21, so every panel and every word table from verse 17 to verse 28 (PDF pp. 13–20, and the first table line of p. 19) was also rendered as a 300 dpi crop and compared letter by letter with the `ml` fields.
- **Verse numbering.** The book's panels «14»–«28» match `data/quran-uthmani.json` 6:14–28 one to one (and «29» on p. 1429 is 6:29). No numbering TNs are needed.
- **Boundaries.** Part 01 ends on p. 1419 with "… അവൻ രേഖപ്പെടുത്തിവെച്ചിരിക്കുന്നു.’ (ബു:മു.)."; directly below it is the panel «14», where this part starts. It ends on p. 1429 with "… അത്രയും ദുഷിച്ചുപോയിരിക്കുന്നു അവർ എന്ന് താൽപര്യം."; directly below it is the panel «29», which belongs to the next part. Nothing printed in between is missing.
- Groups: *[Verses 14–16]* (panels pp. 1419–1420, tables pp. 1419–1420, commentary p. 1420) | *[Verses 17–18]* (panels, table and commentary p. 1421) | *[Verses 19–20]* (panels pp. 1421–1422, tables pp. 1422–1423, commentary pp. 1423–1424) | "### Section – 3" (no introduction, p. 1424) | *[Verses 21–24]* (panels pp. 1424–1425, tables pp. 1424–1425, commentary p. 1425) | *[Verses 25–26]* (panels pp. 1425–1426, table pp. 1426–1427, commentary p. 1427) | *[Verses 27–28]* (panels, table and commentary p. 1428, commentary to p. 1429). Right.
- Files: `part.json`, `verses.json` (15 verses), `words.json` (167 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- **Malayalam typed from the images (verses 17–28).** Every `ml` in `verses.json` and `words.json` for verses 17–28 matches the 300 dpi crops letter by letter, including the spacing kept as printed: "ശേഖരി (ഒരുമി)ച്ചു കൂട്ടുന്ന" (v. 22 gloss), "അനുസരണക്കേട്(എതിരു)കാണിച്ചുവെങ്കിൽ" (v. 15 gloss), "അല്ലാഹുവിന്റെമേൽ" (v. 21 gloss), "വിശ്വസിക്കയില്ല" (panel «20») beside "വിശ്വസിക്കുകയില്ല." (its gloss), "ഹാ ഞങ്ങളായെങ്കിൽ നന്നായേനേ" (v. 27 gloss), and the v. 26 gloss "അവരുടെ സ്വന്തങ്ങളെ (അവരെത്തന്നെ)" (p. 1426) / "അല്ലാതെ" (p. 1427), split across the page turn. Verses 14–16 match the images and the text layer (the text layer's hyphens in "(കീഴൊതുങ്ങിയ-)വരിൽ", "പെട്ട(-വൻ)" and its "അതത്ര" in panel «16» and "വിജയമത്ര" in the v. 16 table are the converter's: the images print അതത്രെ and വിജയമത്രെ, as the files).
- **Quotation marks as printed** (confirmed on the crops): panel «14» opens ‘ after the first നീ പറയുക, closes ’ after "(-എന്നിട്ടും)!", has no opening mark after the second നീ പറയുക and a closing ’ at the end; panel «15» opens ‘ and nothing closes it in «15» or «16»; panels «19» and «22» close with an opening-shaped ‘ ("ചെയ്യുന്നുവോ?!‘", "എവിടെ?!‘"); the Anfal 23 quotation on p. 1427 is opened with ‘ and not closed before the bracketed Arabic; the plea on p. 1428 has no quotation marks. All mirrored in `en`.
- **ZWNJ.** Only ചെയ്‌വാൻ in the v. 19 gloss keeps a ZWNJ: the crop shows the separated virama, as in Al-Ma'idah part 19. Panel «19» "ചെയ്യുവാൻ" and the commentary forms have none. Right.
- `[p. N]` markers 1420, 1421, 1423, 1424, 1425, 1427, 1428, 1429. Pp. 1422 and 1426 hold only panels and tables (no marker, as earlier panel-only pages). 1420, 1421, 1423, 1425, 1427 and 1428 stand at the first commentary line after a table; 1424 "so clearly indeed *[p. 1424]* they know" (വ്യക്തമായിത്തന്നെ / അറിയാം); 1429 "vainly *[p. 1429]* long" (വ്യാമോ / ഹിക്കുകയും). Right.
- Honorifics: ﷺ printed 5 times in this part (p. 1420 ×1 നബി ﷺയോട്; p. 1423 ×3 നബി ﷺ തിരുമേനിയോട്, നബി ﷺയോ, മുഹമ്മദ് ﷺഎന്നും; p. 1427 ×1). The English has the same 5, in the same places (the translator's count of 6 included part 01's p. 1419 line). No (a) or (r) is printed.
- Arabic (checked by script against `data/quran-uthmani.json`): **يَعۡرِفُونَهُۥ** (6:20, p. 1423), **فِتۡنَتُهُمۡ** (6:23, p. 1425), **وَجَعَلۡنَا عَلَىٰ قُلُوبِهِمۡ أَكِنَّةً** (6:25, p. 1427) and **وَلَوۡ عَلِمَ ٱللَّهُ فِيهِمۡ خَيۡرٗا لَّأَسۡمَعَهُمۡ** (8:23, p. 1427) are now byte-exact (the last two were not; correction 1). ضمير (p. 1423) is a grammar term, not a Quran phrase, and stays plain. Every `ar` in `words.json` is in its verse, byte-exact, in the printed order and paired with the right gloss.
- References as printed: "Su: Al-Baqarah 146" (സൂഃ അൽബക്വറഃ 146), "(36:65, 41:20)", "the 7th verse of Suratul Baqarah", "(in Su: Anfal 23)", "the next, 28th verse :" (the group ends on this colon, with a space before it as printed, and the panel «27» follows on p. 1428). Right.

## Corrections made (before → after)

### Arabic

1. p. 1427: the two Quran quotations **وَجَعَلۡنَا عَلَىٰ قُلُوبِهِمۡ أَكِنَّةً** (6:25) and **وَلَوۡ عَلِمَ ٱللَّهُ فِيهِمۡ خَيۡرٗا لَّأَسۡمَعَهُمۡ** (8:23) had fatha and shadda in the reverse order (Unicode-normalised: أَكِنَّةً, ٱللَّهُ, لَّأَسۡمَعَهُمۡ), so they were not byte-exact; replaced with the text copied from `data/quran-uthmani.json`. They look the same on screen.

### Wording

2. p. 1427: വാശിയും മത്സരബുദ്ധിയും "obstinacy and jealousy" → "stubbornness and a spirit of rivalry". മത്സരബുദ്ധി is not jealousy (അസൂയ, "jealousy" on p. 1424 in this part); earlier parts render മാത്സര്യം / സ്പർദ്ധ "rivalry", and "spirit of rivalry" occurs in Ali 'Imran part 19. വാശി given "stubbornness" so that it stays apart from ദുർവാശി and മർക്കടമുഷ്ടി, which earlier parts both render "obstinacy" (as this part does on p. 1427).
3. p. 1423: "It is about this that is stated in the 20th verse." → "It is about this that it is stated in the 20th verse." (grammar; as "It is about some people … that it is stated" on p. 1427).

### Renderings aligned with earlier parts

4. `words.json` v. 14 وَلِيّٗا, കാര്യകർത്താവ്: "manager of affairs" → "one in charge of affairs", as Ali 'Imran part 13 and An-Nisa' parts 10 and 21 (which keep "manager of affairs" for കൈകാര്യകർത്താവ്).

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **Quote marks**: confirmed on the images (see above); kept as printed.
2. **Slips.** p. 1420 "അവന്റ വിധിവിലക്കുകൾക്ക്" (for അവന്റെ): confirmed; rendered by sense "His injunctions and prohibitions", no TN, as earlier parts treat such letter slips. Panel «16» അതത്രെ: confirmed.
3. **Page markers**: confirmed (see above).
4. **Colon** at the end of the 25–26 commentary: confirmed; kept.
5. **Wording.** v. 24 "in their own name" (സ്വന്തം പേരിൽ): as part 01 v. 12 and Ali 'Imran 93; kept. v. 23 "By Allah indeed, our Rabb (I swear)!" for "ഞങ്ങളുടെ റബ്ബായ അല്ലാഹുവിനെ തന്നെയാണ (സത്യം)!": the oath form of An-Nisa' 65 ("by your Rabb indeed (I swear!)"), with റബ്ബായ as an apposition; തന്നെയാണ is the oath form, not a slip; kept. p. 1423 "That is why they too do not believe" for "അതാണവരും വിശ്വസിക്കാതിരിക്കുന്നത്": "അതാണ് … -ത്" is the Malayalam idiom for "that is why …"; "why" renders the construction, not an unprinted word; kept. v. 21 "Surely the matter: the wrongdoers will not succeed." for "നിശ്ചയമായും കാര്യം, അക്രമികൾ വിജയിക്കുകയില്ല.": literal, and the gloss has "surely it (the matter)" for إِنَّهُۥ; kept (open point 2).
6. **Honorifics**: 5, not 6 (see above).
7. **Arabic**: two quotations corrected (correction 1); the rest confirmed.
8. **ZWNJ**: confirmed (see above).
9. **Terms**: see the table; one aligned (correction 4), one corrected (correction 2).

## Checked and left as they are

- p. 1423 "there is no reply other than "the testimony of Allah"": the double quotation marks are not printed (അല്ലാഹുവിന്റെ സാക്ഷ്യം എന്നല്ലാതെ); they mark the reply only, no word is added. Left, as part 01 p. 1417.
- p. 1423 "Now, the witness to …" for എന്നാൽ, opening the reply after the question: "Now" fits the sense here better than "But". Left.
- v. 19 gloss أَئِنَّكُمۡ لَتَشۡهَدُونَ "നിങ്ങൾ സാക്ഷ്യം വഹിക്കുകതന്നെ ചെയ്യുമോ" "do you indeed bear witness?": the -ഉമോ form here is habitual rather than future, and matches panel «19» (ചെയ്യുന്നുവോ). Left.
- v. 20 "lost their own selves (themselves)" for "സ്വന്തങ്ങളെ(ത്തന്നെ)": as part 01 v. 12 for the same words. Left.
- v. 26 and p. 1420 "…, moreover" for -താനും: consistent within the part. Left.
- `part.json` verses "14-28", pages "1419-1429", PDF pages "11-21": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open points for the reviewer

There are no DOUBT or TN markers in this part.

1. **"Nabi" / "Prophet".** Al-An'am parts 01–02 render നബി "the Nabi" (commentary ×6 in part 02) and (നബിയേ) "(O Nabi,)" (×3 in the two parts), while Al-Baqarah to Al-Ma'idah use "the Prophet" / "(O Prophet)" (An-Nisa' 178 times in commentary, 57 "(O Prophet" in verse files). Not changed here, so that the two Al-An'am parts stay alike; the reviewer may want both parts aligned to "the Prophet".
2. **v. 21 "Surely the matter:"** for നിശ്ചയമായും കാര്യം (see point 5); a freer option is "Surely the fact is:".
3. **വാശി "stubbornness"** (correction 2), new in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| രക്ഷാകർത്താവ് / രക്ഷാധികാരി | wali | guardian / guardian (as An-Nisa' part 28 and Al-Baqarah part 16) |
| കാര്യകർത്താവ് | wali | one in charge of affairs (as earlier; correction 4) |
| അന്നദാതാവ് | — | Provider of food |
| വിധിവിലക്കുകൾ | — | injunctions and prohibitions |
| സർവ്വാധികാരി / പരമാധികാരി | al-qahir | the One who holds all authority / the supreme authority |
| അഗാധജ്ഞൻ / സൂക്ഷ്മജ്ഞാനി | al-hakim / al-khabir | the Profoundly Knowing / One of minute knowledge (as earlier) |
| നാമമാത്രം / താൽക്കാലികം / ആപേക്ഷികം | — | nominal / temporary / relative |
| ജൽപിക്കുക | za'm | babble (as An-Nisa' part 13) |
| കുഴപ്പം / ശല്യം | fitnah | mischief (as Al-Ma'idah part 12) / nuisance |
| അലങ്കാര രൂപത്തിൽ | — | in a figurative form (as earlier) |
| കള്ളസത്യം / കള്ളവാദം / ധാർഷ്ട്യം | — | false oath / false plea / impudence |
| പുരാണ കഥകൾ / ഇതിഹാസങ്ങൾ / പഴങ്കഥകൾ / പുരാണേതിഹാസങ്ങൾ | asatir | ancient tales / epics / old tales / ancient epics |
| കുതർക്കം / കുത്തിത്തിരിപ്പ് / പഴുത് | — | quibbling (as earlier) / mischief-making / loophole |
| ദുർവാശി / മർക്കടമുഷ്ടി / വാശി | — | obstinacy / obstinacy (both as earlier) / stubbornness |
| മത്സരബുദ്ധി / അസൂയ / ധിക്കാരം / ദുസ്സാമർത്ഥ്യം | — | spirit of rivalry (cf. മാത്സര്യം "rivalry") / jealousy / defiance (as earlier) / perverse cleverness |
| നിഷേധ ബുദ്ധി | — | the negating mind |
| പ്രകൃതി നിയമങ്ങൾ / കാര്യകാരണ വ്യവസ്ഥകൾ | — | laws of nature / systems of cause and effect |
| നടപടിച്ചട്ടം | — | established practice (as part 01) |
| ദൗത്യം / ദൗത്യനിർവ്വഹണം | — | mission / carrying out my mission |
| സമ്പ്രദായം | — | practice (as earlier) |

## Follow-up by the orchestrator

- നബി "the Nabi" / (നബിയേ) "(O Nabi,)" changed to "the Prophet" / "(O Prophet,)" in Al-An'am parts 01–02 and Al-Ma'idah part 19, matching the established practice (Al-Ma'idah parts 01–18 use "the Prophet" about 180 times). "'Isa Nabi" and the plural "Nabis" are unchanged.
