# Check: Al-Hijr part 05 (explanatory note "ജിന്നും ശൈത്വാനും", second and last portion)

An independent checker session checked this part on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. For decisions I used the part 04 check.

## What was compared

- **Source.** `/mnt/project-files/15. Al-Hijr.pdf`, PDF pp. 52–61 = book pp. 2488–2497 (book page = PDF page + 2436). I rendered every page myself at 150 dpi (gray) and read each one in full. I compared every heading, sentence and footnote of `commentary.md` with the images, in order. I used 300–400 dpi crops for the p. 2489 Dahhak line, the p. 2490 Arabic footnote, the p. 2494 heading and footnote, the p. 2496 quote marks and the p. 2497 dua. I used the text layer (ml2uni) for spelling only.
- **Scope.** The part starts below part 04's last line on p. 2488 with the sub-heading "‘റസൂൽ’ എന്ന് ആർക്കെല്ലാം പറയാം?". It ends on p. 2497 with "… തൗഫീക്വ് നൽകട്ടെ. ആമീൻ." and the bold dua. The rest of p. 2497 is blank. p. 2498 has a new running head (ആകാശത്തുനിന്ന് പിശാചുക്കളുടെ കട്ടുകേൾക്കൽ) and a new large title with (استراق الشياطين من السمآء). So the note ends on p. 2497 (point 1). Confirmed.
- **Headings.** There are 7 sub-headings, all present and in order. The part.json title follows part 04.
- **Page markers.** There are 9 markers, 2489–2497. Part 04 carries 2488. Each one stands where its page begins: 2490 inside the sentence ("of the reply that Allah gave | what the crux is"), 2491 after "or", 2492 after "look at." (the word നോക്കേണ്ട|തുള്ളത് is split across the pages), 2494 and 2495 inside sentences. Accepted.
- **Quran Arabic (byte-exact).** I ran a script with plain `seg in verse` and no normalisation. All 15 bold Quran segments occur byte for byte: 22:75, 35:1, 19:19, 17:95, 17:95 ×2 slices, 6:130 (words 1–14), 46:29, 17:70, 17:70 slice without وَ, 16:8 slice, 72:6 ×3 (رِجَالٖ مِّنَ ٱلۡجِنِّ ×2 and رِجَالٞ مِّنَ ٱلۡإِنسِ, without بِ / وَ). None needed re-copying. The hand-typed رجال من الجن and رجال من الانس are the verse's words, so they take the data-file form with no TN. والله اعلم and the closing dua are bold. All other Arabic is plain.
- **Honorifics.** I counted these on the images. ﷺ: 7 (p. 2488 ×4: തിരുമേനിﷺയോ, നബിﷺജിന്നുകളെ, നബിﷺയിൽ, തിരുമേനിﷺയല്ലാത്ത; p. 2489 ×3: നബിﷺയിൽ, നബിﷺക്ക്, നബിﷺയും). There is no ﷺ on the image at p. 2488 "നബി തിരുമേനി മനുഷ്യരിലേക്കും" or at p. 2489 "നബി അരുളിച്ചെയ്തിട്ടുണ്ട്", "നമ്മുടെ നബിയല്ലാതെ", "നബി ജിന്നുകളിലേക്കുംകൂടി", "നബി അറിയിക്കുമ്പോഴല്ലാതെ" (point 2). (r): 5 (Asqalani ×2, Ibn Hazm, Ibn Taimiyyah, Razi). (a): 12. "the noble Prophet": 5 (p. 2488 ×3, p. 2489 ×2, for തിരുമേനി). (رح) ×2 stays in Arabic (Dahhak, Zamakhshari). The English has the same counts.

## Translator's points, decided

