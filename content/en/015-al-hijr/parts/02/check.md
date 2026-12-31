# Check: Al-Hijr part 02 (verses 25–79, Sections 3–5)

Checked by an independent checker session on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and used the Al-Hijr part 01, Ibrahim and Ar-Ra'd checks for settled decisions.

## What was compared

- **Source.** `/mnt/project-files/15. Al-Hijr.pdf`, PDF pp. 13–30 = book pp. 2449–2466 (book page = PDF page + 2436). I rendered every page myself at 150 dpi (gray) and read each one in full. I compared every sentence of `commentary.md` with the images, in order, including the one footnote (p. 2451). I read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table (55 verses, 260 table entries), and checked every `en` against its Malayalam. Crops at 300–800 dpi: p. 2450 Quran fragments, p. 2451 lines 3–6, p. 2458 القرآن يفسر بعضه بعضا, p. 2466 table. I used the text layer (ml2uni) for spelling only.
- **Scope.** The part starts with the v. 25 panel at the foot of p. 2449. It ends after the v. 78–79 commentary on p. 2466 ("… സന്ദർഭം പോലെ അത് ഉപയോഗിക്കപ്പെടും."), directly above "വിഭാഗം - 6". Confirmed.
- **Page markers.** 2450, 2451 (inside രൂപ|പ്പെടുത്തി), 2453–2466, one per page. There is no 2452 marker because that page has only panels and a table. 2449 is not repeated, since part 01 carries it. Confirmed.
- **Quran Arabic (byte-exact).** I ran a script with plain `seg in verse` and no normalisation. All 12 bold Quran segments occur byte for byte in the cited verse: 3:59, 15:26, 37:11, 55:14, 7:12, 55:15, 15:27, 15:34, 51:28, 37:101, 15:72 and 15:78. All 260 `ar` entries occur in their verses, in order. Each verse's `ar` join equals the verse, except that the pause mark in v. 25 and the ۞ in v. 49 are dropped. Other bold: الله اعلم ×1.
- **Honorifics.** I counted these on the images. ﷺ 2 (p. 2457 and p. 2465; both glyphs are visible on the image). (r) 2 (Abu Hurayrah; Tirmidhi, printed once after the list of three narrators). (a) 19 (p. 2450 1, 2456 1, 2458 4, 2459 1, 2460 2, 2462 3, 2463 3, 2464 2, 2465 1, 2466 1). The English has the same counts.

## Translator's points, decided

1. **Groups.** "വിഭാഗം - 3" is printed between the v. 25 panel and the v. 26 panel, and one table plus one commentary cover vv. 25–27. So the heading falls inside the group: it is placed before *[Verses 25–27]* with a TN, as with earlier mid-group headings. Group 28–33 has panels and a table but no commentary, so it is joined to 34–35. Accepted.
2. **Quote marks absent on the images:** v. 43 ജഹന്നം, v. 52 സലാം (in the panel, the table and the commentary), the brackets in vv. 55 and 57, vv. 62, 63, 64 and 70, and ബഹ്റുൽ മയ്യിത്ത് / ബഹ്ർ ലൂത്വ് on p. 2465. The v. 41 panel ends "മാർഗമാകുന്നു:" with no closing quote. All confirmed on the images.
3. **Unclosed opening ‘** in vv. 29, 36, 37, 41, 54, 56, 69 and 71: as on the images. Mirrored with no TN, as settled practice says.
4. **Missing final stops** in vv. 28, 47, 58 and 76, at "…വിവരിച്ചിട്ടില്ലതാനും" (p. 2451), "…വിവരിച്ചിട്ടുണ്ടല്ലോ" (p. 2460), after the bracket "(… ഓർക്കുക)" (p. 2463) and after "ആമീൻ": as on the images. Accepted.
5. **Spelling slips** kept in `ml` and rendered by sense: ചെയ്തവരോടപ്പം (v. 32), എന്റ (v. 49 table), സന്തോർഷ (v. 53), സ്ന്തോഷ and പൊകരുത് (v. 55), നിശ്ചയമയും (v. 79 table). All are on the images. ഒരോ, സൃഷ്ടിച്ചിരിക്കുന്നെതെന്ന് and വ്യാഖ്യാക്കുറിപ്പ് occur in the commentary and need no action. Accepted.
6. **v. 44:** in "എല്ലാ … വാതിലും" the -ും marks "every", not "too", so I removed "too" and put "(separately) allotted" back in the author's order (correction 2). The table's വാതിലിനും is the same word in another case form, not a different gloss, so no TN is needed. പടി "gate" (as in പടിവാതിൽ) accepted.
7. **Unreferenced Quran fragments on p. 2450, and other slices.** All are byte-exact in the data-file form, and the prefix-dropped slices are substrings of their verses. On the image, the printed (مِنْ طِين الازب) has a third vertical stroke (an extra alif) before لازب, checked at 800 dpi. Under the misprinted-Arabic rule I added a TN (correction 5). The other fragments match the verse wording, though some are unvowelled, so they need no TN.
8. **Plain Arabic.** صَلْصَال, حَمَإ, مَسْنُون, سموم ×2, سم, اَيْكَة and إِمَام; القرآن يفسر بعضه بعضا, where the print has the madda (آ), as saved; the footnote كما فى مفردات الراغب وغيره. All transcriptions match the images.
9. **Supplied subjects** ("He" = Allah where the verb has no printed subject; "we" for the author in "(ഇതിനെപ്പറ്റി മുഖവുരയിൽ വിവരിച്ചിട്ടുള്ളത് ഓർക്കുക)"; "He has created the jinn …" on p. 2451): each is implied by its context. Accepted.
10. **ZWNJ** in v. 67 കൊണ്ട്‌വരുന്നു, the v. 69 table ചെയ്‌വീൻ and the v. 79 table ശിക്‌ഷാ: the image shows a separated virama in each. Accepted.
11. **Renderings** checked against the repo by grep. അഗാധജ്ഞൻ "Profoundly Knowing", യുക്തിമാൻ "Sagacious" and സർവ്വജ്ഞൻ "All-Knowing" match Al-An'am and others. താമസം "delay" matches Al 'Imran "(time-)delay". ആശ മുറിയുക "lose hope". (സത്യം) "(I swear)" matches Yusuf and Al-An'am. വിദ്വേഷം "hatred" matches earlier tables. In the commentary on p. 2456, വെറുപ്പ് had also been rendered "hatred"; I changed it to "dislike", as earlier tables have it (correction 3). The others (സൂക്ഷ്മത പാലിച്ചവർ, ഭയഭക്തന്മാർ, മണ്ണ് "earth", കളിമണ്ണ് "clay", ചിലപ്പ് "clink", തോപ്പ് "gardens", പക "malice", ലോകർ "the people of the world", ‘ഐകത്ത്’ "Aikah", ബാധ്യസ്ഥമായ "incumbent", നിഷ്കളങ്കരാക്കപ്പെട്ട "made sincere") are accepted.
12. **Long verb-final sentences** on pp. 2450, 2451, 2454, 2456, 2457, 2458 and 2463: I checked clause order and punctuation against the images. No unprinted punctuation remains.
13. **Print spacing** mirrored ("guilt ,", "guests ,", "Hud 70 ,", "( all)", "നിന്നും,വല്ല" in the v. 47 table). Accepted.
14. **p. 2463 marker** after "… from Surat Hud", because the page turns inside വ്യക്തമാകു|ന്നു: accepted.
15. **37:101.** The data file reads فَبَشَّرۡنَٰهُ بِغُلَٰمٍ حَلِيمٖ ("so We gave him good news"), while the author says the angels gave the good news. Whether the author means the angels as bearers is a question of interpretation, not a printing slip, so I added no TN. Reviewer point below.

