# Check: Hud part 05 (verses 61–68; Section 6)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Hud part 01–03 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/11. Hud.pdf`, PDF pp. 47–52 = book pp. 2193–2198 (524×708 pt, with a text layer). I rendered every page at 150 dpi myself and compared every sentence of `commentary.md` with the images, in order, with 300/600 dpi crops for the hard spots. Every `verses.json` and `words.json` `ml` was compared word by word with the images, and the `ml2uni.py` text was used for spelling. Every `en` was compared with its Malayalam. The site text (`/mnt/project-files/site-text/011/011_050-076.txt`) was used only as a cross-check.
- **Boundaries.** The part starts on p. 2193 with "വിഭാഗം - 6" / "സ്വാലിഹ് നബി (അ)യുടെയും, …", directly below part 04's v. 60 word table. It ends on p. 2198 with "… സൂഃ ക്വമറിന്റെ വ്യാഖ്യാനത്തിൽ കാണാം)", directly above "വിഭാഗം - 7". The groups are [61], [62], [63], [64–65], [66–68], each a panel, a word table and its commentary. Confirmed.
- **Page markers.** [p. 2193]–[p. 2198], one per page. Part 04 ends with *[p. 2192]* and has no *[p. 2193]*, because its content on p. 2193 is only the end of the v. 60 table. So *[p. 2193]* is correctly on the Section 6 intro here. The marker for p. 2195 falls inside മാർഗ|ത്തെക്കുറിച്ച് ("About this new way *[p. 2195]* we get …"), and the one for p. 2196 inside സ്വീകരിക്കു|വാൻ ("they are not *[p. 2196]* ready to accept"). Both are at the nearest English word boundary. Kept.
- **Footnote.** One: (*) "സ്ഥലം 5-ാം ഭൂപടത്തിൽ കാണുക." on p. 2193, placed after the intro paragraph (correction 1).
- **Quran Arabic (byte-exact check).** A script checked with plain `seg in text`, no normalisation. The one bold Quran segment, رَحۡمَةٗ (p. 2195), occurs byte for byte in 11:63. All 102 `words.json` `ar` are byte-exact. Joined per verse, they give verses 61–68 in full, in order, apart from the pause marks and the ۞ before v. 61, which are dropped. محمد الامين (p. 2195) is not Quran and is plain.
- **Honorifics.** Printed (അ) 9 (p. 2193 1; p. 2194 4: Nuh, Hud, Salih, Adam; p. 2195 2: Nuh, Salih; p. 2196 1; p. 2198 1), ﷺ 1 (p. 2195, നബി തിരുമേനിﷺ), (റ) 0. The English has (a) 9, ﷺ 1, (r) 0. The two "Salih (a)" in the p. 2194 DOUBT are not counted. No ﷺ is added after മുഹമ്മദ് (محمد الامين), where the print has none: it is a title, and the same sentence gives "the noble Prophet ﷺ".

## Translator's points, decided

