# Check: Yusuf part 05 (verses 58–68; Section 8)

An independent checker session checked this part on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and took settled decisions from the Yusuf part 01–04 and Hud checks.

## What was compared

- **Source.** `/mnt/project-files/12. Yusuf.pdf`, PDF pp. 52–62 = book pp. 2290–2300. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table, and checked every `en` against its Malayalam. I made 300–400 dpi crops of the v. 64 panel (കാ(ത്തുരക്ഷി) ക്കുന്നവനായി) and the first paragraph of p. 2298 (dashes).
- **Scope.** The part starts at "വിഭാഗം - 8" at the foot of p. 2290, after the vv. 56–57 commentary that ends part 04. It ends after point 3 on p. 2300 ("…ഇടയുള്ളതുകൊണ്ടാണത്."), before "വിഭാഗം - 9" and the v. 69 panel. The section introduction (pp. 2290–2291) stands under the heading before the v. 58 panel, as in Al-Baqarah 03 and 07. The groups are [58–61], [62], [63–64], [65–66] and [67–68]. Confirmed (translator's point 1).
- **Page markers.** *[p. 2291]*–*[p. 2300]*, one per page. None for p. 2290: part 04 carries it. Placement inside words or sentences: p. 2291 inside അമര|ക്കാരൻ (after "helmsman"), p. 2295 at the start of a paragraph that continues p. 2294 (no indent), p. 2297 and p. 2299 moved to follow the word split (corrections 1 and 4), p. 2300 inside the bracket after "said so,". Point 2 is decided this way.
- **Quote marks.** I checked them against the images. There are none in the panels of vv. 58–66, although the text layer has ‘ ’ there. v. 67 has ‘എന്റെ … (first paragraph not closed) and ‘അല്ലാഹുവിങ്കൽ … ഭരമേൽപിച്ചുകൊള്ളട്ടെ.’. On p. 2299 the print has ‘തവക്കുൽ’. The English matches, with the mirrored v. 67 marks and no TN (point 3).
- **Joined panels.** The v. 65, 66 and 67 panels each have two paragraphs. The `ml` and `en` join them with a space, as the translator did (point 4). Accepted.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation.
  - 4 bold segments: 12:65 نَزۡدَادُ كَيۡلَ بَعِيرٖ (sliced without the وَ, as printed); 12:68 إِلَّا حَاجَةٗ فِي نَفۡسِ يَعۡقُوبَ قَضَىٰهَا (twice); 12:67 وَمَآ أُغۡنِي عَنكُم. All 4 occur byte for byte. Any printed vowel differences, such as the sukun on عَنكُمۡ, are vowels only, so the data form is used with no TN.
  - All 144 `ar` are byte-exact in their verses and in order. Joined per verse, they give vv. 58–68 in full, apart from the pause marks. وَإِنَّا لَهُۥ (v. 63) and مُنِعَ مِنَّا (v. 63) are one Arabic block each in the table image (point 7). The table runs right to left, and every row was read in that order.
  - A script found no Malayalam letters inside any Arabic word.
- **Site text (aid only).** I used `/mnt/project-files/site-text/012/012_050-068.txt` only as an aid and followed the PDF.
- **Honorifics.** ﷺ 0, (r) 1 (Suddi (r) and the others, p. 2299), (a) 16. Per page (images): 2290 1, 2291 1, 2292 2, 2295 4, 2297 1, 2298 2, 2299 5. The English matches. Where the print has യഅ്ക്വൂബ് (അ) or യൂസുഫ് (അ) without നബി, the English is "Ya'qub (a)", as in part 01.

## Translator's points, decided

1. Scope and section introduction: accepted (see above).
2. Markers: accepted, with corrections 1 and 4.
3. Quote marks: as printed. Accepted.
4. Joined panels: accepted.
5. v. 64 കാ(ത്തുരക്ഷി) ക്കുന്നവനായി. The 400 dpi crop shows a gap after ")" that is as wide as the word gaps of that justified line, and the text layer has a space there. The space is kept as printed, like വരു (തരു)മെന്ന് and സ്വന്തത്തി (മനസ്സി)ലുള്ള. v. 63 കാ(ത്തുസൂക്ഷി)ക്കുന്നവരു has no gap.
6. Print forms kept in `ml`: എനി (vv. 60, 65 and the v. 60 table), വിധിഇല്ല, സ്വന്തത്തി (മനസ്സി)ലുള്ള, പ്രവേശിച്ചിപ്പോൾ. I confirmed each one on the images. ഈജിപിതിൽ (p. 2291, commentary only) is rendered "Egypt". These are letter slips read by sense, with no TN. Accepted.
7. Table mapping: accepted.
8. Renderings: ധന്യമാക്കുക "avail" (for أُغۡنِي / يُغۡنِي, with the bracketed തടുക്കുക "ward off"), ഭരമേൽപിക്കുക "entrust", (പടി) വാതിൽ "(gateway) door", വാലിയക്കാർ "serving-lads" (as in part 03), സൂത്രം "device", കണ്ണേറ് "the evil eye", കൻആൻ "Canaan", ബിൻയാമീൻ "Binyamin". Accepted.
9. Supplied subjects: "they used not to give" (p. 2291 നൽകാറില്ലായിരുന്നു), "the servants" as the ones who had put the goods in the bundles (p. 2296 ഇട്ടുകെട്ടിയിരുന്നതായി, from p. 2293), and "He" (Allah) for പ്രസ്താവിച്ചതിന്റെ (p. 2299). All the verbs are active. Accepted.
10. Sentences that mix the author's words and reported speech (pp. 2292, 2293, 2294, 2295, 2296–2297, 2297) are kept as printed. Accepted.
11. Colons before "such things he stated decisively" (p. 2293), "so they also gave in reply" (p. 2293) and "so he stated decisively" (p. 2297). None of these colons is printed. They follow the settled practice for എന്ന് / എന്നൊക്കെ reported speech: Hud 05 "so he gave forewarning", Hud 06 "such things the angels made known", Yusuf 01 "such and so forth they made the father believe", Yusuf 03 "thus they began to say". Kept.
12. Mirrored punctuation: the single dash on p. 2299 ("…sons of one father- enter"), the stray stop on p. 2297 ("…will it. Saying such things"), the open bracket on p. 2299 that closes with no stop on p. 2300, "(is it not)" with no stop in v. 65, and the dashes on p. 2293 and p. 2294. Accepted. The p. 2298 dash before the comma is not in the image (correction 2).
13. p. 2299: "See his words beginning **وَمَآ أُغۡنِي عَنكُم** (…) up to the end of the 67th verse." The print puts നോക്കുക ("see") at the end. Moving the imperative to the front is the only change. The Arabic, its bracketed translation and "up to the end of the 67th verse" keep the author's order. It is faithful, and accepted.
14. v. 68 wording: checked against the panel. Accepted.

## Corrections (before → after)

1. pp. 2296–2297: "back safely. *[p. 2297]* If he too is there" → "back safely. If he too *[p. 2297]* is there". അവനും ends p. 2296 and കൂടിയുണ്ടായാൽ begins p. 2297.
2. p. 2298: "one and the same way of entry-, and must be" → "…way of entry, and must be". In the image there is only a comma after ആയിരിക്കരുതെന്നും (300 dpi crop). The text layer's "-," is not printed.
3. p. 2298: "When the sons were setting out, intending some purpose, as is described below, Ya'qub (a) advised them" → "When the sons were setting out, Ya'qub (a), intending some purpose, as is described below, advised them". കരുതിക്കൊണ്ട് goes with the subject of ഉപദേശിച്ചു. The purpose is Ya'qub's (the need discussed below), and the old order read as the sons'.
4. pp. 2298–2299: "realities of this kind *[p. 2299]* are the greater part" → "realities of this kind are *[p. 2299]* the greater part". അറിയാത്തവരാണ് ends p. 2298.
5. p. 2299: "And Ya'qub (a) has specially reminded … moreover...." → "Ya'qub (a) has specially reminded … moreover....". താനും was rendered twice. "moreover" is kept in its printed place.
6. v. 65 `en`: "And we will bring food for our family" → "We will bring food for our family". No connective is printed at the start of this sentence.
7. v. 67 `en`: "(matters); and those who entrust" → "(matters); those who entrust". The panel has no connective here.

## Open DOUBTs and TNs

- 0 DOUBTs, 0 TNs. I found nothing that needs one.

## New terms

ധനകാര്യമേധാവി "head of the finances"; അമരക്കാരൻ "helmsman"; സൂത്രം "device"; കണ്ണേറ് "the evil eye"; കരിങ്കണ്ണ് "(the black eye)"; ധന്യമാക്കുക "avail" (أغنى); ഒരുക്കുസാമാനം "outfitting goods"; വാഹനക്കെട്ടുകൾ "saddle-packs".

## Points for the reviewer

- p. 2299: കരിങ്കണ്ണ് is rendered literally as "(the black eye)". In English "a black eye" usually means a bruise. Say if you prefer another wording, such as "(the dark eye)".
- p. 2292: അറിവും പരിചയവും നടിച്ചതുമില്ല is rendered "did not feign knowledge or acquaintance either". Yusuf did know them, so "did not show" may read better.
- v. 64: the space in കാ(ത്തുരക്ഷി) ക്കുന്നവനായി is kept as printed (point 5).
- v. 67: താനും (for the وَ of وَمَآ أُغۡنِي) is rendered "‘And I will not ward off …" at the start of the sentence. In v. 68 and on p. 2299, താനും is "moreover" at its printed place.

## Script checks

- 11 of 11 verse `ml` and 144 of 144 table `ml` read against the images.
- All 144 `ar` are byte-exact, in order, and join to vv. 58–68. 4 of 4 bold Quran segments are byte-exact. No Malayalam letters inside any Arabic.
- Honorifics: ﷺ 0, (r) 1, (a) 16.
- `npm run check`: passes (exit 0).
