# Check: At-Tawbah part 06 (verses 34–39; end of Section 5 and Section 6)

Checked on 2026-12-28 by an independent checker session. It followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 1943–1953 are PDF pp. 48–58 of `/mnt/project-files/quran/09. At-Taubah.pdf`. Each page was rendered at 150 dpi (gray) and read in full. 300 dpi crops were used for മസ്മലഃ, تَبُوك (text and footnote), رجب مضر, മുഹർറ, the ZWNJ in മതപണ്‌ഡിത- and വർദ്ധനവു. The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared, in order, with the Malayalam on the images.
- **Boundaries.** Part 05 ends at the top of p. 1943 with "… ഹദീഥുകളും ഇവിടെ സ്മരണീയമാകുന്നു.". This part starts just below it with panel «34», with no [p. 1943] marker (part 05 has it). It ends on p. 1953 with "… നബിﷺ ഉപമിച്ചിരിക്കുന്നത് ഇവിടെ പ്രസ്താവ്യമാകുന്നു.", above panel «40». Nothing in between is missing and nothing is added.
- **Groups.** [34–35] (panels p. 1943, table pp. 1943–1944, commentary p. 1944), [36–37] (panels pp. 1945–1946, table pp. 1946–1947, commentary p. 1947), then "വിഭാഗം - 6" on p. 1949 with the author's Tabuk introduction, which ends "എനി, നമുക്ക് ആയത്തുകളിലേക്ക് പ്രവേശിക്കാം:-" on p. 1952. Panels «38»–«39» follow on p. 1952. So "### Section – 6" and the introduction stand before *[Verses 38–39]*. This is how Ali 'Imran part 13 places Section 13 and its Uhud introduction before *[Verses 121–122]*.
- **Page markers.** 1944, 1945, 1947–1953. p. 1946 holds only panels and the table, so it has no marker.
  - 1945 stands after "He has not made any distinction in this.", since p. 1945 opens with the end of that sentence's verb (…യി|ട്ടില്ല).
  - 1948 stands after "Imam Razi (r)", since p. 1948 opens with "മുതലായ ചിലർ പ്രസ്താവിച്ചിരിക്കുന്നു".
  - 1949 stands inside "some *[p. 1949]* reasons", as the print breaks "ചില | കാരണങ്ങളൊക്കെ".
  - 1950 stands before "and included at that time in the countries of Sham". The print breaks "സ്ഥിതി ചെയ്യു|ന്നതും"; the English puts "situated" earlier, and the rest of the sentence is on p. 1950.
  - 1951 stands after "such as their ornaments.", since p. 1951 opens with നൽകിവന്നു, the last word of that sentence.
  - 1952 stands before "and for the inner thoughts", since p. 1952 opens with -വാനും (end of ലഭിക്കുവാനും).
  - 1953 stands at the start of the [38–39] commentary.