1. ***[p. 2193]* on the Section 6 intro.** Confirmed (see Page markers).
2. **v. 63 panel "(-ഒന്നു പറയുവിൻ)".** The 300 dpi crop clearly shows a dash after "(" at the end of the line "ജനങ്ങളേ, നിങ്ങൾ കണ്ടുവോ (–". Kept in the `ml`, and the English "(-do just tell)" follows it. The table has "(എന്നോടൊന്ന് പറയുവിൻ)" with no dash, kept so. See also the reviewer point below.
3. **v. 62 "’ ."** The 300 dpi crop shows a clear space between the closing quote and the stop on the last line of the panel. That line is not justified, so the space is real, and the text layer also has it ("കുന്നു' ."). The `ml` had "തന്നെയാകുന്നു’." and is now "തന്നെയാകുന്നു’ ." The English is now "misgiving’ .", mirrored as Al-A'raf part 07 did for "പ്രാപിച്ചേക്കാം’ ." (correction 2). The wide gap inside തന്നെയാ കുന്നു is letter spacing, so it is one word.
4. **Missing stops mirrored.** Confirmed on the images: p. 2196 "(26: 154) ആ ദൃഷ്ടാന്തത്തെക്കുറിച്ച്" (no stop after the reference); v. 66 panel "(നാമവരെ രക്ഷപ്പെടുത്തി) നിശ്ചയമായും" (no stop); v. 67 panel ends "[ചത്തൊടുങ്ങി]" with no stop; p. 2198 the bracketed sentence ends "കാണാം)" with no stop. All mirrored, no TN.
5. **Stray stop on p. 2197** ("… വരുകയില്ലതന്നെ. എന്ന് അദ്ദേഹം മുന്നറിയിപ്പ് നൽകി."). Confirmed on the 300 dpi crop (the site has it too). It is read across ("There will be no change in it, indeed: so he gave forewarning."), with no TN, as Hud part 03 did for the stray stop on p. 2174.
6. **v. 64 "(നടന്നു) തിന്ന്".** "(നടന്നു)" ends a line in the panel and "തിന്ന്" begins the next, so the image cannot show whether there is a space. In the text layer the two lines are one run, "(നടന്നു)തിന്ന് കൊള്ള- ട്ടെ". On these pages the text layer joins two printed lines in one run only where a word is broken across the line: I checked "ദൃഷ്ടാന്തമായി|ക്കൊണ്ട്", "നിങ്ങ|ളുടെ", "[അപ്പോ|ഴേക്കും", "അദ്ദേ|ഹത്തോടൊപ്പം", "തന്നെ|യാണ്", "നന്ദി|കേട്" and "[കാരു|ണ്യത്തിൽ". Where a line ends at a space, it starts a new run ("ഭൂമിയിൽനിന്നു" / "(സൃഷ്ടിച്ചു)ണ്ടാക്കുകയും" in v. 61, "അന്നേ" / "ദിവസത്തെ" in v. 66). So the print has no space, the same "(X)Y" form as "(സൃഷ്ടിച്ചു)ണ്ടാക്കുകയും". The `ml` is now "(നടന്നു)തിന്ന് കൊള്ളട്ടെ" (correction 3). The site types a space; the PDF is followed. The English is unaffected. The space in "തിന്ന് കൊള്ളട്ടെ" is printed, and kept.
7. **Spellings kept as printed.** Confirmed: തിൻമകൊണ്ടും beside തിന്മയെ (v. 64 table), ഒരു(വമ്പിച്ച) (v. 63 table), കുത്തിഅറുത്ത് (v. 65 table), അവനത്രെ (v. 66 table; the text layer drops the െ, the image has it), ഇതിന്റെ മുമ്പ് (v. 62 table) beside the panel's ഇതിന് മുമ്പ്.
8. **ZWNJ.** None in the `ml`. I saw no separated virama on the images that would call for one.
9. **Supplied subjects and the two DOUBTs.**
   - "as He has said in Su: Hajj 5" (p. 2194, Allah), "As we said before" (p. 2195, the author): each stands for an active verb with no printed subject, and the subject is clear from the context. Kept. "the turn had been fixed" (p. 2197, നിശ്ചയിക്കപ്പെട്ടിരുന്നു) is passive in the print, and kept passive.
   - p. 2194 പറഞ്ഞതിന്റെ: verse 61 is Salih's (a) speech, so "his" fits, but "His" (Allah, who relates it) is also possible. The DOUBT is kept.
   - p. 2198 വിവരിച്ചിട്ടുള്ളതുകൊണ്ട് / വിവരിക്കുന്നില്ല: the detailed account could be the Quran's in those surahs or the author's commentary on them. The DOUBT is kept.
