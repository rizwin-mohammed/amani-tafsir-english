# Check: At-Tawbah part 07 (verses 40–50; end of Section 6 and Section 7)

Checked on 2026-12-28 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 1953–1964 are PDF pp. 58–69 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. 300 dpi crops were used for «47» നിങ്ങളുടെ ഇടയിലുള്ള and the ZWNJ in വരുന്നത്‌വരെ (v. 48 table), and a 600 dpi crop for جُنُود (p. 1955). The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 06 ends on p. 1953 with "… നബിﷺ ഉപമിച്ചിരിക്കുന്നത് ഇവിടെ പ്രസ്താവ്യമാകുന്നു.". This part starts just below it with panel «40», with no [p. 1953] marker (part 06 has it). It ends at the top of p. 1964 with "… ഇതിന് ഇങ്ങിനെ മറുപടി നൽകുവാൻ നബിﷺയോട് അല്ലാഹു കൽപിക്കുന്നു:-", above panel «51». Nothing in between is missing and nothing is added.
- **Groups.** [40] (panels pp. 1953–1954, table and commentary p. 1954), [41] (p. 1956), [42] (p. 1957), then "വിഭാഗം - 7" on p. 1958 as "### Section – 7", [43] (p. 1958), [44–45] (panels pp. 1958–1959), [46] (pp. 1959–1960), [47] (pp. 1960–1961), [48] (p. 1961), [49] (p. 1962), [50] (p. 1963). The part stops after the group 50 commentary.
- **Page markers.** 1954–1964, one per page.
  - 1954 stands at the start of the verse 40 commentary (p. 1953 holds the end of part 06 and panel «40»).
  - 1955 stands inside "the *[p. 1955]* mouth of the cave", as the print breaks "ഗുഹാമു|ഖത്ത്".
  - 1956 stands before "Allah states", as the print breaks "സ്ഥലങ്ങ|ളിൽ അല്ലാഹു പ്രസ്താവിക്കുന്നുണ്ട്".
  - 1957 stands after "Even if weapons and equipment were few,", as p. 1957 opens with -ന്നാലും (end of കുറവായിരുന്നാലും).
  - 1958 stands before "But, it is because the journey …", as p. 1958 opens with -രുന്നു (end of പോരുമായിരുന്നു).
  - 1959, 1960, 1961, 1964 stand at the start of the commentaries of [44–45], [46], [47], [50].
  - 1962 stands before "-making attempts", as p. 1962 opens with "-കുഴപ്പങ്ങളുണ്ടാക്കുവാൻ".
  - 1963 stands before the opening quote of Jadd ibn Qais's question; p. 1962 ends "… ചോദിക്കുകയുണ്ടായി: ‘മഞ്ഞ വർഗക്കാരോട്" and the English word order puts "the yellow race" at the end of the question.