1. Scope: the end at p. 2497 is confirmed. See above.
2. The five places with no ﷺ are confirmed on the images.
3. Arabic around (رح): on p. 2494 the footnote is "(جار الله الزمخشرى - رح)" in logical order, as in part 04 (القاضى أبوبكر الباقلانى ـ رح). On p. 2489 the print shows "ദഹ്ഹാക്ക് (رح) - الضحاكൽ". In logical order that is الضحاك - (رح), the name and then the honorific, the same pattern. With this order the site also shows it as the print does. Changed (correction 1).
4. Quote marks: all checked on the images and mirrored. On p. 2496 the mark after "(വേ.പു.നി. ഭാഗം 307)" is printed as an opener ‘. It may be a closer in the wrong place, but under the mirrored-quirks rule the printed glyph is kept, so ’ becomes ‘ (correction 5). Accepted otherwise.
5. p. 2494 "ഇനി(‘രിജാലി’ന്റെ": the unclosed bracket is mirrored. Accepted.
6. Mid-sentence stops, run-ons and spacing (pp. 2490, 2492, 2493, 2495) are checked on the images. Accepted. The p. 2492 hyphens "അവർ-തമ്മിൽ-മൗനമായിരിക്കുവീൻ" are kept as "they-among themselves-said Be silent". "said" is placed in English order. Accepted.
7. Supplied subjects: "He" for Allah (p. 2488 Hud 69,77; p. 2492 "He can ask"; p. 2493 "He speaks"; p. 2495 "He has said in the Quran") come from the context. Accepted. On p. 2495 "പറഞ്ഞുവല്ലോ" has no printed subject. It is the Bible (2 Chronicles 2:17) that states Dawud's count, and the author only reported it. So "we said, did we not" is a guess. A passive is used, as the rule allows where no subject is printed: "was said, was it not" (correction 4).
8. Renderings accepted: കാടൻമാർ "savages" (as on p. 2488 in part 04); നാടൻമാർ "settled folk" (see reviewer point); അതികായന്മാർ "huge-bodied ones"; മല്ലന്മാർ "giants"; വീരന്മാർ "heroes"; അസുരന്മാർ "asuras"; സ്ഥൂല ജീവികൾ "corporeal beings"; ലക്ഷണങ്ങൾ "indications"; രേഖ "record"; താൽപര്യം "purport"; ആയത്തുകൾ "My verses" (6:130 gloss); സ്തോത്രകീർത്തനങ്ങൾ "hymns of praise"; ഉപദേഷ്ടാക്കൾ "admonishers"; "Ahlus-Sunnah"; "Veda Pusthaka Nighantu"; Bible book names in English.
9. Footnote placement: all 4 printed footnotes are present (pp. 2489, 2490, 2494, 2496). Each Note follows the paragraph that holds its marker. Accepted.
10. Arabic transcriptions checked on the images: (فتح البارى ج ٦ ص ٢٦٥); (كما فى فتح البارى وغيره); (الرازى ج ٨ ص ٦٢٢); (المعتزلة); (تشبيه); (تمثيل); (نذير ، منذر); (عوج، جالوت); المشاكلة; the p. 2490 footnote, letter for letter, with للنصف at 400 dpi; the dua, with a bare alif in الهمنا at 400 dpi. The heading prints رِجال with a kasra (400 dpi crop), so the heading now has it (correction 7).
11. Clause order and wording: p. 2488 "in every respect", set off by dashes as printed; p. 2493 "Only that He gave superiority above very many(…) has He said"; p. 2496 the run-on about Satan and David; p. 2494 അങ്ങേഅറ്റം/ഇങ്ങേഅറ്റം "that farthest extreme"/"this nearest extreme" (see reviewer point). Accepted.
12. Spelling slips rendered by sense: ആജനങ്ങളിൽ, സമ്പർക്ക് സാധ്യത, സത്താൻമാർ, അബ്ദുൽവഹാബ്. None changes the meaning. Accepted.

## Corrections (before → after)

