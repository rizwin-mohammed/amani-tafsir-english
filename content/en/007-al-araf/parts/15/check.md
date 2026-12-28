# Check: Al-A'raf part 15 (verses 158–166)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 145–157 (book pp. 1724–1736). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300–900 dpi crops were used for the footnote's Arabic list (p. 1728), الاَيْلَة (p. 1730), the table's (ദുഷ്പ്രവൃത്തി) (p. 1733), أُمَّةٌ on p. 1727, and both أُمَّة on p. 1734.
- **Boundaries.** Part 14 ends at the foot of p. 1724 with "… ഇമാം റാഗിബ് (റ) മുതലായവർ അതിന് അർത്ഥം കൽപിച്ചിരിക്കുന്നത്." and carries the [p. 1724] marker. This part starts directly below it, with the heading "വിഭാഗം - 20" and panel «158», so it has no [p. 1724] marker. It ends at the top of p. 1736 with "… ചിലതൊക്കെ ദഹിക്കാത്തവയായി തോന്നിയേക്കുക സ്വാഭാവികമായിരിക്കും." directly above panel «167».
- **Where the part ends.** It could have ended after [161–162] (about 5.5 pages, foot of p. 1729), after [163] (mid p. 1732, about 8.5 pages) or after [164–166] (top of p. 1736, about 12 pages). [163] and [164–166] are about equally far from a 10-page part. Ending at [164–166] closes Section 21, so the translator's choice is accepted.
- **Groups.** [158] (Section 20 heading, panel p. 1724–1725, table and commentary pp. 1725–1726), [159] (pp. 1726–1727), [160] (pp. 1727–1728), [161–162] (p. 1729), the Section 21 heading (വിഭാഗം - 21, p. 1730) before panel «163», [163] (pp. 1730–1732) and [164–166] (panels pp. 1732–1733, tables pp. 1733–1734, commentary pp. 1734–1736). They match the book.
- **Files.** `part.json`, `verses.json` (9 verses), `words.json` and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. The one footnote (p. 1728) is present, after the paragraph that carries its (\*).
- **Numbering.** Panels «158»–«166» match `data/quran-uthmani.json` 7:158–166.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. These are kept as printed: panel «159» ഉണ്ട്താനും; no stops in panel «161» (after ചെയ്തുകൊള്ളുവിൻ and after ചെയ്യുവിൻ), panel «162» (after "(മാറ്റി)" and after അയച്ചു) and panel «163» (after വന്നിരുന്നതുമില്ല); panel «163» തോന്നിയവാസം, which is split across the line end in the print (തോന്നിയ | വാസം) and joined in the file; panel «164» സൂക്ഷ്മതപാലിക്കുകയും, joined (letter-spaced on the image, joined in the text layer). Also kept: the v. 159 table's singular അവൻ for يَهۡدُونَ; the v. 162 table's ആയിരുന്ന് and ആകാശത്ത്നിന്ന്; the stop after ചെയ്തു in the v. 165 table (for وَأَخَذۡنَا, mid-table); and the v. 165 table's (ദുഷ്പ്രവൃത്തി), which is joined at 300 dpi although the text layer has a space.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. Every word-table `ar` is a byte-exact substring of its verse.
- **Quran Arabic (byte-exact check).** A script confirmed that every bold Arabic segment in `commentary.md` occurs byte for byte in `data/quran-uthmani.json` (plain `seg in text`, no normalisation). The segments are أُمَّةٞ (7:159, p. 1727), كَذَٰلِكَ نَبۡلُوهُم (7:163), قُلۡ فَلِلَّهِ ٱلۡحُجَّةُ ٱلۡبَٰلِغَةُ (6:149), إِنَّ إِبۡرَٰهِيمَ كَانَ أُمَّةٗ قَانِتٗا لِّلَّهِ (16:120), كَانَ ٱلنَّاسُ أُمَّةٗ وَٰحِدَةٗ (2:213), كُونُواْ قِرَدَةً خَٰسِـِٔينَ, كُونُواْ قِرَدَةً, خَٰسِـِٔينَ (7:166), عَذَابِۭ بَـِٔيسِۭ (7:165) and فَجَعَلۡنَٰهَا نَكَٰلٗا لِّمَا بَيۡنَ يَدَيۡهَا (2:66). The other bold segment is إن شاء الله, a closing formula. None needed re-copying.
- **Unbolded Arabic.** الاَيْلَة (p. 1730, fatha on the lam-alif, sukun on ي) matches at 800 dpi. The footnote list on p. 1728 (اشير، دان، جاد، يساكر … يوسف (افرايم، منشا)بنيامين) matches at 300 dpi. حكاه ابن كثير عن بطة باسنادجيّد (p. 1731), الامى (p. 1732), the hadith's أُمَّة (p. 1734) and نَكَال (p. 1735) also match.
- **Book Al-Ma'idah reference.** On p. 1735 the book gives 5:41 for the cutting off of the thief's hand. In the data file نَكَٰلٗا with the thief is 5:38, and 5:41 is a different verse (يَـٰٓأَيُّهَا ٱلرَّسُولُ لَا يَحۡزُنكَ …). The TN "[TN: the book's 5:41 is 5:38 in this site's numbering.]" is therefore right and follows settled practice. 79:25 (نَكَالَ) and 2:66 (نَكَٰلٗا) match the data.
- **Page markers.** P. 1733 holds only panels and tables, so it has no marker. Markers [p. 1725]–[p. 1732] and [p. 1734]–[p. 1736] are correct, at these splits: [p. 1726] at മനു | ഷ്യലോകത്തോട് ("world of *[p. 1726]* mankind"); [p. 1727] at the page break after "previous verses"; [p. 1728], [p. 1729], [p. 1730] and [p. 1734] at the start of the commentary on each page; [p. 1731] at നിവാസികളായ | ഇസ്റാഈല്യർ; [p. 1732] at മൽസ്യം | പിടിക്കുന്നവർ ("fish *[p. 1732]* catchers"); [p. 1735] at അവർ | പിൻമടങ്ങുവാനും; [p. 1736] at സമു | ദായത്തിലും.
- **Honorifics.** Counted on the images: ﷺ 12 (pp. 1725 ×1, 1726 ×4, 1727 ×3, 1732 ×3, 1734 ×1); (r) 8 (Jabir, Abu Hurairah, Sayyid Qutb, Raghib, Mujahid ×3, Ibn Kathir); (a) 10. The English has the same. The second തിരുമേനി on p. 1726 ("the noble Prophet has not been sent") has no ﷺ in the print, and the English has none either.

