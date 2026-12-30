# Check: Yusuf part 08 (verses 94–111; Sections 11–12, end of the surah)

An independent checker session checked this part on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I took settled decisions from the Yusuf part 01–07 checks and the Hud part 08 check, which covers the end of a surah.

## What was compared

- **Source.** `/mnt/project-files/12. Yusuf.pdf`, PDF pp. 83–98 = book pp. 2321–2336 (524×708 pt, with a text layer). I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table, and checked every `en` against its Malayalam. I made 400–1200 dpi crops of the p. 2334 كُذِبُوا / كُذِّبُوا lines, الضمائِر on p. 2335 and the colophon on p. 2336. I used the text layer (ml2uni.py) for spelling only.
- **Scope.** From "വിഭാഗം - 11" at the top of p. 2321 to the end of the surah. The groups are [94–95], [96], [97–98], [99–100], [101], [102–104] (Section 11) and [105–107], [108], [109], [110], [111] (Section 12). p. 2336 ends with the closing dua and the two-line colophon in ornate brackets. The rest of the page is blank, and p. 98 is the PDF's last page. Nothing follows.
- **Page markers.** *[p. 2321]*–*[p. 2336]*, one per page, except p. 2324, which holds only panels and tables. Part 07 carries none of these. Markers inside sentences stand at the word where the page turns: p. 2322 (before "say", പറയുന്നു), p. 2326 (മാതാപിതാ|ക്കളെ), p. 2327 (ഇഹത്തിൽ വെച്ച് | അല്ലാഹു), p. 2329 (അനാചാരം, | ദുർവൃത്തികൾ), p. 2331 (നേർച്ച | നേരുക), p. 2334 (സാങ്കേ|തിക), p. 2335 (വ്യത്യാസത്തെയും, | ഈ വാക്യത്തിലെ). Confirmed.
- **Quote marks.** Checked against the images. The only ones printed are ‘…’ in the v. 95 panel and ‘…’ around the Prophet's words in the p. 2331 hadith (the question and the reply have none). The other panels and the commentary have none, although the text layer shows some. The English matches.
- **Quran Arabic (byte-exact check).** A script checked with plain `seg in text` and no normalisation. All 16 bold Quran segments occur byte for byte: 12:94 (وَلَمَّا فَصَلَتِ ٱلۡعِيرُ), 12:96 (بَشِيرُ, slice of ٱلۡبَشِيرُ), 12:3, 18:29, 42:48, 12:108, 12:109 (ٱلۡقُرَىٰٓ and إِلَّا رِجَالٗا نُّوحِيٓ إِلَيۡهِم), 16:68, 12:110 (ٱسۡتَيۡـَٔسَ ٱلرُّسُلُ, كُذِبُواْ ×3, ظَنُّوٓاْ ×2), 2:214. All 210 `ar` are byte-exact in their verses. Joined per verse, they give vv. 94–111 in full, apart from the dropped ۞ and pause marks. No Malayalam letters stand inside any Arabic. None needed re-copying.
- **Site text (aid only).** `/mnt/project-files/site-text/012/012_094-111.txt` was not followed where it differs from the print.
- **Honorifics.** ﷺ 11 (p. 2328 ×8, p. 2331 ×2, p. 2334 ×1, counted on the images). (r) 7 and (a) 22, which match (റ) 7 and (അ) 22 in the text layer. "the noble Prophet" 3: നബി തിരുമേനിﷺ on pp. 2328 and 2334, and bare തിരുമേനി on p. 2331 (no ﷺ, as printed).

## Translator's points, decided

1. **Quote marks:** as printed (see above). Accepted.
2. **v. 95 panel** "(സത്യം)!." The stray stop is a mirrored print quirk: the English has "!" only, with no TN. The oath is "By Allah indeed (I swear)!", as settled in parts 06–07. Accepted.
3. **v. 108 panel:** the print has no stop after (ക്ഷണിക്കുന്നു), and the English starts a new sentence there. "And" comes from the -ഉം of പരിശുദ്ധനും. Accepted.
4. **p. 2321 reported speech** (മനസ്സിലാക്കുന്നത്… പറയുന്നു; the stop inside "…വഴിപിഴവിൽതന്നെയാണ്. അഥവാ…"): this mirrors the print. Accepted, with no TN.
5. **Supplied subjects** (He = Allah) for active verbs with no printed subject: "He said that they all did sujud" (p. 2326), "He has said in praise" (p. 2327), "what He went on to say" (pp. 2328, 2334), "If He appoints angels" (p. 2333), "His having said/stated" (pp. 2333–2335), "He is not seen … giving punishment" (p. 2335). Kept, as settled practice says (active voice, with the subject implied by the context) and as Hud 08 did. See the points for the reviewer.
6. **Marker placement:** confirmed (see above).
7. **p. 2330–31 list sentence:** compared item by item with the print. The eight items are in the author's order: good deeds for the creatures' pleasure and good name, swearing by others, vows to others, scholar-priests' laws, calling on holy souls, sorcery and amulets/charms, fortune-tellers and astrologers, grave-sites of great men. The English keeps the author's single sentence ("That many matters such as … are among the shirks is something known, is it not, from …"). Nothing is added.
8. **Word-table `ml`:** v. 107 غَٰشِيَةٞ "വല്ല മൂടുന്ന സംഭവവും (പൊതുആപത്തും)" (വല്ല at the line end, after the Arabic) is right. v. 110 كُذِبُواْ is right. Spacing as printed: v. 97 table ഞങ്ങൾക്കുവേണ്ടി and v. 98 table നിങ്ങൾക്ക് വേണ്ടി. The v. 97 panel ഞങ്ങൾക്ക്വേണ്ടി breaks at a line end, so the joined form of the text layer is kept. മത്രെ in v. 108 ഇതത്രെ and v. 111 സത്യസാക്ഷീകരണമത്രെ is as printed. Accepted.
9. **الضَمَائِر (p. 2335):** the 1200 dpi crop shows الضمائِر, with a kasra under the ئ and no fatha on ض or م. Corrected (correction 3). It stays plain (non-Quran Arabic), although it is printed bold.
10. **Slips by sense:** പാടില്ലന്നുള്ളത് (p. 2325), കിടലം (p. 2336). Accepted.
11. **2:214 (p. 2336):** **وَزُلۡزِلُواْ حَتَّىٰ يَقُولَ ٱلرَّسُولُ** with the printed "...". The quotation stops at the printed "…", and its words equal the verse in the data-file form, so no TN is needed. The author's gloss gives the rest of the verse in Malayalam, and the English follows it. Accepted.
12. **Colophon:** read on a 500 dpi crop. The digits and words match, except that the second الموافق is printed الموانق. The file now has الموانق, as printed, and the DOUBT says so (correction 5). The date order is as Hud 08 did it: the digits stand in the order they show on the page. The "corresponding to" equivalences in the DOUBT translate the printed الموافق and make no claim of my own.
13. **New terms:** accepted (see below).

