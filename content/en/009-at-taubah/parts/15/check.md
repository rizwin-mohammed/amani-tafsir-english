# Check: At-Tawbah part 15 (verses 117–119; Section 14 end, Section 15)

Checked on 2026-12-29 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 2038–2047 are PDF pp. 143–152 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. 300 dpi crops were used for the p. 2038 lines with عَلَى, اِلَى)( and تَابَ الله عَلَى فَلاَن, and for the first two lines of p. 2047 (the three Arabic quotations and their dots). The PDF word boxes (`pdftotext -bbox`) were used to place the dots on pp. 2040 and 2047. The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 14 ends at the foot of p. 2037; this part starts with panel «117» at the top of p. 2038 and ends at the foot of p. 2047 with "… ‘കദ്ദാബായി’ (അസത്യവാദിയായി) രേഖപ്പെടുത്തപ്പെടുന്നതാണ്.’ (അ; ബു; മു.)". Groups: [117] (panel and table p. 2038, commentary pp. 2038–2040), [118–119] (panel «118» pp. 2040–2041, panel «119», one shared table and the commentary from p. 2041 to p. 2047).
- **Section 15 heading (point 1).** "വിഭാഗം - 15" is printed on p. 2041 after the translation of verse 118 (ending "… കരുണാനിധിയുമായുള്ളവൻ.") and directly above panel «119». The two verses share one table and one commentary. The file has `### Section – 15` before *[Verses 118–119]* with the TN "the book prints this heading after the translation of verse 118, directly above verse 119; verses 118 and 119 share one word table and one commentary." This is the Al-Ma'idah part 14 precedent (Juz' 7 heading), and the TN says only where the heading is printed. Confirmed.
- **Page markers (point 18).** 2038–2047, one each. 2038 stands at the start of the [117] commentary and 2041 at the start of the [118–119] commentary. 2039: "(Allah *[p. 2039]* returned upon so-and-so)". 2040: the start of the paragraph that opens the page. 2042: "not knowing what to do, *[p. 2042]* passed their days" (അറി / യാതെ). 2043: "Therefore, *[p. 2043]* among those" (യുദ്ധ / ത്തിൽ). 2044: "accepting their outward stance, *[p. 2044]* the noble Prophet" (സ്വീക / രിച്ചുകൊണ്ട്). 2045: "putting Allah *[p. 2045]* forward". 2046: "and another *[p. 2046]* running". 2047: "Allah *[p. 2047]* will protect me". Part 14 does not carry [p. 2038]. Confirmed.
- **Malayalam (point 5).** Every `verses.json` `ml` (3 verses) and every `words.json` `ml` (45 entries) was compared with the images line by line. They match. Confirmed as printed: «117» ‘മുഹാജിറു‘കളുടെയും with an inverted closing quote; «118» "(അല്ലാഹു കനിഞ്ഞു മടങ്ങിയിരിക്കുന്നു) ;" with a space before the semicolon, "(യതായി തോന്നി) പ്പോകുന്നതുവരെയും" with a space on the same line, "പിന്നെ-അവർ"; «119» ചെയ്യുവീൻ (long ീ in the panel), while the table has ചെയ്യുവിൻ and സൂക്ഷിക്കുവിൻ; v. 118 table "അവരുടെ മേൽ" (spaced) in the second عَلَيۡهِمۡ, "മടങ്ങു (പശ്ചാത്തപിക്കു) വാൻ". No ZWNJ is needed.
- **Word tables (point 17).** A script joined each verse's `ar` entries in order and compared them with the verse in `data/quran-uthmani.json` (pause marks dropped): all 3 verses match. Every pairing on pp. 2038 and 2041 was checked against the gloss after it on the image. All correct. 45 entries.
- **Quran Arabic (byte-exact check).** A script (`ck-009-p15/quran.py` in the scratch folder) checked every bold segment and every `words.json` `ar` with plain `seg in text`, no normalisation. All 45 `ar` are byte-exact in their verses. The 10 bold Quran segments are byte-exact: تَابَ and عَلَى (9:117), كَادَ يَزِيغُ قُلُوبُ فَرِيقٖ مِّنۡهُمۡ and لَّقَد تَّابَ ٱللَّهُ عَلَى ٱلنَّبِيِّ (9:117), رَّضِيَ ٱللَّهُ عَنۡهُمۡ (9:100), وَعَلَى ٱلثَّلَٰثَةِ ٱلَّذِينَ and وَعَلَى ٱلثَّلَٰثَةِ ٱلَّذِينَ خُلِّفُواْ (9:118), وَكُونُواْ مَعَ ٱلصَّـٰدِقِينَ (9:119), سَيَحۡلِفُونَ بِٱللَّهِ لَكُمۡ (9:95), لَا يَرۡضَىٰ عَنِ ٱلۡقَوۡمِ ٱلۡفَٰسِقِينَ (9:96). None needed re-copying.
- **Bold or plain (points 2, 4).** The rule of the parts 09–14 checks applies: hand-typed Quran words equal to the verse take the data-file form, bold, with no TN. Spelling and recitation signs are not vowel differences: the assimilation shadda (لَّقَد تَّابَ, رَّضِيَ, مِّنۡهُمۡ), the open tanwin, and the Allah ligature, which this font prints without its own vowels (parts 01, 14 and the Al-Baqarah checks keep the ligature bare in formulas; inside a quotation it is the verse's ٱللَّهُ).
  - **عَلَى (p. 2038).** It is explained as a particle in general, but it is the verse's own word (عَلَى ٱلنَّبِيِّ) and is printed with the verse's vowels. Bold, as Al-An'am 16 had "The particle **ثُمَّ**". اِلَى, which is not in these verses in that form, stays plain. تَابَ (word explanation of the verse's verb) is bold for the same reason. تَوْبَة, ( الفَاعِل ), تَوَّاب and the two examples تَابَ الله عَلَى فَلاَن, تَابَ فلاَن اِلَى الله are not quotations and stay plain as printed.
  - **رَضِيَ الله عَنْهُمْ (p. 2040).** It follows "They became satisfied about Him too...." as a quotation of the verse's phrase (9:100, as part 12 also kept it bold), not as an honorific after a name. Bold, data-file form. The word boxes show the dots belong to the Malayalam word (തൃപ്തിപ്പെട്ടു....), so "too.... **رَّضِيَ ٱللَّهُ عَنۡهُمۡ**" is right.
  - **وَاللهُ اَعْلَم (p. 2039).** The text layer shows fatha on و, damma on the Allah ligature, fatha on the alif, sukun on ع, fatha on ل and no vowel on the final م. The draft matches. Bold formula, no translation.
  - **سَلع (p. 2045).** Plain, as printed (fatha on س only).
