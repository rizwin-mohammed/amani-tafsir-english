# Check: Al-Hijr part 03 (verses 80–99, Section 6, and the surah end)

Checked by an independent checker session on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. For settled decisions I used the Al-Hijr part 01 and 02 checks, the Ibrahim part 04 check (surah end, dua, colophon) and the Ar-Ra'd checks.

## What was compared

- **Source.** `/mnt/project-files/15. Al-Hijr.pdf`, PDF pp. 30–39 = book pp. 2466–2475 (book page = PDF page + 2436). I rendered every page myself at 150 dpi (gray) and read each one in full. I compared every sentence of `commentary.md` with the images, in order, including the one footnote (p. 2472). I read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table (20 verses, 91 table entries), and checked every `en` against its Malayalam. I used 300 dpi crops for every table and commentary block, and 800–1600 dpi crops for the Arabic on pp. 2469, 2470, 2474 and 2475. I used the text layer (ml2uni) for spelling only.
- **Scope.** The part starts with "വിഭാഗം - 6" on p. 2466, below part 02's "… സന്ദർഭം പോലെ അത് ഉപയോഗിക്കപ്പെടും.". It ends on p. 2475 with the dua, اللهم لك الحمد ولك المنة والفضل and the three-line colophon in ornate brackets. The rest of p. 2475 is blank. PDF p. 40 (book p. 2476) begins "വ്യാഖ്യാനക്കുറിപ്പ് – ജിന്നും ശൈത്വാനും", which is left for later parts (translator's point 1). Confirmed.
- **Page markers.** 2467–2475, one per page. There is no 2466 marker, because part 02 carries it and p. 2466 holds only this part's heading and panels. 2469 falls inside the sentence where the page turns (before "Suratul Fatihah"), and 2475 falls before "(r) ," of Ummul 'Ala'. Confirmed.
- **Quran Arabic (byte-exact).** I ran a script with plain `seg in verse` and no normalisation. All 5 bold Quran segments occur byte for byte: سَبۡعٗا مِّنَ ٱلۡمَثَانِي (15:87), ٱلۡمُقۡتَسِمِينَ (15:90), جَعَلُواْ ٱلۡقُرۡءَانَ عِضِينَ (15:91), 74:46 and 74:47 (one segment per verse). All 91 `ar` entries occur in their verses, in order, and each verse's table, joined, equals the verse. None needed re-copying. Other bold: الله اعلم ×1, آمين ×1, the dua and the colophon.
- **Honorifics.** I counted these on the images. ﷺ 11 (p. 2469 2, 2470 1, 2471 1, 2473 2, 2474 2, 2475 3). (r) 10 (p. 2469 4, 2470 2, 2472 1, 2475 3), plus the Arabic رضـ inside (عثمان بن مظعون – رضـ), kept as printed. (a) 1 (Salih). "the noble Prophet" 3 (തിരുമേനി ×2, നബി തിരുമേനിﷺ ×1). In the seven places where the text layer has ÷ but the translator found no ﷺ (p. 2469 ×3, p. 2470 ×2, p. 2473, p. 2475), the image has no ﷺ glyph. The English has the same counts.

## Translator's points, decided

