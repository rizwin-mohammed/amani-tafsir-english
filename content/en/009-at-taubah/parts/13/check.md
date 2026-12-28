# Check: At-Tawbah part 13 (verses 101–108; Section 13 continued)

Checked on 2026-12-28 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 2017–2028 are PDF pp. 122–133 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. 300 dpi crops were used for الله أعلم (p. 2019), صلوة (p. 2021), the v. 105 table line with വിശ്വസികളും (p. 2023), അബൂലുബാബ (p. 2024), إن شاء الله and the v. 107 table line ദ്രോഹം ചെയ്‌വാൻ (p. 2025), مَسْجِد الضِرَار and أبو عامر الراهب (p. 2026), and ذى أوان (p. 2027). The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 12 ends on p. 2017 with "… നാം ആദ്യം വിവരിച്ച അഭിപ്രായം തന്നെ."; this part starts directly below it with panel «101». No [p. 2017] marker, because part 12 has it. It ends on p. 2028 with "… ത്വബ്റാനി (റ) മുതലായവർ ഉദ്ധരിച്ച ഹദീഥുകളിൽ നിന്ന് മനസ്സിലാക്കാവുന്നതാണ്. അല്ലാഹു തുടരുന്നു;-", directly above panel «109». Groups: [101–102] (panels pp. 2017–2018, table and commentary p. 2018–2020), [103–104] (panels and table p. 2020, commentary pp. 2021–2022), [105] (panel pp. 2022–2023, table and commentary p. 2023), [106] (p. 2024–2025), [107–108] (panels p. 2025, table pp. 2025–2026, commentary pp. 2026–2028). No headings and no footnotes on these pages.
- **Page markers (point 4).** 2018–2028, one each. 2018, 2021, 2023, 2024 and 2026 stand at the start of the commentary of their groups (those pages open with panels or tables). 2019 and 2022 stand at the start of the first paragraph / the word where the page begins (2022: "takes place at the hand of the Prophet ﷺ, *[p. 2022]* since …", കൈക്കാണ്). 2020 stands at "he will be able to know personally *[p. 2020]* indeed" (വ്യക്തിപരമാ / യിത്തന്നെ). 2025 stands at "to make their sincerity more firm, *[p. 2025]* that Allah put off" (വേണ്ടിയാ / യിരിക്കാം). 2027 stands at "hypocrites, *[p. 2027]* and kept informing" (നടത്തിക്കൊണ്ടിരിക്കു / കയും). 2028 stands at "from the very beginning, *[p. 2028]* the first mosque" (ക്വുബാ / യിലെ ഒന്നാമത്തെ പള്ളിയിൽ): the English keeps the Malayalam order here, so the split falls in the same place. Confirmed.
- **Malayalam (points 5, 12).** Every `verses.json` `ml` (8 verses) and every `words.json` `ml` (109 entries) was compared with the images line by line. They match. Confirmed as printed: «101» ‘അഅ്റാബി‘കളിൽ with an inverted closing quote; «103» no stop after [വാങ്ങുക]; «105» no stop after (കണ്ടുകൊള്ളും) and the quotation opened at ‘നിങ്ങൾ and never closed; «108» no stop after [നമസ്കരിക്കരുത്]; v. 103 table "അവർക്കായി,അവർക്ക്" with no space and "പ്രാർഥിക്കുക. (ആശീർവദിക്കുക)യും ചെയ്യുക."; v. 105 table സത്യവിശ്വസികളും (300 dpi: no ാ after ശ്വ; a letter slip kept as printed); v. 107 table "തന്നെയാണ്(എന്ന്)" with no space; v. 108 table "അർഹമായത്. അവകാശപ്പെട്ടതാണ്". **ZWNJ (point 11).** The v. 107 table's ചെയ്‌വാൻ shows a separated virama on the 300 dpi crop, and part 09 kept ZWNJ in the same word (v. 70 table). The draft had no ZWNJ; added (correction 13).
- **Word tables.** A script joined each verse's `ar` entries in order and compared them with the verse in `data/quran-uthmani.json` (pause marks dropped): all 8 match. Every pairing was checked against the gloss after it on the image.
- **Quran Arabic (byte-exact check, point 1).** A script (`ck-009-p13/quran.py` and inline checks in the scratch folder) checked every bold segment and every `words.json` `ar` with plain `seg in text`, no normalisation. All 109 `ar` are byte-exact in their verses. The 8 bold Quran segments are byte-exact: عَسَى ٱللَّهُ, وَءَاخَرُونَ ٱعۡتَرَفُواْ بِذُنُوبِهِمۡ, وَءَاخَرُونَ ٱعۡتَرَفُواْ, صَدَقَةٗ, خُذۡ مِنۡ أَمۡوَٰلِهِمۡ (9:101–106), وَلَتَعۡرِفَنَّهُمۡ فِي لَحۡنِ ٱلۡقَوۡلِ (47:30), مُرۡجَوۡنَ لِأَمۡرِ ٱللَّهِ, and لَا تَعۡلَمُهُمۡ نَحۡنُ نَعۡلَمُهُمۡ (9:101; the verse has a pause mark ۖ after تَعۡلَمُهُمۡ, dropped as settled; both halves are byte-exact). All are printed vowelled, so bold is right. None needed re-copying.
- **Formulas and plain Arabic (points 2, 3).** **الله أعلم** (end of the p. 2019 "two punishments" paragraph; the text layer drops it, the 300 dpi crop shows it with hamza on the alif) and **إن شاء الله** (end of the p. 2025 paragraph, hamza under the alif) are bold formulas with no translation, as settled practice says. Plain and matching the print: صلوة (p. 2021), مَسْجِد الضِرَار (p. 2026, kasra under ض), أبو عامر الراهب (p. 2026), ذى أوان (p. 2027).
- **Honorifics (point 13).** ﷺ 47 (p. 2019 8, p. 2020 1, p. 2021 9, p. 2022 5, p. 2023 4, p. 2024 2, p. 2026 5, p. 2027 8, p. 2028 5), (r) 14, (a) 0: the English has the same counts. Bare തിരുമേനി ×7 (pp. 2019, 2021, 2022, 2023, 2027 ×2, 2028) is "the noble Prophet" with no ﷺ; നബി തിരുമേനിﷺ (p. 2021) "the noble Prophet ﷺ"; റസൂൽ തിരുമേനിﷺ ×2 (pp. 2019, 2024) "the noble Rasul ﷺ".

