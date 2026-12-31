# Check: Al-Hijr part 06 (explanatory note "ആകാശത്തുനിന്ന് പിശാചുക്കളുടെ കട്ടുകേൾക്കൽ", whole note)

An independent checker session checked this part on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. For decisions I used the part 04 and 05 checks.

## What was compared

- **Source.** `/mnt/project-files/15. Al-Hijr.pdf`, PDF pp. 62–74 = book pp. 2498–2510 (book page = PDF page + 2436). I rendered every page myself at 150 dpi (gray) and read each one in full. I compared every heading, sentence and footnote of `commentary.md` with the images, in order. I used 250–500 dpi crops for the p. 2500 شهاب, the p. 2501 "...." and قُلۡ أُوحِيَ إِلَيَّ, the p. 2501 footnote (فى / الباري), the p. 2504 footnotes and the p. 2507 ما يرجم به. I used the text layer (ml2uni) for spelling only. The site text (015_annex, line 375) was an aid only, for the logical order of the p. 2504 footnote Arabic.
- **Scope.** The part starts with the running head and the large title "ആകാശത്തുനിന്ന് / പിശാചുക്കളുടെ കട്ടുകേൾക്കൽ / (استراق الشياطين من السمآء)" on p. 2498. It ends on p. 2510 with "… നല്ലപോലെ മനസ്സിലാക്കാം. ومن الله التوفيق". The rest of p. 2510 is blank. The note has no sub-headings, so the whole note is one part. The obituary on pp. 2511–12 is left for the next part (translator's point 1). Confirmed.
- **Page markers.** There are 13 markers, 2498–2510, one per page, each where its page begins: 2499 after 15:17 (15:18 opens p. 2499); 2500 after ‘Mala'ul A'la’(\*) (കയ|റിച്ചെന്നു); 2503 inside the tafsir list, after "translation(English)" (ഇം|ഗ്ലീഷ്); 2505 inside Wajdi's quotation (ആ|ഉന്നതലോക); 2509 after 26:222, which runs over the page; 2510 inside the last sentence of p. 2509 (വിവരി|ച്ചിട്ടുള്ള). Accepted (point 2).
- **Quran Arabic (byte-exact).** I ran a script with plain `seg in verse` and no normalisation. All 44 bold Quran segments occur byte for byte (the translator's report said 53; the count is 44): 15:16, 15:17 ×2, 15:18, 37:6, 37:7 ×2, 37:8, 37:8 slices ×2, 37:9, 37:9 slice, 37:10, 72:8, 72:8 slices ×2, 72:9, 72:1 slices ×2, 27:65 slice, 72:26, 72:27, 38:64, قُلۡ, 38:69, 38:70, 38:71, 67:5, 67:5 slice, 41:12 slice, 52:38, 28:49 slice, 30:35, 37:156, 37:157, 26:210, 26:211, 26:212, 26:221, 26:222, 26:223, 72:1, 72:2, 46:29 slice. None needed re-copying. The bold formulas are والله الموفق, سبحان الله, ان شاء الله and ومن الله التوفيق.
- **Honorifics.** I counted these on the images. ﷺ: 13 (p. 2498 ×1; p. 2501 ×5, one in the footnote; p. 2502 ×2; p. 2503 ×1; p. 2505 ×1; p. 2506 ×1; p. 2510 ×2). (r): 14 (p. 2501 ×7; p. 2506 ×4; p. 2507 ×2; p. 2508 ×1). (a): 1 (Adam, p. 2505). "the noble Prophet": 6 (p. 2498 നബി തിരുമേനിﷺ; bare തിരുമേനി p. 2501 ×4, p. 2502 ×1). "the noble Rasul ﷺ": 1 (p. 2510). The bare നബി on p. 2499 ("നബി ക്വുർആൻ പാരായണം"), p. 2502 ("നബി വചനങ്ങളുടെയും") and p. 2508 ("നബി യുടെ കാലം", with a gap but no mark) has no ﷺ on the image. The English has the same counts.

## Translator's points, decided

1. Scope: confirmed (see above).
2. Page markers: confirmed (see above).
3. Arabic glosses: the print sets all hand-typed Arabic in the same bold naskh: formulas, and also plain terms such as (سوق عكاظ), (نخلة), (متفق), (البخاري). So bold type in the print does not mark a Quran quotation. شهاب (pp. 2500, 2504), الملأ, الاعلى and الملأ الاعلى are words being discussed, and they stay plain. لا يسمعون الى الملأ الاعلى (p. 2504) and وانا لمسنا السماء (p. 2505) are quoted as the verse's words. They are equal to 37:8 words 1–4 and 72:8 words 1–3, so they take the data form, bold, with no TN. Accepted. The الخ after the 72:8 slice is now plain, as in earlier parts and as for the p. 2510 فقالوا يا قومنا الخ (correction 3).
4. RTL order: (سوق عكاظ) in logical order is accepted. On p. 2501 the "...." stands between ﷺക്ക് and the Arabic, and the English keeps that visual place. The p. 2504 footnotes in logical (reading) order, as the site text also has them, are accepted.
5. Footnotes: all 7 printed footnotes are present (pp. 2499, 2501, 2503, 2504 ×2, 2505, 2506). The two p. 2504 notes and the p. 2505 note stand in one place, after the paragraph that holds the p. 2505 marker, because the p. 2504 paragraph runs over the page. Accepted. I confirmed فى (no dots) and الباري (dotted) at 500 dpi, and كانوايمكنون written joined on p. 2508.
6. Mirrored print quirks: all checked on the images. Accepted, with no TNs.
7. Spelling slips rendered by sense: none of them changes the meaning. Accepted.
8. p. 2502, the 72:27 gloss "But of it-of what He discloses to messengers -through the front": the dashes are printed and the apposition reads as printed. Accepted with no DOUBT.
9. Supplied subjects: each one comes from its context (p. 2503 "I" for Tantawi's own words; p. 2508 "he let him go" after the printed example "he removed him"; the p. 2506 "We" in the 37:7 gist). Accepted.
10. p. 2507 പത്ത് പതിനാല് "ten to fourteen": the Malayalam is an idiom for an approximate count, and "ten fourteen" is not English, so "to" is kept as part of the rendering. See the reviewer point.
11. "(one)" for the printed (ഒരു) in the 37:10 gloss: accepted.
12. ലക്ഷ്യം p. 2498 "aim" (of this note; the sense is clear, so no DOUBT); ആധാരമാക്കിക്കൊണ്ട് p. 2503 "taking as basis": accepted. The standing DOUBT stays for ലക്ഷ്യങ്ങൾ on p. 2503.
13. Renderings: these are consistent with Al-Hijr part 01 (vv. 16–18: "planetary spheres", "driven away", "flame of fire") and with earlier "astrologers". The glossary has no entry for any of them. Accepted. ഗണിതക്കാർ "reckoners" fits here (the astrologers' kin). Al-A'raf part 18 (book p. 1759) renders ഗണിതക്കാർ "mathematicians" with a DOUBT, in a different context.

## Corrections (before → after)

1. p. 2505: "to create Adam (a)" → "to create the Prophet Adam (a)" (settled practice; Al-Hijr parts 02, 04 and 05).
2. p. 2505, 38:69 gloss: "(On the occasion when they were carrying on a dispute about Mala'ul A'la I had not any knowledge.)" → "(About Mala'ul A'la on the occasion when they were carrying on a dispute I had not any knowledge.)". The print has മലഉൽ അഅ്ലായെക്കുറിച്ച് first. The old order made "about Mala'ul A'la" the topic of the dispute, but the author's argument is that the Mala'ul A'la are the ones disputing. No commas were added.
3. p. 2505: "(**…ٱلسَّمَآءَ** **الخ**)" → "(**…ٱلسَّمَآءَ** الخ)". الخ is plain, as in earlier parts.
4. p. 2507: (ما يرجم به) → (مَا يُرجم بِه). The print has a fatha on م, a damma on ي and a kasra under ب (checked at 300 dpi).

## Open DOUBTs and TNs

- 5 DOUBTs, kept: p. 2502 ജീവിച്ചിട്ടുണ്ട് (the hadith's sense is probably "has been born"); p. 2503 ലക്ഷ്യങ്ങൾ "evidences" (standing); p. 2505 the Arabic-only footnote (likely meaning given); p. 2506 the footnote's عائش vs ആഇശഃ above; p. 2509 കറ്റുകെട്ടുന്നവരും "binders of sheaves" (it is printed clearly; a word for "fabricators of lies" may be meant).
- 1 TN, kept: p. 2510 فقالوا يا قومنا. I verified it in the data file: 46:30 begins قَالُواْ يَٰقَوۡمَنَآ, without ف. The preceding فلما قضى ولوا الى قومهم منذرين is the end of 46:29, and it is in data form.

## New terms

- ജോത്സ്യൻമാർ "astrologers"; പ്രശ്നക്കാർ "diviners"; ഗണിതക്കാർ "reckoners"; കൊള്ളിമീൻ "shooting star"; പതിസ്ഥലങ്ങൾ "lurking places"; മലഉൽ അഅ്ലാ "Mala'ul A'la"; ദുർബോധനം "evil suggestion"; ദുർമന്ത്രം "evil incantation"; വ്യാജവാദികൾ "false claimants"; ഉൽക്കകൾ "meteors".

## Points for the reviewer

- p. 2507: പത്ത് പതിനാല് is rendered "ten to fourteen". The "to" is not printed, but the idiom needs it in English.
- p. 2505: the 38:69 gloss now keeps the print's order ("About Mala'ul A'la on the occasion when they were carrying on a dispute I had not any knowledge."). Without commas, the English stays as open as the Malayalam.
- pp. 2500, 2504: شهاب is set in the print's bold naskh, like all hand-typed Arabic in this book. It is kept plain as a discussed word, not a Quran quotation.
- p. 2509: on the DOUBT for കറ്റുകെട്ടുന്നവരും, the verse's أَفَّاك means "great liar".

## Script checks

- 44 bold Quran segments byte-exact (plain substring test, no normalisation); 4 bold formulas.
- Honorifics: ﷺ 13, (r) 14, (a) 1, "the noble Prophet" 6, "the noble Rasul" 1.
- Markers 2498–2510, one each; 7 Notes; 5 DOUBTs, 1 TN.
- `npm run check`: passes (exit 0).
