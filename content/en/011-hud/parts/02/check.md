# Check: Hud part 02 (verses 12–24; the rest of Section 2)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, with the Hud part 01 check for its decisions.

## What was compared

- **Source.** `/mnt/project-files/11. Hud.pdf`, PDF pp. 11–21 = book pp. 2157–2167. I rendered every page at 150 dpi and read every panel, word table and commentary block again in 300 dpi crops (600 dpi for one table word). I compared every sentence of `commentary.md` with the page images, in order, and every `verses.json` and `words.json` `en` with its Malayalam.
- **Image-transcribed Malayalam.** None of these pages has a Malayalam text layer, so the translator typed all of it from the images. I compared every word of the 13 verse `ml` and the 153 table `ml` with the 300 dpi crops. One table word differed from the print (correction 1). The rest match, including the print's own spellings where the site text differs (e.g. v. 18 അല്ലാഹുവിന്റെ പേരിൽ, v. 12 panel ഇടുങ്ങിയവനുമായേക്കും!). The site text (`/mnt/project-files/site-text/011/011_006-027.txt`) was used only as a cross-check; the image was followed wherever they differ.
- **Boundaries.** The part starts with panel «12» on p. 2157 (after the vv. 9–11 paragraph that now ends part 01; see below) and ends with the last line of the v. 24 commentary at the top of p. 2167, "… കാഴ്ചയും കേൾവിയും ഉള്ളവരോടും ഉപമിപ്പിച്ചിരിക്കുകയാണ്.", just above "വിഭാഗം-3". The groups are [12], [13–14], [15–16], [17], [18–19], [20], [21–22], [23], [24], each a panel, a word table (none for v. 24) and its commentary. Confirmed.
- **Page markers.** [p. 2158]–[p. 2167], one per page, each where the page's commentary text starts. There is no [p. 2157] marker in this part, because part 01 now carries it (settled practice: never repeat the marker the previous part carries). Two markers were moved to the word where the page starts (corrections 3 and 10).
- **Footnotes.** None on these pages.
- **Quran Arabic (byte-exact check).** A script checked all 15 bold segments with plain `seg in text`, no normalisation: 15:97, 17:18, 17:20, 42:20 (×2), 46:20 (×2), 11:17 (×3), 11:18 (×2), 40:51, 40:52, 11:22 all occur byte for byte. All 153 `words.json` `ar` are byte-exact and joined per verse they give verses 12–23 in full.
- **Abridged quotations.** 15:97 (print gives only وَلَقَدْ نَعْلَمُ أَنَّكَ يَضِيقُ صَدْرُكَ, its Malayalam covers the whole verse), 17:18 … 17:20, 42:20 … , 46:20 … , 40:51 … 40:52 and 11:18 in the hadith (the print puts "......" before it): each printed piece has the same letters as the verse, and the dots are the print's own. They are bold in the data-file form with no TN. ٱلۡأَشۡهَٰدُ (p. 2164) is printed unvowelled (الاشهاد) with the same letters; data-file form, no TN.
- **Honorifics.** Printed ﷺ 8 (p. 2157 1; p. 2158 3; p. 2159 1; p. 2163 2, നബി and നബി തിരുമേനി; p. 2164 റസൂൽ 1), (റ) 2 (p. 2164, Ibn 'Umar and "Ahmad, Bukhari, Muslim"), (അ) 1 (p. 2162, മൂസാ നബി (അ)). The English has ﷺ 8, (r) 2, (a) 1.

## The p. 2157 paragraph moved to part 01

The top of p. 2157 holds the last paragraph of the vv. 9–11 commentary ("ഒരു നബി വചനം ഇവിടെ സ്മരണീയമാകുന്നു. തിരുമേനി പറയുന്നു: … (ബു ; മു)"), which merged part 01 left out. The translator had put it at the top of this part under "*[Verses 9–11 (continued)]*". I compared it sentence by sentence with a 300 dpi crop: the English is complete and right. (The print has അവന്നൊര് സന്തോഷം with a virama and അവന്നൊരു ദുരിതം; both are "a".) The bare തിരുമേനി stays "the noble Prophet" with no honorific, as printed (the site text adds (സ്വ); the print does not). I moved the paragraph, with *[p. 2157]* before it, to the end of `parts/01/commentary.md`, removed it and its heading from this part, and added a dated note to `parts/01/check.md`. Part 01's status is unchanged.

## Translator's points, decided

1. **v. 14 panel [നിങ്ങളെ വിളിക്കുന്നവർ].** The 300 dpi crop clearly shows നിങ്ങളെ. The site reads നിങ്ങൾ വിളിക്കുന്നവർ (checked in the site text). The DOUBT is kept, rendered as printed ("those who call you"), and reworded slightly.
2. **Print vs site.** The image was followed everywhere.
3. **v. 12 وَكِيلٌ table entry.** The print has "അധികാരം- ഉത്തരവാദം- കാവൽ) ഏറ്റെടുത്തവനാണ്" with no opening bracket. Mirrored with no TN (settled: unclosed brackets mirrored).
4. **Abridged quotations, bold, no TN.** Confirmed (see above).
5. **Supplied subjects.** Each one stands for an active verb with no printed subject, and the subject is clear from the context: "He has stated" (p. 2162), "He says" (Shura, p. 2160), "His having said" (p. 2164), "He goes on to describe" / "He points out" (p. 2166), "He has likened" (p. 2167). The translator's "has been given" for the active കൊടുത്തിട്ടുണ്ട് (p. 2159) is now "We have given" (the author, as "we have adopted" on p. 2163) (correction 5).
6. **vv. 18–19 DOUBT on "the witnesses".** പരസ്യപ്പെടുത്തുകയും and പരസ്യപ്പെടുത്തും are active with no printed subject. "The witnesses" (named in v. 18) fits best, but Allah is possible. Not certain, so the DOUBT is kept.
7. **TN for no v. 24 word table.** Checked on the images: the v. 24 panel ends p. 2166 and p. 2167 starts with the commentary. No table is printed. The TN is accurate; its wording now says where the commentary is (correction 17).
8. **Renderings.**
   - v. 17 അപ്പോൾ യാതൊരുവനോ? "Then, one who?": kept. It mirrors the print's broken-off question (At-Taubah 14 has "then, whoever" in a table).
   - v. 24 (എന്ന) പോലെ "like (that of)": kept. The print has the bracket (എന്ന), and "(that of)" is its rendering; no unprinted bracket.
   - യഥാർത്ഥം: the unprinted "(truth)" is removed in v. 17 and its table, giving "the real", as earlier parts (Al-A'raf, Yunus) (corrections 13 and 14). p. 2162 യഥാർത്ഥ സത്യം stays "the real truth", as printed.
   - ആധാരം (pp. 2160, 2162): "support", with the standing DOUBT that An-Nisa' part 21 and Al-Ma'idah part 13 also have ("support" or "resort, refuge") (corrections 6 and 9).
   - കൊടുത്തുതീർക്കും (p. 2160): "will pay off fully", as Al-Baqarah part 27's കൊടുത്തുതീർക്കൽ "paying off fully" (correction 7).
   - രക്ഷാകർത്താക്കൾ (v. 20 panel and table): "custodians", as രക്ഷാകർത്താവ് in Al-Baqarah 43 and An-Nisa' 15 (corrections 15 and 21). The commentary's രക്ഷകർത്താക്കൾ (p. 2165, the other spelling) stays "guardians", as An-Nisa' 10.
   - വാഗ്ദത്തസ്ഥാനം "promised place", നരകം "Hell", ദൈവദൂതൻ "divine messenger": kept.
9. **Mirrored punctuation.** Kept as printed: v. 14 "Him!" (print "ഇല്ലെന്നും !"), the unclosed "(Gist:" brackets of 17:18–20, 46:20 and 40:51–52, "Nay! , know:" in the hadith, "Allah: Then," in the hadith, "parable.:-" (p. 2166), the dashes on pp. 2159, 2160, 2161.
10. **Table entries in v. 15 and v. 17.** v. 15: every entry matches the print in order, including the two فِيهَا. v. 17: وَيَتۡلُوهُ had an unprinted "it" (correction 19); وَمِن قَبۡلِهِۦ is printed മുമ്പായിഉണ്ട് (joined) and kept so.
11. **ZWNJ.** Kept in വഹ്‌യ് (panel and table) and മുസ്‌ലിം (table) and wherever else the image shows a separated virama; not added elsewhere.
12. **Honorific counts.** ﷺ 8, (r) 2, (a) 1: confirmed.

## Print slips rendered by sense (no DOUBT; the meaning is certain)

- എനി (p. 2161, 46:20 gist; ഇനി, "now"), as in earlier parts.
- p. 2164 hadith, (മറ്റു) മനുഷ്യരിൽ നിന്ന് അവരെ മറച്ചു നിറുത്തുകയും: the plural അവരെ for the one believer (അവനെ, as in the hadith's وَيَسْتُرُهُ) is rendered "him" (correction 11).

## Corrections made (before → after)

1. `words.json` v. 12 لَوۡلَآ أُنزِلَ ml: "ഇറക്കപ്പെട്ടുകൂടേ" → "ഇറക്കപ്പെട്ടുകൂടെ" (the 600 dpi crop shows െ, as printed).
2. Removed the "*[Verses 9–11 (continued)]*" heading and the p. 2157 paragraph (moved to part 01; see above).
3. p. 2157/2158, 15:97 gist: "We do indeed know that your chest- heart- *[p. 2158]* is straitened" → "We do indeed know that *[p. 2158]* your chest- heart- is straitened" (p. 2158 starts at നിന്റെ നെഞ്ച്).
4. p. 2159, വേറെ ചിലർ അവനെ അതിന് സഹായിച്ചിട്ടുണ്ട്: "some others have also helped him with it" → "some others have helped him with it" ("also" not printed). In the same paragraph, കഴിയുകയില്ലെന്ന് തീർച്ച തന്നെ: "it is certain indeed that they will not be able" → "it is certain indeed that it will not be possible" (impersonal, no subject printed).
5. p. 2159, വെല്ലുവിളിച്ചിട്ടുണ്ട് / കൊടുത്തിട്ടുണ്ട്: "He has challenged (them) to bring" → "He has challenged them to bring" (unprinted brackets); "More information about these challenges has been given in those places." → "We have given more information about these challenges in those places." (active verb, subject supplied).
6. p. 2160, അവർക്കാധാരം: added the standing ആധാരം DOUBT.
7. p. 2160, കൊടുത്തുതീർക്കും: "Allah will pay off to them" → "Allah will pay off fully to them".
8. p. 2161, 46:20 gist, പ്രദർശിപ്പിക്കപ്പെടുന്ന: "displayed before Hell" → "presented before Hell" (as v. 18's പ്രദർശിപ്പിക്കപ്പെടുന്നതാണ് "will be presented").
9. p. 2162, അവർക്കാധാരം: added the ആധാരം DOUBT.
10. p. 2160/2161: "And *[p. 2161]* he will have no share" → "And he will have *[p. 2161]* no share" (p. 2161 starts at യാതൊരു ഓഹരിയും).
11. p. 2164 hadith: "keep them concealed from (other) men" → "keep him concealed from (other) men" (print slip, see above).
12. p. 2162, മൂസാ നബി (അ)യുടെ കൈക്ക് അവതരിച്ചിട്ടുള്ള: "which was sent down at the hand of" → "which came down at the hand of" (അവതരിക്കുക is intransitive active). Also p. 2162, പക്ഷേ, … കൂട്ടാക്കാതിരിക്കുകയാണെന്ന്മാത്രം: "Only, most people are unwilling" → "But, it is only that most people are unwilling" (പക്ഷേ was not rendered).
13. `verses.json` v. 17, യഥാർത്ഥമത്രെ: "this is indeed the real (truth) from your Rabb" → "this is indeed the real from your Rabb".
14. `words.json` v. 17 إِنَّهُ ٱلۡحَقُّ: "surely it is the real (truth)" → "surely it is the real".
15. `verses.json` v. 20, രക്ഷാകർത്താക്കളും: "any guardians at all" → "any custodians at all".
16. `verses.json` v. 20, അശക്തരാ(ക്കി തോൽപി)ക്കുന്നവർ: "render (Allah) powerless (and defeat Him)" → "render (Allah) powerless (and defeat)" ("Him" not printed).
17. p. 2167 TN: "…; the commentary follows the verse panel." → "…; its commentary follows the verse panel, at the top of the next page."
18. p. 2164 hadith, റബ്ബേ: "Rabb, I know" → "O Rabb, I know" (vocative, as earlier parts).
19. `words.json` v. 17 وَيَتۡلُوهُ (അതിനോട് അടുത്ത്, (തുടർന്ന്) കൊണ്ടുമിരിക്കുന്നു): "next to it, and is also (following) it" → "next to it, and is also keeping on (following)" (the final "it" was not printed; കൊണ്ടിരിക്കുന്നു is "keeps on").
20. `words.json` future -ും glosses, as printed and as Yunus 02 and Hud 01: v. 16 يَعۡمَلُونَ "they do." → "they will do."; v. 20 يُبۡصِرُونَ "they come to know by seeing" → "they will come to know by seeing"; v. 21 يَفۡتَرُونَ "they fabricate" → "they will fabricate".
21. `words.json` v. 20 مِنۡ أَوۡلِيَآءَ: "(anyone) from among guardians, (any one) as kin friends" → "(anyone) from among custodians, (any one) as kinsfolk and friends" (ബന്ധുമിത്രങ്ങൾ).
22. `words.json` v. 20 يَسۡتَطِيعُونَ (അവർ(ക്കു) സാധ്യമാകു(മായിരുന്നില്ല)): "(for) them it becomes possible (it would not have been possible)" → "(for) them it (would not have been) possible" (the bracket completes the word).
23. `words.json` v. 18 عَلَىٰ رَبِّهِمۡ (തങ്ങളുടെ റബ്ബിന്റെ മേൽ): "against their Rabb" → "upon their Rabb" (settled: "upon" for ... മേൽ in tables).
24. `words.json` v. 22 لَا جَرَمَ: "(it is indeed real-truly)" → "(the real indeed-truly)" (യഥാർത്ഥം തന്നെ; "it is" not printed).

## Open doubts and TNs

- 4 DOUBTs: v. 14 panel നിങ്ങളെ വിളിക്കുന്നവർ (print vs site); p. 2160 ആധാരം; p. 2162 ആധാരം; p. 2164 subject of പരസ്യപ്പെടുത്തുക (the witnesses or Allah).
- 1 TN: no word table for v. 24.

## New terms

- വാഗ്ദത്തസ്ഥാനം "promised place" (v. 17).
- ബന്ധുമിത്രങ്ങൾ "kinsfolk and friends" (v. 20 table).

## Points for the reviewer

- The p. 2157 paragraph now ends part 01, whose `part.json` still says pages 2147–2156 (left as it was: the brief was not to change part 01 beyond the move).
- v. 14 നിങ്ങളെ വിളിക്കുന്നവർ: the print may have a slip for നിങ്ങൾ വിളിക്കുന്നവർ (the site's reading).
- രക്ഷാകർത്താക്കൾ "custodians" vs രക്ഷകർത്താക്കൾ "guardians": the earlier parts' split by spelling is followed; one rendering for both may be preferred.
- The bare തിരുമേനി in the moved paragraph has no ﷺ, as printed.

## Script checks

- 13 of 13 verse `ml` and 153 of 153 table `ml` compared word by word with the images.
- All 153 `ar` byte-exact and joined to verses 12–23; 15 of 15 bold Quran segments byte-exact.
- Honorific counts: ﷺ 8, (r) 2, (a) 1.
- `npm run check` passes.