- **Footnotes.** 2, both on p. 1963: (\*) on the yellow race / بنو الاصفر and (\*\*) "my mind will falter". Both follow the paragraph that ends "… രിവായത്തുകൾ വന്നിരിക്കുന്നു.".
- **Malayalam.** Every `verses.json` `ml` (11 verses) and every `words.json` `ml` (153 entries) was compared with the images, and they match. This includes എനിയും and the missing stop after ചെയ്തിരിക്കുന്നു («40», «43»); "ഭാരമുള്ളവരായും,കൊണ്ട്" with no space and ചെയ്‌വിൻ («41», ZWNJ as An-Nisa' part 19); "(ഒഴിവാകുവാൻ).അല്ലാഹു" with no space («44»); "(എങ്ങും ഉറക്കാതെ)" («45»); "നിങ്ങളുടെ ഇടയിലുള്ള അവർ" and "ഉണ്ട്താനും" («47», 300 dpi); (നബിയെ) without േ («48»); "അല്ലാ (അറിഞ്ഞേക്കുക) !" with its space and the unclosed quote («49»); "നിങ്ങളിലുണ്ട്താനും" and "(അധികമാക്കുക.)" (v. 47 table); വരുന്നത്‌വരെ (v. 48 table; 300 dpi shows the separated virama).
- **Word tables.** Each verse's `ar` entries, joined in order, equal the verse in `data/quran-uthmani.json` with the pause marks dropped (script). Every pairing was checked against the gloss that follows it on the image.
- **Quran Arabic (byte-exact check).** A script (`ck-009-p07/quran.py` in the scratch folder) checked, with plain `seg in text` and no normalisation, every bold Arabic segment and every `words.json` `ar`. All 6 bold segments are byte-exact in their verse: إِذۡ يَقُولُ لِصَٰحِبِهِۦ, فَأَنزَلَ ٱللَّهُ سَكِينَتَهُۥ عَلَيۡهِ, وَأَيَّدَهُۥ بِجُنُودٖ لَّمۡ تَرَوۡهَا ×2, وَجَعَلَ كَلِمَةَ ٱلَّذِينَ كَفَرُواْ ٱلسُّفۡلَىٰ (9:40) and عَفَا ٱللَّهُ عَنكَ (9:43). All 153 `ar` are byte-exact in their verses. The references (3:124; 33:9; 9:26) on p. 1956 have no Arabic.
- **Non-Quran Arabic** (plain, not bold): جُنُود (p. 1955, see point 2), فتنة (p. 1963, unvowelled) and بنو الاصفر (footnote).
- **Honorifics.** ﷺ 23: p. 1954 2, p. 1955 11, p. 1956 1, p. 1958 3, p. 1960 1, p. 1962 1, p. 1963 1, p. 1964 3. (r) 12: Abu Bakr Siddiq (p. 1954); p. 1955 8 (Abu Bakr ×5, Anas, Siddiq, Ibn Kathir); Tabarani and Ibn 'Abbas (p. 1962); Jabir (p. 1963). (a) 0. The English has the same counts. നബി with no ﷺ (p. 1954 ×2, the Badr sentence on p. 1955) stays "the Prophet" with no ﷺ. Bare തിരുമേനി (p. 1958) is "the noble Prophet" with no ﷺ.

## Translator's points, decided

1. **Boundaries; stopping after group 50.** Confirmed (see above).
2. **جُنُود bold vs plain.** Now plain. The print sets it bold, and its letters occur inside the verse's بِجُنُودٖ. But it is the bare word form, without the ب and the tanwin of the verse. Part 05 kept أَحْبَار and رُهْبَان plain for the same reason ("word forms, not the verse's …"). The 600 dpi crop shows جُنُود with no vowel on the dal, as typed.
3. **فتنة plain.** Kept: unvowelled, and not the verse's ٱلۡفِتۡنَةِ.
4. **വാക്യം "sentence".** Kept, in «40», its table (كَلِمَةَ "the sentence", وَكَلِمَةُ ٱللَّهِ "the sentence of Allah"), the p. 1956 commentary and the hadith. Earlier tables render വാക്യം "sentence" (e.g. "by His word (sentence - command)s"). In Ali 'Imran parts 04, 05 and 07 the English has "word" for كلمة. Here the book's Malayalam is വാക്യം, so the English follows the Malayalam. Reviewer point 1.
5. **«40» brackets.** "His (own) peace (of mind)" split the single printed bracket "(വക മനഃ)" into two. Now "His (own mental) peace", one bracket as printed. "a (kind of) armies" mirrors "ഒരു (തരം) സൈന്യങ്ങളെ" (cf. "one (kind of) ayah (verse)s" in an earlier table) and is kept.
6. **«47» "നിങ്ങളുടെ ഇടയിലുള്ള അവർ".** The 300 dpi crop confirms ഇടയിലുള്ള ("who are among you"). The table glosses خِلَٰلَكُمۡ as നിങ്ങൾക്കിടയിലൂടെ ("through your midst"). The printed panel reads sensibly, so it is rendered as printed ("they, who are in your midst, will indeed rush about") with no TN. Reviewer point 2.
7. **Printed spellings.** Confirmed as printed (see Malayalam).
8. **Mirrored print quirks; slips by sense.** These are kept with no TN: the missing stops in «43» and «46»; the unclosed quotes in «49», in the Ibn Kathir sentence (p. 1955) and in the Jadd ibn Qais riwayah (p. 1963); the dashes "-basing only on their words-", "especially-in the early periods … Uhud -making", "will I not- do not let it come to that-", "early on itself- therefore … -". ഉറക്കാതെ («45», for ഉറയ്ക്കാതെ) is rendered by sense, "(without settling anywhere)".
9. **Supplied subjects.** p. 1962: the print has no subject for "തബൂക്കിലേക്ക് പടയെടുപ്പിനുദ്ദേശിച്ചപ്പോൾ … ചോദിക്കുകയുണ്ടായി", so "When the Prophet intended" supplies the implied subject. It has no ﷺ, because none is printed. The translator's other supplied subjects are kept ("He said", "He states", "He speaks", "He explains", "Men fight"). Four more active verbs had been made passive and are now active with the implied subject, Allah (corrections 3–6). Passives in the print stay passive ("has been indicated", "has been given interpretation", "was revealed", "when it was asked").
10. **Renderings.** These are kept: അല്ലാ (അറിഞ്ഞേക്കുക) "Nay (know well)" (cf. "nay (know)" in an earlier table); കുഴപ്പം "disorder" (as earlier tables); പ്രതാപശാലി "Majestic" and അഗാധജ്ഞൻ "Profoundly Knowing" (as all earlier tables); ദേഹങ്ങൾ "selves"; വിഭവം "goods"; the names. New: സാത്വികന്മാർ "good-natured people" (reviewer point 3), ഏഷണി "tale-bearing", അസുഖമുണ്ടാക്കുക "cause discomfort", മുദ്രാവാക്യം "slogan".
11. **Word-table tenses.** Kept as printed where they read as printed. Conditional ചെയ്തിരുന്നു is "would indeed have …", as earlier tables (لَّٱتَّبَعُوكَ). لَخَرَجۡنَا ചെയ്യും "we will indeed go forth" is kept. Two v. 47 glosses said "would" for a printed future and now say "will" (correction 13).
12. **«45» phrasing.** "It is only that group who seek permission from you" → "It is only the group who seek permission from you": യാതൊരു കൂട്ടർ is a correlative ("the group who …", as part 01 "the group with whom"); "that" read as an unprinted ആ.
13. **"and" only for -ഉം.** Confirmed in the table glosses. No "and" stands where no -ഉം or connective is printed.
14. **Page markers, footnotes, honorifics, തിരുമേനി.** Confirmed (see above).
15. **Quran segments; tables join to verses.** Confirmed by script.

## Corrections made (before → after)

1. «40» (verses.json): "His (own) peace (of mind)" → "His (own mental) peace" (one printed bracket, "(വക മനഃ)").
2. «45» (verses.json): "It is only that group who seek" → "It is only the group who seek".
3. p. 1955: "is indeed that this has been said with reference to His helping" → "is indeed that He has said this with reference to His helping" (പറഞ്ഞിരിക്കുന്നത്, active).
4. p. 1955: "only the cave event has been given as an example here" → "He has given only the cave event as an example here" (ഉദാഹരിച്ചിട്ടുള്ളൂ, active).
5. p. 1955: "For angels having been sent down in the cave event" → "For His having sent down angels in the cave event" (ഇറക്കിയിട്ടുണ്ടെന്നുള്ളതിന്, active).
6. p. 1955: "About angels having been sent down in the battle of Badr" → "About His having sent down angels in the battle of Badr" (ഇറക്കിയതിനെപ്പറ്റി, active).
7. p. 1955: "that Allah has held up as an example" → "that Allah held up as an example" (എടുത്തുകാട്ടിയത്, past).
8. p. 1955: "**جُنُود**" → "جُنُود" (plain; point 2).
9. p. 1956 hadith: "Whoever fights in order that the sentence of Allah itself may be the highest" → "Whoever fought in order that the sentence of Allah itself may be high" (ചെയ്തുവോ, past; ഉന്നതമായതായിരിക്കുവാൻ, not ഏറ്റം ഉന്നതം).
10. p. 1957: "or whether there are some hardships or other" → "or whether there are a few hardships" (കുറച്ചൊക്കെ വിഷമങ്ങൾ).
11. p. 1958: "Allah has pardoned having done so" → "Allah has granted pardon for having done so" (മാപ്പാക്കിത്തന്നിരിക്കുന്നു).
12. p. 1964: "very long far-sightedness" → "very great far-sightedness" (വളരെ ദീർഘദൃഷ്ടി).
13. v. 47 table: مَّا زَادُوكُمۡ "they would not increase (add.) to you" → "they will not increase (add.) to you" (…യില്ല); وَلَأَوۡضَعُواْ "and they would indeed run about (rush about) (strive hard)" → "and they will indeed run about (rush about) (will strive hard)" (…തന്നെ ചെയ്യും (കിണഞ്ഞു ശ്രമിക്കും)).
14. v. 47 table: لَهُمۡ "to them, towards them" → "to them towards them" (printed with no comma, as part 06 "in the fire in the flame").
15. v. 41 table: بِأَمۡوَٰلِكُمۡ "with your propert(ies) (wealth)" → "with your properties (wealth)" (no unprinted bracket; cf. "their works (deeds)" for പ്രവൃത്തി (കർമം) കൾ).
16. v. 48 table: لَكَ "for you, against you" → "for you, to you" (നിന്നോട്).
17. v. 45 table: وَٱرۡتَابَتۡ "and have fallen into doubt (suspicion)" → "and became doubtful (suspicious)" (സന്ദേഹ (സംശയ) പ്പെടുകയും ചെയ്ത; the panel's സന്ദേഹത്തിലകപ്പെടുക "have fallen into doubt" is kept in verses.json).

## Open doubts

None. DOUBT: 0. TN: 0.

## Points for the reviewer

1. **വാക്യം "sentence"** for كلمة («40», p. 1956 and the hadith). The book's Malayalam uses വാക്യം here; "word" is what Ali 'Imran parts 04, 05 and 07 have for كلمة.
2. **«47» "നിങ്ങളുടെ ഇടയിലുള്ള അവർ"** is rendered as printed, "they, who are in your midst". If it is a slip for ഇടയിലൂടെ (the table's നിങ്ങൾക്കിടയിലൂടെ, "through your midst"), the English would be "they will indeed rush about through your midst".
3. **സാത്വികന്മാർ "good-natured people"** (p. 1961). "guileless people" or "simple-hearted people" would also fit.
4. **جُنُود plain** (point 2). The print sets it bold, as it sets the verse quotations.
5. **"the Sahabis"** for സ്വഹാബികൾ (p. 1964; open point from recent parts).

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| സാത്വികന്മാർ | — | good-natured people |
| ഏഷണി | — | tale-bearing |
| അസുഖമുണ്ടാക്കുക | تَسُوءُ | cause discomfort |
| മുദ്രാവാക്യം | — | slogan |