1. p. 2489: "reported from Dahhak (رح) - الضحاك." → "reported from Dahhak الضحاك - (رح)." This puts the Arabic in logical order (point 3).
2. pp. 2490–91: a line break before the marker ("or⏎*[p. 2491]* else") was joined into one line.
3. p. 2491: "to the ins section who are settled folk, and civilised settled folk from among them, and to the jinn section who are uncivilised and savages savages from among them" → "… who are settled folk, and civilised, settled folk from among them, and to the jinn section who are uncivilised and savages, savages from among them". In the old text, "civilised" read as an adjective on "settled folk from among them". The print has നാടൻമാരും, പരിഷ്കൃതരുമായ ഇൻസ് വിഭാഗത്തിന് | അവരിൽ നിന്നുള്ള നാടന്മാരും. The checker first added two commas to keep the groups apart; on review they were removed again, because settled practice adds no unprinted punctuation, so the English keeps the print's ambiguity ("civilised" can read as describing the second "settled folk"). Reviewer point: the Malayalam pairs ‘ins = settled and civilised’ with ‘Rasuls = settled folk from among them’, and ‘jinn = uncivilised and savages’ with ‘Rasuls = savages from among them’.
4. p. 2495: "took their count we said, did we not." → "took their count was said, was it not." (point 7).
5. p. 2496: "(Ve.Pu.Ni. part 307) ’In the midst" → "(Ve.Pu.Ni. part 307) ‘In the midst". The opener is kept as printed (point 4).
6. p. 2496: "The Hebrew(Ibrani)" → "The Hebrew(Abrani)". The print and the text layer have അബ്രാനീ.
7. p. 2494 heading: "(رجال)" → "(رِجال)", as printed.

## Open DOUBTs and TNs

- 4 DOUBTs, kept: p. 2488 ഏൽപിക്കപ്പെടുന്ന ആളുടെയും (it may stand for ഏൽപിക്കുന്ന "the one who entrusts"); p. 2490 the Arabic-only footnote (likely meaning given; للنصف printed, المنصف may be meant); p. 2496 the Bible-names list (സാത്താൻ and പിശാച് both "Satan"; ദേവൻ "god"/"deity"); p. 2496 ലക്ഷ്യങ്ങൾ "evidences" (standing).
- 1 TN, kept: p. 2494 footnote الكشالى. I confirmed it at 400 dpi. The Malayalam കശ്ശാഫ് gives الكشاف.

## New terms

- നാടൻമാർ "settled folk"; അതികായന്മാർ "huge-bodied ones"; മല്ലന്മാർ "giants"; വീരന്മാർ "heroes"; അസുരന്മാർ "asuras"; സ്ഥൂല ജീവികൾ "corporeal beings"; സ്തോത്രകീർത്തനങ്ങൾ "hymns of praise"; ഉപദേഷ്ടാക്കൾ "admonishers"; വേദ പുസ്തക നിഘണ്ടു "Veda Pusthaka Nighantu".

## Points for the reviewer

- p. 2491: നാടൻമാർ is rendered "settled folk", but part 04 (p. 2479) renders ‘നാടനെ’ന്നോ as ‘countryman’. Here "countrymen" would read as "compatriots", so "settled folk" was kept. One of the two may need to change so that they match. കാടൻമാർ is "savages" here, as on p. 2488 (see part 04's point on "forest-dwellers").
- p. 2494: അങ്ങേഅറ്റം / ഇങ്ങേഅറ്റം is idiomatic for "to the utmost". It is rendered literally, "to that farthest extreme" / "to this nearest extreme", to keep the author's അങ്ങേ/ഇങ്ങേ pair.
- p. 2496: the ‘ after "(Ve.Pu.Ni. part 307)" is kept as printed. It is probably the closer of the quotation that opens before "Those who have education".

## Script checks

- 15 bold Quran segments are byte-exact (plain substring test, no normalisation). والله اعلم and the dua are bold.
- Honorifics: ﷺ 7, (r) 5, (a) 12, "the noble Prophet" 5, (رح) 2.
- Markers 2489–2497, one each.
- `npm run check`: passes (exit 0).
