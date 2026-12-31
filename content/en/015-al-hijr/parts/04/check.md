# Check: Al-Hijr part 04 (explanatory note "ജിന്നും ശൈത്വാനും", first portion)

An independent checker session checked this part on 2026-12-31. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. For models I used the Al-Baqarah 07 explanatory note and the Al-Hijr part 01–03 checks.

## What was compared

- **Source.** `/mnt/project-files/15. Al-Hijr.pdf`, PDF pp. 40–52 = book pp. 2476–2488 (book page = PDF page + 2436). I rendered every page myself at 150 dpi (gray) and read each one in full. I compared every heading, sentence and footnote of `commentary.md` with the images, in order. I used 250–500 dpi crops for the Arabic on pp. 2477, 2478, 2479, 2480, 2482, 2483, 2484, 2485 and 2486, and 1000 dpi for the p. 2484 فتخ. I used the text layer (ml2uni) for spelling only. The site text (015_annex) was an aid only, to confirm the order of the two Munjid entries in the p. 2480 footnote.
- **Scope.** The part starts with the running head "വ്യാഖ്യാനക്കുറിപ്പ്" and the title "ജിന്നും ശൈത്വാനും (الجن والشيطان)" on p. 2476. It ends on p. 2488, line 4, "… ഇവക്കുള്ള മറുപടികൾ താഴെ വിവരിക്കുന്നതിൽനിന്ന് മനസിലാക്കാം:-". Below that line is the sub-heading "‘റസൂൽ’ എന്ന് ആർക്കെല്ലാം പറയാം?", where the replies begin (part 05). The arguments and the line that announces the replies belong together, so the later boundary is right (translator's point 1). Confirmed.
- **Headings.** The print has "വ്യാഖ്യാനക്കുറിപ്പ്" as a small line above a large "ജിന്നും ശൈത്വാനും (الجن والشيطان)". The two `###` lines and the part.json title "Explanatory Note: The Jinn and Shaitan (1)" follow Al-Baqarah 07 (point 2). There are 7 sub-headings, all present and in order.
- **Page markers.** There are 13 markers, 2476–2488, one per page. Each stands where its page begins, or at the nearest clause boundary: 2477 before "are the only basis" (അറിവുകളും opens p. 2477); 2481 after the 18:50 Arabic, which runs over the page; 2483 after ‘Mahshar’, which is split across the pages (മഹ്ശ|റിൽ); 2484 before "the Prophet has approved" (point 9). Confirmed.
- **Quran Arabic (byte-exact).** I ran a script with plain `seg in verse` and no normalisation. All 25 bold Quran segments occur byte for byte: 55:14, 55:15, 15:26, 15:27, 38:76, 21:37 ×2, 7:27, 18:50, 72:4, 72:14, ٱلشَّيۡطَٰنُ, ٱلشَّيَٰطِينَ, كَانَ مِنَ ٱلۡجِنِّ, 15:27 slice, 6:112 slice, 17:27, 2:14, 6:130, 55:56, 18:50 slice, 41:25, 72:6 slice. None needed re-copying. الله اعلم is also bold. All other Arabic is plain.
- **Honorifics.** I counted these on the images. ﷺ: 4 (p. 2481 ×2, p. 2486, p. 2487). (r): 9 (p. 2483 ×3, p. 2484 ×2, p. 2485, p. 2486 ×3). (a): 2 (Adam p. 2478, Sulaiman p. 2482). "the noble Prophet": 1 (നബിതിരുമേനി, p. 2484). The bare നബി on p. 2483 (the hadith) and p. 2484 ×2 has no ﷺ on the image. The English has the same counts.

## Translator's points, decided

1. Scope: the later boundary (p. 2488) is accepted. See above.
2. "Shaitan" for ശൈത്വാൻ, "Satan" for പിശാച്, "devils" for പിശാചുക്കൾ: these match earlier parts (Al-Baqarah 07 "Satan (Shaitan)"; the earlier check notes give പിശാച് "Satan" and പിശാചുക്കൾ "the devils"). The title and the two-line heading are accepted.
3. p. 2477 dictionary line: the entries ألجنة : الستر (മറ) and then ألجنين : … (എല്ലാറ്റിൽ …) are in logical order. Each gloss follows its own entry, so the order is accepted. I confirmed the stray ز in الرحمز at 400 dpi; the TN stays.
4. Footnote placement: every printed footnote is present: p. 2477 (*); p. 2478 (*), (**); p. 2479 (*); p. 2480 (*); p. 2483 (*) to (*****); p. 2484 (*); p. 2485 (*), (**); p. 2486 (*), (**). Each Note block follows the paragraph that holds its marker. Accepted.
5. p. 2480 footnote: the order انس ضد وحش, then الانس ـ بالضم ـ خلاف الفور, is confirmed on the image and the site text. كالو حش and ضدا are kept as printed.
6. p. 2479 letter groups: "(ا ن س" with its bracket left open, then ج ن ن, و ح ش, ن ف ر, all as printed. Accepted.
7. p. 2483 "( ജ1ന1 )": these broken glyphs are the start of the gloss "(ജിന്നി|ന്റെയും ഇൻസിന്റെയും സമൂഹമേ", and the line goes on with "ന്റെയും". Rendering it normally, with no TN, is right.
8. The hand-typed Quran words are in data-file form. For "(وذرية)" on p. 2482, item (9), the printed word differs from the verse: it is the bare noun, not وَذُرِّيَّتَهُۥٓ. It cannot take the data form, so it stays plain, and I added a TN (abridged/differing-wording rule; correction 5).
9. Marker placement: accepted (see above). The 2483 marker moved with the sentence fix (correction 6).
10. Supplied subjects: "one" (impersonal forms), "they" (the deniers), "the Quran"/"He" in argument (3) on p. 2487, "we" for the author. Each comes from its context. Accepted.
11. Renderings: ബുദ്ധി "intellect", യുക്തി "reason", വൈദികം "scriptural", ഉപമാലങ്കാരം "figure of simile", സാദൃശ്യാലങ്കാരം "figure of resemblance", ചൂളമണ്ണ് "kiln-baked earth", ‘ചലചല’ kept, ഇങ്ങോട്ട്/അങ്ങോട്ട് "(from there)"/"(from here)", ഖുറാഫാത്ത് "fables" (5 earlier uses), ബാങ്ക് "the call to prayer" (4 earlier uses), ദൂതന്മാർ "messengers" with ദൈവദൂതന്മാർ "divine messengers", കാര്യകർത്താക്കൾ "ones in charge of affairs" (settled), ബന്ധുക്കൾ "kinsmen". The glossary has no entry for any of these. Accepted. നാടൻ-കാടൻ "countryman-forest-dweller" is accepted; see the reviewer point on കാടൻമാർ "savages" on p. 2488.
12. Mirrored spacing and quote quirks: all checked on the images. Accepted, no TNs.
13. Spelling slips (സൂജൂദ്, മുതലയവയാണ്, വേറെതന്നെയാണന്ന്, മുന്നക്ഷരങ്ങൾ, ഭാഗങ്ങല്‍) are rendered by sense. None changes the meaning. Accepted.
14. Transliterations of book and personal names match the print. Accepted.

## Corrections (before → after)

1. p. 2476: a line break in the middle of the paragraph ("Allah's words , and⏎the knowledge") was joined.
2. p. 2478, Shaitan meaning 2: "An evil-natured insolent one among men, or among jinn, or among living beings, who is." → "Among men, or among jinn, or among living beings, an evil-natured insolent one." The dangling "who is" was removed; the order follows the print (മനുഷ്യരിലോ, ജിന്നിലോ, ജീവികളിലോ, ഉള്ള ദുഷിച്ച ധിക്കാരശീലൻ).
3. p. 2478, Hijr 27 gist: "We had created the jinn too before" → "We have created the jinn too before". The print has സൃഷ്ടിച്ചിരിക്കുന്നു, so the tense follows the print.
4. p. 2479, item 1: the dashes now enclose what the print encloses: "the human race-no meaning whatever such as would come to be- ‘countryman’, or ‘civilised’ is seen" → "the human race-such as would come to be ‘countryman’, or ‘civilised’- no meaning whatever is seen" (…അല്ലാതെ-‘നാടനെ’ന്നോ, ‘പരിഷ്കൃതനെ’ന്നോ വരത്തക്ക- യാതൊരർത്ഥവും).
5. p. 2482, item (9): added "[TN: the print has وذرية ("and progeny"); Al-Kahf 50 has وَذُرِّيَّتَهُۥٓ ("and his progeny").]".
6. pp. 2482–83, meaning: "‘Mahshar’ (*) in which a question is contained that Allah asks the jinns and men, the 128th verse …" said that Mahshar contains the question. The print says the verse contains a question that Allah asks at Mahshar (‘മഹ്ശറിൽ’ (*) വെച്ച് … ചോദിക്കുന്ന ഒരു ചോദ്യം അടങ്ങിയ സൂറഃ അൻആമിലെ 128-ാം വചനവും …). The new text: "The 128th verse in Surah: An'am [DOUBT], which contains a question that Allah asks the jinns and men at ‘Mahshar’ [p. 2483] (*), and a hadith are what Bukhari (r) has mainly quoted". I also corrected the DOUBT's wording. It said 6:128 "begins يَٰمَعۡشَرَ ٱلۡجِنِّ", but in the data file 6:128 begins وَيَوۡمَ يَحۡشُرُهُمۡ جَمِيعٗا, so the DOUBT now says it "also addresses يَٰمَعۡشَرَ ٱلۡجِنِّ, on the day He gathers them all".
7. p. 2484: (فتح الباري …) → (فتخ الباري …), as printed (خ, checked at 1000 dpi), with "[TN: the print has فتخ; فتح الباري (Fathul Bari) is meant.]".
8. p. 2485: من تفسير الرازي → من تفسير الرازى (undotted final ى on the image, checked at 500 dpi).
9. p. 2486: من تفسير المنار ج٨ → من تفسيرالمنار ج٨ (written joined, as printed).
10. p. 2487: "not intellect,-or reason" → "not intellect,or reason". The dash was not printed (ബുദ്ധിയോ,യുക്തിയോ); the missing space is mirrored.

## Open DOUBTs and TNs

- 6 DOUBTs: p. 2477 ‘ജിന്ന് ജിന്നത്ത്’ (الجن , الجنة), where the site has ജാന്ന്; p. 2478 പിശാച്/സാത്താൻ, both "Satan"; p. 2479 പാകത "maturity"; p. 2480 footnote الفور (النفور?); p. 2483 128th vs 130 (wording corrected); p. 2486 footnote AH 1335 / CE 1936.
- 4 TNs: p. 2477 الرحمز; p. 2482 الاعراف : ١١٢ for 6:112 (checked on the image and the data file: the phrase is in 6:112; 7:112 is يَأۡتُوكَ بِكُلِّ سَٰحِرٍ عَلِيمٖ); p. 2482 وذرية (new); p. 2484 فتخ (new).

## New terms

- ഉപമാലങ്കാരം "figure of simile"; സാദൃശ്യാലങ്കാരം "figure of resemblance"; ബുദ്ധിലോകങ്ങൾ "worlds of intellect"; അധോലോകാത്മാക്കൾ "netherworld spirits"; ചൂളമണ്ണ് "kiln-baked earth"; നാടൻ-കാടൻ "countryman-forest-dweller".

## Points for the reviewer

- p. 2488: കാടൻമാർ is rendered "savages", while the same word in the p. 2479 pair നാടൻ-കാടൻ is "forest-dweller". "Forest-dwellers" would keep the link between the two passages.
- p. 2478 Rahman gist: the print has no stop after "മനുഷ്യനെ സൃഷ്ടിച്ചു", so the English "created man from pure fire unmixed with smoke He also created the jinn" runs on, as the print does. The Malayalam accusative ജിന്നിനെയും makes the sense clear; the English depends on "He also".
- p. 2482: ജിന്നുകളിലെ പിശാചുക്കളെ ഉദ്ദേശിച്ചും ("intending the devils among the jinns as well") is rendered as printed, under a heading about devils among men. It reads as "used for jinn devils as well as for men".

## Script checks

- 25 bold Quran segments byte-exact (plain substring test, no normalisation); الله اعلم bold.
- Honorifics: ﷺ 4, (r) 9, (a) 2, "the noble Prophet" 1.
- `npm run check`: passes (exit 0).