10. **Renderings.** I checked these against the images and earlier parts. Kept: മണ്ണ് "soil"; അഭിലഷണീയൻ "a desirable one"; ആശങ്കാജനകമായ "that causes misgiving"; സന്ദേഹപ്പെടുത്തുന്ന "that makes one doubt"; ഘോരശബ്ദം "the terrible sound" and അട്ടഹാസം "the loud shout"; ചത്തൊടുങ്ങി "they perished to the last"; നിർവ്യാജമായ "that is not false"; കളവാക്കപ്പെടാത്ത "that is not made out to be a lie" (in line with വ്യാജമാക്കുക "made out to be false"); ഒരെത്തുംപിടിയും കിട്ടുന്നില്ല "we get no grasp at all"; സുസമ്മതൻമാർ "ones well approved by all"; കമിഴ്ന്നു വീണവർ "ones fallen face down" (as the A'raf word tables). ധന്യമാകാത്ത (v. 68 table, for يَغۡنَوۡاْ) is "not having prospered". The glossary's ധന്യരാക്കുക "make self-sufficient" is the transitive verb (أغنى). Here the verb is intransitive and is about dwelling in plenty, so "prospered" is kept (a point for the reviewer). "the surahs A'raf, Shu'ara', Naml and Qamar" (p. 2193) and "the surahs A'raf, Shu'ara' and Qamar" (p. 2198) render എന്നീ സൂറത്തുകൾ, which names a closed list. Part 04's "surahs such as" renders മുതലായ സൂറത്തുകൾ. Both are right.
11. **p. 2197 reference.** The 300 dpi crop shows "(26: 115)", and the text layer agrees. In data/quran-uthmani.json, 26:155 is قَالَ هَٰذِهِۦ نَاقَةٞ لَّهَا شِرۡبٞ وَلَكُمۡ شِرۡبُ يَوۡمٖ مَّعۡلُومٖ, the turns of drinking. 26:115 is إِنۡ أَنَا۠ إِلَّا نَذِيرٞ مُّبِينٞ (Nuh's speech). The site text reads (26:155). The TN now uses the settled wording for a misprinted reference (correction 5).
12. **p. 2196 marker mid-word.** Confirmed (see Page markers).
13. **v. 61 table vs panel.** The table prints مُّجِيبٞ "ഉത്തരം ചെയ്യുന്നവനാണ്" and the panel prints "ഉത്തരം നൽകുന്നവനുമാകുന്നു". Each `ml` follows its own print. Confirmed.

## Corrections (before → after)

1. p. 2193 footnote: "Look at the place in the 5th map." → "See the place in the 5th map." (കാണുക; earlier map footnotes have "See map No. …").
2. v. 62: `ml` "…തന്നെയാകുന്നു’." → "…തന്നെയാകുന്നു’ ."; `en` "…misgiving’." → "…misgiving’ ." (the space is printed).
3. v. 64 `ml`: "(നടന്നു) തിന്ന് കൊള്ളട്ടെ" → "(നടന്നു)തിന്ന് കൊള്ളട്ടെ" (no space in the print; see point 6).
4. p. 2194 സൃഷ്ടിച്ചുണ്ടാക്കി / സൃഷ്ടിച്ചുണ്ടാക്കുകയും (twice): "He created you from the earth" → "He created and made you from the earth". Also "while it is Allah alone who created you, and who made you able to dwell on the earth, preparing for you the facilities you need on it," → "while it is Allah alone who created and made you, and who, preparing for you the facilities you need on the earth, made you able to dwell in it,". This puts ഭൂമിയിൽ and അതിൽ back in their printed places, and the verse panel's "(created and) made" now matches.
5. p. 2197 TN: "[TN: the print reads 26: 115; the turns of drinking at the watering place are in 26:155 (amanithafseer.com also reads 26:155).]" → "[TN: the reference is printed "26: 115"; the turns of drinking are in 26:155, so "115" appears to be a printing slip.]" (the settled form, as in "the printed "21" appears to be a printing slip"; the site is not cited in the TN).

## Open doubts and TNs

- 2 DOUBTs: p. 2194, the subject of പറഞ്ഞതിന്റെ ("his", Salih (a), or "His", Allah); p. 2198, the subjects of വിവരിച്ചിട്ടുള്ളതുകൊണ്ട് / വിവരിക്കുന്നില്ല.
- 1 TN: p. 2197, the reference printed 26: 115 for 26:155.

## New terms

- അഭിലഷണീയൻ "a desirable one"; ആശങ്കാജനകമായ "that causes misgiving"; സന്ദേഹപ്പെടുത്തുന്ന "that makes one doubt"; ചത്തൊടുങ്ങി "perished to the last"; നിർവ്യാജമായ "not false"; ഒരെത്തുംപിടിയും "no grasp at all"; സുസമ്മതൻ "one well approved by all"; അട്ടഹാസം "loud shout".

## Points for the reviewer

- **v. 63 "(-".** The dash after "(" is printed at a line end. In the text layer, a "(-" also appears in v. 61 "(-സൃഷ്ടിച്ചു)", where the image shows no dash. So it is possible that the v. 63 dash is a typesetter's hyphen that showed only because it fell at a line break. Settled practice keeps what is printed, so it stays, and the meaning is unaffected.
- **رَحۡمَةٗ (p. 2195).** The 600 dpi crop of the print shows (رَحْمَةَ) with what looks like a single fatha on the ة, not the verse's tanwin. It is the verse's word, cited as a term, so it is bold in the data-file form with no TN (settled: hand-typed Quran words equal to the verse take the data-file form). If the reviewer wants the print's vowel noted, a TN can be added.
- **ധന്യമാകാത്ത "not having prospered"** (v. 68 table), beside the glossary's ധന്യരാക്കുക "make self-sufficient" (point 10).
- **v. 64 no-space reading** rests on the text layer, because the image cannot show it (point 6).

## Script checks

- 8 of 8 verse `ml` and 102 of 102 table `ml` compared word by word with the images (and the text layer for spelling).
- All 102 `ar` are byte-exact and joined to verses 61–68. 1 of 1 bold Quran segment is byte-exact.
- Honorific counts: (a) 9, ﷺ 1, (r) 0.
- `npm run check` passes (exit 0).
