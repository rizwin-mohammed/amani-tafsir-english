# Check: Al-A'raf part 16 (verses 167–174)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 157–168 (book pp. 1736–1747). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300–600 dpi crops were used for the 'Iyad ibn Himar brackets (p. 1745), the unvowelled 7:172 quotation and ( اهـ:ابن كثير ) (p. 1746) and ( في ظلال القرآن ) (p. 1747).
- **Boundaries.** Part 15 ends at the top of p. 1736 with "… ചിലതൊക്കെ ദഹിക്കാത്തവയായി തോന്നിയേക്കുക സ്വാഭാവികമായിരിക്കും." and carries the [p. 1736] marker. This part starts directly below it with panel «167», so it has no [p. 1736] marker. It ends on p. 1747 with "… (42:11).......’ ( في ظلال القرآن )", directly above panel «175».
- **Where the part ends.** It could have ended after [171] (top of p. 1743, about 7 pages) or after [172–174] (p. 1747, about 12 pages). Both are about the same distance from a 10-page part, and the [172–174] commentary runs to p. 1747 without a break. The translator's choice is accepted.
- **Groups.** [167–168] (panels p. 1736, tables pp. 1736–1737, commentary pp. 1737–1739), [169–170] (panels p. 1739–1740, tables pp. 1739–1740, commentary pp. 1740–1741), [171] (panel and table p. 1741, commentary pp. 1741–1743), the Section 22 heading (വിഭാഗം - 22, p. 1743) before panel «172», and [172–174] (panels pp. 1743–1744, tables p. 1744, commentary pp. 1744–1747). They match the book.
- **Files.** `part.json`, `verses.json` (8 verses), `words.json` (106 entries) and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. The one footnote (pp. 1737–1738) is present after the paragraph that carries its (\*).
- **The footnote's last paragraph.** "മദ്ധ്യേഷ്യയിലെ … എല്ലാവർക്കും അറിയാം." stands below the rule on p. 1738, in the same bold italic type as the footnote. The main text on that page (upright type) ends above the rule with "… അല്ലാഹു പറയുന്നത് നോക്കുക:". So the paragraph belongs to the footnote (the author's own comment after the quotation's page reference). It is kept inside the "> **Note:**" block.
- **Numbering.** Panels «167»–«174» match `data/quran-uthmani.json` 7:167–174.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Kept as printed: the v. 168 table നം (for നാം); the v. 167 table "വേഗതയുള്ള (വേഗം ചെയ്യുന്ന) വൻ തന്നെ" (split as printed); panel «167» "അവൻ , വളരെ" (space before the comma); the v. 171 table "(പുഴക്കിയെടുത്ത) സന്ദർഭം)" (stray closing bracket). Panel «174» "ആയത്തു [ലക്ഷ്യം] കളെ" is spaced in the print and joined to "[ലക്ഷ്യം]കളെ", as Al-A'raf part 04.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic.
- **Quran Arabic (byte-exact check).** A script confirmed that every bold Arabic segment in `commentary.md` and every words.json `ar` occurs byte for byte in `data/quran-uthmani.json` (plain `seg in text`, no normalisation). The translator's 7:172 segment وَأَشۡهَدَهُمۡ … قَالُواْ بَلَىٰ (p. 1746) did not: it had the data file's pause mark ۖ (after بِرَبِّكُمۡ) removed from the middle. Pause marks are dropped (settled practice), so the segment was split at the mark into two bold segments, each copied from the data file (correction 15), as the part already does for أَن تَقُولُواْ / إِنَّا كُنَّا … (p. 1746). The other segments passed unchanged: 7:167, 7:168 ×2, 7:169, 2:63/93 ×2, 7:171, 7:172 (×4 more), 9:17, 14:34, 42:11. **الله اعلم** (p. 1745) is a closing formula.
- **Unbolded Arabic.** خَلْف / خَلَف (p. 1740), (القرآن يفسر بعضه بعضا) (p. 1742), (من آدم او من ظهر آدم) (p. 1746), ( اهـ:ابن كثير ) (p. 1746) and ( في ظلال القرآن ) (p. 1747, the ي has its dots at 600 dpi) match the print.
- **Book Al-Ma'idah reference.** On p. 1737 the book gives 5:22 for the prophets and kings among the Jews. In the data file that is 5:20 (إِذۡ جَعَلَ فِيكُمۡ أَنۢبِيَآءَ وَجَعَلَكُم مُّلُوكٗا), and Al-Ma'idah part 05 records the book's 22 as site 20. The TN is right.
- **Page markers.** [p. 1737]–[p. 1747], at: [p. 1737] start of the commentary; [p. 1738] at വൻകോയ്മകളുടെ | താങ്ങും ("those great powers *[p. 1738]* ceases"); [p. 1739] before the 7:168 quotation, which opens the page; [p. 1740] start of the commentary; [p. 1741] at അവർ | കരുതുന്നു; [p. 1742] at ഈ തോന്നിയവാസം | അവരിൽ; [p. 1743] at താൽപര്യം മല | അവരുടെ മീതെ; [p. 1744], [p. 1745] and [p. 1747] at the start of the commentary on the page; [p. 1746] at പ്രസ്താവന | ചെയ്തിരിക്കുന്നു ("has made a statement in his tafsir *[p. 1746]*"). Right.
- **Honorifics.** Counted on the images: ﷺ 4 (pp. 1739, 1745 ×2, 1746); (r) 13 ('Abdullah ibn Salam; Abu Hurairah ×2, Ibn Kathir ×4, Ibn 'Abbas, Ibn 'Umar, 'Iyad, Hasan Basri, Razi, Sayyid Qutb); (a) 4 (Musa ×2, Adam ×2). The English has the same. 'Iyad ibn Himar on p. 1745 has only the Arabic (رضى), kept as printed with no (r).

