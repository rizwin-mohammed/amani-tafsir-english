# Check: Al-Anfal part 01 (verses 1–10, Section 1, with the surah's meta.json and intro.md)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and site-source.md.

## What was compared

- **Source.** Al-Anfal has no PDF, so **no page images exist**. The authority is the site text of https://amanithafseer.com/008_001-019/, saved as `/mnt/project-files/site-text/008/008_001-019.html` and `.txt`. This part covers lines 1–147 of the `.txt` (surah heading to the end of GROUP 8:10-10). Every English sentence of `intro.md` and `commentary.md` was compared with the site Malayalam, in order. No `ml2uni.py` text layer or page image was used. There are no page markers.
- **Boundaries.** The part starts with the surah heading. It ends with "… അല്ലാഹു നമുക്കു സൽബുദ്ധിയും സത്യാന്വേഷണ ബുദ്ധിയും പ്രദാനം ചെയ്യട്ടെ. ആമീൻ." The site's "വിഭാഗം - 2" and panel 8:11 follow directly. This is the end of Section 1, and nothing in between is missing. Groups: [1] (with the PREFIX introduction, which is in `intro.md`), [2–4], [5–6], [7–8], [9–10]. The site's group 8:9 has no commentary, so its commentary (under 8:10) is set under *[Verses 9–10]*. This is right.
- **Files.** `meta.json`, `intro.md`, `part.json`, `verses.json` (10 verses), `words.json` (99 entries), `commentary.md`. Apart from the corrections below, no sentence is missing and none is added. All 5 footnotes are present (Abu Sufyan; Rauha'; Badr; Barak al-Ghimad; Bai'at al-'Aqabah). Each stands as "> **Note:**" right after the paragraph that holds its asterisk, as on the site.
- **Malayalam.** A script compared every `verses.json` `ml` with the site's TR line, and every `words.json` `ml` with the site's WBW string split at the Arabic runs. The only changes are chillu normalisation (ന്‍ ല്‍ ര്‍ ള്‍ → ൻ ൽ ർ ൾ) and collapsed double spaces. Everything matches, and no old-style chillu is left. The site's slips are kept in `ml` as printed (e.g. v. 8 table "(യഥാർത്ഥമായി പുലർത്തുവാൻ വേണ്ടിയാണു" with its bracket never closed). ZWNJ is kept where the site has it: ലക്‌ഷ്യം (v. 2 panel and table), ചെയ്‌വാൻ (vv. 7, 8), അയഥാർത്ഥീകരി(ച്ച്‌ (v. 8).
- **Word tables.** The site's run-on WBW string was split by script. A script also matched each Arabic run of the site with the `ar` of its entry, by letter skeleton. The only differences are tatweel and hamza spellings (اللَّـه, يَسْأَلُونَ, الْمَلَائِكَة), so all 99 pairings follow the site. v. 6: the site itself splits بَعْدَ "ശേഷം" from مَا تَبَيَّنَ "അതു വ്യക്തമായി (വെളിവായി) ത്തീർന്നതിന്റെ", and `data/quran-uthmani.json` 8:6 has بَعۡدَ مَا تَبَيَّنَ as two words, so the pairing is right. The glosses were checked by sense. One was fixed (correction 14).
- **Quran Arabic (byte-exact check).** A script checked every bold Arabic segment in `intro.md` and `commentary.md` against `data/quran-uthmani.json` with plain `seg in text` and no normalisation. All of these occur byte for byte: 1:1 (Bismillah), 8:1 (يَسۡـَٔلُونَكَ عَنِ ٱلۡأَنفَالِ), 3:135, 9:124, 8:4, 5:24, 28:43, 9:14 and 8:9. The 2:216 segment spans the verse's two ۖ marks, which are dropped as settled. With only the pause marks (U+06D6–U+06DC) taken out of the verse it is an exact substring, so every run between the marks is byte-exact. Every `words.json` `ar` is a byte-exact substring of its verse, and the entries are in verse order. Joined, they equal the verse apart from the dropped ۖ / ۚ. None needed re-copying.
- **References.** "Ali 'Imran 135", "Tawbah: 124, 125", "(2:216)", "Qasas: 43", "Tawbah: 14", "Su: Ali 'Imran (124, 125)", "Ali 'Imran 126", "41st verse", "42nd verse" and "12th verse" are as on the site. Each quoted verse was found at the number given.
- **Non-Quran Arabic.** It is kept as the site's bytes (checked by script): أَنفَال, نَفَال ×3 (and once in the DOUBT), نَافِلَة, غَنِيمَة, يَا حَارِثُ عَرَفْتَ فَالْزَمْ, رَوْحَاء, رُوح الْمَعَانِى. **إن شاء الله** ×2 and **الله أعلم** are bold, with no translation and no DOUBT, as settled. The site's hand-typed Quran (e.g. يَسْأَلُونَكَ, فَاذْهَبْ … قَاعِدُونَ) was used only to identify the words.
- **Honorifics.** Counted on the site text (lines 1–147): (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ) 48 → ﷺ 48. رَضِيَ اللهُ تَعَالَى عَنْهُ ×14, عَنْها ×1 and عَنْهُما ×1 (Abu Bakr and 'Umar), plus (رحمه الله) ×8 and (رحمهما الله) ×1 (Abu Dawud and Nasa'i) → (r) 25. (عليه الصلاة والسلام) ×3 → (a) 3. The English (`intro.md` + `commentary.md`) now has ﷺ 48, (r) 25, (a) 3. Before, the English had 50 ﷺ: two stood inside a DOUBT's own wording and are now taken out (correction 6).
- **Mirrored site punctuation.** These are kept, with no TN, as settled for print: "Verses 75-" in the heading line; the unclosed quotation at the end of the intro ("It was not something …"); the doubled stops "“I am indeed a true believer.”.", "(I pray.).", "(… for their sins.).", "lie fallen!”."; "(Tawbah: 124, 125))"; the unclosed brackets after "(2:216)." and "(Qasas: 43)."; the unclosed ‘Bai'at al-'Aqabah; the Ibn Kathir quotation that opens “ and never closes; the nested “ in 'Umar's hadith; "30 -40 nazhika"; the dashes around "– contemptible –". None of the doubled stops is a plain double full stop of the "..". kind, so none was removed. The site's paragraph break in the middle of point (4) ("…അഭിപ്രായത്തിനു | മുൻഗണന…") is a page-layout fault inside one sentence, so the English keeps one paragraph.
- **meta.json.** Its fields are the same as Al-A'raf's `meta.json` (surah, title, title_ml, source, status, status_note, reviewed_by, reviewed_on). The source is "Vishuddha Quran Vivaranam, via amanithafseer.com (no PDF available)", as site-source.md asks, and the status is "draft". `part.json` has "pages": "n/a", the source slug, and no `pdf` / `pdf_pages`. Right.

## Translator's points, decided

- **A. Site spelling slips.** Under the updated site-source.md, a plain slip whose meaning is certain is rendered by sense with no DOUBT. Removed (24): ഗനീമാത്തുകൾ (ghanimahs), വർദ്ധിപിക്കുന്നു (increases), അതതു (it; a doubled syllable of അതു), ചൂണ്ടിക്കാടുന്നു (points out), സമാനയം (സാമാന്യം, in outline), അറിഞ്ഞപോൽ (when he learned), വചിച്ച (വഹിച്ച, held), the stray "]" in സന്ദർശിക്കാറു]ണ്ടല്ലോ, യാതാമാർഗ്ഗം (route of travel), മതിച്ചും (മദിച്ചും, exulting; the set phrase തിന്നും കുടിച്ചും മദിച്ചും പുളച്ചും), പുറപ്പെട്ടതു പോയതു (set out and went), സാധാനങ്ങളുമായി (supplies), ആകർഷമായി (attractive), പോയേക്കുന്നതു കൊണ്ടു (as it may become), അധേനമാക്കാമെന്നു (bring under control), ഏറ്റുമുട്ടണമമെന്നു (intending to clash), മുക്കിനശിപിക്കപ്പെടുകയും (drowned and destroyed), ആലുഇംറാനില (in Ali 'Imran), സന്നിഗ്ദ (സന്ദിഗ്ദ്ധ, critical), യുക്തിന്യയാങ്ങളെ (rational arguments), ഇറക്കുകയുണ്ടായിട്ടുല്ലെന്നും (did not send down), സന്റൊഷവാർത്ത (good news), ഉദ്ധരിചിരിക്കുമല്ലോ (will have quoted), നീച്ചവുമായ (base). The English wording at each place was already the sense, so only the DOUBTs were taken out.
  Kept: (i) intro "ഈ ആയത്തു അതിന്റെ അവതരിച്ചു". A word may be missing after അതിന്റെ, so the meaning could be in question. (ii) and (iii) സിഹ്ല (commentary of vv. 5–6) and ഹിച്ല (point (4) under vv. 9–10). These are not a missing or doubled letter but a different word form. ചില "some" fits both sentences, and nothing else is evident. "some" is now translated, and both DOUBTs stay, shortened to ask for confirmation (correction 5). (iv) Sa'd ibn Mu'adh: the duplicated sentence. One copy is kept and its DOUBT is unchanged. (v) نَفَال (intro), written for نَفَل beside the transliteration നഫൽ. This is garbled Arabic, kept as the site's bytes, and keeps its DOUBT as site-source.md asks for garbled Arabic.
- **B. തിരുമേനി.** Bare തിരുമേനി is now "the noble Prophet" ×10 (intro ×1, commentary ×9; one of them is "The noble Prophet's"), as settled (Al-A'raf parts 08, 13, 14, 19). റസൂൽ (ﷺ) തിരുമേനി stays "the noble Rasul". അവിടുന്ന് / അവിടുന്നു: Al-An'am part 11's practice is lower case except at the start of a sentence. "He said:" after Sa'd's speech stands at a sentence start and is kept. "Then He stood turned towards the qiblah" is now "Then he stood …" (correction 3).
- **C. intro.md order.** Evidence: on amanithafseer.com, Al-A'raf (https://amanithafseer.com/007_001-025/) reads heading line → Bismillah → "വിഭാഗം - 1" → the introduction on the name ("ഈ സൂറത്തിലെ 46, 48 വചനങ്ങളിൽ …"). Al-An'am (/006_001-020/) is the same. Our book-based `content/en/007-al-araf/intro.md` and `006-al-anam/intro.md` put that introduction **before** the Bismillah. So the site moves the book's introduction below the Bismillah and the section heading, and the book's order is likely introduction first. `intro.md` now reads: heading, Madinah / verse-count line, the bracketed 76-verses note, the introduction (two paragraphs), Bismillah (correction 1). Books-based parts set section headings at the top of the part's commentary ("### Section – 4" in Al-An'am part 03, "### Section – 3" in Al-A'raf part 03), so "### Section – 1" now opens `commentary.md`. Al-A'raf part 01 has no Section 1 heading, but the site prints one here, so it is kept. The order is inferred from two other surahs, not seen in a printed Al-Anfal (see Points for the reviewer).
- **D. Scope 1–10.** Right: Section 1 ends at v. 10. The site starts Section 2 at v. 11.
- **E. Chillu and ZWNJ.** Confirmed (see Malayalam).
- **F. Word tables and byte-exact Quran.** Confirmed by script (see above). One gloss fixed (correction 14).
- **G. Non-Quran Arabic.** Confirmed.
- **H. Mirrored punctuation.** Confirmed (see above).
- **I. Supplied subjects.** The translator's "we do not venture" (മുതിരുന്നില്ല) and "that He did not send down angels" (ഇറക്കുകയുണ്ടായിട്ടില്ലെന്നും) are kept: both are active verbs with the subject clear from the context. Several active verbs with no printed subject had been made passive. They now have the subject the context gives (corrections 11–13), as Al-A'raf parts 10–19 did. Passives are kept where the Malayalam is passive: "it has not been explained in this verse" (വിശദീകരിക്കപ്പെട്ടിട്ടില്ല), "What has been stated in these verses" (പ്രസ്താവിക്കപ്പെട്ടിരിക്കുന്നത്), "has been recorded", "It has been reported", "were drowned and destroyed", "was prescribed". Intransitives such as "became known" (അറിവായത്) and "it will be understood" (മനസ്സിലാകും) are kept.
- **J. Renderings.**
  - വർത്തക സംഘം is "merchant caravan" and കച്ചവട സംഘം "trade caravan", each used consistently. പട്ടാള സംഘം is "army band", as in An-Nisa' part 18 and Al-Ma'idah part 16.
  - തുണി "waist-cloth" and തട്ടം "shoulder-cloth" are new. ബറക്കുൽ ഗിമാദ് "Barak al-Ghimad" is as in Al-Ma'idah part 05. നാഴിക "nazhika" is kept as the word, as in Al-An'am part 11.
  - ലക്ഷണങ്ങൾ "indications" is consistent in this part. ഭരമേൽപ്പിക്കുക is "rely upon" in the panel and table, as in Ali 'Imran, An-Nisa', Al-Ma'idah and Al-A'raf part 08. With an object ("their affairs") it is "entrust", which is kept.
  - Fir'aun and Tawrat are as in Al-A'raf.
  - ലക്ഷ്യങ്ങൾ (v. 2–4 commentary) and ചരിത്രലക്ഷ്യങ്ങൾ: the standing DOUBT ("evidence(s)" in commentary) is kept. In the tables ലക്ഷ്യം is "evidence" with no DOUBT, as settled. ലക്ഷ്യം as "aim(s)" (അവർക്കു ലക്ഷ്യമില്ല; പല ലക്ഷ്യങ്ങളും രഹസ്യങ്ങളും) needs no DOUBT.
  - ഇല്ലാതേ (the Prophet's reply in Abu Sa'id's hadith): "Not so" is kept with its DOUBT. The DOUBT is reworded to cite the precedent, Ali 'Imran part 13's "not without" with a DOUBT for ഇല്ലാതേ / ഇല്ലാതെ (correction 7). Al-An'am part 03 and Al-A'raf part 16 deal with അല്ലാതേ ("Not otherwise"), a different word.
- **K. Honorifics.** Confirmed (see above).
- **L. Footnotes.** Confirmed (see Files).
- **M. meta.json.** Confirmed.

## Corrections made (before → after)

1. `intro.md` order: heading / Madinah line / bracketed note / Bismillah / "### Section – 1" / introduction → heading / Madinah line / bracketed note / introduction / Bismillah. "### Section – 1" moved to the top of `commentary.md` (point C).
2. Bare തിരുമേനി: "the noble one" → "the noble Prophet" ×10. The places are the intro (sword given to Sa'd); v. 1 (Abu Umamah's report); the Harith hadith ×3; "was very pleased" (Sa'd ibn Mu'adh); and 'Umar's hadith ×4, of which one is "The noble one's" → "The noble Prophet's".
3. 'Umar's hadith (അവിടുന്നു, mid-sentence): "Then He stood turned towards the qiblah." → "Then he stood …".
4. The 24 slip DOUBTs listed under point A were removed. The English wording at each place was already the sense.
5. "and from the *[DOUBT … perhaps ചില, "some"; the word is not translated.]* sentences of the 42nd verse" → "and from some *[DOUBT: the site text reads "സിഹ്ല"; it is taken as ചില, "some", which fits the sentence; please confirm.]* sentences …". In point (4), the same change for ഹിച്ല: "in the [DOUBT] sentences from the tafsir" → "in some [DOUBT] sentences …".
6. Abu Sa'id DOUBT: "it is the Prophet's ﷺ saying … "that the Prophet ﷺ said"" → "the Prophet's saying … "that the Prophet said"". The honorific is the author's and is not used in a note's own wording, so the ﷺ count now equals the site's 48.
7. ഇല്ലാതേ DOUBT: "the site text reads "ഇല്ലാതേ"; taken as "Not so" (ഇല്ല, അതേ "No; rather, yes" is also possible)." → "ഇല്ലാതേ is taken as an affirming reply to the Sahabis' negative question ("not so": others too will attain them). Ali 'Imran part 13 renders ഇല്ലാതേ / ഇല്ലാതെ "not without" with a DOUBT; ഇല്ല, അതേ "No; rather, yes" is also possible. Please confirm the rendering."
8. vv. 5–6 commentary: "a fear like that of being dragged and taken towards death while seeing the cause of death before the eyes" → "… taken towards it while seeing the cause of death …". The site has അതിലേക്കു, which refers back to മരണഹേതു.
9. Sa'd ibn Mu'adh episode: "the places where those people will lie fallen!" → "… where those people lie fallen!" (വീണുകിടക്കുന്ന, present, as printed).
10. "the words of some, such as Imam Razi (r), whom they are convinced are ones who do not agree with this opinion of theirs" → "… of whom it is certain that they are ones who do not agree …". The site's ബോധ്യമുള്ള does not say that the conviction is theirs.
11. "It was also heard that the next day the trade caravan would reach Badr" → "They also heard that …" (കേട്ടു, active).
12. intro: "Because, in this ayah it has been fixed that the authority over it belongs to the Prophet ﷺ." → "Because, in this ayah Allah has fixed …" (നിശ്ചയിച്ചിരിക്കുന്നു, active).
13. Supplied subjects for active verbs (point I):
    - "It was stated in the previous verse, was it not" → "He stated in the previous verse, did He not" (പ്രസ്താവിച്ചല്ലോ).
    - "That is what is described in these verses." → "That is what He describes in these verses." (വിവരിക്കുന്നത്).
    - "What was said in the 4th verse" → "What He said in the 4th verse" (പറഞ്ഞതും).
    - "That is, what was said, that" → "That is, what He said, that" (പറഞ്ഞത്).
    - "That is why both of them have been specially mentioned." → "That is why He has specially mentioned both of them." (എടുത്തുപറഞ്ഞിരിക്കുന്നത്).
    - "In what was said as spending wealth" → "In what He said as spending wealth" (പറഞ്ഞതിൽ).
    - "… have been stated before, have they not." → "… we have stated before, have we not." (പ്രസ്താവിച്ചുവല്ലോ, the author).
    - "(This has been described in Surat Quraish.)" → "(We have described this in Surat Quraish.)" (വിവരിച്ചിട്ടുണ്ട്).
    - "What was seen above" → "What we saw above" (കണ്ടത്).
    - "if everything is described in detail" → "if we describe everything in detail" (വിവരിക്കുന്ന പക്ഷം).
    - "as was indicated above" → "as we indicated above" (സൂചിപ്പിച്ചതുപോലെ).
    - "Here it has been said a thousand angels." → "Here He has said a thousand angels." (പറഞ്ഞിരിക്കുന്നത്).
    - "what was said in Su: Ali 'Imran (124, 125)" → "what He said in …" (പറഞ്ഞതു).
    - "the intent of what was said here as a thousand" → "… of what He said here …" (പറഞ്ഞതിന്റെ).
    - "just as it has been stated here what the need is" → "just as He has stated here what the need is" (പ്രസ്താവിച്ചതുപോലെ; Allah is named later in the same sentence).
14. `words.json` v. 10 ٱللَّهِ (അല്ലാഹുവിന്റെ): "Allah" → "of Allah", as the earlier tables.

## Open DOUBTs and TNs

Nine DOUBTs, no TNs:
- intro: نَفَال for نَفَل (garbled Arabic, kept as the site's bytes).
- intro: "ഈ ആയത്തു അതിന്റെ അവതരിച്ചു". A word seems missing; it is rendered without the stray word.
- vv. 2–4: ലക്ഷ്യങ്ങൾ "evidences" (standing DOUBT).
- vv. 2–4: Abu Sa'id's report, which names no speaker for the saying.
- vv. 2–4: ഇല്ലാതേ "Not so".
- vv. 5–6: Sa'd ibn Mu'adh. The site repeats a sentence, and one copy is left out.
- vv. 5–6: ചരിത്രലക്ഷ്യങ്ങൾ "historical evidences" (standing DOUBT).
- vv. 5–6: സിഹ്ല taken as ചില "some".
- vv. 9–10: ഹിച്ല taken as ചില "some".

## New terms

- തുണി "waist-cloth"; തട്ടം "shoulder-cloth" ('Umar's hadith).
- വർത്തക സംഘം "merchant caravan"; കച്ചവട സംഘം "trade caravan".
- സൈന്യസന്നാഹം "army preparation"; പട്ടാള വ്യൂഹം "army formation".
- ന്യായവാദങ്ങൾ "arguments"; യുക്തിന്യായങ്ങൾ "rational arguments"; ചിത്രീകരണം "portrayal"; വക്ര താൽപര്യക്കാർ "people with crooked motives"; സ്ഥാപിത താൽപര്യക്കാർ "people with vested interests".

## Points for the reviewer

- This surah has no PDF. The site text is the authority, and no page image was seen. Every site slip rendered by sense is listed under point A.
- intro.md order (point C) follows the book's practice as inferred from Al-A'raf and Al-An'am, where the site moves the introduction below the Bismillah. If the printed Al-Anfal is ever found, please confirm.
- Bare തിരുമേനി is "the noble Prophet" here, as settled. The glossary still has no entry for it (Al-A'raf part 13 asked for one).
- ഇല്ലാതേ and the ലക്ഷ്യം DOUBTs are the same open questions as in earlier surahs.