- **Footnotes.** 2. p. 1950 "(\*) തബൂക്ക് (تَبُوك) പടം 5 നോക്കുക" and p. 1951 "(\*) (\*\*) പടം 5 നോക്കുക". Each follows its paragraph (the second after the paragraph that runs on to p. 1952).
- **Malayalam.** Every `verses.json` `ml` (6 verses) and every `words.json` `ml` (110 entries) was compared with the images, and they match. This includes പറയപ്പടുകയും («35», as printed), (എനി) (v. 35 table), വർദ്ധനവു («37») beside വർധനവ് (v. 37 table), ചൊവ്വായി («36») beside ചൊവ്വെ (table), "ഒരൽപ (മാത്ര) മല്ലാതെയില്ല" with its space («38»), and "ചൂടു വെ(ച്ചു കരി)ക്കപ്പെടുകയും" («35»). ZWNJ is kept in മതപണ്‌ഡിതൻമാരിൽ (300 dpi: ണ് separated before ഡ) and മുശ്‌രിക്കുകൾ, as parts 01–05.
- **Word tables.** Each verse's `ar` entries, joined in order, equal the verse in `data/quran-uthmani.json` with the pause marks dropped (script). Every pairing was checked against the gloss that follows it on the image, including ذَٰلِكَ ٱلدِّينُ "അത് | മതമത്രെ, അത് നടപടിയാണ്" across the p. 1946/1947 break, فِي نَارِ "തീയിൽ അഗ്നിയിൽ" (printed with no comma) and the v. 38 entries on pp. 1952–1953.
- **Quran Arabic (byte-exact check).** A script (`ck-009-p06/quran.py` in the scratch folder) checked, with plain `seg in text` and no normalisation, every bold Arabic segment and every `words.json` `ar`. All 10 bold segments are byte-exact in their verse: يَـٰٓأَيُّهَا ٱلَّذِينَ ءَامَنُوٓاْ (9:34), ٱلنَّسِيٓءُ and إِنَّمَا ٱلنَّسِيٓءُ زِيَادَةٞ فِي ٱلۡكُفۡرِ (9:37), and ذَٰلِكَ ٱلدِّينُ ٱلۡقَيِّمُ ×2, إِنَّ عِدَّةَ ٱلشُّهُورِ عِندَ ٱللَّهِ, مِنۡهَآ أَرۡبَعَةٌ حُرُمٞ, فَلَا تَظۡلِمُواْ فِيهِنَّ أَنفُسَكُمۡ, وَقَٰتِلُواْ ٱلۡمُشۡرِكِينَ كَآفَّةٗ, وَٱعۡلَمُوٓاْ أَنَّ ٱللَّهَ مَعَ ٱلۡمُتَّقِينَ (9:36). All 110 `ar` are byte-exact in their verses. The (4:7) reference on p. 1945 has no Arabic.
- **Non-Quran Arabic** (plain, not bold), checked on 300 dpi crops: تَبُوك (fatha on ت, damma on ب) in the text and in the footnote, and رجب مضر (unvowelled).
- **Honorifics.** ﷺ 22: p. 1945 1, p. 1948 2, p. 1950 6, p. 1951 11 (including നബി തിരുമേനിﷺ), p. 1953 2. (r) 17: Abu Hurairah, Razi, Ibn Kathir, p. 1950 7 ('Uthman, Abu Bakr ×4, 'Umar ×2), p. 1951 6 ('Abbas, Muhammad ibn Maslamah, 'Ali, Abu Bakr, Ka'b ibn Malik, Mu'adh ibn Jabal), Muslim (p. 1953). (a) 3: Ibrahim ×2, Salih. The English has the same counts. Bare തിരുമേനി (p. 1948) is "the noble Prophet" with no ﷺ, and നബി തിരുമേനിﷺ (p. 1951) is "the noble Prophet ﷺ", as settled.

## Translator's points, decided

