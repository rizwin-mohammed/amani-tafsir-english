# Check: Yunus part 02 (verses 21–40; Section 3: groups 21, 22–23, 24, 25, 26–27, 28–30; Section 4: groups 31–33, 34–35, 36, 37–38, 39–40)

Checked on 2026-12-29 by an independent checker session. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and site-source.md, with Yunus part 01 and Al-Anfal parts 01–05 (the site-sourced parts) and At-Tawbah parts 15–16 as precedents.

## What was compared

- **Source.** Yunus has no PDF, so **no page images exist**. The site text is the authority: https://amanithafseer.com/10_021-040/, saved as `/mnt/project-files/site-text/010/10_021-040.html` and `.txt`. I fetched the page again on 2026-12-29, and the HTML is byte-identical to the saved copy. I compared every English sentence of `commentary.md` with the site Malayalam, in order, and every `verses.json` and `words.json` `en` with its Malayalam. No page image or `ml2uni.py` text layer was used. There are no page markers.
- **Boundaries.** The post opens with "വിഭാഗം - 3" and verse 21. Its commentary starts "മനുഷ്യരില്‍ പൊതുവെ കാണുന്ന മറ്റൊരു ദുഃസ്വഭാവമാണ്‌ ഈ വചനം ചൂണ്ടിക്കാട്ടുന്നത്‌." The post ends "… എന്നൊക്കെയാണ്‌ ഈ വചനങ്ങളില്‍ പ്രസ്‌താവിച്ചതിന്‍റെ താല്‍പര്യം." Part 01 ends at the end of the /10_001-020/ post (end of Section 2), and the next post starts at verse 41, so nothing is missing between the parts. The groups are as listed in the title. "### Section – 3" opens `commentary.md`, and "### Section – 4" stands before verses 31–33, where the site prints "വിഭാഗം - 4". Both footnotes are present: "(\*) ഈ തിരുദര്‍ശനത്തെപ്പറ്റി സൂഃ ക്വിയാമഃ 22-25 …" after the closing paragraph of vv. 26–27, and the Arabic line "(\*) يعنى ان ايمان …" after the closing paragraph of v. 36. Each stands as "> **Note:**" where the site places it.
- **Malayalam (by script).** `ck-010-p02/scripts/cmp.py` in the scratch folder (part 01's script, with ൻറ → ന്റ added to its normalisation) compared every `verses.json` `ml` with the site's TR line, and every `words.json` `ml` with the site's WBW string split at the Arabic runs. After chillu normalisation (ന്‍ ല്‍ ര്‍ ള്‍ ണ്‍ → ൻ ൽ ർ ൾ ൺ), ൻറ written ന്റ (the site's old encoding, as Al-Anfal 03 and Yunus 01) and collapsed spaces, all 20 verses and all 300 table entries match. The number of entries per verse equals the site's pairs, except for v. 28: the site has 23 pairs there, and the last 8 are v. 29's entries, which the site's v. 29 table gives again (see DOUBT 8). The site's own forms stay in `ml` as printed (e.g. v. 21 table ദുതൻമാർ, v. 28 and v. 29 എനി, v. 32 തിരിക്കപ്പടുന്നത്‌.?!, v. 38 table "ഒരു സൂറത്തും, അദ്ധ്യായം കൊണ്ട്‌"). ZWNJ and ളള are kept as the site has them.
- **Word tables.** `skel.py` matched each Arabic run of the site with the `ar` of its entry by letter skeleton. The only differences are data-file spellings (ٱلۡحَيَوٰةِ, أَنجَىٰهُمۡ, يَـٰٓأَيُّهَا, سَيِّئَةِۭ, تَبۡلُواْ, يَبۡدَؤُاْ, شَيۡـًٔا, عَلِيمُۢ, ٱفۡتَرَىٰهُ and the like), apart from two places, each now with a DOUBT that says what the site shows:
  - v. 23: the site's Arabic run is only مَرْجِعُكُمْ, but its gloss "പിന്നെ നമ്മിലേക്കാണ്‌ നിങ്ങളുടെ മടക്കം, മടങ്ങി വരവ്‌" covers ثُمَّ إِلَيۡنَا مَرۡجِعُكُمۡ, and no other entry has ثُمَّ إِلَيۡنَا. The three words stand together in one entry, as the translator set them (DOUBT 7, added).
  - v. 28 / v. 29: the site's v. 28 table runs on with فَكَفَىٰ … لَغَافِلِينَ, the 8 entries of v. 29, and its v. 29 table gives them again. The two copies differ only in spelling (സാക്ഷിയായിട്ട്‌ / സാക്ഷിയായിട്ടു, ഇടക്ക്‌ / ഇടക്കു). They are given once, in v. 29, with the v. 29 table's wording. The translator had dropped the copy without a DOUBT. site-source.md asks for a DOUBT that says the site repeats a duplicated passage, and Yunus part 01 added one for its duplicate كَذَٰلِكَ, so a DOUBT is added here too (DOUBT 8).
  The يَـٰٓأَيُّهَا ٱلنَّاسُ entry of v. 23 pairs with the site's يَا أَيُّهَا النَّاسُ "ഹേ, മനുഷ്യരേ". I checked all 300 glosses by sense against their Malayalam. Two were corrected (corrections 1 and 2).
