# Check: At-Tawbah part 08 (verses 51–60; end of Section 7 and start of Section 8)

Checked on 2026-12-28 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 1964–1975 are PDF pp. 69–80 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. Crops at 300/600 dpi were used for the 2:271 ellipsis and the hadith صَدَقَةً تُؤْخَذُ … (p. 1971), الْفُقَرَاء (p. 1971), اَلْعَامِلِينَ عَلَيْهَا (p. 1972), الْمُؤَلَّفَة قُلُوبُهُمْ and فِي الرِّقَابِ (p. 1973). The `ml2uni.py` text layer was used only for spelling and line-end spacing. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 07 ends at the top of p. 1964 with "… ഇതിന് ഇങ്ങിനെ മറുപടി നൽകുവാൻ നബിﷺയോട് അല്ലാഹു കൽപിക്കുന്നു:-". This part starts just below it with panel «51», with no [p. 1964] marker (part 07 has it). It ends at the top of p. 1975 with "… وَاللهُ عَلِيمٌ حَكِيمٌ അതെ, അല്ലാഹു എല്ലാം അറിയുന്ന സർവ്വജ്ഞനാണ്, എല്ലാം യുക്തിപൂർവം പ്രവർത്തിക്കുന്ന അഗാധജ്ഞനാണ്.", above panel «61». Nothing in between is missing and nothing is added.
- **Groups.** [51] (p. 1964), [52] (pp. 1964–1965), [53] (pp. 1965–1966), [54] (p. 1966), [55] (pp. 1966–1967), [56–57] (pp. 1967–1968), [58–59] (pp. 1968–1970), then "വിഭാഗം - 8" on p. 1970, after the paragraph that ends "… അല്ലാഹു വിവരിക്കുന്നു:-" and before panel «60», as "### Section – 8" (as part 07's "### Section – 7"), then [60] (pp. 1970–1975).
- **Page markers.** 1965–1975, one per page. 1965, 1966, 1967, 1968, 1969 and 1971 stand at the start of the commentaries of [52], [53], [55], [56–57], [58–59] and [60]. Each of those pages opens with a panel or table. 1970 stands after "made request to Allah for it,", because p. 1970 opens with -രുന്നെങ്കിൽ (end of ചെയ്തിരുന്നെങ്കിൽ). 1972 stands inside "different intended *[p. 1972]* meanings" (ഉദ്ദേശ്യാർഥ|ങ്ങളിൽ). 1973 stands after "Then, he gave orders to give me a remuneration.", because p. 1973 opens with "-വാൻ കൽപിച്ചു." (as part 07 placed 1957 and 1958). 1974 stands before item 6. 1975 stands inside "obligatory *[p. 1975]* law" (p. 1975 opens with നിയമം).
- **Footnotes.** None on these pages.
- **Malayalam.** Every `verses.json` `ml` (10 verses) and every `words.json` `ml` (122 entries) was compared with the images. They match, apart from correction 1. These are confirmed as printed: the opening ‘ of «52», which is never closed; the square brackets in «53», «54» and «59»; "അവർചെല്ലുക" with no space (v. 54 table); "(തന്നെ-മാത്രം)" (v. 55 table); "(തിക്കിത്തിരക്കി) ക്കൊണ്ട്" (v. 57 table); "അല്ലാഹുവിന്റെമാർഗത്തിലും" and "വഴി (യാത്ര)ക്കാരനും" («60»); "(തന്നെമാത്രം)" and "യുക്തിമാനാണ്, അഗാധജ്ഞനാണ്." with its stop (v. 60 table). Words broken at a line end are joined, as in earlier parts.
- **Line-end spacing in «55».** Most of the panel's line ends fall inside words (ഉദ്ദേശി|ക്കുന്നത്, ശിക്ഷിക്കു|വാനും, പോകു|വാനും). Where a line end falls between words, the text layer starts a new line (after ഇഹലോക; in «54» after വെറുത്തവരായും; in «56» after നിങ്ങളിൽപെട്ടവർ). At "അവിശ്വാസികളായും|കൊണ്ട്" it does not start a new line: it runs the two together as "അവിശ്വാസികളായുംകൊണ്ട്". So that form is now joined (correction 1). In «54», "മടിയൻമാരായും കൊണ്ടല്ലാതെ" has a space that can be seen in the middle of a line, and "വെറുത്തവരായും / കൊണ്ടല്ലാതെ" is spaced, as the text layer has it. Both are kept.
- **Word tables.** For each verse, the `ar` entries joined in order equal the verse in `data/quran-uthmani.json`, with the pause marks dropped (checked by script). Every pairing was checked against the gloss that follows it on the image.
- **Quran Arabic (byte-exact check).** A script (`ck-009-p08/quran.py` in the scratch folder) checked every bold Arabic segment and every `words.json` `ar` with plain `seg in text` and no normalisation. All 12 bold segments are byte-exact in their verses: 5:27 إِنَّمَا يَتَقَبَّلُ ٱللَّهُ مِنَ ٱلۡمُتَّقِينَ; 23:55 أَيَحۡسَبُونَ …; 13:11 إِنَّ ٱللَّهَ لَا يُغَيِّرُ …; 2:271 إِن تُبۡدُواْ ٱلصَّدَقَٰتِ فَنِعِمَّا هِيَ; and 9:60 ×8 (ٱلصَّدَقَٰتُ, ٱلۡعَٰمِلِينَ عَلَيۡهَا, فِي ٱلرِّقَابِ, ٱلۡغَٰرِمِينَ, وَفِي سَبِيلِ ٱللَّهِ, ٱبۡنِ ٱلسَّبِيلِ, فَرِيضَةٗ مِّنَ ٱللَّهِ, وَٱللَّهُ عَلِيمٌ حَكِيمٞ). All 122 `ar` are byte-exact in their verses.
- **v. 60 list items (translator's point 2).** Items 3 and 5–8 are printed with the verse's own vowels: اَلْعَامِلِينَ عَلَيْهَا, فِي الرِّقَابِ, اَلْغَارِمِينَ, وَفِي سَبِيلِ اللهِ, اِبْنِ السَّبِيلِ. Each is a slice of the verse (after وَ where there is one), so each stays bold in the data-file form. Items 1–2 are bare word forms that differ from the verse, so they stay plain: الْفُقَرَاء (not the verse's لِلۡفُقَرَآءِ; 600 dpi: lam with sukun, no vowel on the hamza) and الْمَسَاكِين (no final kasra). Item 4 is printed الْمُؤَلَّفَة قُلُوبُهُمْ. The 600 dpi crop shows no kasra under the ة, while the verse has ٱلۡمُؤَلَّفَةِ. So it is a printed form that differs from the verse, and it is now plain, as printed (correction 4). Precedents: أُمَّة without tanwin in Al-A'raf, and جُنُود in part 07.
- **Non-Quran Arabic** (plain): صَدَقَةً تُؤْخَذُ مِنْ أَغْنِيَائِهِمْ فَتُرَدُّ عَلَى فُقَرَائِهِمْ (vowels as on the 300 dpi crop), (الرعد : 11), قبيصة بن مُخارق رضـ, ج ٦ ص ٦٨١, الْفُقَرَاء, الْمَسَاكِين, الْمُؤَلَّفَة قُلُوبُهُمْ.
- **Honorifics.** ﷺ 17: p. 1969 1, p. 1970 5, p. 1971 1, p. 1972 3, p. 1973 6, p. 1974 1. (r) 16: p. 1970 4 (Ibn Mas'ud, Abu Sa'id al-Khudri, Muslim, 'Umar); p. 1971 3 (Shafi'i, Abu Hanifah, Ibn Jarir); p. 1972 6 (Ibn 'Umar, Abu Hurairah ×2, 'Ubaidullah ibn 'Adiyy, al-Maliki, 'Umar); p. 1973 1 (Safwan); p. 1974 2 (Razi ×2). (a) 1 (Musa, p. 1970). The English has the same counts. Bare തിരുമേനി ×7 is "the noble Prophet" with no ﷺ. നബി തിരുമേനിﷺ (p. 1970) is "the noble Prophet ﷺ". റസൂൽ തിരുമേനിﷺ ×2 (pp. 1973, 1974) is "the noble Rasul ﷺ".

## Translator's points, decided

1. **Scope; Section 8 heading.** Confirmed (see Boundaries and Groups).
2. **v. 60 list items.** Decided as described above. Item 4 is changed to plain.
3. **Line-end spaces in «55».** Joined (correction 1; see above).
4. **Table spellings.** All confirmed on the images.
5. **Square brackets in the panels; the unclosed ‘ in «52».** Kept as printed, with no TN.
6. **Mirrored print quirks.** These are kept with no TN: "(for the mukatab’s)" for "(മുകാതബു’കൾക്ക്)" (as "mauquf’s)" and "salih’s)" in earlier parts); the unclosed brackets "(Gist: …" (p. 1967), "(Even if you give …" (p. 1971) and the unopened one in "… is given to the poor)"; the missing stop after the 5:27 gloss; the inverted closing quotes ‘ (pp. 1970, 1973); "‘ O Rasul of Allah" with its space; the dashes ("-even if they have means …", "property owner's- opinion", "self-sufficient-that is, … need-").
7. **Renderings.** Kept: തോന്നിയവാസി "wayward" and തെമ്മാടി "rogue" (as earlier tables); ദുർന്നടപ്പ് "evil conduct"; ധർമം "charity" and ദാനധർമം "almsgiving"; ദരിദ്രൻ "the poor" (as Al-Baqarah 2:271/273); പാവപ്പെട്ടവർ / പാവങ്ങൾ "the needy" and സാധുക്കൾ "poor people" (as Al-Anfal 8:41 "poor people (or, the needy)"); വഴിപോക്കൻ "wayfarer" (as Al-Baqarah 2:177/215 and Al-Anfal 8:41); ഇണക്കപ്പെട്ട "reconciled"; യുക്തിമാൻ "Sagacious" and അഗാധജ്ഞൻ "Profoundly Knowing" (as all earlier tables); സർവ്വജ്ഞൻ "the All-Knowing"; ധർമസമരം "righteous struggle"; നിൽക്കപ്പൊറുതി "a settled footing"; ഉരു "quarry"; ധന്യമാക്കുക "make self-sufficient" (settled). നിർബന്ധനിശ്ചയം "an obligatory settlement" and «60» വഴി (യാത്ര)ക്കാരൻ "the one on the way (of journey)" are kept, and are reviewer points 2 and 3.
8. **Supplied subjects.** One active verb had been made passive. It is now active with its implied subject (correction 2). Printed passives stay passive ("It has been narrated", "has been stipulated", "are expected", "is not given charity"). The impersonal modals (നൽകേണ്ടതാണ്, നൽകാവൂ, ഉപയോഗിക്കാം, ഉപയോഗപ്പെടുത്തേണ്ടതാണ്) are kept as "must/may be given/used".
9. **23:55–56 gist.** Kept. It follows the Malayalam: "Do they reckon that what We, giving them property and children, send forth to them is that We are hastening for them in good things? But, they do not come to awareness."
10. **Names.** Kept: Ibn Mas'ud, Abu Sa'id al-Khudri, Banu Tamim, 'Ubaidullah ibn 'Adiyy, Ibn al-Sa'di al-Maliki, Safwan ibn Umayyah, Qabisah ibn Mukhariq, Imam Razi, Ibn Jarir.
11. **Spelling variants.** Kept as printed.
12. **Page markers, honorifics, തിരുമേനി.** Confirmed (see above).
13. **Quran segments; tables; non-Quran Arabic.** Confirmed by script and crops (see above).

## Corrections made (before → after)

1. «55» (verses.json `ml`): "അവർ അവിശ്വാസികളായും കൊണ്ട് അവരുടെ" → "അവർ അവിശ്വാസികളായുംകൊണ്ട് അവരുടെ". The text layer runs the words together at this line end (see Line-end spacing).
2. p. 1970 (Ibn Mas'ud hadith): "When the ghanimah of Hunain was being distributed" → "When the Prophet distributed the ghanimah of Hunain". The print has ഭാഗിച്ചുകൊടുത്തപ്പോൾ, which is active with no subject printed. The Prophet is the implied subject, so he is supplied with no ﷺ, because none is printed (as part 07's "When the Prophet intended").
3. p. 1971: "Allah says… **إِن تُبۡدُواْ ٱلصَّدَقَٰتِ فَنِعِمَّا هِيَ**... (" → "Allah says **إِن تُبۡدُواْ ٱلصَّدَقَٰتِ فَنِعِمَّا هِيَ**... (". The image has only one ellipsis. It stands at the left end of the Arabic, which in a right-to-left run is the end of the quotation (as the Al-A'raf check decided).
4. p. 1973: "4\) **ٱلۡمُؤَلَّفَةِ قُلُوبُهُمۡ**" → "4\) الْمُؤَلَّفَة قُلُوبُهُمْ" (plain, as printed: no kasra on the ة; see v. 60 list items).

## Open doubts

None. DOUBT: 0. TN: 0.

## Points for the reviewer

1. **v. 60 list items in the commentary.** Items 3 and 5–8 are bold in the data-file form. Items 1, 2 and 4 are plain, because their printed forms differ from the verse (bare forms; item 4 lacks the verse's kasra on the ة). The print sets all eight the same way.
2. **നിർബന്ധനിശ്ചയം "an obligatory settlement"** (v. 60 table, فَرِيضَةٗ). "an obligatory decree" would also fit (നിശ്ചയിക്കുക is "decree" in «51» and on p. 1964).
3. **«60» "വഴി (യാത്ര)ക്കാരനും" "and for the one on the way (of journey)".** The table's വഴിപോക്കൻ is "wayfarer" and വഴിയാത്രക്കാരൻ is "traveller". "the way(faring) man" is another way to keep the printed bracket.
4. **"the Sahabis"** for സ്വഹാബികൾ (p. 1972; open point from recent parts).

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| നിൽക്കപ്പൊറുതി | — | a settled footing |
| ധർമസമരം | — | righteous struggle |
| നിർബന്ധനിശ്ചയം | فَرِيضَة | obligatory settlement |
| ഉരു | — | quarry |
| സർവ്വജ്ഞൻ | — | the All-Knowing |
