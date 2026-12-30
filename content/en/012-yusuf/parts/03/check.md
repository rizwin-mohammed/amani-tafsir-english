# Check: Yusuf part 03 (verses 30–42; Section 4, Section 5)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I took settled decisions from the Yusuf part 01–02 and Hud checks.

## What was compared

- **Source.** `/mnt/project-files/12. Yusuf.pdf`, PDF pp. 26–40 = book pp. 2264–2278. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table, and checked every `en` against its Malayalam. I made 300 dpi crops of p. 2266 (the Arabic words in the first paragraph) and p. 2273 (طَعَامُ, تاويله, the 3:49 quotation and its bracket).
- **Scope.** The part starts at "വിഭാഗം - 4" on p. 2264, after the Bible paragraph that ends part 02. It ends after the vv. 42 commentary on p. 2278, before "വിഭാഗം - 6" and the v. 43 panel. The groups are [30–31], [32], [33–34], [35], then "വിഭാഗം - 5" on p. 2270, then [36], [37–38], [39–40], [41] and [42]. Confirmed (translator's point 1).
- **Page markers.** *[p. 2265]*–*[p. 2271]*, *[p. 2273]*, *[p. 2274]*, *[p. 2276]*–*[p. 2278]*, one per page. There is no marker for p. 2264 (part 02 already carries it, and the page has only the heading and panels of this part), and none for pp. 2272 and 2275, which hold only panels and tables. Words split across pages: p. 2266 inside എന്നിങ്ങ|നെ (marker before "it is a word"), p. 2274 inside ഇത്|പോലെ (marker after "Like this,"). Confirmed (point 2). p. 2269 opens without an indent, so it continues the p. 2268 paragraph; the marker is now inside that paragraph (correction 3).
- **Quote marks.** None of the quote marks in the text layer appear in the images (pp. 2264–2278). None were added. Confirmed (point 3).
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation.
  - All 13 bold Quran segments occur byte for byte: 12:30 ٱلۡعَزِيزِ; 12:31 مُتَّكَـٔٗا, مَكۡرِهِنَّ, حَٰشَ لِلَّهِ; 12:33; 12:37 (five segments); 3:49; 12:42 بِضۡعَ and فَأَنسَىٰهُ ٱلشَّيۡطَٰنُ.
  - All 197 `ar` are byte-exact in their verses and in order. Joined per verse, they give vv. 30–42 in full, apart from the dropped pause marks.
  - Plain Arabic (not Quran quotations of the verse, or terms): اَكْبَر (the bare verb), مَكْر, سُبْحَانَ الله (an expression cited for comparison), ضَمِير, المعجِزات, تأوِيل, (ما يؤل اليه).
  - The Arabic inside the 18:63 DOUBT (وَمَآ أَنسَىٰنِيهُ إِلَّا ٱلشَّيۡطَٰنُ, فَتَىٰهُ) is sliced byte-exact from the data file.
- **Site text (aid only).** `/mnt/project-files/site-text/012/012_030-049.txt`. PDF followed.
- **Honorifics.** ﷺ 1 (the hadith, p. 2269), (r) 0, (a) 22, bare തിരുമേനി 0. These match the images. Per the 29 Dec note relayed by the coordinator, the print is the authority for PDF surahs; ﷺ is kept as printed and (അ) as "(a)".

## Translator's points, decided

1. **Scope:** end of Section 5, before "വിഭാഗം - 6". Accepted.
2. **Marker placement:** accepted (see above).
3. **Quote marks:** none added. Accepted.
4. **p. 2266 Arabic.** مُتَّكَأً → bold **مُتَّكَـٔٗا** and حَاشَ لِلّٰه → bold **حَٰشَ لِلَّهِ** (same letters as the verse; data form, no TN). Accepted. مكرهُن: the author cites it as the word Allah said (എന്ന് പറഞ്ഞതിന്റെ), and its letters are those of the verse's بِمَكۡرِهِنَّ without the بِ. The only difference is the vowel on the ه (dhamma in the print, kasra in the verse, as after بِ). By the same rule (and as طَعَامُ and تاويله in this part), it is now bold in the data-file form **مَكۡرِهِنَّ** with no TN (correction 2). سُبْحَانَ الله stays plain: it is an expression cited for comparison, not a quotation of these verses. In the print all the Arabic in this paragraph has the same weight, so the weight does not decide it.
5. **p. 2273.** طَعَامُ (single dhamma in the 300 dpi crop) → **طَعَامٞ** in the data form, no TN (vowel only). تاويله (unvowelled, ا for أ) → **تَأۡوِيلِهِۦ** sliced from بِتَأۡوِيلِهِۦ, no TN (same word). The stray stop after ഉപേക്ഷിച്ചിരിക്കുന്നു. before (....إِنِّي تَرَكۡتُ) is dropped. The 3:49 translation bracket "(നിങ്ങൾ …" is never closed in the print (p. 2274 does not close it); it is mirrored without TN. Accepted.
6. **p. 2274 plain Arabic** (تأوِيل, ما يؤل اليه): accepted. بِتَأۡوِيلِهِۦ bold. Accepted.
7. **Print slips read by sense:** കണ്ടപ്പേഴേക്കും, സങ്കപ്പെട്ടു ("poured out his grief"), സ്വഭാവികമായി, the broken ഇ ൗ, ഞനായിരിക്കയും (v. 33 table), അല്ലാവിന്റെ (v. 38 panel, line break). The `ml` keeps the printed forms. Accepted.
8. **Spellings kept:** ഒരോരുവൾക്കും (v. 31 table), ഇസ്ഹാക്വ്, യഅ്ക്വൂബ്. Accepted.
9. **Supplied subjects.** v. 31 "We extol the holiness of Allah!": the panel has no "we" (അല്ലാഹുവിന്റെ പരിശുദ്ധിയെ വാഴ്ത്തുന്നു!); വാഴ്ത്തുന്നു is an active verb spoken by the women, so "We" is a supplied subject for an active verb (allowed), and it matches the table's "holiness (we extol)" and earlier parts. Kept. Also kept: "He said" (Allah, p. 2265), "she also commanded", "his" (Yusuf) for പറഞ്ഞതിന്റെ, "It has … described". Added: p. 2274 "before they bring you the food" (കൊണ്ടുവന്നു തരുന്നതിന് is active; it was a passive) (correction 9); p. 2277 "it has also stated" (പ്രസ്താവിച്ചിരിക്കുന്നു is active) (correction 11). The p. 2277 സ്പർശിക്കപ്പെട്ടിട്ടില്ല is passive, so that sentence is now passive (correction 10).
10. **Renderings:** വാലിയക്കാരൻ "serving-lad", കള്ള് "liquor", മദ്യം "alcohol", സൽഗുണവാന്മാർ "those of good qualities", സർവ്വാധികാരി "Who holds all authority", കൃപാകടാക്ഷം "gracious regard", വിധികർത്തൃത്വം "the authority to judge", ചൊവ്വിനു നിലകൊള്ളുന്ന "that stands upright", പ്രവാചകന്മാർ "prophets", മുഖവുരകൾ "introduction". Accepted (reviewer may prefer "introductory words" for the plural മുഖവുരകൾ).
11. **Transliterations:** (al Aziz), (akbara), (muttaka'), (makr), (Subhanallahi), (Hasha-lillahi), (bid'), nubuwwah, risalah, riwayahs, tawfiq, tawhid, shirk. Accepted.
12. **Hadith layout:** the seven numbered items stay as separate lines "(One:) …", as printed; "(Bu; Mu)" as printed. Accepted.
13. **Table order:** all 197 rows in Quran order (script). Accepted.

## Corrections (before → after)

1. p. 2266: "such and so they began to say" → "thus they began to say" (എന്നിങ്ങിനെ).
2. p. 2266: plain مكرهُن → bold **مَكۡرِهِنَّ** (point 4).
3. p. 2268/2269: the *[p. 2269]* sentence was on its own line; it is now joined to the paragraph it continues.
4. p. 2269: "…favourable to it: on such an occasion" → "…favourable to it, on such an occasion" (the print has a comma).
5. p. 2271: "used to give bread- or, food- to the king" → "used to give the king bread- or, food." (the print has one dash: രാജാവിന് അപ്പം- അഥവാ ഭക്ഷണം).
6. p. 2273: "Not only to tell you the interpretation of your dream: I also know" → "…dream, I also know" (the print has a comma).
7. p. 2273: "Allah has taught me many things; that too is among them." → "…many things, that too is among them." (no stop printed).
8. p. 2274: "*[p. 2274]*this" → "*[p. 2274]* this" (missing space).
9. p. 2274: "before the food according to the usual practice here is brought to you" → "before they bring you the food according to the usual practice here" (active).
10. p. 2277: "The Bible has not touched on the account of … to tawhid." → "The account of … to tawhid has not been touched on at all in the Bible." (passive as printed; ഒന്നും "at all").
11. p. 2277: "it has also been stated that" → "it has also stated that" (active).
12. p. 2278 DOUBT reworded: it now says that in 18:63 the words are said by the young man (فَتَىٰهُ, 18:60, 18:62) of Musa, not by Yusuf, so another name may be meant (possibly a print slip). I did not add a claim about who the young man is: I could not check that here.

## Open DOUBTs and TNs

- 3 DOUBTs:
  - p. 2270: വാക്യം twice ("in the last sentence of the next sentence"); the first taken as "verse". The last sentence of v. 36 is indeed "Surely, we see you as one of those of good qualities" (checked on the panel).
  - p. 2277: ഒന്നാമത്തെവന്റെ ("of the first one") for the man the Bible says will be killed, where the author's own account on this page has the second (bread) man killed. I could not get the text of Genesis 40 in this session (the hosts are not reachable), so I made no claim about the Bible's wording; the DOUBT rests only on the author's own page. Kept as written.
  - p. 2278: 18:63 attributed to the Prophet Yusuf (a) (reworded, correction 12). The image clearly has യൂസുഫ് നബി (അ) and 18:63.
- 0 TNs.

## New terms

വാലിയക്കാരൻ "serving-lad"; കള്ള് "liquor"; മദ്യം "alcohol"; സൽഗുണവാന്മാർ "those of good qualities"; സർവ്വാധികാരി "Who holds all authority" (സർവ്വാധിപതി "Sovereign over all"); കൃപാകടാക്ഷം "gracious regard"; വിധികർത്തൃത്വം "the authority to judge"; ചൊവ്വിനു നിലകൊള്ളുന്ന "that stands upright"; മുഖവുരകൾ "introduction"; അമാനുഷിക ദൃഷ്ടാന്തം "miraculous sign".

## Points for the reviewer

- v. 33 panel: എനിക്ക് ഏറ്റം ഇഷ്ടപ്പെട്ടത് … അതിനെക്കാൾ is rendered "Dearer to me than …" (the table has അധികം ഇഷ്ടപ്പെട്ടതാണ് "is dearer"). ഏറ്റം ("most") is taken as an intensifier of the comparison. Say if you want it shown, e.g. "Dearest to me … rather than …".
- مَكۡرِهِنَّ is now bold (a quotation of the verse's word with a different printed vowel); سُبْحَانَ الله stays plain.
- The two DOUBTs on p. 2277 (Bible, first/second one) and p. 2278 (18:63 name) need the reviewer's decision; the Bible point can be settled by checking Genesis 40.
- "As is stated below" (p. 2278, താഴെ പ്രസ്താവിക്കുന്നത്പോലെ) is kept as an idiom with no supplied subject.

## Script checks

- 13 of 13 verse `ml` and 197 of 197 table `ml` read against the images.
- All 197 `ar` byte-exact, in order, and join to vv. 30–42. 13 of 13 bold Quran segments byte-exact.
- Honorifics: ﷺ 1, (r) 0, (a) 22, bare തിരുമേനി 0.
- `npm run check`: see the usage-log row.
