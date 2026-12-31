# Check: An-Nahl part 01 (meta.json, intro, verses 1–21)

Checked by an independent checker session on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, with the Al-Hijr part 01 check as the model.

## What was compared

- **Source.** `/mnt/project-files/16. An-Nahl.pdf` (102 pages, 524×708 pt), PDF pp. 2–15 = book pp. 2551–2564 (book page = PDF page + 2549). PDF p. 1 (book p. 2550) is blank except its page number. I rendered every page myself at 150 dpi (gray) and compared every sentence of `intro.md` and `commentary.md` with the images, in order. There are no footnotes in this part. I used 300–1000 dpi crops for the ZWNJ spots, حِلۡيَة (p. 2560) and the p. 2564 word study. Every `verses.json` `ml` was read against its panel, every `words.json` `ml` against its table, and every `en` against its Malayalam. The text layer (ml2uni) was used for spelling only.
- **Volume and range (meta.json).** `/mnt/project-files/quran/00. Vol5_2537-2549.pdf` (13 pages): its text layer has "വാല്യം 5", "അന്നഹ്ൽ മുതൽ അന്നൂർ വരെയുള്ള സൂറഃകളാണ്…" and the contents entry "16 സൂറത്തുന്നഹ്ൽ … (2551-- -- 2651)". PDF p. 102 prints 2651. So "Volume 5, pages 2551-2651" is right. title_ml സൂറതുന്നഹ്ൽ as printed in the heading.
- **Scope (point 1).** p. 2564 has the end of the v. 21 table, the v. 19–21 commentary ending "… വിഗ്രഹങ്ങളും വിഗ്രഹങ്ങളല്ലാത്തവയും സമമാണ്താനും.", then "വിഭാഗം - 3" and the v. 22–23 panels and table. So the part ends after v. 21. Confirmed.
- **Headings.** p. 2551: cartouche سورة النّحل, "16. സൂറതുന്നഹ്ൽ", the line മക്കയിൽ അവതരിച്ചത് - വചനങ്ങൾ 128 - വിഭാഗം (റുകൂഉ്) 16, the bracketed Madinah note, the introduction paragraph, then the Bismillah panel and v. 1. No Juz' heading and no "വിഭാഗം - 1" are printed (running head ഭാഗം 14 only). "വിഭാഗം - 2" stands at the top of p. 2558 above v. 10 → "### Section – 2". Confirmed.
- **Page markers.** [p. 2551] in the intro heading line; [p. 2552]–[p. 2564] in the commentary, one per page, at the page's first commentary words or at the word that breaks across the page (ആണെ|ന്നാണ്, നിയ|ന്ത്രിച്ചു, വളർത്തുമാ|യിരുന്നില്ല, ഇതുപോലെയുള്ള | പലതിനെയും, ചൂണ്ടി|ക്കാട്ടിയിട്ടുള്ളത്, സമുദ്ര|ജലത്തെയും, ഉത്ഭവിച്ചു | കാടും). Confirmed (the p. 2561 marker moved with correction 12).
- **Quran Arabic (byte-exact check).** Script, plain `seg in verse`, no normalisation: Bismillah, أَمۡرُ ٱللَّهِ (16:1), ٱقۡتَرَبَتِ ٱلسَّاعَةُ (54:1), ٱقۡتَرَبَ لِلنَّاسِ حِسَابُهُمۡ (21:1), سُبۡحَٰنَهُۥ وَتَعَٰلَىٰ عَمَّا يُشۡرِكُونَ (16:1), وَيَخۡلُقُ مَا لَا تَعۡلَمُونَ (16:8), فَإِنَّ خَيۡرَ ٱلزَّادِ ٱلتَّقۡوَىٰ (2:197), وَلِبَاسُ ٱلتَّقۡوَىٰ ذَٰلِكَ خَيۡرٞ (7:26), وَلَوۡ شَآءَ لَهَدَىٰكُمۡ أَجۡمَعِينَ (16:9), 2:29, لَحۡمٗا طَرِيّٗا, حِلۡيَةٗ (16:14), أَمۡوَٰتٌ غَيۡرُ أَحۡيَآءٖ (16:21): 13 bold Quran segments, each found in its verse. All 170 `ar` byte-exact in 16:1–21, in the author's order; each verse's join equals the verse apart from the dropped pause marks. Other bold: cartouche سورة النّحل. Lexical Arabic plain: السَاعَة, رُوح, اَمْوَات, مَيت, اَحْيَاء, حَي (as printed).
- **Honorifics.** ﷺ 2 (p. 2552, p. 2556), (a) 1 (Nuh, p. 2561), (r) 0, "the noble Prophet" 0. p. 2557 "പ്രവാചകനിലൂടെയും" has no ﷺ on the image; none added.
- **Site text (aid only).** `/mnt/project-files/site-text/016/016_001-021.txt`: used for the two TNs only (v. 4 panel; 42:52).