- **Quran Arabic (byte-exact check).** `quran.py` checked every bold Arabic segment in `commentary.md` against `data/quran-uthmani.json` with plain `seg in text`, no normalisation. All 13 occur byte for byte: يَـٰٓأَيُّهَا ٱلنَّاسُ إِنَّمَا بَغۡيُكُمۡ عَلَىٰٓ أَنفُسِكُم and يَـٰٓأَيُّهَا ٱلنَّاسُ (10:23), 35:43, 48:10, 83:26 (from وَفِي), ٱلۡحُسۡنَىٰ, وَزِيَادَةٞ and لِّلَّذِينَ أَحۡسَنُواْ ٱلۡحُسۡنَىٰ وَزِيَادَةٞ (10:26), فَسَيَقُولُونَ ٱللَّهُ (10:31), فَأَنَّىٰ تُؤۡفَكُونَ (10:34), فَمَا لَكُمۡ كَيۡفَ تَحۡكُمُونَ (10:35), إِنَّ ٱلظَّنَّ لَا يُغۡنِي مِنَ ٱلۡحَقِّ شَيۡـًٔا (10:36) and 4:82 (from وَلَوۡ). Every `words.json` `ar` is a byte-exact substring of its verse, the entries are in verse order, and joined they equal each verse apart from the dropped pause marks and the ۞ of v. 26, as settled. None needed re-copying. Where the site's hand-typed Arabic differs only in spelling, vowels or spacing (الَّله, لَايُغْنِيمِنَ الحقِّ شَيْأ, ذَلِكَ), the bold text is the data-file form with no TN, as in Yunus 01 and Al-Anfal 03–04. Abridged quotations in the verse's own words (35:43, 48:10, 4:82, 10:23 in the hadith) have no TN, as At-Tawbah 04 and 16 settled.
- **Non-Quran Arabic.** A script confirmed that every plain Arabic run in the commentary outside the notes is the site's bytes: دعاء, المكر والنكث والبغى, دَارُ السلام, شُرَكَاء, ھدا ية, the footnote line, and "النسآء ٨٢" (kept in Arabic script, as Yunus 01 kept "الاسراء : 11"). The TN and DOUBTs quote the site's bytes where they say "the site reads".
- **Bold or plain (translator's point 3).** Confirmed. ٱلۡحُسۡنَىٰ and وَزِيَادَةٞ are the verse's words, printed unvowelled (الحسنى, وزيادة). A verse word printed unvowelled takes the bold data-file form (Al-An'am 06, تبسل → **تُبۡسَلَ**). وزيادة keeps the و of the verse, so it is not a lemma form. دَارُ السلام has the nominative دَارُ where 10:25 has دَارِ ٱلسَّلَٰمِ, so it is not the verse's form and stays plain. شُرَكَاء is a lemma without the verse's suffix and case ending (شُرَكَآؤُكُمۡ, شُرَكَآؤُهُم), as part 01's حَمِيم, so it stays plain.
- **Dots before Arabic (translator's point 4).** The HTML has "&#8230;.يَا أَيُّهَا النَّاسُ", with the dots before the Arabic in byte order. No image exists to place them by word boxes (the At-Tawbah 15–16 method), so the English keeps the site order "….**يَـٰٓأَيُّهَا ٱلنَّاسُ**", as Yunus 01 (v. 3) and Al-Anfal 01 did. The Alusi quotation's "‘……." is likewise as on the site.
- **References.** 35:43, 48:10, 83:26 and 4:82 were checked in the data file, and each has the words quoted. 2:261, 30:14, 36:59, 37:24, Su: Qiyamah 22–25, Surah: Isra' 88, Su: Hud : 13 and Al-Baqarah 23, 24 are as on the site. "Surah:" renders the site's സൂറ: and "Su:" its സൂഃ.
- **Honorifics (translator's point 13).** Counted on the site text: നബി (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ) 6 → ﷺ 6. (റ) 9 (Sa'd ibn Abi Waqqas, Nasa'i, 'Ikrimah ibn Abi Jahl, 'Ikrimah, Alusi, Shawkani, Bukhari, Dailami, Suddi) → (r) 9. (അ) 1 (Ilyas) → (a) 1. Bare തിരുമേനി ×1 (the 10:26 hadith) is "the noble Prophet" with no ﷺ, as At-Tawbah 16. Bare നബി ×1 in "ക്വുര്‍ആന്‍ നബികെട്ടിയുണ്ടാക്കിയതാണെന്ന്‌" (vv. 37–38) was first "the Prophet" with no ﷺ, as printed; on 29 Dec ﷺ was added there (see "Honorifics added"). "(നബി)" in the v. 38 panel stays without, as a verse panel. The English now has ﷺ 7, (r) 9, (a) 1.
- **part.json.** "pages": "n/a", the source slug, no `pdf` / `pdf_pages`. Status set to "checked", checked_on 2026-12-29.

## Translator's points, decided

1. **v. 28 table duplicate.** DOUBT added (DOUBT 8), as above.
2. **v. 23 pairing.** The pairing ثُمَّ إِلَيۡنَا مَرۡجِعُكُمۡ with the site's gloss is right, and يَـٰٓأَيُّهَا ٱلنَّاسُ pairs with "ഹേ, മനുഷ്യരേ". Because the site's Arabic run lacks ثُمَّ إِلَيۡنَا, a DOUBT now says so (DOUBT 7). The meaning of the gloss is not in question, but the entry's Arabic is more than the site prints, and site-source.md asks that no site fault be fixed silently.
3. **Bold/plain.** Confirmed (see above).
4. **Dots.** Site byte order kept, as Yunus 01 (see above).
5. **Mirrored site quirks (no TN).** v. 21 "My messengers" (point 9). vv. 22–23: "example- … explanation-." (the site's "ഉദാഹരണമല്ല- … ഉദാഹരണമത്രെ- അത്‌."); "– while giving it some other name than prayer (دعاء)-"; the Abu al-Shaikh hadith's opening ‘ never closed; the 35:43 and 48:10 renderings with the bracket opened and the line ending "(35:43)," and "(48:10)."; "– defiance –". v. 24 "is given:-". vv. 26–27: "Qatadah Suddi" with no comma; the bracket before "that for those who have done good" never closed; "see Allah then nothing" with no stop; the hadith's ‘ never closed; "Allah continues:-". vv. 31–33 "is this :" and "at all?’.". vv. 34–35: "the second creating-" (accusative with no verb, as the site's "സൃഷ്‌ടിക്കലിനെ-"); "?! is what Allah asks them"; the run-on "… is indeed a great wonder, is it not, His having said …". vv. 37–38 "then that can just be seen, can it not-". Panels: v. 21 "Say:" for "പറയുക :"; v. 28 "!." and ":'"; v. 29 "'." at the end; v. 31 "earth ?Or" and "(making a plan) ? 'Then"; v. 32 ".?!"; v. 35 "guidance ?!"; v. 38 "!'.". The site's backticks are rendered as ‘ in the commentary and as ' in the panels, as in part 01.
6. **Site slips rendered by sense (no DOUBT; the meaning is certain).**
   - ദുതൻമാർ (v. 21 table; ദൂതൻമാർ, "messengers")
   - ചുണ്ടിക്കാട്ടുന്നു (v. 24; ചൂണ്ടിക്കാട്ടുന്നു, "points out")
   - ചീത്തപ്പെട്ടവരും., (v. 25; stray stop before the comma, left out)
   - എന്തായിരിക്കമെന്നും (vv. 26–27; എന്തായിരിക്കുമെന്നും, "what … will be")
   - ഘനപ്പടുത്തി (10:26 hadith; ഘനപ്പെടുത്തി, "make heavy")
   - എനി (10:26 hadith, vv. 31–33, v. 29 panel, v. 29 table, v. 32 table; ഇനി, "now")
   - തിരിക്കപ്പടുന്നത്‌ (v. 32 panel; തിരിക്കപ്പെടുന്നത്‌, "you are turned")
   - യഥാര്‍ത്ഥാധിഷ്‌ടിതങ്ങൾ (v. 36; -ഷ്ഠി-, "based on reality")
   - അതിനുക്ഷണിട്ടും (vv. 37–38; അതിനു ക്ഷണിച്ചും, "invite to it")
   - ഒരു സൂറത്തും (v. 38 table; സൂറത്ത്‌, "a surah")

   Not slips, so not listed: കിയാമത്തുനാളില്‍ beside ക്വിയാമത്തുനാളില്‍, മ്‌ളാനവും (മ്ലാന), ഖിദ്‌്വര്‍, കരുതിവശായ, ഉണ്ടായിരിക്കയില്ല.
7. **Supplied subjects; passives.** Each supplied subject stands for an active verb with no printed subject, and the subject is clear from the context: v. 21 "they performed" (നടത്തിയതു), "He will most certainly take action" (എടുക്കുകതന്നെ ചെയ്യും); vv. 22–23 "He stated" (പ്രസ്‌താവിച്ചു); v. 25 "His having said" (പറഞ്ഞതിന്റെ); vv. 26–27 "He said", "He describes" ×2; vv. 28–30 "He will set apart" (നിറുത്തുമെന്ന്‌); vv. 31–33 "what He said in the last verse"; vv. 34–35 "He described", "He describes", "What He said there", "He has commanded"; v. 36 "What He has said"; vv. 37–38 "He first stated", "He has also pointed out"; v. 25 panel "He invites"; v. 37 panel "it is". Two places keep the translator's DOUBTs (DOUBTs 1 and 5). Passives stay where the Malayalam is passive: "is gathered together" (കൂട്ടപ്പെടുമ്പോള്‍), "will be given" (നല്‍കപ്പെടുമെന്നും), "has been reported" (ചെയ്യപ്പെട്ടിരിക്കുന്നു), "the veil will be removed" (നീക്കപ്പെടും), "will be called" (പറയപ്പെടും), "It may be asked" (ചോദിക്കപ്പെടാമല്ലോ), "must be specially noted" (ശ്രദ്ധിക്കപ്പെടേണ്ടുന്നതാകുന്നു), "has all been described" (വിവരിക്കപ്പെട്ടിട്ടുമുണ്ട്‌).
8. **Renderings.** Checked against the glossary and the earlier parts. Kept: മഹാത്മാക്കൾ "great souls" and തോന്നിയവാസം "waywardness" (Yunus 01); തിരുമേനി "the noble Prophet" (At-Tawbah 16); മർക്കടമുഷ്ടി "obstinacy" (An-Nisa' 25, Al-Ma'idah 06 and 14); മഹ്ശർ "the Mahshar" (Al-Baqarah 43); അമാനുഷികത "superhuman nature"; രിവായത്ത്‌ "riwayah"; ബർക്കത്ത്‌ "barakah"; മക്കീ / മദനീ സൂറത്ത്‌ "Makki / Madani surah"; ലക്ഷ്യം "evidence" in the commentary with the standing DOUBT, and "evidences" in the v. 24 table with none; സൂക്ഷിക്കുന്നില്ലേ "do you not guard against", used without an object as in earlier tables ("and guard against"). New: കൊടുങ്കാറ്റ്‌ "stormwind"; ഈശ്വരൻ "Ishwara"; 'Allamah Alusi, ‘Ruh al-Ma'ani’; 'Allamah Shawkani, ‘Fath al-Qadir’; Khidr; Abu al-Shaikh, Khatib, Abu Nu'aym, Dailami; തിരുമുൽകാഴ്ച "the noble sight"; തിരുദർശനം "noble vision"; വിധിനടപടികൾ "judicial measures"; ദൈവികത "divine nature"; പ്രാഥമിക ബുദ്ധി "elementary intellect".
9. **v. 21 "My messengers".** The site has എന്‍റെ ദൂതന്‍മാര്‍ ("My messengers"), where the verse has رُسُلَنَا and the panel "നമ്മുടെ ദൂതൻമാർ" ("Our messengers"). Both mean Allah's messengers, so the meaning does not change, and the author may have written it so. It is mirrored with no TN.
10. **"there is" in vv. 37–38.** The commentary had "It is while those two challenges are still in force that there is this third one too, …", but the site has no verb there ("…നിലവിലിരിക്കെത്തന്നെയാണ്‌ … ഈ മൂന്നാമത്തേതും."). It now renders the printed copula (correction 3). The other "there is" renderings in vv. 37–38 render a printed existential (ഇല്ല, ഇടവുമില്ല, എന്താണുള്ളത്‌) and stay. In the same way, the v. 27 panel "They have no one who protects them" became "There is no one who protects them", for ഒരാളുമില്ല (correction 5).
11. **Script re-run.** Done (see above): 20 of 20 verse `ml` and 300 of 300 table `ml` match, all 300 `ar` and all 13 bold segments are byte-exact, and the tables join to their verses.
12. **DOUBTs 1–6 and the TN.** Each was verified against the site text:
    - DOUBT 1 (vv. 31–33, പറയുന്നത്‌ with no subject): kept. The questions are framed by the author as Allah's ("Allah is asking them"), but in the verse it is the Prophet who is told to say them (قُلۡ … فَقُلۡ), so the subject could be either.
    - DOUBT 2 (vv. 34–35, ھدا ية): kept. The site's bytes are U+06BE heh with a space inside the word, and the Malayalam beside it is മാര്‍ഗദര്‍ശനം. Both checked.
    - DOUBT 3 (v. 36, ലക്ഷ്യം "evidence"): the standing DOUBT. Kept.
    - DOUBT 4 (v. 36 footnote, "المق لد" and "عير"): kept. The site's bytes and its Malayalam ("മറ്റൊരാളെ അന്ധമായി അനുകരിക്കുന്നവന്‍റെ വിശ്വാസം ശരിയല്ല") were checked.
    - DOUBT 5 (vv. 39–40, വ്യാജമാക്കുകയുണ്ടായിട്ടുണ്ട്‌ with no subject): kept. The site's next sentences are "അതിന്‍റെ ഫലം അവര്‍ അനുഭവിക്കുകയും ചെയ്‌തിട്ടുണ്ട്‌. അത്‌ ഇവര്‍ക്കും പാഠമായിരിക്കേണ്ടതാകുന്നു.", which set അവര്‍ against ഇവര്‍. The paragraph does not otherwise name those before them. The DOUBT says this accurately and leaves "they" as it stands.
    - DOUBT 6 (v. 30 panel, "… മുൻ ചെയ്‌തുവെച്ചതു പോലെ"): kept. The site's TR has പോലെ, and its table has "അത്‌ മുന്‍ ചെയ്‌തു വെച്ചത്‌" with none. Both checked.
    - TN (v. 25, 83:26): kept. The site's Arabic is "وَفِي ذَلِكَ فَلْيَتَنَافَسِ مُتَنَافِسُونَ", without the article, and 83:26 reads ٱلۡمُتَنَٰفِسُونَ. The site gives no reference. This is not the At-Tawbah 04/16 case, where the quoted words were the verse's own and only the rest of the verse was left out. Here a word of the quotation differs from the verse and the bold text supplies the article, so the settled rule for misprinted Arabic (TN) applies. The quotation also starts within the verse, at وَفِي, which is the verse's own wording and needs no TN. The TN does not mention it.
13. **Honorifics.** Confirmed: ﷺ 6, (r) 9, (a) 1, bare തിരുമേനി 1 (see above). Now ﷺ 7 after the 29 Dec addition.

## Corrections made (before → after)

1. `words.json` v. 21 مَكۡرًا ("തന്ത്രം, തന്ത്രത്തിൽ"): "in stratagem, in a stratagem" → "stratagem, in stratagem" (the first gloss has no "in").
2. `words.json` v. 27 وَٱلَّذِينَ كَسَبُواْ ("സമ്പാദിച്ചവർ, ചെയ്‌തുവെച്ചവർ"): "those who have earned, those who have done (and stored up)" → "those who have earned, those who have done". The brackets were not printed, and the v. 30 table renders "മുൻ ചെയ്‌തു വെച്ചത്‌" "what it has done beforehand".
3. vv. 37–38: "It is while those two challenges are still in force that there is this third one too, that let them bring at least one surah of the same kind." → "This third one too, that let them bring at least one surah of the same kind, is indeed while those two challenges are still in force." (no unprinted "there is"; -ആണ്‌ rendered "is indeed").
4. `verses.json` v. 27: "As for those who have earned (and stored up) evils" → "As for those who have earned and stored up evils" (no unprinted brackets; "earned and stored up" as in earlier panels for സമ്പാദിച്ചുവെച്ച-).
5. `verses.json` v. 27: "They have no one who protects them from Allah." → "There is no one who protects them from Allah." (ഒരാളുമില്ല).
6. `words.json` v. 23 ثُمَّ إِلَيۡنَا مَرۡجِعُكُمۡ: DOUBT 7 added (the site's Arabic run is only مَرْجِعُكُمْ).
7. `words.json` v. 29 فَكَفَىٰ: DOUBT 8 added (the site's v. 28 table repeats v. 29's eight entries).

## Open DOUBTs and TNs

Eight DOUBTs and one TN:
- DOUBT 1, vv. 31–33: പറയുന്നത്‌ has no printed subject ("He" supplied; it could be the Prophet).
- DOUBT 2, vv. 34–35: ھدا ية, garbled on the site (likely هداية).
- DOUBT 3, v. 36: ലക്ഷ്യം "evidence" (standing).
- DOUBT 4, v. 36 footnote: المق لد and عير (likely المقلد and غير). The Arabic is kept as on the site.
- DOUBT 5, vv. 39–40: വ്യാജമാക്കുകയുണ്ടായിട്ടുണ്ട്‌ has no printed subject. A sentence about those before them may have dropped out of the site text.
- DOUBT 6, `verses.json` v. 30: പോലെ in "മുൻ ചെയ്‌തുവെച്ചതു പോലെ", which the table lacks.
- DOUBT 7, `words.json` v. 23: the site's Arabic is only مَرْجِعُكُمْ for the gloss of ثُمَّ إِلَيۡنَا مَرۡجِعُكُمۡ.
- DOUBT 8, `words.json` v. 29: the site's v. 28 table repeats v. 29's entries, which are given once.
- TN, v. 25: 83:26 is quoted on the site without the article (مُتَنَافِسُونَ).

## New terms

കൊടുങ്കാറ്റ്‌ "stormwind"; ഈശ്വരൻ "Ishwara"; തിരുമുൽകാഴ്ച "the noble sight (of Allah)"; തിരുദർശനം "noble vision"; വിധിനടപടികൾ "judicial measures"; ദൈവികത "divine nature"; പ്രാഥമിക ബുദ്ധി "elementary intellect"; the names 'Allamah Alusi (‘Ruh al-Ma'ani’), 'Allamah Shawkani (‘Fath al-Qadir’), Khidr, Abu al-Shaikh, Khatib, Abu Nu'aym, Dailami.

## Points for the reviewer

- This surah has no PDF. The site text is the authority, and no page image was seen.
- **v. 28 / v. 29 tables.** The site prints v. 29's eight word entries twice (at the end of the v. 28 table and as the v. 29 table). They are given once, in v. 29 (DOUBT 8).
- **Abu al-Shaikh.** The site writes അബൂശൈഖ്‌. At-Tawbah part 10 writes "Abush-Shaikh (r)". I did not check whether it is the same person or how the book spells it there, so the translator's "Abu al-Shaikh" is left. If it is the same person, one form could be used in both places.
- **v. 21 "My messengers".** Mirrored from the site's എന്‍റെ ദൂതന്‍മാര്‍ (the panel has "Our messengers"). Change it only if the printed book is found to read നമ്മുടെ.
- The site slips rendered by sense are listed under point 6.

## Honorifics added (Rizwin, 29 Dec)

Rizwin decided: where the site leaves out the honorific after നബി in the commentary, ﷺ is added for the Prophet Muhammad and (a) for other prophets. Nothing else was changed. Not touched: "(നബിയേ)" in the v. 31 panel, "(നബി)" in the v. 38 panel (verse text), and the bare തിരുമേനി of the 10:26 hadith (no നബി before it).

1. vv. 37–38: "if there is a claim that the Prophet made up the Quran" (ക്വുര്‍ആന്‍ നബികെട്ടിയുണ്ടാക്കിയതാണെന്ന്‌): ﷺ added.

Counts now: ﷺ 7, (r) 9, (a) 1.
- Bare തിരുമേനി (meaning Muhammad, in the hadith): "the noble Prophet" → "the noble Prophet ﷺ" (1×), applying the same 29 Dec rule.