- **Honorifics (point 18).** ﷺ 53 (p. 2039 11, p. 2040 1, p. 2041 1, p. 2042 7 including 3 in the footnote, p. 2043 14 including 4 in the footnote, p. 2044 4, p. 2045 5, p. 2046 4, p. 2047 6), (r) 23 (p. 2041 1, p. 2042 5, p. 2043 4, p. 2044 2, p. 2045 1, p. 2046 8, p. 2047 2), (a) 0. The English has the same counts. Bare തിരുമേനി ×18 (p. 2039 1, p. 2043 4, p. 2044 6, p. 2045 1, p. 2046 4, p. 2047 2) is "the noble Prophet" with no ﷺ; നബി തിരുമേനിﷺ ×6 "the noble Prophet ﷺ"; റസൂൽ തിരുമേനിﷺ ×11 "the noble Rasul ﷺ". The bare റസൂൽ on p. 2044 ("Then the Rasul said") has no ﷺ in the print and none in the English.
- **Footnotes (point 15).** 7: p. 2042 (\*) al-'Aqabah; p. 2043 (\*) Abu Khaithamah; p. 2046 (\*) to (\*\*\*\*\*). Each is present as "> **Note:** …" after the paragraph it belongs to, with its marker where the print has it.

## Translator's points, decided