## Translator's points, decided

1. **Scope and offset:** confirmed (above).
2. **intro.md layout:** cartouche bold; "In the holy name of Allah …" for തിരുനാമത്തിൽ: the print here has തിരുനാമത്തിൽ, while Al-Hijr had നാമത്തിൽ ("In the name"), so "holy" renders a printed word. The full stop after it is printed. The bracketed Madinah note is kept with its brackets. There is no Juz' or Section 1 heading. Accepted.
3. **v. 1 "വന്നു (പോയി)" → "has come (already)":** the repo has no precedent (the only other (പോയി), in Hud, is the verb "going"). Here പോയി is the completive auxiliary, and the author's own paraphrase on p. 2552 is "ഇതാ വന്നു കഴിഞ്ഞു" ("has already come"). So "(already)" renders the printed word in its sense. Accepted; reviewer point.
4. **v. 2:** the panel's closing "… എന്ന് (ജനങ്ങളെ) താക്കീത് ചെയ്യണമെന്ന്" is rendered "… thus that they should warn (the people)", in the author's order. "they" (the servants on whom the angels descend) is the supplied subject of an active verb. The image of the table has ചെയ്യുമെന്ന് ("that you will warn"), which differs from the panel's ചെയ്യണമെന്ന് (the site has ചെയ്യണമെന്നു in the panel). The table is translated as printed. No TN: panel and table glosses often differ in wording, and this is not an evident slip. Reviewer point.
5. **v. 4 TN:** verified on the images. The panel column ends with "(അതാ)പ്രത്യക്ഷമായ" on p. 2553, the word table and commentary follow on the same page, and p. 2554 opens with the continuation of the commentary. The site text has the full panel as quoted. TN reworded (correction 2).
6. **Supplied "them":** removed where no object is printed: v. 6 panel and table (corrections 3, 6), the v. 8 bracket (correction 4) and p. 2555 item (4) (correction 7). Kept on p. 2562 ("uses them", "makes use of them"), where the printed object നദികളെ is shared by the coordinated verbs (Al-Hijr 07 precedent for a shared printed object). Kept in "setting it up" on p. 2562 (object ഏതൊരു വസ്തുവെയും printed). The supplied subjects "He", "one" and "we" are implied by context for active verbs. Accepted.
7. **Renderings:** ദേഹങ്ങൾ "bodies": the repo varies ("selves", "persons", "bodies"). In this verse it is the physical toil of the journey (the author's own ദേഹാദ്ധ്വാനം "bodily toil"), so "bodies" is kept. ഉപകാരം "uses", പ്രയോജനം "benefit(s)"; മിതമാർഗം "moderate path" (new); നേരായ മാർഗം "the straight path"; ഭയഭക്തി "God-fearing reverence" (repo: 39 uses); അടയാളങ്ങൾ "marks" (Al-Ma'idah table precedent); ദൃഷ്ടാന്തം "sign"; നാഴിക "nazhikas" (new); ബഹുദൈവാരാധകരേ "O worshippers of many gods" (new); തൗഫീക് "tawfiq" (repo: 13); ആമീൻ "Amin" (repo: 50). Accepted.
8. **"Ma'idah :51":** the book's Al-Ma'idah numbering runs 3 ahead from 5:34 on (Al-Ma'idah part 09 covers "verses 45–48; the book's verses 48–51"). Book 5:51 = site 5:48, which has وَلَوۡ شَآءَ ٱللَّهُ لَجَعَلَكُمۡ أُمَّةٗ وَٰحِدَةٗ and fits the context (site 5:51 is the verse against taking the Jews and Christians as allies). Under settled practice a TN is added (correction 9).
9. **Mirrored punctuation:** confirmed on the images: the unclosed ‘ on p. 2552 ("… പോകുന്നുമില്ല."), no stop after "വിവരിക്കേണ്ടതില്ല" on p. 2559, the unclosed "(ഈ വാക്യത്തിലടങ്ങിയ …" on p. 2557, the dashes on p. 2564, the double quotes of 2:29, and no final stop in the v. 14 panel. Translator's unprinted commas removed in corrections 11 and 14.
10. **Slips:** ഉപയോഗപ്പെത്തുന്നുവെങ്കിൽ (p. 2562) rendered by sense; ഏർപെടുത്തിയിരിക്കുന്നു (v. 15) and യഥാർഥ (v. 3) kept in `ml` as printed. Accepted.
11. **ZWNJ:** a separated virama is visible on the images (300 dpi) in കല്‌പന (v. 1 panel), കല്‌പനയനുസരിച്ച് (v. 12 panel), ചെയ്‌വാൻ (v. 8 panel and table) and നിങ്ങൾക്ക്‌വേണ്ടി (v. 13 table). Kept. ആകാശത്ത്നിന്ന് (v. 10) and അത്മൂലം (v. 11 table) also show a visible virama, but every earlier `ml` in the repo writes these words without ZWNJ (6 and 4 occurrences), so they are left as they are for consistency. കുടിനീർ with chillu as printed.
12. **p. 2564 word study:** at 1000 dpi the print has اَمْوَات and اَحْيَاء (bare alif with fatha, no hamza), مَيت (no shadda, no kasra on ya) and حَي (no shadda). The draft had أَمْوَات and احْيَاء; both are now as printed (correction 15).
13. **Clause order:** checked on pp. 2554, 2555, 2556, 2561, 2563 and 2564. Restored in corrections 10, 12, 13 and 16. The others are accepted.
14. **Table order and joins:** checked against the images, including the joined entries in vv. 1, 2, 5, 9, 13, 14, 15 and 21. Right.

## Corrections (before → after)

1. v. 1 panel: "He has become the Most Exalted too!" → "He is the Most Exalted too!" (അത്യുന്നതനുമായിരിക്കുന്നു is copular, as v. 3 അത്യുന്നതനായിരിക്കുന്നു "He is the Most Exalted"; "has become" implies a change in Allah).
2. v. 4 TN: "and the next page begins with the commentary" → "the word table and the commentary follow on the same page, and p. 2554 continues the commentary". The rest is unchanged.
3. v. 6 panel: "bring them (in the evening) … let them out to graze" → "bring (in the evening) … let out to graze" (no object printed).
4. v. 8 panel: "(making them mounts)" → "(as mounts)" (വാഹനമാക്കി; no "them" printed).
5. v. 9 panel: "the (straight) moderate path (the obligation of explaining) is" → "(the obligation of explaining) the (straight) moderate path is" (printed bracket placed naturally).
6. Table v. 6: "when you bring them for rest (to the stall)" → "when you bring for rest (to the stall)"; "when you let them out to graze" → "when you let out to graze".
7. p. 2555 item (4): "When bringing them … letting them out … taking them" → "When bringing … letting out … taking" (no object printed).
8. p. 2555: "Is it all for himself to eat, or" → "Is it all for himself to eat them, or" (അവയെ is printed).
9. p. 2557: "Ma'idah :51;" → "Ma'idah :51 *[TN: the book's 5:51 is 5:48 in this site's numbering.]*;".
10. p. 2556: "Before machine-vehicles were invented in any country one has had to rely …" → "Before machine-vehicles were invented one has had in any country to rely …" (ഏതുരാജ്യത്തും belongs to the relying, not to the inventing).
11. p. 2559: "no need to explain it repeating it in" → "no need to explain repeating it in" (one അത്).
12. p. 2560–2561: "By way of ships that dash forward splitting … the *[p. 2561]* sea-water …, man is ever coming and going for various needs from one land …" → "By way of ships that splitting to the left and right the sea-water that the eye does not reach, whose depth is not seen *[p. 2561]*, and the waves like mountains, and the winds that strike forcefully dash forward, from one land to another land, and from one continent to another continent for various needs man is ever coming and going." (author's order; the marker now follows the p. 2560 words).
13. p. 2561: "men are obliged to show gratitude to Allah ever Allah points out" → "men are obliged ever to show gratitude to Allah Allah points out" (സദാ belongs to the gratitude).
14. p. 2560: "To think with reason and, by pondering, to distinguish" → "To think with reason and having pondered to distinguish" (the two commas are not printed). p. 2561–2562: "the rivers that, originating … nazhikas, *[p. 2562]* crossing" → "the rivers that originating … nazhikas *[p. 2562]* crossing" (the commas are not printed).
15. p. 2564: أَمْوَات → اَمْوَات; احْيَاء → اَحْيَاء (as printed).
16. p. 2564: "become such as can be described as **…** in one sense if not in another" → "in one sense if not in another become such as can be described as **…**" (author's order).
17. Tables: v. 11 "and from all fruit(s) (kinds)" → "and from all fruits (kinds)"; v. 13 "its colour(s) (hues) (kinds)" → "its colours (hues) (kinds)" (the "(s)" brackets are not printed; same placement as "many benefits (uses)" and "rivers (streams)").

## Open DOUBTs and TNs

- 1 DOUBT: p. 2562 മറിവ് "bend" (or a dip, or a place hidden from view).
- 3 TNs: v. 4 panel ends at പ്രത്യക്ഷമായ (verified on the images); p. 2553 45:52 for 42:52 (verified: Surah 45 has 37 verses, 42:52 has رُوحٗا مِّنۡ أَمۡرِنَا, and the site has 42:52); p. 2557 book 5:51 = site 5:48 (verified, point 8).

## New terms

- മിതമാർഗം "moderate path"; നാഴിക "nazhikas" (a Kerala distance measure, kept transliterated); ബഹുദൈവാരാധകരേ "O worshippers of many gods"; തിരുനാമം "holy name".

## Points for the reviewer

- v. 1 "വന്നു (പോയി)" → "has come (already)": the bracket renders the completive auxiliary by its sense. "(gone)" is the literal alternative.
- v. 2: the panel has "should warn" (ചെയ്യണമെന്ന്), the table "that you will warn" (ചെയ്യുമെന്ന്), each as printed. The subject "they" in the panel is supplied.
- حِلۡيَةٗ (p. 2560) is printed حِلْيَة with no tanwin. It is bold in the data-file form, as a hand-typed Quran word equal to the verse.
- ദേഹങ്ങൾ is rendered "bodies" here (earlier parts also have "selves" and "persons").
- ആകാശത്ത്നിന്ന് and അത്മൂലം show a visible virama but are written without ZWNJ, as in all earlier parts.

## Script checks

- 21 of 21 verse `ml` and 170 of 170 table `ml` compared with the images.
- 13 bold Quran segments (incl. Bismillah) and all 170 `ar` byte-exact; tables join.
- Honorifics: ﷺ 2, (a) 1, (r) 0, noble Prophet 0.
- `npm run check`: see the usage log row.
