# Check: At-Tawbah part 03 (verses 17–24, Section 3)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 1914–1922 = PDF pp. 19–27 of `/mnt/project-files/quran/09. At-Taubah.pdf`, rendered at 150 dpi (gray) and read page by page. 300 dpi crops were used for the panels and tables of «19», «20», «23» and «24» (chillu forms), the v. 24 table (ദണ്‌ഡി), p. 1918 (ശ്രേഷ്ഠ) and p. 1922 (ലോകത്തുവെച്ച്). The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared with the Malayalam of the image, in order.
- **Boundaries.** Part 02 ends on p. 1914 with "… പ്രകടമായിക്കാണേണ്ടിയിരിക്കുന്നു. الله اعلم". This part starts with "വിഭാഗം - 3" and panel «17» on the same page, so it has no [p. 1914] marker. It ends on p. 1922 with "… എന്ന വാക്യം മുഖേന അല്ലാഹു അറിയിക്കുന്നത്.", above "വിഭാഗം - 4" and panel «25». Nothing in between is missing and nothing is added.
- **Groups.** "### Section – 3", [17–18], [19], [20–24], as the book's panels and commentary blocks: the commentary follows the tables of 17–18 (p. 1915), 19 (p. 1918) and 20–24 (p. 1921).
- **Page markers.** [p. 1915]–[p. 1918], [p. 1921], [p. 1922], one per page, each where the page's commentary begins or at the page break inside a sentence (1916 before (الفَاعِل والمَفْعُول); 1917 inside "-as long as no sign … appears in him-", where p. 1916 ends at പ്രത്യക്ഷപ്പെ-; 1922 before "carrying out", p. 1922 beginning with അനുഷ്ഠിക്കുന്നതിനോ). pp. 1919 and 1920 hold only panels and tables (the end of «20», «21»–«23», the tables of 20–23 and the panel and start of the table of «24»), so they have no marker.
- **Footnotes.** None in this part.
- **Malayalam.** Every `verses.json` `ml` (8 verses) and every `words.json` `ml` (114 entries) was compared with the panels and tables on the images. They now match (corrections 1–2), including the printed bracket [അവർക്കേ അതിനർഹതയുള്ളൂ] of «18», the space in ‘മസ്ജിദുൽ ഹറാമി’ ന്റെ of «19», "നേർമാർഗത്തിൽ" in the v. 19 table, the slip (സഹോദൻമാരെ)യും in the v. 23 table, the full stop after അവർ തന്നെ അക്രമികൾ. (v. 23 table) and അവന്റെ കൽപനയും കൊണ്ട് (v. 24 table).
- **Word-table pairings.** The bidi layout scrambles the print order. Each Arabic was paired with its gloss by sense and by the gloss that follows it on the line. All 114 pairings are right. v. 18 has 15 entries, from إِنَّمَا "നിശ്ചയമായും തന്നെ (മാത്രം)" to مِنَ ٱلۡمُهۡتَدِينَ "സന്മാർഗം പ്രാപിച്ചവരിൽപെട്ട(വർ)". The table of 17–18 runs from p. 1914 onto p. 1915, where "അവിശ്വാസത്തെപ്പറ്റി" completes بِٱلۡكُفۡرِ "കുഫ്റിന്, അവിശ്വാസത്തെപ്പറ്റി". In v. 21, فِيهَا ends p. 1919 with "അതിൽ", and p. 1920 begins with "(അവയിൽ) ഉണ്ട്", so the entry is "അതിൽ (അവയിൽ) ഉണ്ട്". In v. 24, "പ്രതീക്ഷിക്കു / വിൻ" runs across a line.
- **ZWNJ.** Kept in മുശ്‌രിക്കുകൾക്ക് (v. 17 panel and table, as parts 01–02). Added in ദണ്‌ഡിച്ചുണ്ടാക്കിയ (v. 24 table), where the image shows ണ് separated (correction 2).
- **Quran Arabic (byte-exact check).** A script (`ck-009-p03/scripts/quran.py` in the scratch folder) checked every bold Arabic segment in `commentary.md` against `data/quran-uthmani.json` with plain `seg in text`, no normalisation. All Quran segments occur byte for byte: يَعۡمُرُ (9:18; also inside 9:17's يَعۡمُرُواْ), عِمَارَةَ (9:19), شَٰهِدِينَ عَلَىٰٓ أَنفُسِهِم بِٱلۡكُفۡرِ (9:17), وَلَمۡ يَخۡشَ إِلَّا ٱللَّهَ (9:18), فَتَرَبَّصُواْ حَتَّىٰ يَأۡتِيَ ٱللَّهُ بِأَمۡرِهِۦ (9:24), ٱلنَّبِيُّ أَوۡلَىٰ بِٱلۡمُؤۡمِنِينَ مِنۡ أَنفُسِهِمۡ (33:6). Every `words.json` `ar` is a byte-exact substring of 9:17–24, in verse order. For each verse, the entries joined equal the verse once the pause marks are dropped. None needed re-copying. The non-Quran Arabic (الفَاعِل والمَفْعُول, عمارة المسجد, خَشْيَة) is kept as printed, not bold.
- **Closing formula.** **الله اعلم** (p. 1917, end of the 9:17–18 discussion) is bold, with no translation and no DOUBT.
- **Honorifics.** ﷺ 10: p. 1917 has 7 (നബിﷺ, റസൂൽ തിരുമേനിﷺ, നബിﷺയിൽ, നബിﷺ, നബിﷺ, റസൂൽﷺ, നബിﷺ) and p. 1922 has 3 (നബിﷺ, നബിﷺയോട്, റസൂൽﷺ). (r) 9: Ibn Kathir, Baidawi, Raghib, 'Uthman ×2, Abu Hurairah, Abu Sa'id, 'Umar ×2. (a) 0. The English has the same counts, each in its place. നബിവചനം, തിരുമേനി and നബി തിരുമേനി carry no ﷺ in print, and none in the English.
- **References.** "(18th) verse"; "the 28th verse"; "the 24th verse"; "Su: Mujadilah … (58:22)"; "Su: Ahzab … (33:6)". Each was checked in the data file. The hadith sources are given as printed: (Bu.Mu. Ti), (Bu.Mu.), (Bu. Mu), (A.Ti.Ja), (Bu.Mu.Da.Ja), (Bu.Mu), (A.Mu).

## Translator's points, decided

1. **Boundary.** Confirmed (see above).
2. **v. 18 subject.** "Surely, those who maintain the mosques of Allah-are only those who …" is kept. The panel has no subject before the dash (പരിപാലിക്കുക-), and the English needs one. The dash and the order are the author's.
3. **v. 19 table فِي سَبِيلِ ٱللَّهِ.** The 300 dpi crop shows "അല്ലാഹുവിന്റെ നേർമാർഗത്തിൽ". The English is "in the straight way of Allah", as printed, with no TN. The meaning is not reversed (see reviewer point 1).
4. **(സഹോദൻമാരെ)യും** (v. 23 table). This is a letter slip for സഹോദരൻമാരെ. It is stored as printed (with the chillu, correction 2) and rendered "(brothers)" by sense, with no TN.
5. **‘മസ്ജിദുൽ ഹറാമി’ ന്റെ** (v. 19 panel). The space is printed, and it is kept.
6. **Mirrored print quirks.** These are kept with no TN: the double stop "doubted.." (p. 1915); Ibn Kathir's quotation, which closes with ’ but has no opening mark (p. 1916); the missing stop after "intelligence" and the unopened quote after "caution’" (p. 1917); the unclosed quote in hadith (1) "… in Paradise. (Bu.Mu. Ti)" and hadith (2); the dashes "- who did the work of sweeping-" (p. 1917) and "brothers-" (p. 1921); the semicolon after "the Rasul ﷺ said;" (p. 1922); the unclosed quote of 9:24 "‘Wait until … command. (" (p. 1922); the unclosed bracket of the 33:6 gist (p. 1922).
7. **Slips.** അല്ലഹുവിനെ (p. 1915) is rendered "Allah". ശ്രേഷ്ഠഗുണങ്ങൾ (p. 1918) has a deformed ഠ and is rendered "excellent qualities". Neither has a TN.
8. **Supplied subjects.** Each is for an active verb with no printed subject, and takes the subject the context gives: "He also described" (വിവരിച്ചു, p. 1915); "In Su: Mujadilah He says" (പറയുന്നു); "if they attach importance" (കൽപിച്ചാൽ, p. 1922); "you will have to experience" (the warning's own "നിങ്ങൾ"). The unprinted bracket "(they) must not maintain" (p. 1921) is now plain "they must not maintain" (correction 3).
9. **Renderings.** പരിപാലിക്കുക "maintain", പരിപാലനം "maintenance", ശുശ്രൂഷ "service", പ്രാർത്ഥന "supplication" (as earlier check tables), സ്ഥിരവാസികൾ "permanent residents", നിത്യവാസികൾ "permanent dwellers" (both as earlier parts), സ്വർഗങ്ങൾ "Gardens", ദേഹം "self", പ്രീതി "good pleasure", അക്രമികൾ "wrongdoers", റബ്ബ് "Rabb", തിരുവചനം "sacred saying" (as Ali 'Imran), അരുളിച്ചെയ്യുക "declare" (as earlier check tables), ഉൽബോധിപ്പിക്കുക "admonish" (as earlier check tables), തോന്നിയവാസികൾ "wayward ones" (as part 02). These are kept. മൽസരം is now "opposition", as Al-Anfal part 04 (correction 4). കൈകാര്യക്കാർ is now "managers", as Al-Baqarah and Al-Ma'idah tables, kept apart from കൈകാര്യകർത്താവ് "manager of affairs" (correction 5). The abbreviations Bu., Mu., Ti., A., Ja., Da. and Su: are as earlier parts.
10. **'Umar hadith.** The source is printed "(അ.മു)" and rendered "(A.Mu)", as printed. The wording of each speech was compared with the image and is right.
11. **Page markers.** Confirmed (see above).
12. **Word-table pairings.** Confirmed (see above).
13. **Byte-exact Quran.** Confirmed (see above).
14. **p. 1922 ലോകത്തുവെച്ചുണ്ടാകാനിരിക്കുന്ന.** The 300 dpi crop shows ലോകത്തുവെച്ച്, with no പര. The DOUBT was removed (correction 6). The sentence reads sensibly as printed. The worldly consequences already being experienced are known to all, so there is no need to speak specially of those still to come in the world. See reviewer point 2.
15. **Honorifics.** ﷺ 10, (r) 9, (a) 0 confirmed.

## Corrections made (before → after)

1. verses.json, chillu ൻ+മ where the image prints it (the text layer and the 300 dpi crops agree; this font prints the conjunct ന്മ elsewhere, e.g. സന്മാർഗം in «18»):
   - «19» സമന്മാരാകുകയില്ല → സമൻമാരാകുകയില്ല, and സന്മാർഗത്തിലാക്കുകയില്ല → സൻമാർഗത്തിലാക്കുകയില്ല.
   - «24» പുത്രന്മാരും → പുത്രൻമാരും, and സന്മാർഗത്തിലാക്കുകയില്ല → സൻമാർഗത്തിലാക്കുകയില്ല.
2. words.json, as printed:
   - v. 19 لَا يَهۡدِي: (സന്മാർഗ) → (സൻമാർഗ).
   - v. 20 ٱلۡفَآئِزُونَ: ഭാഗ്യവാന്മാർ → ഭാഗ്യവാൻമാർ.
   - v. 23 وَإِخۡوَٰنَكُمۡ: (സഹോദന്മാരെ)യും → (സഹോദൻമാരെ)യും.
   - v. 24 وَأَبۡنَآؤُكُمۡ: പുത്രന്മാരും → പുത്രൻമാരും.
   - v. 24 ٱقۡتَرَفۡتُمُوهَا: ദണ്ഡിച്ചുണ്ടാക്കിയ → ദണ്‌ഡിച്ചുണ്ടാക്കിയ (ZWNJ; the image shows a separated virama).
3. p. 1921: "(they) must not maintain a bond of friendship" → "they must not maintain …". The bracket is not printed.
4. മൽസരം "opposition" (Al-Anfal part 04; മത്സരിക്കുക "oppose" in earlier tables). On p. 1921, "disbelievers who live in contention" → "who live in opposition", "those who show contention to Allah" → "show opposition to Allah" (58:22 gist), and "keep showing contention to the Din of Allah" → "keep showing opposition to the Din of Allah".
5. കൈകാര്യക്കാർ "managers" (Al-Baqarah and Al-Ma'idah tables "managers"; "manager of affairs" is settled for കൈകാര്യകർത്താവ്):
   - v. 23 verse: "(or managers of affairs)" → "(or managers)".
   - v. 23 table أَوۡلِيَآءَ: "kinsmen, managers of affairs, masters" → "kinsmen, managers, masters".
   - p. 1921: "keep them as managers of affairs" → "keep them as managers".
   - v. 23 table وَمَن يَتَوَلَّهُم: "if he gives them the managing of affairs" → "if he gives them the management" (കൈകാര്യം, kept apart from the verse's കൈകാര്യകർതൃത്വം "the managing of affairs").
6. p. 1922: the DOUBT on ലോകത്തുവെച്ച് was removed (point 14).
7. p. 1916: "What is meant by saying ‘maintain them’ is" → "What is meant by saying maintain them is". The quotation marks are not printed.
8. p. 1916: the gloss of 9:17 "(bearing witness against their own selves to disbelief)" → "(while bearing witness …)", for -ക്കൊണ്ട്, as in the verse.
9. p. 1917: "not fearing anyone except Allah (**وَلَمۡ يَخۡشَ إِلَّا ٱللَّهَ**)" → "not fearing except Allah". "anyone" is not printed (അല്ലാഹുവിനെയല്ലാതെ ഭയപ്പെടാതിരിക്കുക). The sentence that follows has മറ്റാരെയും "anyone else", and it is kept.
10. p. 1922, 33:6 gist: "than their own selves" → "than their selves" (ദേഹങ്ങളെക്കാൾ; സ്വന്തം is not printed here).

## Open doubts

None. No TNs.

## Points for the reviewer

1. **v. 19 table فِي سَبِيلِ ٱللَّهِ "അല്ലാഹുവിന്റെ നേർമാർഗത്തിൽ".** Everywhere else, including the v. 19 panel and the v. 20 table, the book has മാർഗത്തിൽ "in the way". നേർ- may be a slip. It is rendered as printed, "in the straight way of Allah". The reviewer may prefer "in the way of Allah" with a TN.
2. **p. 1922 ലോകത്തുവെച്ചുണ്ടാകാനിരിക്കുന്ന ഭവിഷ്യത്തുകൾ** is rendered as printed, "the consequences that are going to come about in the world". The draft's DOUBT suggested the author may have meant പരലോകത്തുവെച്ച് "in the next world". The printed text reads sensibly, so this is left to the reviewer.
3. **Chillu ൻ+മ.** The book prints both ന്മ and ൻമ in this part (സന്മാർഗം in «18», but സൻമാർഗത്തിൽ in «19» and «24»). Each is stored as printed, as earlier surahs do (e.g. Al-Anfal നൻമയും, Al-A'raf അടിയാൻമാർ).
4. **മൽസരം "opposition" and കൈകാര്യക്കാർ "managers".** Both follow earlier parts (corrections 4–5). Neither is yet in the glossary.

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| പരിപാലിക്കുക / പരിപാലനം / പരിപാലകൻമാർ | ya'muru / 'imarah | maintain / maintenance / maintainers |
| ശുശ്രൂഷ / ശുശ്രൂഷകൻമാർ | — | service / servants |
| ധാതുനാമം / ക്രിയാരൂപം / ധാതു | — | verbal noun / verb form / root |
| കർത്താവ്, കർമം (الفاعل والمفعول) | — | subject and object |
| പഴുത് വെച്ചു കൊടുക്കൽ | — | the leaving open of a loophole |
| മൽസരം | — | opposition (as Al-Anfal part 04) |
| കൈകാര്യക്കാർ / കൈകാര്യകർതൃത്വം / കൈകാര്യം | awliya' | managers / the managing of affairs / management |
| ശറഅ് | — | ‘Shar'’ (religious laws) |
| വിലയിടിവ് / ചിലവാകായ്മ | kasad | fall in price / not selling |