## Corrections (before → after)

1. `words.json` v. 100 إِنَّهُۥ هُوَ: "surely they indeed *[DOUBT: … It is rendered as printed; the evident sense is "surely He indeed".]*" → "surely they indeed *[TN: the table prints അവർ ("they"); the verse panel has അവൻ ("He").]*". The 150 dpi page shows അവർ. The sense is not in doubt, so the note is a TN, in the wording used elsewhere for table pronouns that differ from the panel.
2. `words.json` v. 100 إِذۡ أَخۡرَجَنِي: "when He brought me out (while it came about)" → "… (while He had brought)". The bracket (വന്നിരിക്കെ) replaces the ending of കൊണ്ടുവന്നപ്പോൾ ("കൊണ്ടുവന്നിരിക്കെ"), as in the panel's ചെയ്തിരിക്കെ.
3. p. 2335: (الضَمَائِر) → (الضمائِر), as printed (point 9).
4. p. 2334: the DOUBT on "the second sentence كُذِبُوا" is removed. The print is clear (كُذِبُوا എന്ന രണ്ടാമത്തെ വാക്യത്തിൽ, "in the second sentence, كُذِبُوا"): the author names the sentence by its word. The site's fuller wording is only an aid.
5. p. 2335: the DOUBT on തരുകയോ is removed. The 150 dpi page clearly prints തരുകയോ ("giving"), and Allah as the giver of punishment is plain from the context. The site's വരുകയോ is not followed.
6. p. 2336 colophon: the second الموافق → الموانق, as printed. Its DOUBT now notes this, and says that the crop is 500 dpi.
7. p. 2336: "… deserving of His mercy. Amin." → "… Amin". The print has no stop after ആമീൻ.

## Open DOUBTs (2) and TNs (1)

- DOUBT, p. 2328: ലക്ഷ്യവും ദൃഷ്ടാന്തവും, "evidence and sign" or "aim and sign" (the standing question about ലക്ഷ്യം).
- DOUBT, p. 2336: the colophon has no Malayalam. Its likely meaning is given, and الموانق is noted.
- TN, v. 100 table: അവർ ("they") for إِنَّهُۥ هُوَ.

## New terms

കുതന്ത്രം "evil stratagem"; ഉപചാരം "courtesy"; സ്ഥാനപീഠം "seat of rank"; രാജപീഠം "royal seat"; ഫാറോവാ രാജാവ് "the Pharaoh king"; പ്രബോധനം "propagation"; പ്രമാണം "authority"; ഉൽബോധനം "admonition" (and ഉൽബോധിപ്പിക്കുക "admonish", p. 2331); രക്ഷാധികാരി "guardian"; ബുദ്ധിമാന്മാർ "men of reason" (settled); ദുർവൃത്തികൾ "evil practices".

## Points for the reviewer

- **Supplied subjects:** this part supplies "He" (Allah) for active verbs with no printed subject, as settled practice and Hud 08 do. Yusuf part 07 used a passive in one such place ("it was stated in the 18th verse") and flagged it. If you want one style, say which.
- **Surah-end Arabic:** as Hud 08. The dua is bold with no DOUBT, and the colophon is bold (as printed) with a DOUBT.
- **p. 2326 sujud sentence:** the author's double "other than … – after it –" and "other than … – parents showing humility to children –" are kept literally, so the English is stiff.
- **കളവാക്കപ്പെട്ടു:** this is "they were made out to be false" in the commentary (settled), and "they were made out to be liars (false)" in the v. 110 table gloss for കളവാ(വ്യാജമാ)ക്കപ്പെട്ടു.

## Script checks

- 18 of 18 verse `ml` and 210 of 210 table `ml` read against the images.
- All 210 `ar` are byte-exact, in order, and join to vv. 94–111. 16 of 16 bold Quran segments are byte-exact. Bold non-Quran lines: the formulas الله اعلم and آمين, the closing dua and the colophon.
- Honorifics in the commentary: ﷺ 11, (r) 7, (a) 22, "noble Prophet" 3.
- `npm run check`: see the usage-log row.
