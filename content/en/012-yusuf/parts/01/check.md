# Check: Yusuf part 01 (meta.json, intro, verses 1–14; Section 1 and Section 2 up to v. 14)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Hud part 01–08 checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/12. Yusuf.pdf` (98 pages, 524×708 pt), PDF pp. 1–12 = book pp. 2239–2250. I rendered every page myself at 150 dpi (gray) and compared every sentence of `intro.md` and `commentary.md` with the images, in order. I used 400–1200 dpi crops for the Arabic words on pp. 2242–2243, the v. 8 table, the bracket on p. 2239, جُب (p. 2248) and شَكِيم (p. 2250). Every `verses.json` `ml` was read against its panel and every `words.json` `ml` against its table, and every `en` against its Malayalam. A script compared the `ml` with the text layer (ml2uni). The only differences come from the text layer's line breaks and glyph codes (e.g. Ω for മ്മ); the images confirm the `ml`.
- **Scope (translator's point 1).** The part runs from the cartouche سورة يوسف on p. 2239 to the end of the vv. 13–14 commentary on p. 2250, which stands above the v. 15 panel. On p. 2251 (PDF p. 13) the v. 15 table comes first, then the v. 15 commentary ("സഹോദരന്മാർ ഏകോപിച്ചു …"). No commentary on vv. 13–14 runs on there. The groups are [1–2], [3], [4], [5–6] (Section 1), and after "വിഭാഗം - 2" on p. 2246, [7], [8], [9], [10], [11–12], [13–14]. Confirmed.
- **Page markers.** [p. 2239]–[p. 2241] in the intro, and [p. 2242]–[p. 2250] in the commentary, one per page. Each stands where its page starts, or at the nearest word boundary when a word is split (p. 2240 after the sentence that കഴിയുന്ന|താകുന്നു ends; p. 2241 at "If Musa (a) had been alive,"; p. 2243 inside "the Prophet ﷺ did not know"; p. 2244 before (سَٰجِدِينَ); p. 2246 inside the Jabir hadith). Every page has prose, so every page gets a marker.
- **Footnote.** One, the (\*) at 14:4 on p. 2241, which runs onto p. 2242. It is placed as one Note after its paragraph and before *[p. 2242]* (translator's point 4). The italic font drops ണ്ട in വിവരിക്കപ്പെട്ടിട്ടുള്ളത്കൊ്; it is read as …കൊണ്ട് ("since") by sense. The verb സ്പർശിക്കുന്നില്ല has no printed subject, so "we" is supplied (the author). Accepted.
- **meta.json.** The last page, 2336, is confirmed on the image of PDF p. 98. "Volume 4" is not printed. It follows Hud's meta.json (and At-Taubah's). Status "draft". Accepted.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation. The Bismillah (1:1), وَمَآ أَرۡسَلۡنَا مِن رَّسُولٍ إِلَّا بِلِسَانِ قَوۡمِهِۦ (14:4), أَحۡسَنَ ٱلۡقَصَصِ (12:3) and سَٰجِدِينَ (12:4) all occur byte for byte. All 138 `ar` are byte-exact in their verses, in order. Joined, they give vv. 1–14 apart from the dropped pause marks. None needed re-copying. The other bold Arabic is the formulas الله اعلم (p. 2242) and والله الموفق (p. 2246), and the cartouche سورة يوسف (bold, as in Hud).
- **Non-Quran Arabic (point 6).** These are plain, as printed: (قُرْآن), القرآنْ, اَلْ, رأَى ×2, رؤية, جُب, شَكِيم. At 1200 dpi, the third word on p. 2243 is printed رُأيَا, with an alef and hamza. It is not رُؤيَا: the ؤ of رؤية in the line above has a clear waw loop, and this word has none. The file had رُؤيَا. It now has the printed form with a TN (correction 6). القرآنْ looks heavier in the print than the words around it. It is still non-Quran Arabic, so it stays plain.
- **Site text (aid only).** `/mnt/project-files/site-text/012/012_001-006.txt` and `012_007-020.txt`. These have അവര്‍ പറഞ്ഞ in the v. 8 table and رؤيا on p. 2243. In both places the PDF image is followed.
- **Honorifics.** ﷺ 10 (intro 2: p. 2240 നബി തിരുമേനിﷺ, p. 2241 നബിﷺ; commentary 8), (r) 7, (a) 19. These match the print: (റ) 7 and (അ) 19 in the text layer, and ﷺ counted on the images. The one bare തിരുമേനി (p. 2240, "The noble Prophet, getting angry") has no honorific added, as printed and as settled.

## Translator's points, decided

1. **Scope:** confirmed (see above).
2. **Quote marks:** none was added that is not in the images. The Imam Ahmad hadith has no opening quote, but it has the closing ’ after "follow me." The Jabir hadith has only the closing ’. Both are as printed.
3. **Unclosed brackets and quotes are mirrored:** the 14:4 "(Gist: … (14: 4) (\*)" bracket and the two hadiths above. No TN.
4. **Footnote:** accepted (see above).
5. **v. 8 table അവൻ for إِذۡ قَالُواْ:** the 400 dpi crop shows അവൻ clearly. Hud 06 kept a TN for a table slip that changes the person ("you" for "we"), and this slip changes the number ("he" for "they"). For consistency, I added a TN (correction 7). The `ml` stays as printed.
6. **Arabic at high dpi:** see "Non-Quran Arabic" above (correction 6).
7. **Renderings:** kept. ഭയഭക്തി "God-fearing reverence"; വേദക്കാർ "the People of the Scripture" (Hud 06); ഇസ്റാഈലീ വാർത്തകൾ "the Isra'ili reports"; അവ്യയം "particle"; തൗറാത്ത് "the Torah" (At-Taubah 05); മുഖവുര "the Introduction" for the book's own Introduction (intro p. 2239, footnote) and "introduction" for the surah's opening words (intro and p. 2242); ആമുഖം "preamble"; സംക്ഷേപം "summary"; ഇതിവൃത്തം "subject-matter"; രൂബേൻ (റൂബീൻ) "Ruben (Rubin)"; യഹൂദാ "Yahuda"; ശൈഖേമി (شَكِيم) ലേക്ക് "to Shaikhem" (ശൈഖേം + ിലേക്ക്, split by the bracket); അപ്പന്റെ ആടുകളെ "the father's goats". The oath "He in whose hand my soul is, by Him indeed!" (എന്റെ ആത്മാവ് ഏതൊരുവന്റെ കയ്യിലാണോ അവൻ തന്നെ സത്യം!) follows Ali 'Imran 17's "He in whose hand is the soul of Muhammad, by Him indeed (I swear)!". Other parts begin it with "By Him in whose hand …" (reviewer point). **Genesis:** the book prints ഉൽപത്തി: in full in the intro, so it is "(Genesis: chapters 37-50)". On pp. 2248 and 2250 the book abbreviates it as (ഉൽപ: 37ൽ 24), so it is "(Gen: 37, at 24)" and "(Gen: 37, at 12-25)". This follows the Hud form "(Genesis: 8, at 4.)", with the abbreviation mirrored the way "Su:" mirrors സൂ:. Kept.
8. **Print quirks are mirrored:** the dashes "these two- especially for Yusuf -", "attention- each according to … fortune-" and "aspects of that history" (ചരിത്ര - വശങ്ങൾ). The missing stop after the bracket on p. 2239 is now mirrored too (correction 1).
9. **Supplied subjects and passives:** the subjects are supplied only for active verbs whose subject the context makes clear: "we" in the footnote (the author). Elsewhere the subjects are printed (e.g. അല്ലാഹു … ആരംഭിക്കുന്നു, അദ്ദേഹം … വിലക്കി). In p. 2249 ഉണ്ടാക്കിത്തരണം the subject is the father and the beneficiary is the speakers, so the line now reads "You must make … for us" (correction 4). Passives are kept where the Malayalam is passive ("It has been narrated in a riwayah", "has been indicated"). On p. 2250, "the atrocity that we are going to do" mirrors the print's switch to ഞങ്ങൾ inside the author's report of their thought. No TN.
10. **ml spacing:** as printed. v. 2 ബുദ്ധികൊടു (ത്തുഗ്രഹി)ക്കുവാൻവേണ്ടി: the line breaks after the bracket, so the joined form is kept.
11. **meta.json, markers, honorifics:** confirmed (see above).

## Corrections (before → after)

1. Intro p. 2239: "(This has been explained already in the Introduction.) Because" → "(This has been explained already in the Introduction) Because". The 500 dpi crop shows no stop before the closing bracket or after it.
2. Intro p. 2239, വാചകങ്ങൾക്കിടയിലൂടെയും: "Through the sentences," → "In between the sentences," (ഇടയിലൂടെ, "through the space between").
3. Intro: "*[p. 2240]*" followed by a line break and " A boy …" → "*[p. 2240]* A boy …" on one line. The print continues the same paragraph (കഴിയുന്ന|താകുന്നു. പല സഹോദരന്മാരും …).
4. p. 2249, അതിനൊരവസരം നാളെത്തന്നെയുണ്ടാക്കിത്തരണം: "An opportunity for that must be made for him tomorrow itself." → "You must make an opportunity for that for us tomorrow itself." (The sentence is active, and തരണം means "give to us"; the draft's "for him" was wrong.)
5. `verses.json` v. 10, നിങ്ങൾ ചെയ്യുന്നവരാണെങ്കിൽ: "if you are going to do (something)." → "if you are going to do it." (The bracket was not printed.)
6. p. 2243: رُؤيَا → رُأيَا, as printed, with "[TN: the print has رُأيَا; the usual spelling of the word for a dream is رُؤيَا (amanithafseer.com has رؤيا).]"
7. `words.json` v. 8 إِذۡ قَالُواْ (അവൻ പറഞ്ഞ സന്ദർഭം): added "[TN: the print reads അവൻ പറഞ്ഞ, “he said”; قَالُواْ and the author's verse translation (അവർ (തമ്മിൽ) പറഞ്ഞ) mean “they said”.]"

## Open DOUBTs and TNs

- 0 DOUBTs.
- 2 TNs: the v. 8 table (അവൻ for "they"), and p. 2243 رُأيَا.

## New terms

- ചരിത്ര സംക്ഷേപം "historical summary"; ഇതിവൃത്തം "subject-matter"; ആഖ്യായിക "tale"; ത്യാഗിവര്യൻ "a man eminent in sacrifice"; മഹാമനസ്കൻ "a magnanimous man"; പരിഷ്കർത്താവ് "reformer"; ചാരിത്ര്യ ശുദ്ധി "purity of chastity"; അവ്യയം "particle"; കുഴിക്കിണർ "pit-well"; പൊട്ടക്കുഴി "dry pit"; കടുംകൈ "atrocity"; ശുദ്ധവെള്ള "pure white".

## Points for the reviewer

- **The oath:** "He in whose hand my soul is, by Him indeed!" (Ali 'Imran 17 form). Several earlier parts begin it with "By Him in whose hand …". If you want one form everywhere, say which.
- **p. 2243 "seeing with the eye is رؤية saw":** this mirrors the author's compressed X [Arabic] കണ്ടു construction ("‘saw’ in the sense of رؤية").
- **ബാപ്പ** (v. 8 table "to our father"; v. 11 table "O father") is not kept apart from പിതാവ്.
- **"Volume 4"** in meta.json is not printed on the pages (as Hud).
- **Context note (not applied):** the coordinator relayed Rizwin's wish about honorifics ("صلى الله عليه وسلم" for the Prophet Muhammad; "alaihi sallam" for other Prophets). The brief and settled practice say no honorific is added at a bare തിരുമേനി, so the one on p. 2240 has none. The printed ﷺ and (a) are as in the other parts.

## Script checks

- 14 of 14 verse `ml` and 138 of 138 table `ml` compared with the images (and with the text layer, where only line-break and glyph-code differences remain).
- All 138 `ar` are byte-exact and join to vv. 1–14. 3 of 3 bold Quran segments and the Bismillah are byte-exact.
- Honorifics: ﷺ 10, (r) 7, (a) 19, bare തിരുമേനി 1.
- `npm run check` passes (exit 0).