1. **Section 15 heading and TN.** Confirmed (see above).
2. **عَلَى bold.** Confirmed (see Bold or plain).
3. **p. 2038 stray ")" and quotes.** The crop shows "اِلَى)(‘ഇലാ’ = ലേക്ക്)": a real ")" before the bracket, not the font's closing bracket. It is mirrored with no TN, as are "(‘Ala = upon)" with no closing quote and "‘ accepting repentance" with the space.
4. **رَضِيَ الله عَنْهُمْ.** Confirmed as a 9:100 quotation, bold (see Bold or plain).
5. **Panel line ends; ചെയ്യുവീൻ.** Confirmed (see Malayalam).
6. **New renderings.** Kept: കൃപയുള്ളവൻ / (കൃപാലു) "gracious" (Al-Baqarah 33/51 കൃപ "grace"); (കനിഞ്ഞു) മടങ്ങുക "(kindly) return"; പേരിൽ "towards"; ഘട്ടം "juncture"; ഞെരുക്കം "hardship"; ആശ്രയസ്ഥാനം "place of resort" (the table's അഭയസ്ഥാനം "place of refuge"); പതറിച്ച "faltering"; വാചകം "statement" (Al-Baqarah 37/40, Ali 'Imran 01); അവ്യയം "particle" (as earlier parts); പാഠാവലി "series of lessons". Changed: പാകപ്പിഴവ് "shortcomings" → "blunders" (At-Tawbah 04, Ali 'Imran 13/16; correction 1).
7. **Names as printed.** Kept: Ka'b ibn Malik, Hilal ibn Umayyah, Murarat ibn Rabi' (മുറാറത്തുബ്നു റബീഉ്, without the article; part 13 had മുറാറത്തുബ്നുർറബീഉ് "Murarat ibn al-Rabi'"), Abu Khaithamah, Mu'adh ibn Jabal, Abu Qatadah, Talhat ibn 'Ubaidillah, Zubair ibn al-'Awwam, Hamzat ibn 'Amr, Abu Bakr, Ibn Mas'ud; കഅ്ബൂബ്നുമാലിക് (p. 2045, a letter slip) rendered "Ka'b ibn Malik". The bare ത്വൽഹത്ത് in the footnotes is "Talhah", as earlier parts write the bare name (see reviewer point 3).
8. **Oaths.** Consistent: അല്ലാഹുവിനെത്തന്നെ സത്യം / അല്ലാഹുതന്നെ സത്യം / അല്ലാഹു തന്നെ സത്യം "By Allah Himself!" (p. 2044, three times); അല്ലാഹുവിനെത്തന്നെയാണ! "By Allah indeed!" (p. 2047), a different printed form. സത്യം ചെയ്യുക "swear".
9. **p. 2044 habitual futures.** The print uses the future form (സംസാരിക്കുകയില്ല, പറയും, തോന്നും, നമസ്കരിക്കും, നോക്കുകയും ചെയ്യും, തിരിഞ്ഞുകളയും) in a past narrative; this is the habitual past, and English "would" is how that tense reads. Kept (see reviewer point 2).
10. **Supplied subjects; noun form.** Kept: "We stated earlier", "He pointed out in the 106th verse", "they saw from far away" (കണ്ടു), "When they heard this" (കേട്ടപ്പോൾ), "He had sent people likewise", "since he barred the speaking with us". p. 2045 "the news of the accepting of (our) taubah" follows the Malayalam noun phrase (സ്വീകരിച്ച വിവരം) without adding a passive. Changed: p. 2045 "It is known that your man" → "We learn that your man" (അറിയുന്നു is active with no printed subject; the letter's next sentences use നാം "We"; correction 3).
11. **Dashes and quotes.** Mirrored with no TN: "repentance-that", "too-as … endured-Allah", "putting it back - without … decision-passed", "the noble Prophet- thus -many things"; the unclosed quotes in "Had you not bought a mount? the noble Prophet asked", "‘He commands … wife!", "for him’", "weeping:", and the inverted closing quote after "were revealed.‘".
12. **Slips by sense.** No TN: എഴുത്തേറിയാമായിരുന്നു (p. 2045) "I knew writing"; അവതരിച്ച് for അവതരിച്ചു (p. 2047) "was revealed"; കഅ്ബൂബ്നു (p. 2045).
13. **Dots around the p. 2047 Arabic.** The word boxes place "….." between അല്ലാഹു and the Arabic, touching النَّبِيِّ, the last word of the Arabic run; "…." between വചനവും and the Arabic, touching الَّذِينَ; and "…" between the Arabic and എന്നുവരെയും, touching وَ. Read as part 13 read such dots (dots shown on the left of an Arabic run follow it in Arabic order), they are: لَقَدْ تَابَ اللهُ عَلَى النَّبِيِّ….. (the rest of verse 117 left out), وَعَلَى الثَّلَاثَةِ الَّذِينَ…. (the rest of verse 118 left out) and …وَكُونُوا مَعَ الصَّادِقِينَ (the start of verse 119 left out). The draft had the first two sets of dots before the Arabic; they now follow it (correction 4).
14. **DOUBT p. 2047.** Kept, with its text updated: with the dots read as part of the quotations, the print is "അങ്ങനെ, അല്ലാഹു" followed directly by the Arabic. The only verb is the closing അവതരിച്ചു (were revealed), which takes no agent. Perhaps അവതരിപ്പിച്ചു "Allah sent down" was meant. This cannot be settled from the image (correction 5).
15. **Footnotes.** Confirmed (see above).
16. **v. 118 brackets.** All printed brackets are kept in the English: (those), (Allah has kindly returned), (indeed) for (ത്തന്നെ), (seeming to have become), (for safety), (other), (until that too, they underwent distress), (yes, and then), (in repentance), (kindly). Changed: "who were put back" → "who were put off" (correction 2).
17. **Word tables.** Confirmed (see above).
18. **Honorifics and markers.** Confirmed (see above).

## Corrections made (before → after)

1. pp. 2039 (twice): "letting off the shortcomings and the faults and offences" → "letting off the blunders …"; "(2) … being counted as shortcomings" → "being counted as blunders" (പാകപ്പിഴവുകൾ, settled "blunders" in At-Tawbah 04 and Ali 'Imran 13/16).
2. v. 118 `en`: "three persons who are ones who were put back" → "… who were put off". പിന്നേക്ക് വെക്കുക is "put off to later" (as p. 2047 "കാര്യം പിന്നേക്ക് നീട്ടിവെക്കപ്പെട്ടവർ" "those whose matter was put off"). "put back" stays for പിന്നോക്കം വെക്കുക (p. 2043 "putting it back", p. 2047 "the three persons who were put back"), so the two words now have separate renderings.
3. p. 2045: "‘It is known that your man" → "‘We learn that your man" (active, as printed).
4. p. 2047: "Thus, Allah ..... **لَّقَد تَّابَ ٱللَّهُ عَلَى ٱلنَّبِيِّ** the verse, and from ....**وَعَلَى ٱلثَّلَٰثَةِ ٱلَّذِينَ** until" → "Thus, Allah **لَّقَد تَّابَ ٱللَّهُ عَلَى ٱلنَّبِيِّ**..... the verse, and from **وَعَلَى ٱلثَّلَٰثَةِ ٱلَّذِينَ**.... until" (point 13).
5. p. 2047 DOUBT text: "the print has "അങ്ങനെ, അല്ലാഹു ….." (Thus, Allah …..) before the Arabic, and no verb for അല്ലാഹു; the closing verb is അവതരിച്ചു (were revealed). Perhaps "Allah (sent down)" or "(the words of) Allah" is meant. Translated as printed." → "the print has "അങ്ങനെ, അല്ലാഹു" (Thus, Allah) before the Arabic, but no verb for അല്ലാഹു; the only verb is the closing അവതരിച്ചു (were revealed), which takes no agent. Perhaps അവതരിപ്പിച്ചു "Allah sent down" was meant. Translated as printed."

## Open doubts

DOUBT: 1 (p. 2047, അല്ലാഹു with no verb; see point 14). TN: 1 (Section 15 heading position).

## Points for the reviewer

1. **p. 2047 DOUBT.** "Thus, Allah [Arabic] the verse, and from … until … too (verses 117, 118, 119), were revealed" has Allah as a subject with no verb. If the reviewer reads it as "Allah sent down", the English and the DOUBT can be changed together.
2. **Habitual futures (p. 2044).** The print's future forms in Ka'b's narrative are rendered "would …" (habitual past). If a strictly literal "will" is wanted, all of them would change together.
3. **Talhah / Talhat.** The main text has ത്വൽഹത്തുബ്നു ഉബൈദില്ലാ "Talhat ibn 'Ubaidillah" (like "Hamzat ibn 'Amr", "Murarat ibn Rabi'"); the footnotes' bare ത്വൽഹത്ത് is "Talhah", as in earlier parts (Abu Talhah).
4. **v. 118 "(until that too, they underwent distress)".** The bracket (വരെയും അവർ ക്ലേശമനുഭവിച്ചു) follows ചെയ്യുന്നത്; "that" renders the nominal -ത്, "too" the -ഉം. Kept.

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| കൃപയുള്ളവൻ / (കൃപാലു) | رَءُوف | gracious (as Al-Baqarah 33) |
| (കനിഞ്ഞു) മടങ്ങുക | تَابَ عَلَى | (kindly) return |
| ഘട്ടം | سَاعَة | juncture |
| ഞെരുക്കം | ٱلۡعُسۡرَة | hardship |
| ആശ്രയസ്ഥാനം / അഭയസ്ഥാനം / രക്ഷാസ്ഥാനം | مَلۡجَأ | place of resort / place of refuge / place of safety |
| പിന്നേക്ക് വെക്കുക / പിന്നോക്കം വെക്കുക | خُلِّفُواْ | put off / put back |
| പതറിച്ച | — | faltering |
| പാഠാവലി | — | series of lessons |