## Translator's points, decided on the images

1. End at v. 174 and the groups: accepted (see above).
2. Footnote's last italic paragraph: it belongs to the footnote (see above). Kept.
3. Names in the quoted book (Constantius, Saracens, Zionism, Zion, David, Jerusalem, Balfour): kept in their English forms. The Malayalam book itself uses English-derived forms (ഡേവിഡ്, not ദാവീദ്; സയോണിസം; ബാൽഫർ), and earlier parts give Western/Bible names in their English forms (Ali 'Imran parts 05–06; Ali 'Imran part 20 "Jerusalem"; "the Zionist movement" in an earlier part). കോൺസാറ്റാന്റിയാസ് is a slightly odd spelling of Constantius; rendered by sense. Reviewer point.
4. ക്രി.1963: changed to "A.D. 1963" (correction 2). The term tables of Ali 'Imran part 12 and Al-Ma'idah part 04 give ക്രിസ്ത്വബ്ദം / ക്രി. "A.D."; Ali 'Imran part 12 renders a printed "ക്രി. 1967" as "A.D.". An-Nisa' part 27 uses "Chr." (reviewer point). ക്രിസ്ത്വബ്ദം "A.D." (pp. 1737, 1738) confirmed.
5. 'Iyad ibn Himar brackets (p. 1745): at 600 dpi the line has four brackets: a Malayalam "(" and ")" around the Arabic, and an Arabic-font pair around رضى. The translator's "( (عياض بن حمار (رضى) )" had five. Now "(عياض بن حمار (رضى))" (correction 13).
6. Kept-as-printed slips: confirmed (see Malayalam).
7. "[ലക്ഷ്യം]കളെ" joined as part 04, English "the ayat [evidence]s" as part 04: confirmed.
8. Renderings. രക്ഷിതാവ് "Lord" is the glossary entry (Proposed), and every earlier panel with രക്ഷിതാവ് has "Lord" while റബ്ബ് stays "Rabb"; kept. അല്ലാതേ "Not otherwise": kept, with the DOUBT that Al-An'am part 03 put on the same word in 6:30 (correction 17). വ്യർത്ഥകാരികൾ "doers of vanity", ഉറപ്പ് "assurance" (with കരാർ "pact"), വിഭവം "goods", പ്രബോധനം "preachings", പൊറുതിമുട്ടിക്കുക "wear out the patience" / പൊറുതിമുട്ടിയ "worn out": kept (no earlier fixed rendering found). കാര്യലാഭം "advantage" (table "(advantage)", p. 1740 ഐഹികമായ കാര്യലാഭങ്ങൾ "worldly advantages"); the unprinted "worldly" added to the bare കാര്യലാഭം on p. 1741 was removed (correction 5). ശബ്ബത്ത് "shabbat" as An-Nisa' part 11.
9. Supplied subjects: the translator's "He commanded" (p. 1742), "He raised" (p. 1743), "We do not venture" (p. 1743) and "He has created", "He has not said" (p. 1746) are all for active verbs and are kept. Several other active verbs with no printed subject had been made passive; they now have the subject the context gives (corrections 1, 6–11, 14, 16, 18, 19). Kept passive: the subjectless പ്രസ്താവിച്ചു at the head of the v. 171 commentary (p. 1741, the subject could be Allah or the verses), the printed passives, and "(that this was done)" / "It was done thus" for ഇങ്ങിനെ ചെയ്തത് (panel «172», p. 1746), where "He" and "We" are both possible.
10. Mirrored print quirks: confirmed: no stop before "The gist" (p. 1739) and before "We do not venture" (p. 1743); "As for this attestation. it has" (p. 1746); “ opened and ’ closing Sayyid Qutb's quotation, and ” after 41:11 (p. 1747).
11. Unbolded Arabic and the dots: confirmed (p. 1742 "**…بِقُوَّةٖ**....."; p. 1746 "(**…يَعۡمُرُواْ**.... )" and "**…غَٰفِلِينَ**.....").
12. Byte-exact: one segment failed and was split (see above, correction 15). All words.json `ar` pass.
13. TNs. 5:22 = 5:20: verified. Balfour / Hebrew University: the TN states the printed years (1925, 1952), which stay in the text, and gives only the widely known dates: the Balfour Declaration is dated 2 November 1917 (Balfour's letter to Lord Rothschild, Foreign Office copy in the UN document archive) and the Hebrew University of Jerusalem formally opened on 1 April 1925 (the university's own history page). Kept as written. The 7:172 TN: kept, without the translator's transcription of the unvowelled print, which had a space the image does not settle (correction 16).
14. DOUBTs on ( اهـ:ابن كثير ) and ( في ظلال القرآن ): removed (corrections 18 and 20). Earlier parts keep these Arabic source labels as printed, with no translation and no DOUBT: "(ابن كثير . اهـ)" in Al-Ma'idah part 07 and "( فى ظلال القرآن )" at the end of Sayyid Qutb quotations in Al-Baqarah parts 15 and 22. The മദ്ധ്യേഷ്യ DOUBT is kept: the word is literally "Central (Middle) Asia", and Israel is not in Central Asia.
15. Page markers and honorifics: confirmed (see above).