1. **Scope:** the rest of p. 2475 is blank and p. 2476 starts the explanatory note. Confirmed.
2. **Quote marks:** none are printed at v. 80 മുർസലുകളെ, the v. 89 panel, the Sad and Mu'minun quotations (p. 2468), the hadith gists (p. 2469), ഉമ്മുൽ ക്വുർആൻ, ആവർത്തിതങ്ങളായ ഏഴെണ്ണം, കണ്ണുവെക്കുക (p. 2470), ഭാഗിച്ചെടുത്തവർ (p. 2471) or ഉറപ്പ് വരുക (p. 2475). Printed and kept: the Abu Bakr riwayah's opening ‘ with no closing mark (p. 2470), the Abu Musa hadith ‘…’ (p. 2472), the footnote's ‘നഗ്നനായ താക്കീതുകാരൻ.’, v. 98 ‘സുജൂദ്’ and p. 2475 “…”. All confirmed on 300 dpi crops.
3. **Spelling slips** kept in `ml` and rendered by sense: ആൾക്കാൾ (v. 80), നിശ്ചയമയും (v. 85), നൽകിട്ടുണ്ട് (v. 87), സപഷ്ടമായ (v. 89), ചെയ്യുന്നരുടെ (v. 98) and സൂജൂദ് (v. 98 table) are all on the images. The commentary slips need no action. Accepted.
4. **Mirrored punctuation:** the missing stops, the mid-sentence stops at v. 97 "അറിയുന്നുണ്ട്." and p. 2473 "തടുത്തുകൊള്ളുകയും.", the unclosed bracket in v. 95, "എന്നാൽ,നിന്റെ" in v. 92 and the print's spacing all match the images. Accepted.
5. **Supplied subjects:** each is implied by its context ("We" from أَنزَلۡنَا in the p. 2471 summary; "you" for the imperatives; "He" = Allah; "we" for the author; "He commissioned me" in the hadith). Accepted.
6. **Renderings:** accepted. ലക്ഷ്യങ്ങൾ on p. 2468 means "aims", since the sentence is about the purpose for which Allah created the heavens and the earth. It is not the "evidence(s)" sense of the standing DOUBT, so no DOUBT is needed. വിട്ടുവീഴ്ച "concession", കളവാക്കുക "treat as lies", ബഹുദൈവവിശ്വാസി "polytheist" and വേദക്കാർ "the People of the Scripture" match earlier parts (checked by grep).
7. **Arabic vowels.** On 1200–1600 dpi crops, ع in السبع carries **no** damma in any of its three places (both hadiths on p. 2469 and the standalone السبع المثاني). The saved السَبْعُ was changed to السَبْع (correction 1). In the second hadith, the first lam of القرآن has no sukun (أُمُّ القُرْآن); corrected (correction 3). The later وَالْقُرْآنَ and الْعَظِيمَ in both hadiths do have the sukun, as saved. Also confirmed: السَبْع الطِوَال, مَد العَيْن (no shadda), and the p. 2475 hadith. **الْحَمْدُلِلَّهِ:** the print sets it joined. It is now written joined as printed, since the print is the authority (correction 2).
8. **'Uthman ibn Maz'un sentence:** no comma after "died", as printed. [p. 2475] stands before "(r) ,". Accepted.
9. **Clause order** on pp. 2468, 2469, 2471 and 2475: checked against the images. In the p. 2471 summary, the English read "the Taurat and the Injil indeed to you", where "indeed" (for പോലെ തന്നെ) seemed to go with "to you". I moved it to the comparison: "In just the same way as …" (correction 6). The p. 2475 Sufis paragraph is accepted.
10. **Transliterations** on p. 2473 match the print (ആസ്വുബ്നുവാഇൽ 'As ibn Wa'il, ഹർഥുബ്നു ത്വലാത്വിലഃ Harth ibn Talatilah, and the others). "Abu Musal Ash'ari" mirrors അബൂമൂസൽ അശ്അരീ. Accepted.
11. **Table entries crossing a line** joined in v. 84 and v. 85. The v. 89 panel's spacing "തന്നെ യാണ്" and "താക്കീതു കാരൻ" is on the image. Accepted.
12. **Bold weight of non-Quran Arabic:** the print sets عثمان بن مظعون and the p. 2475 hadith in bold type. They stay plain, as non-Quran Arabic is plain (Yusuf 07 and Ibrahim 03 checks).

## Corrections (before → after)

1. p. 2469 (×3): السَبْعُ → السَبْع (both hadiths and the standalone السبع المثاني).
2. p. 2469 first hadith: الْحَمْدُ لِلَّهِ → الْحَمْدُلِلَّهِ (joined, as printed).
3. p. 2469 second hadith: أُمُّ الْقُرْآن → أُمُّ القُرْآن (no sukun on the lam in the print).
4. p. 2468: "some aims that are just and well ordered" → "some aims that are just, and well ordered" (the printed comma after നീതിയുക്തവും).
5. p. 2473: ദുർമരണങ്ങൾ "untimely deaths" → "unnatural deaths". ദുർമരണം is a bad or unnatural death, not a premature one, and the sentence is about deaths after "causes which were simply not ordinary".
6. p. 2471 summary: "Just as to the People of the Scripture … We had before sent down the Taurat and the Injil indeed to you - …" → "In just the same way as to the People of the Scripture … We had before sent down the Taurat and the Injil to you - …" (പോലെ തന്നെ).

## Open DOUBTs and TNs

- 1 DOUBT: the p. 2475 colophon, with its likely meaning. It is bold, inside the printed ornate brackets, with the digits in the order they stand (٧٧/٧/٢٦, ٧٩/٤/١), as in Ibrahim 04. I make no calendar claim.
- 0 TNs.

## New terms

- സ്തുതി കീർത്തനം "hymn of praise" (ഹംദ്); ദുർമരണം "unnatural death"; ഭാഗിച്ചെടുത്തവർ "those who divided up"; സൃഷ്ടിച്ചുണ്ടാക്കുക "create and bring into being".

## Points for the reviewer

- p. 2474: സമാധാന സന്ദേശം is rendered "message of peace". "Message of comfort" would also fit the context of consoling the Prophet.
- The hadith Arabic on p. 2475 and عثمان بن مظعون are bold in the print and plain here, by the non-Quran-plain rule.

## Script checks

- 20 of 20 verse `ml` and 91 of 91 table `ml` compared with the images.
- 5 bold Quran segments and 91 `ar` byte-exact; the tables join to the full verses.
- Honorifics: ﷺ 11, (r) 10, (a) 1, "the noble Prophet" 3.
- `npm run check`: see the usage log row.