## Translator's points, decided

1. **Quran segments, tables, bold.** Confirmed (see above).
2. **Formulas.** Confirmed on crops.
3. **Plain Arabic.** Confirmed on crops.
4. **[p. 2028] and [p. 2025].** Confirmed (see Page markers).
5. **Malayalam as printed.** Confirmed (see Malayalam).
6. **Quirks and stray stops.** Unclosed quotations mirrored with no TN (p. 2021 "Abi Awfa!", p. 2023 hadith, «105»). p. 2022 "പിന്നീട്. …. خُذْ مِنْ أَمْوَالِهِمْ (അവരുടെ …...)": the stop after പിന്നീട് splits the sentence and is read across; the "…." that the image shows before the Arabic is the bidi display of dots that follow the Arabic, so the English "**خُذۡ مِنۡ أَمۡوَٰلِهِمۡ**... (take charity from their wealth...)" is right. അസാധരണ (p. 2025) is a letter slip for അസാധാരണ, rendered "extraordinary" by sense, no TN.
7. **Run-in labels on p. 2027.** The image prints (1)–(3) ഉപദ്രവമുണ്ടാക്കൽ:, അവിശ്വാസം:, സത്യവിശ്വാസികൾക്കിടയിൽ ഭിന്നിപ്പുണ്ടാക്കൽ: in bold (grey) type; (4) is plain text. The English matches (bold for (1)–(3), plain (4)).
8. **"ritual prayer".** Removed (correction 5). Earlier parts render നമസ്കാരം "the prayer" (Al-Baqarah 01 "establish the prayer", Al-Baqarah 08 new term, Al-A'raf 06 "performing the prayer") and നമസ്കരിക്കുക "perform prayer" (At-Tawbah 11, 9:84). No bracketed rendering convention exists for adding "ritual". p. 2021 now reads "It is used in meanings such as ‘the prayer, wishing for favour, blessing’ too." The article "the" marks the act of worship as earlier parts do. «108» [നമസ്കരിക്കരുത്] "[must not perform prayer]" and [നമസ്കരിക്കുവാൻ] "[to perform prayer]", the table's (നമസ്കാരത്തിന്) "(for prayer)", and p. 2027 "performing prayer", "intending only good things like prayer", "conduct prayer" are kept, as At-Tawbah 11. See reviewer point 1.
9. **Renderings and names.** Kept as printed: "Abu Lubabat al-Ansari (r)" (pp. 2019, 2022, അബൂലുബാബത്തൽ) and "Abu Lubabah (r)" (p. 2024, അബൂലുബാബ; the 300 dpi crop shows no ഃ; final -h as in "janazah" for ജനാസ and Al-Anfal 03 "Abu Lubabah"); "Murarat ibn al-Rabi' (r)" (മുറാറത്തുബ്നുർറബീഉ്); "Masjid al-Dirar" (മസ്ജിദു-ദ്ദ്വിറാർ); "Dhi Awan" (ദീഅവാൻ); പതി "ambush" (verse, table and p. 2027; table also "lying in wait" for കാത്തിരിക്കുന്നതിനും); ഭയഭക്തി "God-fearing reverence" (as earlier parts); യുദ്ധയാത്ര "war journey" (as part 11 "war journeys"); പടയെടുപ്പ് "expedition" (as parts 11, 12); ഒഴികഴിവ് "excuse(s)" (as parts 11, 12); ‘മസ്ജിദുക്വുബാ’ "‘Masjid Quba’"; ‘അൽമസ്ജിദുന്നബവീ’ "‘al-Masjid al-Nabawi’"; നാഴിക "nazhikas" (as Al-An'am 11); ഹിറക്വ്ലിയൂസ് "Heraclius" (as Ali 'Imran). Changed: പാതിരി "cleric" → "padre" (settled in Ali 'Imran 01/05; correction 11); നടപടി ക്രമങ്ങൾ "courses of conduct" → "courses of practice" (Al-Baqarah 18 and later; correction 12). പുരോഹിതൻ "priest" kept (as earlier parts).
10. **Supplied subjects; passives.** Kept: "He is describing", "He stated", "He says", "He points out", "He has made reference", "He has also praised", "one regrets". Printed passives stay: "have been quoted", "it has not been indicated", "has been accepted", "It is used in meanings …", "were revealed". Changed: "wounds were caused on the head and on the face" → "wounds befell the head and the face" (മുറി പറ്റുക is active; correction 6).
11. **ZWNJ in ചെയ്‌വാൻ.** Added (see Malayalam; correction 13).
12. **Line-by-line ml.** Done; one ml change (ZWNJ).
13. **Honorifics and markers.** Confirmed (ﷺ 47, (r) 14, (a) 0; തിരുമേനി ×7; markers 2018–2028).

## Corrections made (before → after)

1. p. 2018: "two times in this world itself." → "two times in this world." (ഈ ലോകത്തുവെച്ച് has no തന്നെ; "itself" was unprinted.)
2. p. 2018: "the punishment of the hereafter in addition to that." → "… in addition to that too." (അതിന് പുറമെയും.)
3. p. 2019: "What many commentators, such as Ibn Jarir (r), state is that" → "… state is indeed that" (അത്രെ "indeed", as Al-Baqarah 05/12/26).
4. p. 2019–2020: "he may personally *[p. 2020]* know; but, what can be said in general is that their purport is that" → "he will be able to know personally *[p. 2020]* indeed; but, … their purport is indeed that" (വ്യക്തിപരമായിത്തന്നെ അറിയുവാൻ കഴിയും is "will be able", not "may"; എന്നത്രെ "indeed"). The marker line break was also removed.
5. p. 2021: "‘ritual prayer, wishing for favour, blessing’" → "‘the prayer, wishing for favour, blessing’" (point 8).
6. p. 2026: "wounds were caused on the head and on the face of the Prophet ﷺ" → "wounds befell the head and the face of the Prophet ﷺ".
7. p. 2026–2027: line break after "*[p. 2027]* and" removed (one paragraph line, as the other markers).
8. v. 103 `en`: "from their properties [collect it] so that" → "[collect] so that" ("it" is not in [വാങ്ങുക]).
9. v. 104 `en`: "Do they not know that it is Allah Himself who accepts …" → "Do they not know? That it is Allah Himself who accepts …" (the print has "അവർക്കറിഞ്ഞുകൂടേ?" with its question mark first).
10. `words.json` v. 101 وَمِمَّنۡ حَوۡلَكُم: "among those who are around you there are" → "among those who are around you too there are" (ചുറ്റുപാടിലുള്ളവരിലും; the same table has "among the people too there are" for ആൾക്കാരിലും). v. 103 خُذۡ: "you take, collect, accept" → "you collect, take, accept" (the gloss order is വാങ്ങുക, എടുക്കുക, സ്വീകരിക്കുക; the verse renders എടുക്കുക "take" and [വാങ്ങുക] "[collect]").
11. p. 2026: "became a Christian cleric" → "became a Christian padre" (പാതിരി, settled "padre").
12. p. 2023: "on the basis of their courses of conduct" → "courses of practice" (നടപടി ക്രമങ്ങൾ).
13. `words.json` v. 107 ضِرَارٗا: "ദ്രോഹം ചെയ്വാൻ" → "ദ്രോഹം ചെയ്‌വാൻ" (ZWNJ; the image shows a separated virama, as part 09).

## Open doubts

DOUBT: 0. TN: 0.

## Points for the reviewer

1. **നമസ്കാരം beside പ്രാർഥന (p. 2021).** The author says صلوة means പ്രാർഥന (prayer, supplication) and is also used for നമസ്കാരം. Both are "prayer" in English, so the sentence reads "‘the prayer, wishing for favour, blessing’ … Prayer is contained in all of them". The draft had "ritual prayer"; "ritual" is not printed and was removed. If a fixed way to tell the two apart is wanted (e.g. "the prayer (namaz)" or "salah"), it would need a glossary decision.
2. **v. 106 "(whose matter)".** The print brackets (കാര്യം) "(matter)"; English needs "whose" to attach it, and it sits inside the bracket as in the draft. Kept.
3. **Abu Lubabat / Abu Lubabah.** The print has അബൂലുബാബത്തൽ (pp. 2019, 2022) and അബൂലുബാബ (p. 2024); both forms are kept as printed.

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| പതി | إِرۡصَاد | ambush |
| മസ്ജിദുദ്ദ്വിറാർ | مَسْجِد الضِرَار | Masjid al-Dirar, the mosque of harm |
| ദീഅവാൻ | ذى أوان | Dhi Awan |
| ചതിക്കുഴി | — | trap pit |