## Corrections made (before → after)

1. p. 1737: "That this announcement is not being made known newly now" → "That this announcement is not something He is making known newly now" (അറിയിക്കുന്നതല്ല is active; the subject is Allah, from the sentence before).
2. p. 1737 footnote: "in Chr. 1963" → "in A.D. 1963" (point 4).
3. p. 1740: "the first has been used for evil successors" → "the first is used …" (ഉപയോഗിക്കപ്പെട്ടുവരുന്നു is present).
4. p. 1740: "there were also a few good people and those who were not very bad" → "there were a few good people and also those who were not very bad" (the -ഉം pairs the two groups).
5. p. 1741: "for the sake of one worldly advantage, if they see another worldly advantage" → "… one advantage, … another advantage" ("worldly" was not printed).
6. p. 1742: "It is repeated in brief form in Surat al-Nisa' 154 too." → "He has repeated it in brief form …" (ആവർത്തിച്ചിരിക്കുന്നു, subject Allah from the sentence before).
7. p. 1742: "… has been told there." → "… He has told there." (പറഞ്ഞിരിക്കുന്നത്).
8. p. 1742: "The information of taking assurance-or pact-has not been stated here." → "He has not stated here the information of taking assurance-or pact-." (പ്രസ്താവിച്ചിട്ടില്ല).
9. p. 1742: "the form of the raising of the mountain has been explained more in detail here" → "He has explained the form of the raising of the mountain more in detail here" (വിശദമാക്കിയിട്ടുണ്ട്).
10. p. 1742 (1): "after the Tawrat was sent down" → "after He sent down the Tawrat", and "when the Tawrat was sent down" → "when He sent down the Tawrat" (അവതരിപ്പിച്ചതിന് / അവതരിപ്പിച്ചപ്പോൾ are active; the same sentences have "He commanded", "He compelled").
11. p. 1742 (2): "lifted it up" → "lifted and showed it" (പൊക്കിക്കാട്ടുക, as ഉയർത്തിക്കാട്ടി "raising and showing" just before).
12. p. 1745: "That it is this innate awareness that is indicated in this verse" → "… that He indicates in this verse" (സൂചിപ്പിക്കുന്നത്).
13. p. 1745: "'Iyad ibn Himar ( (عياض بن حمار (رضى) )" → "'Iyad ibn Himar (عياض بن حمار (رضى))" (point 5).
14. p. 1745: "That it is about this incident that it has been stated in this verse is indeed the second opinion." → "That what He has stated in this verse is about this incident is indeed the second opinion." (പ്രസ്താവിച്ചിരിക്കുന്നത്).
15. p. 1746: **وَأَشۡهَدَهُمۡ عَلَىٰٓ أَنفُسِهِمۡ أَلَسۡتُ بِرَبِّكُمۡ قَالُواْ بَلَىٰ** (pause mark removed inside one segment, not a substring of the data) → **وَأَشۡهَدَهُمۡ عَلَىٰٓ أَنفُسِهِمۡ أَلَسۡتُ بِرَبِّكُمۡ** **قَالُواْ بَلَىٰ** (two segments copied from the data file).
16. p. 1746: "following it it has been said" → "following it He has said" (പറഞ്ഞിരിക്കുന്നതും); TN "[TN: printed unvowelled (انتقولو ا انا كنا عن هذا غافلين), and without …]" → "[TN: printed unvowelled, and without …]".
17. Panel «172» en: "They said : Not otherwise ! [Just so]" → "They said : Not otherwise ! *[DOUBT: അല്ലാതേ is literally “other than (that)”; it is taken as an affirming reply …, as in Al-An'am part 03 (6:30). Please confirm the rendering.]* [Just so]".
18. p. 1746: the DOUBT after ( اهـ:ابن كثير ) removed (point 14).
19. p. 1747: "the opinion that what is intended in this verse is the creating of men with …" → "… that what He has intended in this verse is that He has created men with …" (ഉദ്ദേശിച്ചിരിക്കുന്നത് and സൃഷ്ടിച്ചിട്ടുള്ളത് are active; the author uses the passive ഉദ്ദേശിക്കപ്പെട്ടിരിക്കുന്നത് elsewhere); "How was this pact taken, and attested ?" → "How did He take this pact, and make them attest ?" (വാങ്ങിയതും, സാക്ഷ്യപ്പെടുത്തിയതും; the reply speaks of Allah's action).
20. p. 1747: the DOUBT after ( في ظلال القرآن ) removed (point 14).
21. Panel «169» en: "do you not apply (your) intellect (and consider) ?!" → "do you not apply your intellect (and consider) ?!" (unprinted bracket; the table has "apply your intellect").
22. Panel «174» en: "and they may return, is it not." → "and they may return, may they not." (‑മല്ലോ, as Al-A'raf part 06 and Al-Ma'idah part 14 "may you not"); v. 174 table وَلَعَلَّهُمۡ "and they may also be, is it not, …" → "and they may also be, may they not, …".
23. v. 172 table أَن تَقُولُواْ: "for (fear) that you would say" → "for that you would say" (unprinted bracket).
24. v. 173 table إِنَّمَآ أَشۡرَكَ: "it is only that (they) associated partners" → "it is only that associated partners" (unprinted bracket; tables give no subject).
25. `part.json`: status "checked", checked_on 2026-12-28.

## Open DOUBTs and TNs

- DOUBT p. 1738 (footnote): മദ്ധ്യേഷ്യ "Central Asia", perhaps the Middle East. Kept.
- DOUBT panel «172»: അല്ലാതേ "Not otherwise" (added, correction 17).
- TN p. 1737: the book's 5:22 = site 5:20 (verified).
- TN p. 1738: printed 1925 (Balfour Declaration) and 1952 (Hebrew University); dated 2 November 1917 and opened 1 April 1925.
- TN p. 1746: 7:172 printed unvowelled and without يَوۡمَ ٱلۡقِيَٰمَةِ (trimmed, correction 16).

## New terms (for the reviewer)

- പൊറുതിമുട്ടിക്കുക "wear out the patience of"; പൊറുതിമുട്ടിയ "worn out (by them)".
- കാര്യലാഭം "advantage"; ഐഹികമായ കാര്യലാഭങ്ങൾ "worldly advantages"; ഭൗതിക കാര്യലാഭങ്ങൾ "material advantages"; സ്വാർത്ഥലാഭങ്ങൾ "selfish gains".
- വിഭവം "goods" (عَرَض); ഉറപ്പ് "assurance", കരാർ "pact" (مِيثَٰق).
- വ്യർത്ഥകാരികൾ "doers of vanity" (ٱلۡمُبۡطِلُونَ); അണുധൂളികൾ "atom-particles"; ഋജുമാനസർ "upright-minded".
- യുക്തിവാദക്കാർ "rationalists"; ലോകരാഷ്ട്ര സംഘടന "the organisation of world nations".

## Points for the reviewer

- ക്രി. is now "A.D." as the Ali 'Imran 12 / Al-Ma'idah 04 term tables; An-Nisa' part 27 has "Chr." for the same abbreviation. One form should be fixed.
- Names in the quoted Malayalam book are in English forms (Constantius for the printed കോൺസാറ്റാന്റിയാസ്, Saracens, Zionism, Zion, David, Jerusalem, Balfour).
- ( اهـ:ابن كثير ) and ( في ظلال القرآن ) are left in Arabic with no translation, as in Al-Ma'idah part 07 and Al-Baqarah parts 15 and 22. Rizwin may want a convention for these source labels (for example "(End of quotation: Ibn Kathir)").
- Several subjectless active verbs now carry a supplied "He" (Allah) (corrections 1, 6–12, 14, 16, 19). The v. 171 opening "It was stated in the previous verses" and "(that this was done)" in panel «172» stay passive.
- The 7:172 quotation on p. 1746 is now two bold segments, split at the data file's pause mark.
