# Check: Yunus part 03 (verses 41–60, Sections 5 and 6)

Checked on 2026-12-29 by an independent checker session. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and site-source.md, with Yunus parts 01–02, the Al-Anfal parts and the recent At-Tawbah checks for settled renderings.

## What was compared

- **Source.** Yunus has no PDF, so **no page images exist**. The site text is the authority: https://amanithafseer.com/10_041-060/, saved as `/mnt/project-files/site-text/010/10_041-060.html` and `.txt`. I fetched the page again on 2026-12-29, and the HTML is byte-identical to the saved copy. I compared every English sentence of `commentary.md` with the site Malayalam, in order, and every `verses.json` and `words.json` `en` with its Malayalam. No page image or `ml2uni.py` text layer was used. There are no page markers.
- **Boundaries.** The post opens with "വിഭാഗം - 5" and verse 41. Its commentary starts "മേല്‍കണ്ടതുപോലെ, ആ സത്യനിഷേധികളുടെ നിഷേധത്തിനും അവിശ്വാസത്തിനും നീതീകരണമൊന്നുമില്ല." and the post ends "… ഈ തത്വം ഉള്‍കൊള്ളുന്ന ഹദീഥുകള്‍വേറെയും കാണാം." Part 02 ends at the end of the /10_021-040/ post, and the next post (/10_061-082/) starts with "വിഭാഗം - 7" and verse 61, so nothing is missing between the parts. The eight groups are [41–44], [45], [46–47], [48–52], [53] (Section 5) and [54], [55–58], [59–60] (Section 6). "### Section – 5" opens `commentary.md`, and "### Section – 6" stands before verse 54, where the site prints "വിഭാഗം - 6". The post has no footnotes.
- **Malayalam (by script).** `ck-010-p03/scripts/cmp.py` in the scratch folder (part 02's script, pointed at this part) compared every `verses.json` `ml` with the site's TR line, and every `words.json` `ml` with the site's WBW string split at the Arabic runs. After chillu normalisation, ൻറ written ന്റ and collapsed spaces, all 20 verses and all 193 table entries match. The number of entries per verse equals the site's pairs, except for v. 50: the site's v. 50 table starts with the stray fragment "കുകയുമില്ല, മുന്നോട്ടുമാകയില്ല" before its first Arabic run. It is the end of v. 49's last gloss ("അവര്‍ മുന്തിപ്പോ**കുകയുമില്ല, മുന്നോട്ടുമാകയില്ല**"), repeated. It is given once, in v. 49, with the translator's DOUBT, which states this correctly (point 7).
- **Word tables.** `skel.py` matched each Arabic run of the site with the `ar` of its entry by letter skeleton. The only differences are data-file spellings (بَرِيٓـُٔونَ, شَيۡـٔٗا, أَرَءَيۡتُمۡ, أَتَىٰكُمۡ, وَيَسۡتَنۢبِـُٔونَكَ, يُحۡيِۦ and the like), apart from v. 53: the site gives إِي "ഓ, അതെ, ഉവ്വ്‌" and وَرَبِّي "എന്റെ റബ്ബ്‌ തന്നെ സത്യം" as two entries, but the draft had an empty `ar` for the first and إِي وَرَبِّيٓ for the second. They are now split as the site has them (correction 3). I checked all 193 glosses by sense against their Malayalam.
- **Quran Arabic (byte-exact check).** `quran.py` checked every bold Arabic segment in `commentary.md` against `data/quran-uthmani.json` with plain `seg in text`, no normalisation. All 7 occur byte for byte: وَمَا كُنَّا مُعَذِّبِينَ حَتَّىٰ نَبۡعَثَ رَسُولٗا (17:15), وَرَبِّيٓ (10:53), بَلَىٰ وَرَبِّي لَتَأۡتِيَنَّكُمۡ (34:3), قُلۡ بَلَىٰ وَرَبِّي لَتُبۡعَثُنَّ (64:7), يَٰحَسۡرَتَىٰ عَلَىٰ مَا فَرَّطتُ (39:56), رَبَّنَا غَلَبَتۡ عَلَيۡنَا شِقۡوَتُنَا (23:106) and 17:82 in full (the site's ۙ pause mark dropped). Every `words.json` `ar` is a byte-exact substring of its verse, the entries are in verse order, and joined they equal each verse apart from the dropped pause marks and the ۞ of v. 53, as settled. Before correction 3, v. 53 did not join (the empty entry gave a double space). Where the site's hand-typed Arabic differs only in spelling or vowels (رَسُولا, بلَى, بَلى, على, وَرَبِّي without the maddah), the bold text is the data-file form with no TN.
- **References.** Checked in the data file: 17:15, 17:82, 34:3, 64:7, 39:56, 23:106 (the words quoted), and 5:103 / 5:106 (below). Ta-Ha:103, Rum:55, Ahqaf:35, Nazi'at:46, An'am: 136, 138, 139 and "the end of Surat al-Mu'minun" are as on the site. "Surat" renders സൂറത്ത്‌ / സൂറത്തുൽ and "Su:" സൂഃ.
- **Honorifics.** Counted on the site text: (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ) 7 → ﷺ 7 (vv. 41–44 ×1, vv. 46–47 ×3, v. 53 ×2, the hadith in vv. 59–60 ×1). (റ) 1 (Abu al-Ahwas) → (r) 1. (അ) 1, which is the hadith source key, not an honorific (point 4), so (a) 0. Bare തിരുമേനി ×2 in the hadith: "the noble Prophet" with no ﷺ (point 1). Bare നബി ×1 (vv. 48–52, point 5); on 29 Dec ﷺ was added there (see "Honorifics added"). "(നബിയേ)" in the v. 53 panel is "(O Prophet)". The English now has ﷺ 8, (r) 1, (a) 0.
- **part.json.** "pages": "n/a", the source slug, no `pdf` / `pdf_pages`. Status set to "checked", checked_on 2026-12-29.

## Points from the brief, decided

1. **Bare തിരുമേനി.** The hadith had "The noble one asked" and "Then the noble one said". The settled rendering is "the noble Prophet" (At-Tawbah 16, Yunus 02), with no ﷺ where the site prints none. Both fixed (corrections 13, 14).
2. **ഇല്ലാതെ / ഇല്ലാതേ for بَلَىٰ.** settled-practice.md has no entry for this word. Al-Anfal parts 01 and 02 render ഇല്ലാതേ / ഇല്ലാതെ "Not so", each with a DOUBT, and Al-Anfal 02 notes that it is "the same open question as in earlier surahs". Al-Baqarah 13, 16, 45 and Ali 'Imran 13 render ഇല്ലാതെ in بَلَىٰ "not without", also with a DOUBT. So no settled rendering covers it without a DOUBT. Both places (34:3 and 64:7) are now "Not so!", as the Al-Anfal parts. The one DOUBT is kept at the first place and reworded to cite both precedents (corrections 6, 7).
3. **ഉണർത്തുക.** At-Tawbah 16 changed ഉണർത്താറുള്ളത്‌ "wont to awaken" to "wont to remind of", as earlier parts render ഉണർത്തുക "remind" or "alert". "remind" is the rendering that check chose. "Thus Allah is alerting the Prophet ﷺ" → "reminding" (correction 2).
4. **(അ) after the Abu al-Ahwas hadith.** "(A)" is right. On the site it stands alone after the closing quotation mark ("… കാണപ്പെടട്ടെ.’ (അ)."), where a source key stands, and not after a name, where the honorific stands. Al-Baqarah 37 and Al-Anfal 02 render the source key (അ) "(A)" (Ahmad). Kept.
5. **No ﷺ at «അല്ലാഹു നബിക്കു പഠിപ്പിക്കുകയാണ്‌».** The HTML has "നബിക്കു" with no gap or space, so nothing shows a dropped honorific. As in Yunus 01, no ﷺ is added, and no DOUBT is given. Superseded on 29 Dec: ﷺ added (see "Honorifics added").
6. **Script comparison.** Done (see above): 20 of 20 verse `ml`, 193 of 193 table `ml`, all 193 `ar` and all 7 bold segments byte-exact, the tables join to their verses (after correction 3).
7. **v. 49/50 stray fragment.** Confirmed (see above). DOUBT kept.
8. **وَرَبِّيٓ bold.** The site's وَرَبِّي lacks only the maddah of 10:53's word. A hand-typed verse word takes the data-file form, bold, with no TN (settled). Kept.
9. **TNs.**
   - 39:56 and 23:106: removed (corrections 9, 10). The quoted words are the verse's own words, byte-exact, with the rest of the verse left out after the dots. At-Tawbah 04 and 16 settled that this needs no TN, and Yunus 02 applied it. That the Malayalam also renders the rest of the verse is the case of Al-A'raf 19 (41:26): there the English follows the Malayalam with no TN. It is listed for the reviewer below.
   - Su: Ma'idah 106: the draft's TN was factually right (in the data file, 5:106 is the testimony at a bequest, and بَحِيرَةٖ, سَآئِبَةٖ are in 5:103), but it did not say what the 106 is. The author numbers Al-Ma'idah three ahead in its later verses. Al-An'am 12 has this same reference with the TN "the book's verse 106 of Al-Ma'idah is verse 103 in this site's numbering". The TN now has the settled wording, with "the author's", as Al-Anfal 05 uses for a surah with no book page: "[TN: the author's 5:106 is 5:103 in this site's numbering.]" (correction 11).
10. **Renderings.**
    - Oaths. At-Tawbah 15 settled ...നെത്തന്നെ സത്യം / ... തന്നെ സത്യം "By Allah Himself!" and ...നെത്തന്നെയാണ! "By Allah indeed!". So: എന്റെ റബ്ബിനെത്തന്നെ സത്യം! (×2 in v. 53's commentary) "By my Rabb indeed, I swear!" → "By my Rabb Himself!" (corrections 4, 5), and the v. 53 table's എന്റെ റബ്ബ്‌ തന്നെ സത്യം "by my Rabb indeed, I swear" → "by my Rabb Himself" (correction 3). Kept: എന്റെ റബ്ബ്‌ തന്നെയാണ! (34:3) and എന്റെ റബ്ബിനെത്തന്നെയാണ! (64:7) "By my Rabb indeed!". Also kept: the v. 53 panel's എന്റെ റബ്ബ്‌ തന്നെയാണ (സത്യം)! "By my Rabb indeed (I swear)!", as Al-An'am 02 v. 23 "By Allah indeed, our Rabb (I swear)!".
    - ഓ! "Oh!" (v. 53 panel and commentary) and the table's "oh, yes, yes indeed". Kept.
    - അല്ലാ (അറിയുക) for أَلَآ: Al-An'am 03 and 05, Al-A'raf 06 and At-Tawbah 07 have "nay (know)" / "Nay (know well)". Only Al-Baqarah 02 has "Ala". v. 55 "Ala! (-Know:)" ×2 → "Nay! (-Know:)", and the table's "ala, is it not so (know)" and "ala (know)" → "nay, …" (corrections 17, 19).
    - നാഴിക "nazhika" (v. 45 and v. 49 panels, v. 45 and v. 49 tables, vv. 45 commentary): kept as the word, as Al-Baqarah 20, Ali 'Imran 13, Al-Anfal 01 and 04. Al-A'raf 04 has "an hour's time" in a panel. One rendering may be wanted (reviewer point).
    - അല്ലാഹുവിന്റെ പേരിൽ (വ്യാജം) കെട്ടിച്ചമക്കുക: the earlier parts render പേരിൽ here "in the name of Allah" (Ali 'Imran 08 and 10, Al-Ma'idah 17, Al-An'am 08 and 13, Al-A'raf 03, 04, 08, 09, 16), and അല്ലാഹുവിന്റെ മേൽ "against Allah" in panels and "upon Allah" in tables. Changed: v. 59 and v. 60 panels and the v. 59 table "against Allah" → "in the name of Allah"; the vv. 59–60 commentary "those who fabricated a lie against Allah" (പേരിൽ) → "in the name of Allah", and "a lie that you have made up upon Allah" (മേൽ) → "against Allah" (corrections 12, 15, 16, 18). The v. 60 table "upon Allah" (മേൽ) is kept. Yunus 01 v. 17 has "against Allah" for പേരിൽ (reviewer point).
    - "towards men" (v. 60, മനുഷ്യരുടെ പേരിൽ ദയവ്‌): kept. At-Tawbah 15 renders this പേരിൽ "towards". The table's "upon mankind" (മനുഷ്യരുടെ മേൽ) is kept.
    - "against them" / "against the deniers" for അവരുടെ മേൽ / നിഷേധികളുടെ മേൽ നടപടി (vv. 46–47): kept.
11. **Supplied subjects; passives; reported speech.**
    - Supplied subjects. Each stands for an active verb with no printed subject, and the subject is clear from the context. vv. 46–47: "He keeps warning" (താക്കീതു ചെയ്‌തു വരുന്ന; the panel has നാം) and "He is not wont to take punitive action" (എടുക്കാറില്ല). vv. 48–52: "what they will receive" (ലഭിക്കുക). v. 53: "He commands" (കൽപിക്കുന്ന), "He commanded" ×2 (കൽപിച്ചതാകുന്നു / -തുമാകുന്നു) and "He has refuted" (ഖണ്ഡിച്ചിരിക്കുന്നത്‌). "it is the custom afterwards to take action" (vv. 46–47) has no subject in the English, as printed.
    - Passives stay: "is gathered together", "will be said" (പറയപ്പെടുക), "will be brought to life", "will be questioned", "has been explained before" (വിശദീകരിക്കപ്പെട്ടിട്ടുണ്ട്‌), "be seen on you" (കാണപ്പെടട്ടെ).
    - Reported speech, vv. 41–44. The site has direct speech closed by എന്ന്‌: "നിങ്ങൾ കണ്ടതുപോലെ നിങ്ങൾ പ്രവർത്തിച്ചുകൊള്ളുക, നിങ്ങളുടെ ഉത്തരവാദിത്വം എനിക്കോ, എന്റെ ഉത്തരവാദിത്വം നിങ്ങൾക്കോ ഇല്ല എന്ന്‌ പറഞ്ഞു". The draft made it indirect ("saying that you may go on doing as you see fit, and that …") but kept the speaker's "me", and it turned the imperative into "you may". It is now direct, with the imperative (correction 1).
12. **Site slips rendered by sense (no DOUBT; the meaning is certain).**
    - ഉണ്ടാക്കാതിരിക്കുവനോ (vv. 48–52 (1); ഉണ്ടാക്കാതിരിക്കുവാനോ, "or not to bring it about")
    - പുനരുത്ഥാന വരെയുമുള്ള (v. 45; പുനരുത്ഥാനം വരെ, "up to the resurrection")
    - മനുഷ്യർക്ക ഉപജീവനത്തിനായി (vv. 59–60; മനുഷ്യർക്ക്‌, "for … of men")
    - മാർഗദർശവും (v. 57 table; മാർഗദർശനവും, "and guidance")

    These are not slips, so they are not listed: എന്റെ റബ്ബ്‌ തന്നെയാണ! (34:3), which is the oath form, as "അല്ലാഹു തന്നെയാണ!" in Al-Anfal 05; the words run together without a space (സത്യവിശ്വാസികൾക്ക്‌രക്ഷയും, മഹ്‌ശർമഹാസമ്മേളനത്തിൽഎല്ലാവരും, ഹദീഥുകൾവേറെയും and the like).

    **Mirrored site punctuation (no TN).** "-in the period up to death, and from death up to the resurrection-" (v. 45); "– on the ground that they are deniers-, moreover" (vv. 46–47); "thus:-" (vv. 48–52); the bracket before "Gist:" of 17:82 never closed, and the run-on "… by way of it therefore it is in it …" with no stop (vv. 55–58); "Worldly gains- … may be-" (vv. 55–58); "Camel, slave, horse, sheep, all these indeed I have." with the quotation never closed (vv. 59–60); "Su: Ma'idah 106 An'am: 136, …" with no comma. In the panels: v. 49 "for my 'own self" (the site's എന്റെ 'സ്വന്തത്തിന്‌); v. 50 the quotation never closed; v. 58 "- for that very reason-" and the quotation never closed. The site's opening backtick is rendered ‘ in the commentary, as in parts 01–02.
13. **New terms.** Checked against the glossary and the earlier parts. Kept, as before: രക്ഷാശിക്ഷകൾ "protection and punishments" (At-Tawbah 09); ആടുമാടൊട്ടകങ്ങൾ "sheep, cattle and camels" (Al-An'am 13); അന്ധവിശ്വാസം "superstition"; വ്യാഖ്യാനക്കുറിപ്പ്‌ "explanatory note"; സദുപദേശം "good counsel"; അവധി "term"; മഹ്‌ശർ "the Mahshar"; തെണ്ടം "ransom" with the standing DOUBT. New: ആധുനികാശയക്കാർ "people of modern ideas"; ശിക്ഷാവകുപ്പുകൾ "divisions of punishment"; ദയാദാക്ഷിണ്യം "kindness and compassion"; മനോരോഗങ്ങൾ "diseases of the mind"; the name Abu al-Ahwas (അബുൽ അഹ്‌വസ്വ്‌).
14. **Honorifics.** Confirmed: ﷺ 7, (r) 1, (a) 0, bare തിരുമേനി 2, the source key (A) 1. Now ﷺ 8 after the 29 Dec addition.

## Other points checked

- **v. 45 panel "(their time before)".** The site's bracket has only (മുമ്പ്‌). "their time" renders the verb കഴിഞ്ഞു കൂടി, as the v. 45 table "(spent their time)" does, so it now stands outside the bracket (correction 20).
- **v. 45 commentary "(time)".** "they had not spent (time) except a short while" had an unprinted bracket. The site has "അൽപസമയമല്ലാതെ കഴിഞ്ഞു കൂടിയിട്ടില്ലെന്ന്‌", so it is now "they had spent no more than a short while" (correction 8).
- **v. 53 panel "എന്ന്‌!".** The site's "യഥാർത്ഥമാണോ അത്‌? എന്ന്‌!" had become "Is that real?!", which left out എന്ന്‌. It is now "Is that real? thus!", with "thus" for എന്ന്‌ as in vv. 48–52 ("… say thus in mockery", എന്നിങ്ങനെ) (correction 21).
- **v. 48 panel "(its being fulfilled)".** Renders the printed bracket (നിറവേറൽ). Kept.

## Corrections made (before → after)

1. vv. 41–44: "saying that you may go on doing as you see fit, and that neither is the responsibility for you on me, nor the responsibility for me on you." → "saying: Go on doing as you see fit, neither is the responsibility for you on me, nor the responsibility for me on you."
2. vv. 41–44: "Thus Allah is alerting the Prophet ﷺ." → "Thus Allah is reminding the Prophet ﷺ."
3. `words.json` v. 53: entry `ar` "" ("ഓ, അതെ, ഉവ്വ്‌") → إِي; entry إِي وَرَبِّيٓ ("എന്റെ റബ്ബ്‌ തന്നെ സത്യം") → وَرَبِّيٓ, with "by my Rabb indeed, I swear" → "by my Rabb Himself".
4. v. 53: "‘Oh! There is no need to doubt! By my Rabb indeed, I swear!" → "… By my Rabb Himself!"
5. v. 53: "**وَرَبِّيٓ** (By my Rabb indeed, I swear!)" → "(By my Rabb Himself!)".
6. v. 53 (34:3): "(Not without! *[DOUBT: ഇല്ലാതെ (here) and ഇല്ലാതേ … are literally "without"; as in Al-Baqarah parts 13, 16 and 45 and Ali 'Imran part 13 (بَلَىٰ), "not" is added … It may mean "on the contrary". Please confirm the rendering.]*" → "(Not so! *[DOUBT: ഇല്ലാതെ (here) and ഇല്ലാതേ (in the rendering of 64:7 below) render بَلَىٰ as an affirming reply to a denial; "Not so" follows Al-Anfal parts 01 and 02. Al-Baqarah parts 13, 16 and 45 and Ali 'Imran part 13 render it "not without". Please confirm the rendering.]*"
7. v. 53 (64:7): "(Say; Not without!" → "(Say; Not so!"
8. v. 45: "that they had not spent (time) except a short while" → "that they had spent no more than a short while".
9. v. 54: TN after 39:56 removed ("the site's Arabic stops at مَا فَرَّطتُ; the Malayalam translation that follows also renders the rest of 39:56 …").
10. v. 54: TN after 23:106 removed ("the site's Arabic stops at شِقۡوَتُنَا; …").
11. vv. 59–60: "*[TN: in this site's numbering, 5:106 is on testimony at the time of a bequest; the verse that names بَحِيرَةٖ and سَآئِبَةٖ is 5:103.]*" → "*[TN: the author's 5:106 is 5:103 in this site's numbering.]*"
12. vv. 59–60: "it is only a lie that you have made up upon Allah" → "… against Allah".
13. vv. 59–60 hadith: "The noble one asked:" → "The noble Prophet asked:".
14. vv. 59–60 hadith: "Then the noble one said:" → "Then the noble Prophet said:".
15. vv. 59–60: "those who fabricated a lie against Allah are to face" → "those who fabricated a lie in the name of Allah …".
16. `verses.json` v. 59: "is it that you are fabricating against Allah?" → "… in the name of Allah?"
17. `verses.json` v. 55: "Ala! (-Know:)" ×2 → "Nay! (-Know:)".
18. `verses.json` v. 60: "those who fabricate a lie against Allah" → "… in the name of Allah"; `words.json` v. 59 أَمۡ عَلَى ٱللَّهِ ("അതല്ല അല്ലാഹുവിന്റെ പേരിൽ നിങ്ങൾ"): "or else, against Allah, you" → "or else, in the name of Allah, you".
19. `words.json` v. 55 أَلَآ ×2: "ala, is it not so (know)" → "nay, is it not so (know)"; "ala (know)" → "nay (know)".
20. `verses.json` v. 45: "as though they had not spent (their time before) except" → "as though they had not spent their time (before) except".
21. `verses.json` v. 53: "they inquire news from you: Is that real?! Say:" → "… Is that real? thus! Say:".

## Open DOUBTs and TNs

Four DOUBTs and one TN:
- DOUBT 1, v. 53 (34:3 and 64:7): ഇല്ലാതെ / ഇല്ലാതേ for بَلَىٰ, "Not so" (reworded).
- DOUBT 2, `verses.json` v. 54: തെണ്ടം "ransom" (standing).
- DOUBT 3, `words.json` v. 49: the site's v. 50 table begins with a repeat of the end of this gloss, which is given once.
- DOUBT 4, `words.json` v. 54: തെണ്ടം "ransom" (standing).
- TN, vv. 59–60: the author's 5:106 is 5:103 (verified in the data file).

## Points for the reviewer

- This surah has no PDF. The site text is the authority, and no page image was seen.
- **39:56 and 23:106 (v. 54).** The site quotes each verse only up to مَا فَرَّطتُ and شِقۡوَتُنَا, but the author's Malayalam also renders the rest of the verse ("I turned out to be one who mocks!", "We became people who went astray!"). The English follows the Malayalam, with no TN, as Al-A'raf 19 did for 41:26.
- **ഇല്ലാതെ "Not so".** Now as Al-Anfal 01–02. Al-Baqarah 13 and 16 use "not so" for അങ്ങനെയല്ല in the same tables, next to ഇല്ലാതെ "not without", so a single rendering for ഇല്ലാതെ in بَلَىٰ may be wanted across the surahs.
- **പേരിൽ "in the name of Allah".** Now as the earlier surahs. Yunus 01 v. 17 (panel and table) has "against Allah" for അല്ലാഹുവിന്റെ പേരിൽ, which this check did not change.
- **നാഴിക.** Kept as "nazhika", as most earlier parts; Al-A'raf 04 has "an hour's time" in its panel.
- **v. 53 "Is that real? thus!"** "thus" renders the site's എന്ന്‌!. It could also be dropped as implied by "they inquire".

## Honorifics added (Rizwin, 29 Dec)

Rizwin decided: where the site leaves out the honorific after നബി in the commentary, ﷺ is added for the Prophet Muhammad and (a) for other prophets. Nothing else was changed. Not touched: "(നബിയേ)" in the v. 53 panel, and the two bare തിരുമേനി in the hadith of vv. 59–60 (no നബി before them; "നബി തിരുമേനി" there already has the formula).

1. vv. 48–52: "Allah is teaching the Prophet how to reply" (അല്ലാഹു നബിക്കു പഠിപ്പിക്കുകയാണ്‌): ﷺ added (point 5 superseded).

Counts now: ﷺ 8, (r) 1, (a) 0.
- Bare തിരുമേനി (meaning Muhammad, in the hadith): "the noble Prophet" → "the noble Prophet ﷺ" (2×), applying the same 29 Dec rule.