## Translator's points, decided on the images

1. Start: confirmed (see Boundaries). There is no [p. 1724] marker.
2. End at [164–166]: accepted (see Where the part ends).
3. p. 1725 "156-ാം വചനത്തിൽ സൂചിപ്പിച്ചു": kept as printed, with no TN. The passage on the Tawrat and the Injil begins at the end of v. 156 and runs into v. 157, so the reference is not clearly a slip.
4. സമൂഹം "body" / സമുദായം "community": confirmed. Ali 'Imran part 12 has സമൂഹം "body" and ഒരു സമുദായം "a community", and the earlier tables have സമുദായം "community". On p. 1734 the author contrasts the two words, so they must stay distinct.
5. v. 159 table يَهۡدُونَ, printed with singular അവൻ: "they" is kept with no TN. The verb is plural, and the slip does not change the meaning.
6. Panel quirks: all confirmed and kept (see Malayalam).
7. v. 165 table stray stop: confirmed and mirrored ("and We seized (caught).").
8. Table renderings that follow Al-Baqarah 2:57–60 and 2:65 (staff, country, hittatun, apes, contemptible, sabt): kept. v. 160 "(choice)" for (വിശിഷ്ട) follows Al-A'raf parts 03 and 14.
9. New terms: see below. സുകൃതവാൻമാർ was changed to "the well-doers" (correction 7). ഊന്നുവടി was changed to "walking-stick" (correction 5). താൽപര്യപൂർവ്വം was changed and given a DOUBT (correction 1). The other new terms are kept.
10. Tribe names on p. 1728: the transliterations are kept. The list gives the Arabic-style Malayalam name followed by the Bible-style Malayalam form in brackets. These are names in the author's own sentence, not a Bible passage, so the English Bible spellings used for Bible quotations in part 14 do not apply. Transliterating keeps the author's pairing visible. This is a reviewer point.
11. Restructured sentences (pp. 1728, 1731, 1732, 1735–1736): kept. No word is lost or added. "We have already described" (p. 1728) is kept, because the verb is active with no printed subject and the speaker is the author. On p. 1735 the supplied "it has said" was changed to "He has said" (correction 6).
12. p. 1731 "That is. do not make halal …": the stop mirrors the print (അതായത്.).
13. Mirrored punctuation on pp. 1727, 1734 and 1735: confirmed.
14. No quote marks are added where none are printed (pp. 1727, 1734): confirmed.
15. Quotations: all byte-exact (see above). On p. 1734 the print has أُمَّة, with no tanwin, as a mention of the word. It is not the verse form أُمَّةٞ, so it is now unbolded as printed, like نَكَال (correction 4). On p. 1727 the print has أُمَّةٌ, which equals the verse word, so it stays bold in the data-file form. The abridged 2:66 quotation ("…") has the same wording as the verse, so it needs no TN. إن شاء الله stays bold.
16. DOUBTs and TNs: both DOUBTs are kept. The TN on സബൂലൂൽ and the TN on the order of the footnote's Arabic list are kept: both state only what is on the page. The 6:149 TN was trimmed (correction 3). The 5:41 TN was verified (see above).
17. Page markers and honorifics: confirmed (see above).

## Corrections made (before → after)

