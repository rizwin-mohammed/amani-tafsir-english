# Check: At-Taubah part 01 (introduction and verses 1–6)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/09. At-Taubah.pdf`, PDF pages 1–10 (book pp. 1896–1905). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300 dpi crops: the v. 1–2 word table (p. 1897), the يَوۡمَ ٱلۡحَجِّ ٱلۡأَكۡبَرِ paragraph (p. 1900), the ‘Hajjul Akbar’ line and the Abu Hurairah hadith (p. 1901), the v. 5 and v. 6 panels and tables. 600–1200 dpi crops: البسملة and وَاللهُ اَعْلَم (p. 1896), الحج الاصغر (p. 1900). PDF p. 164 was also rendered: it is printed 2059, the surah's last page.
- **Boundaries.** The part starts at the surah title on p. 1896 and ends on p. 1905 with "… പല അനർത്ഥങ്ങൾക്കും അത് കാരണമാവാനിടയുണ്ടെന്നും പറയേണ്ടതില്ല.", directly above the "വിഭാഗം - 2" heading and panel «7». Nothing is missing.
- Groups: *[Verses 1–2]* (panels pp. 1896–1897, table and commentary pp. 1897–1899) | *[Verses 3–4]* (panels pp. 1899–1900, table and commentary pp. 1900–1901) | *[Verse 5]* (panels pp. 1901–1902, table and commentary pp. 1902–1903) | *[Verse 6]* (panel, table and commentary pp. 1904–1905). Right.
- Files: `meta.json`, `intro.md`, `part.json`, `verses.json` (6 verses), `words.json` (90 entries), `commentary.md`. I compared every English sentence with the Malayalam on the images, in order. No sentence is missing and none is added. The one footnote (p. 1898) is there, after its paragraph.
- **meta.json.** title_ml "സൂറതുത്തൗബഃ" as printed in the title (without the "9."). title "At-Tawbah" is the data file's name for surah 9. The earlier meta titles follow the data-file names too (Al-Fatihah … Al-Anfal; only An-Nisa' adds an apostrophe). Volume 4: the front-matter files are named Vol4_1885-1895 and Vol5_2537-2549, so pp. 1896–2059 lie in Volume 4. This is the same inference Al-A'raf part 01 made for Volume 3. The pages carry only the juz' header (ഭാഗം 10), so no page image names the volume. Last page 2059: confirmed on PDF p. 164. Right.
- **intro.md.** Same layout as Al-A'raf's: `## 9. Suratut Tawbah` (from the printed "9. സൂറതുത്തൗബഃ", as "Suratul A'raf" there), the cartouche **سورة التوبة**, the line മദീനയിൽ അവതരിച്ചത് - വചനങ്ങൾ 129 - വിഭാഗം (റുകൂഉ്) 16 and the *[p. 1896]* marker, then the two paragraphs. No Bismillah is printed (confirmed on the image): the second paragraph explains why, and none was added. بَرَآءَةٞ takes the data-file form of the verse's word (printed بَرَاءَةٌ, same word), with no TN. وَاللهُ اَعْلَم is as printed (the ligature اللّٰه typed as الله; اَعْلَم has fatha on the lam). It stays bold with no translation.
- **Verse numbering.** Panels «1»–«6» match `data/quran-uthmani.json` 9:1–6. References: "the 6th verse", "(in the fourth verse)", "(in the 36th verse)" (9:36, the twelve months, four of them sacred), "the 67th verse of Suratul Anfal" (8:67, captives). All right.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, except the one table gloss fixed below (correction 4). Panel «1» has (ബാധ്യത) and panel «3» has (ബാദ്ധ്യത): both are printed so. Kept.
- **ZWNJ.** This font always draws ശ്ര in മുശ്രിക്ക്- as ശ് with a separate chandrakkala followed by ര (panels «1», «3»–«6» and every table, on the 300 dpi crops). So the ZWNJ in മുശ്‌രി- is kept everywhere, and nowhere else.
- **Word tables.** Every pairing was read against the images by sense. The typesetting's bidi order is scrambled in places. Arabic that starts a line is drawn at its right end, and in three places the printed order of the Arabic is reversed against the glosses. (1) p. 1897: وَرَسُولِهِ stands after the gloss of إِلَى الَّذِينَ عَاهَدْتُمْ, while its own gloss അവന്റെ റസൂലിൽ നിന്നും stands before it. (2) p. 1902: وَاحْصُرُوهُمْ stands before പിടിക്കുക and وَخُذُوهُمْ before ഉപരോധിക്കുക. (3) p. 1902: the الصَّلَاةَ / الزَّكَاةَ / فَخَلُّوا line. The sense pairs are unambiguous: وَرَسُولِهِۦٓ "from His Rasul"; وَخُذُوهُمۡ "seize", وَٱحۡصُرُوهُمۡ "besiege"; ٱلصَّلَوٰةَ "the prayer", ٱلزَّكَوٰةَ "the zakat". The files follow the verse order with these pairs. Right. Every `ar` is a byte-exact substring of its verse (script: 90 of 90).
- **Quran Arabic** (script, plain `seg in text`, no normalisation): every bold segment is byte-exact: بَرَآءَةٞ مِّنَ ٱللَّهِ وَرَسُولِهِۦٓ, وَأَذَٰنٞ مِّنَ ٱللَّهِ وَرَسُولِهِۦٓ, يَوۡمَ ٱلۡحَجِّ ٱلۡأَكۡبَرِ, ٱلۡأَكۡبَرِ, ٱلۡحَجِّ ٱلۡأَكۡبَرِ, ٱلۡأَشۡهُرُ ٱلۡحُرُمُ, فَسِيحُواْ فِي ٱلۡأَرۡضِ أَرۡبَعَةَ أَشۡهُرٖ, فَأَتِمُّوٓاْ إِلَيۡهِمۡ عَهۡدَهُمۡ, and بَرَآءَةٞ in intro.md. The printed forms differ only in vowelling (for example the fatha on the ha of الْحَجّ on p. 1901), so they take the data-file form with no TN. The non-Quran Arabic (البِسْملة, الْحَجّ الاَصْغر, the closing formula) is typed as printed (corrections 1 and 7).
- **Page markers.** 1896 in intro.md (title line). 1897 at the first commentary line below the table (p. 1897 opens with the end of panel «1»). 1898 moved to the word on the new page (correction 3). 1899 "One group of people says: *[p. 1899]* this verse": p. 1899 opens with കാലാവധി. 1900 at the first commentary line (p. 1900 opens with panels). 1901 "the people all *[p. 1901]* gather together at Mina": p. 1901 opens with -യിൽ ഒരുമിച്ചുകൂടുകയും, the second half of മിനായിൽ. 1902, 1904 at the first commentary line. 1903 at "Ibn Kathir (r) has given preference": p. 1903 opens with ഉദ്ദേശ്യം., the last word of the previous sentence. 1905 before "Ibn Kathir (r) says": p. 1905 opens with ചെയ്ത, the end of the previous clause. Right.
- **Honorifics** on the images: ﷺ 13 (p. 1897 ×3, p. 1898 ×5, p. 1901 ×2, p. 1903 ×2, p. 1904 ×1); (r) 17 (p. 1898 ×7, p. 1899 ×1, p. 1901 ×5, p. 1903 ×3, p. 1905 ×1); (a) 0. The English has the same. തിരുമേനി ×3 (p. 1896 ×2, p. 1898 ×1) → "the noble Prophet", with no ﷺ, as printed.
- **Mirrored print quirks, no TN:** the p. 1901 hadith of Humaid: Abu Hurairah's first speech is closed but never opened (correction 8 removes the unprinted opening quote); Humaid's ‘Then the Rasul … quote is never closed. In the p. 1903 hadith "You have been commanded …", the quote is closed but never opened. The p. 1905 Ibn Kathir quotation is opened but never closed. The p. 1902 stop after "സഞ്ചരിച്ചുകൊള്ളുക." inside the sentence is not carried over. The p. 1903 stop after "നബിﷺയുടെ വിയോഗാനന്തരം." is read across, since it falls inside one sentence. The p. 1901 dashes "ഏതായാലും-ഇക്കാലത്ത് … പോലെ -" are kept as "-as … suppose-".
- **Slips rendered by sense, no TN:** p. 1903 അവനുവദിക്കാതിരിക്കുക = അനുവദിക്കാതിരിക്കുക "not allowing".
- `part.json`: verses "1-6", pages "1896-1905", pdf_pages "1-10" (book = PDF + 1895): correct. `status` set to "checked", `checked_on` 2026-12-28.