1. **Boundaries and Section 6 placement.** Confirmed (see above).
2. **Table pairings.** Confirmed. In v. 35 فِي نَارِ is "തീയിൽ അഗ്നിയിൽ" with no comma; "in the fire in the flame" is kept.
3. **Print slips by sense.** പറയപ്പടുകയും (for പറയപ്പെടുകയും) "it will also be said", (എനി) (for ഇനി) "(now)" and മുഹർറ മാസവും (for മുഹർറം) "the month of Muharram" are obvious letter slips. They are kept in the Malayalam as printed and rendered by sense with no TN.
4. **മസ്മലഃ.** The 300 dpi crop confirms മസ്മലഃ. The DOUBT is kept for the reviewer.
5. **v. 35 "heat is applied (scorching)".** Kept. Without the bracket, ചൂടു വെക്കപ്പെടുക reads "heat is applied". The bracket makes it ചൂടുവെച്ചു കരിക്കപ്പെടുക ("scorched by applying heat"), and "(scorching)" adds that.
6. **Malayalam forms.** Confirmed as printed (see Malayalam).
7. **Page markers.** Confirmed (see above).
8. **Renderings.** These are kept. നടപടി "practice" and മതനടപടി "religious practice" are the renderings earlier surahs use (e.g. Al-An'am, Al-A'raf, Al-Baqarah tables). വിധി നിശ്ചയം "decree of destiny", നിയമവ്യവസ്ഥ "system of law", അനുഷ്ഠാനങ്ങളും ആചരണങ്ങളും "ritual practices and observances", സുഖവിഭവം "enjoyment" and ഉപകരണം "provision" (as Al-A'raf) are kept. ചുരുക്കം is "summary" (p. 1948 "the summary of this ‘Nasi'’", p. 1950 "a summary of it"), which reads well in both places. നടപടിച്ചട്ടം (settled "established practice") does not occur.
9. **Supplied subjects.** The translator's are kept: "He will heat red-hot" (p. 1944), "He stated in between" and "He states" (p. 1947), "He has made the month of Rajab too haram" (p. 1948), "what He said" ×2, "He also reminds" (p. 1949) and "He also entrusted" (p. 1951). Four more active verbs had been made passive or left without a subject, and are now active with the implied subject, Allah (corrections 1, 2, 3, 5). Passives in the print stay passive ("it will be said", "have been specially mentioned", "that is called", "can be seen below").
10. **Mirrored print quirks.** These are kept with no TN: the dashes "hoarded up- savour its taste well-", "glad tidings-if there is anything, it is only about punishment-", "after it-thus three months-Allah", "in advance-as a precaution … in advance -"; the unclosed quote in the Abu Hurairah hadith; the missing stop after «36» "four sacred (months)"; the switch to "you yourselves" on p. 1953.
11. **Hadith references.** "(Bu.Mu)" and "(A. Bu. Mu)" as printed.
12. **Quran quotations; tables join to verses.** Confirmed by script.
13. **Non-Quran Arabic.** Confirmed (see above).
14. **Honorifics, footnotes, തിരുമേനി.** Confirmed (see above).

## Corrections made (before → after)

1. p. 1944: "That is why this matter has been stated calling out" → "That is why He has stated this matter, calling out" (പ്രസ്താവിച്ചിരിക്കുന്നത്, active).
2. p. 1944: "no distinction has been made in this." → "He has not made any distinction in this." (വ്യത്യാസപ്പെടുത്തിയിട്ടില്ല, active).
3. p. 1945: "is the intent of having said ‘Give them …’" → "is the intent of His having said ‘Give them …’" (പറഞ്ഞതിന്റെ, as part 05).
4. p. 1945: "Abu Hurairah (r) narrates the Prophet (ﷺ) as having said" → "… quotes …" (ഉദ്ധരിക്കുന്നു with a narrator, settled in part 05).
5. p. 1945: "In what is said, spending in the way of Allah, are included" → "In what He said, …" (പറഞ്ഞതിൽ, active).
6. p. 1949: "that it is another disbelief too, through that disbelief, that comes about by means of Nasi'" → "that what comes about by means of Nasi' is another disbelief too, through that disbelief" (follows the Malayalam order "ആ അവിശ്വാസത്തിലൂടെ മറ്റൊരു അവിശ്വാസവും കൂടിയാണ് നസീഉ് മൂലം ഉണ്ടായിത്തീരുന്നത്"; same words, clearer subject).
7. p. 1953: "Muslim (r) have narrated" → "… have quoted" (ഉദ്ധരിച്ച), and the simile put in the printed order: "that when a person dips his finger in the sea and takes it out, just as much water as there will be on his finger, compared with that sea water, only like that is the state …".

## Open doubts

1. p. 1951: മസ്മലഃ read as "Maslamah" (Muhammad ibn Maslamah), as a slip of transposed letters; the DOUBT gives "Masmalah" if it is not a slip.

TN: 0.

## Points for the reviewer

1. **«35» "heat is applied (scorching)"** for ചൂടു വെ(ച്ചു കരി)ക്കപ്പെടുകയും (point 5). An alternative is "they are branded (and scorched)", closer to the table's ചൂടു കുത്തപ്പെടും "will be branded with heat".
2. **പുണ്യവാളൻമാർ "holy ones"** (p. 1944). "saints" would also fit.
3. **"the Sahabis"** for സ്വഹാബികൾ (open point from recent parts).

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| വിധി നിശ്ചയം | — | decree of destiny |
| നിയമവ്യവസ്ഥ | — | system of law |
| അനുഷ്ഠാനങ്ങളും ആചരണങ്ങളും | — | ritual practices and observances |
| സുഖവിഭവം | مَتَاع | enjoyment |
| ചുരുക്കം | — | summary |
| നാഴിക | — | nazhika |
| മഹാപതാകാവാഹകൻ | — | chief standard-bearer |