1. p. 1726: "false propaganda carried on with self-interest in the name of Allah" → "false propaganda carried on eagerly *[DOUBT: …]* in the name of Allah". താൽപര്യപൂർവ്വം means "with interest, eagerly". For "selfish interest" the book itself writes സ്വാർത്ഥതാൽപര്യം (p. 1735).
2. p. 1732: "Allah often specially describes the Prophet ﷺ" → "Allah often describes the Prophet ﷺ". വിശേഷിപ്പിക്കുക means "describe, qualify", and "specially" was not printed. The same verb is "described" on p. 1735.
3. p. 1732 TN: "[TN: printed unvowelled, with no reference and no Malayalam rendering. These words are the opening of 6:149 ("Say: Then to Allah belongs the conclusive argument").]" → "[TN: printed without vowels, with no reference and no Malayalam rendering; these words open 6:149.]". The English meaning was the translator's own rendering of a quotation that the author left untranslated.
4. p. 1734: "It is to the word **أُمَّةٞ** (Ummat)" → "It is to the word أُمَّة (Ummat)". At 900 dpi the print has no tanwin.
5. p. 1735: "a crutch for themselves" → "a walking-stick for themselves". This is ഊന്നുവടി, used in the same figurative way in Ali 'Imran part 06 and Al-An'am part 14.
6. p. 1735: "As for Al-Baqarah, about that punishment it has said" → "… He has said". പറഞ്ഞിരിക്കുന്നു has no printed subject. The subject in the sentences around it is Allah.
7. Panel «161» en "give increase to the virtuous" → "give increase to the well-doers", and v. 161 table "for those who do good, for the virtuous" → "for those who do good, for the well-doers". "Well-doers" is the established rendering of സുകൃതവാൻമാർ (Al-Baqarah parts 19 and 39, Al-Ma'idah part 14). It also keeps the word distinct from നന്മ ചെയ്യുന്നവർ "those who do good" in the same table entry.
8. `part.json`: status "checked", checked_on 2026-12-28.

## Open DOUBTs and TNs

- DOUBT p. 1726 താൽപര്യപൂർവ്വം "eagerly" (correction 1).
- DOUBT p. 1731: the Arabic-only line حكاه ابن كثير عن بطة باسنادجيّد (likely "Ibn Kathir related it from (Ibn) Battah with a good chain of narration"). Kept.
- DOUBT p. 1732 "ഇസ്‌ലാമിക വീക്ഷണത്തിൽ - സംഭവത്തിലും അങ്ങിനെത്തന്നെ" (one dash; reading direction of "it is just so"). Kept.
- TN p. 1728 സബൂലൂൽ (the footnote has زبولون).
- TN p. 1728: footnote Arabic list, line order.
- TN p. 1732: 6:149 printed without vowels, reference or rendering (trimmed, correction 3).
- TN p. 1735: the book's 5:41 = site 5:38 (verified against the data file).

## New terms (for the reviewer)

- ആധുനിക തൽപരന്മാർ "those who are keen on modernity" (with the printed gloss മോഡേണിസ്റ്റുകൾ "modernists"); പാമര ജനങ്ങൾ "common people"; ജൽപിക്കുക "prattle"; താൽപര്യപൂർവ്വം "eagerly" (DOUBT).
- നിഘണ്ടു "lexicon"; കാപട്യം "deceit"; ഫിക്വ്ഹ് മസ്അലകൾ "fiqh mas'alahs"; ദുഃസ്സമ്പ്രദായം "evil practice"; നടപടി ക്രമം "procedure".
- യഥാർത്ഥം "the real" (as in earlier tables: "the real, the truth"); ഇലാഹ് "Ilah" (as in earlier tables); വാക്യങ്ങൾ "words" in panel «158» (see reviewer points).
- ഗുണകാംക്ഷികൾ "well-wishers"; ഉപദേഷ്ടാക്കൾ "counsellors"; മാതൃകാ ശിക്ഷ "exemplary punishment"; തോന്നിയവാസം "acting waywardly" (Ali 'Imran part 12 തോന്നിയവാസി "wayward").
- സുകൃതവാൻമാർ "well-doers" (correction 7); ഊന്നുവടി "walking-stick" (correction 5).

## Points for the reviewer

- സുകൃതവാന്മാർ is "those who do good" in Al-A'raf part 06 (7:56), but "well-doers" in Al-Baqarah and Al-Ma'idah and now here. One rendering should go into the glossary.
- Panel «158» വാക്യങ്ങളിലും is "words", while the table glosses كَلِمَٰتِهِۦ as വാക്കു (വാക്യം)കളിലും "words (sentences)". So വാക്യം is "sentences" in the table and "words" in the panel. Rizwin may prefer "sentences" in the panel too.
- p. 1728 tribe names are transliterated from the Malayalam, keeping both printed forms ("Rubin (Ruben)", "Sham'un (Shimayon)", …), rather than given as English Bible names (Reuben, Simeon, Zebulun).
- p. 1732: 6:149's opening words are left untranslated, as printed. The TN gives only the reference.
- p. 1725 "156th verse" is kept with no TN (point 3).