## Corrections made (before → after)

1. intro.md: (البِسْمَلة) → (البِسْملة). The 1200 dpi crop shows kasra on ba and sukun on sin, with no fatha on mim.
2. intro.md: "the name ‘Suratut Tawbah’ came to it" → "the name Suratut Tawbah came to it". No quotes are printed around സൂറതുത്തൗബഃ here (they are printed around ‘ബറാഅത്ത്’ in the next sentence, and those are kept).
3. p. 1898 page marker: "and that *[p. 1898]* they will make use of all the loopholes they get for deceit and for violation" → "… for deceit and *[p. 1898]* for violation". p. 1898 opens with ലംഘനത്തിനും.
4. v. 2 table مُعۡجِزِي: ml "കഴിയാതാക്കുന്നവർ, അശക്തമാക്കുന്നവർ" → "കഴിയാതാക്കുന്നവർ, അശക്തമാക്കുന്നവർ (ആകുന്നു)", en "… ones who make powerless" → "… ones who make powerless (are)". The "(ആകുന്നു)" that opens the next line belongs to this gloss. The table runs Arabic then gloss, and the next item is ٱللَّهِ അല്ലാഹുവിനെ.
5. v. 1 table إِلَى ٱلَّذِينَ عَٰهَدتُّم (യാതൊരു കൂട്ടരോട് … ചെയ്തവരോട്): "to any party with whom" → "to the group with whom". യാതൊരു കൂട്ടർ is relative, and the earlier tables render it "the group who" or "those who", never "any".
6. Active verbs that had been made passive, with the subject (Allah, or the proclaimers) supplied from the context, as settled practice requires:
   - p. 1898: നടപ്പിൽ വരുത്തുന്നത് … ശീർഷകം നൽകിയിരിക്കുന്നത്: "it is put into effect … a heading has been given to it" → "He puts it into effect … He has given a heading to it".
   - p. 1898: "it was also announced that" → "they also announced that" (പ്രഖ്യാപിക്കുകയുണ്ടായി; the subject is 'Ali (r) and the others of the previous sentence).
   - p. 1899: "It is said (in the fourth verse)" → "He says (in the fourth verse)" (പറയുന്നുണ്ടല്ലോ).
   - p. 1902: "that period which was mentioned in the past verses" → "which He mentioned" (പറഞ്ഞ).
   - p. 1903: "The objection stated in the 67th verse" → "The objection He stated" (പ്രസ്താവിച്ച); "what is said as repenting" → "what He said as repenting" (പറഞ്ഞതിന്റെ).
   - p. 1904: "What is meant by saying hearing the Quran" → "by His saying" (പറഞ്ഞതുകൊണ്ട്).
7. p. 1900: (الْحَجّ الاَصْغَر) → (الْحَجّ الاَصْغر), as printed: sukun on lam, fatha on ha, shadda on jim; fatha on the second alif, sukun on sad, and no fatha on ghain.
8. p. 1901: "Abu Hurairah (r): ‘At that Hajj" → "Abu Hurairah (r): At that Hajj". No opening quote is printed. The closing ’ after "naked." is printed and kept.
9. p. 1901: "the word ‘Hajjul Akbar’ (**…**) is" → "the word ‘Hajjul Akbar (**…**)’ is". The closing quote is printed after the bracket.
10. p. 1904: "-to their land and among their people-: so Allah commands" → "-to their land and among their people: so Allah commands". Only the opening dash is printed (അഭയസ്ഥാനത്ത്-നാട്ടിലും).

## Points the brief asked about

1. meta.json: Volume 4 kept (inferred from the front-matter file names, as for Al-A'raf; the page images do not name the volume). Title "At-Tawbah" kept (data-file name, as all the earlier titles). The intro heading "## 9. Suratut Tawbah" follows Al-A'raf's "Suratul A'raf" pattern.
2. Intro: بَرَآءَةٞ data-file form, right. البسملة corrected (correction 1). وَاللهُ اَعْلَم confirmed. No Bismillah printed: confirmed.
3. ZWNJ: confirmed (above).
4. Word-table pairings: all confirmed by sense (above).
5. (ബാധ്യത) «1» / (ബാദ്ധ്യത) «3»: both printed so; kept.
6. v. 4: confirmed. "(But) except those … and then (in it) they have not caused any shortfall at all towards you. And they have not given support to anyone against you either (except such as these); then, fulfil their treaty for them up to their time [term]." It follows the printed punctuation (full stop after വരുത്തിയിട്ടുമില്ല) and the -ഉം of both clauses.
7. Supplied subjects: see correction 6. Kept: p. 1901 "He explains specially in the 6th verse" (വിവരിക്കുന്നുണ്ട്); p. 1904 "so Allah commands", "Allah also reminds". Passives kept where no subject is printed and none is clear: p. 1901 "it will indeed be kept" (പാലിക്കുക തന്നെ ചെയ്യും), p. 1903 "no action at all will be taken" (എടുക്കുകയില്ല), "lawful action will indeed be taken" (എടുക്കുക തന്നെ ചെയ്യും), "a siege must be imposed" (ഏർപ്പെടുത്തണം). The implied subject there is the Muslims or their ruler, and naming one would add words (see point 2 for the reviewer).
8. p. 1901 തങ്ങളൊന്നിച്ചു "together with us": kept. തങ്ങൾ is read as the reflexive of the speaking group: Abu Hurairah and those Abu Bakr (r) sent with him, named in his first speech. The quote quirks are listed above.
9. p. 1903 slip അവനുവദിക്കാതിരിക്കുക: rendered by sense, no TN. The stray stop is read across (above).
10. Terms: പെരുന്നാൾ ദിനം/ദിവസം "festival day" (Al-Ma'idah used "festival day" in the 'Arafah hadith); ബലിപെരുന്നാൾ "the Festival of Sacrifice" (new); ശഹാദത്തു കലിമകൾ "the kalimahs of the shahadah" (new); പൗരാവകാശങ്ങൾ "civic rights" (new); മർക്കടമുഷ്ടി "obstinacy", as An-Nisa' 25, Al-Ma'idah 06 and 14, Al-An'am 02 and 03, Al-A'raf 09. Al-A'raf 17's "a monkey's grip" was used there because "obstinacy" had already been taken by the word beside it in the same phrase. Here the word stands alone, so the settled "obstinacy" is right. മൽസരങ്ങൾ "oppositions" (മൽസരം "opposition" in an earlier term table); സൂക്ഷ്മത പാലിക്കുന്നവർ "those who observe caution" (glossary); വളരെ പൊറുക്കുന്നവൻ "One who forgives much"; 'Ayyam al-Tashriq' as earlier parts.
11. الْحَجّ الاَصْغَر: corrected (correction 7).
12. Quran data-file forms with no TN: confirmed (above).
13. Page markers and the p. 1898 footnote: confirmed (correction 3 for 1898).
14. Boundary at v. 6: confirmed.
15. p. 1903 TN on നിന്നോട്: kept as a TN. It uses only internal evidence (the next sentence's എന്നിൽനിന്നും "from me"). The English renders the printed word, and a probable misprint that changes who is commanded is what settled practice gives a TN. A DOUBT would suit an uncertain rendering, but the rendering here is not in doubt; only the print is.
16. Honorifics: confirmed (above).

## Open points for the reviewer

1. **p. 1903 TN**: the hadith prints നിന്നോട് ("to you") in "You have been commanded to fight with men …", though the next sentence says "from me". The English follows the print. Please say if it should read "I have been commanded".
2. **Passives kept** where the Malayalam verb is active but no subject is printed (point 7: "it will indeed be kept", "no action at all will be taken", "lawful action will indeed be taken"). The implied subject is the Muslims (or their ruler).
3. **p. 1901 "together with us"** for തങ്ങളൊന്നിച്ചു (point 8).
4. **meta.json Volume 4** is inferred from the front-matter file names; no page image states it.

0 DOUBT markers. 1 TN.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| ബലിപെരുന്നാൾ ദിവസം | — | the day of the Festival of Sacrifice |
| ശഹാദത്തു കലിമകൾ | — | the kalimahs of the shahadah |
| പൗരാവകാശങ്ങൾ | — | civic rights |
| ചെറിയ ഹജ്ജ് | al-hajj al-asghar | the small Hajj |
| കപ്പം | — | tribute |

## Terminology fix (2026-12-28)

Aligned with the settled practice of earlier parts and the At-Tawbah part 02 check (corrections 1–2): കരാർ "pact", ഉടമ്പടി "covenant", സന്ധി "truce", നിശ്ചയം "settlement". Each Malayalam word checked on the page images (PDF pp. 2–10) and in the verses/words `ml`. Nothing else changed. intro.md has no such word (its "treated" is an unrelated verb) and needs no change.

- v. 1 verse (കരാറു നടത്തിയിട്ടുള്ളവരോട്): "made a treaty" → "made a pact".
- v. 4 verse (കരാറ് നടത്തിയിട്ടുള്ളവരൊഴികെ; അവരുടെ കരാറ്): "made a treaty" → "made a pact"; "fulfil their treaty" → "fulfil their pact".
- v. 1 table عَٰهَدتُّم (കരാർ (ഉടമ്പടി) ചെയ്തവരോട്): "made an agreement (a treaty)" → "made a pact (a covenant)".
- v. 4 table ٱلَّذِينَ عَٰهَدتُّم (കരാർ നടത്തിയിട്ടുള്ളവർ): "made a treaty" → "made a pact"; عَهۡدَهُمۡ (അവരുടെ കരാർ): "their treaty" → "their pact".
- p. 1897 (സന്ധികൾ നടത്തി): "made treaties with them" → "made truces with them".
- p. 1897 (പ്രസിദ്ധമായ ഹുദൈബിയാ സന്ധി): "the famous treaty of Hudaibiyyah" → "the famous Hudaibiyah truce" (spelling as part 02).
- p. 1897 (ആ സന്ധി ×2; സന്ധി ലംഘനം): "That treaty" → "That truce"; "that treaty paved the way" → "that truce paved the way"; "a violation of the treaty" → "a violation of the truce".
- p. 1897 (കരാറു ലംഘനങ്ങൾ): "violations of agreements" → "violations of pacts".
- p. 1897 (കരാറു വ്യവസ്ഥകൾക്കും സന്ധിനിശ്ചയങ്ങൾക്കും): "agreement terms and treaty decisions" → "pact terms and truce settlements".
- p. 1898 (സന്ധി നടത്തി അടങ്ങിയിരിക്കുവാനും): "to make a treaty and stay quiet" → "to make a truce and stay quiet".
- p. 1899 (കരാറുകാർക്ക്): "the parties to agreements" → "the parties to pacts".
- p. 1901 point (1) (കരാർ വ്യവസ്ഥകൾ): "The treaty terms" → "The pact terms".
- p. 1901 point (3) (വല്ല കരാറും; കരാറിൽ): "some treaty in existence" → "some pact in existence"; "the term fixed in the treaty" → "the term fixed in the pact".
- p. 1902 (1) (കരാർ നിലവിലില്ലാത്ത): "no treaty existed before" → "no pact existed before".
- p. 1902 (2) (അവരുടെ കരാറു പൂർത്തിയാക്കിക്കൊടുക്കുക): "complete their treaty for them" → "complete their pact for them".
- p. 1903 (കരാറു പ്രകാരം): "according to the treaty" → "according to the pact".
- p. 1904 (കരാറുകളൊന്നും): "no treaties at all" → "no pacts at all".
- p. 1905 (വല്ല കരാറും ആവശ്യപ്പെട്ടുകൊണ്ടോ): "requesting some treaty" → "requesting some pact".

This closes part 02 check point 1 (part 01 alignment). `npm run check` passes.