## Corrections (before → after)

1. v. 35 table, وَإِنَّ عَلَيۡكَ: "and surely upon you there is" → "surely upon you there is, moreover". The gloss has no "and", and its താനും is "moreover", as in the v. 76 table.
2. v. 44 panel: "Every (each gate) door too will have from among them a portion each (people) (separately) allotted." → "Every (each gate) door will have from among them a (separately) allotted portion each (people)."
3. p. 2456: "some malice or hatred" → "some malice or dislike" (പകയോ വെറുപ്പോ).
4. v. 76 panel: "on a way that remains (permanently)" → "on a way that (permanently) remains" ((സ്ഥിരമായി) നിലകൊള്ളുന്ന, the author's order).
5. p. 2450: added *[TN: the book's hand-typed Arabic here has an extra alif before لازب; As-Saffat 11 reads مِّن طِينٖ لَّازِبِۭ.]*
6. p. 2463 DOUBT extended: കൂടുക can also mean "to consort (with)", which would give "if you cannot do without consorting".

## Open DOUBTs and TNs

- 4 DOUBTs:
  - p. 2451: the Arabic-only footnote.
  - p. 2451: താൽപര്യപൂർവ്വം "purposely".
  - p. 2463: the paragraph that opens abruptly with "കൂടിയേ കഴിയൂ എങ്കിൽ -".
  - p. 2465: the hadith's ലക്ഷണം "sign".
- 2 TNs:
  - The position of the Section 3 heading.
  - The extra alif in the p. 2450 Arabic (verified at 800 dpi and on the data file).

## New terms

- ചിലപ്പ് "clink"; മൂശ പിടിക്കുക "moulded"; ഏകോദര സഹോദരങ്ങൾ "brothers born of one womb"; മരക്കാവ് "grove"; ശിക്ഷാ നടപടി "punitive action".

## Points for the reviewer

- p. 2458: the author says the angels gave the good news of Isma'il at As-Saffat 101. The verse itself reads فَبَشَّرۡنَٰهُ ("We gave him good news"). No TN was added.
- p. 2463: the abrupt "കൂടിയേ കഴിയൂ എങ്കിൽ -" (see the DOUBT).

## Script checks

- 55 of 55 verse `ml` and 260 of 260 table `ml` compared with the images.
- 12 bold Quran segments and 260 `ar` byte-exact; the tables join to the full verses.
- Honorifics: ﷺ 2, (a) 19, (r) 2.
- `npm run check`: see the usage log row.
