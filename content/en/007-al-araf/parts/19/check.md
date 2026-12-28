# Check: Al-A'raf part 19 (verses 191–206, end of the surah)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 189–202 (book pp. 1768–1781). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. Crops: p. 1768 panel «193» സമമത്രെ (300 dpi); p. 1771 v. 198 table (300 dpi, and the text layer); p. 1772 the hadith يسروا … ـ متفق (300 and 600 dpi); p. 1773 the 'Uyaynah line and the footnote (300 dpi); p. 1781 الذين عنده, the dua and both colophon lines (400 dpi).
- **Boundaries.** Part 18 ends on p. 1768 with "… മാതാപിതാക്കളെപ്പറ്റി അല്ലാഹു ചോദിക്കുന്നു:". Panel «191» follows directly; this part starts there, with no [p. 1768] marker. It ends on p. 1781 with "… അർത്ഥവത്തുമാണെന്ന് വ്യക്തമാകുന്നു.", the dua الحمد لله اولا واخرا ـ اللهم لك المنة والفضل and the two-line colophon in square brackets. The rest of the page is blank. This is the end of the surah. Nothing in between is missing.
- **Groups.** [191–194] (panels pp. 1768–1769, tables pp. 1768–1769, commentary pp. 1769–1770), [195] (p. 1770), [196–198] (p. 1771), [199–200] (panels and table p. 1772, commentary pp. 1772–1775), [201–202] (pp. 1775–1776), [203] (p. 1777–1778), [204] (pp. 1778–1779), [205–206] (panels and table pp. 1779–1780, commentary pp. 1780–1781). There is no section heading in these pages. They match the book.
- **Files.** `part.json`, `verses.json` (16 verses), `words.json` (137 entries) and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. The one footnote (p. 1773) is present.
- **Numbering.** Panels «191»–«206» match `data/quran-uthmani.json` 7:191–206.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Kept as printed: no stop at the end of panels «192», «198», «200», «204» and inside «205»; സമമത്രെ (300 dpi crop) in panel «193» and its table; the v. 199 table's അജ്ഞാനികളെപ്പററി (old spelling with ററ); v. 198 table വിളികേൾക്കുന്ന (image and text layer agree). ZWNJ is kept only in ചെയ്‌വാൻ / ചെയ്‌വാനും, ചെയ്‌വിൻ, സദ്‌വൃത്തരെ and വഹ്‌യ്, where the images show a separated virama.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. The pairings in the file are right.
- **Quran Arabic (byte-exact check).** A script confirmed that every bold Arabic segment in `commentary.md` is in `data/quran-uthmani.json` byte for byte (plain `seg in text`, no normalisation): 7:194 ×2 (now bold, correction 1), 7:199 ×3, 7:200 ×2, 2:268, 10:15, 41:26. Every `words.json` `ar` is a byte-exact substring of its verse, in verse order; يَسۡجُدُونَ (7:206) leaves out the verse's final ۤ۩, as pause marks are dropped. None needed re-copying.
- **References.** 10:15 and 41:26 were read in the data file; each holds the words quoted. 23:96–98, 41:34, 36, 17:90–93, Anbiya' 19,20, "verses 55, 56" and "Su: Rum verses 17,19" are as printed. 2:268 has no reference in the print, and none is added.
- **Unbolded Arabic.** اَلْعُرْف (p. 1773), آيَة (p. 1777) and ذِكْر (p. 1780) are single words cited as words, not in the verse's form, so they stay plain (as part 18's سَاعَة, نَفْس). The hadith يسروا ولا تعسروا وسكنوا ولاتنفروا ـ متفق (p. 1772; correction 3), the footnote's عينية بن حصن الفزاري رضى الله عنه, ( فزار ), ( من فتح الباري - 13 ), (سجود التلاوة ) (p. 1780) and the colophon (with تبيضه as printed) match the images. الذين عنده (p. 1781) is printed bold but is not a Quran substring, so it stays plain with its TN, as settled practice says.
- **Closing (p. 1781, 400 dpi).** The dua and the colophon are printed in the same regular-weight naskh type; only الذين عنده higher up is bold. Al-Ma'idah part 19 and Al-An'am part 17 set the weight of these lines as printed (Al-Ma'idah: bold dua, plain colophon; Al-An'am: both bold), so here both are plain (correction 7). Both keep a DOUBT with the likely meaning, as at the end of every earlier surah. The colophon was read word by word against the crop; the file has the same text, with the digits in the order they stand on the page.
- **Surah folder.** REVIEW.md and TRANSLATING.md ask for no change to `meta.json` or `intro.md` when a surah's last part is done, and Al-Ma'idah part 19 and Al-An'am part 17 changed neither. `meta.json` already gives pages 1581–1781 and stays "draft". No change.
- **Page markers.** [p. 1769]–[p. 1781] are present, one per page. [p. 1769], [p. 1771], [p. 1772], [p. 1777], [p. 1778] and [p. 1780] are at the start of the commentary on those pages, because those pages open with panels or tables. The others are at the page splits: ബുദ്ധി | യില്ലാത്ത (1770), (അ | ങ്ങോട്ട്) (1773), സംഭാ | ഷണത്തിന് (1774), അവയെപ്പറ്റി | അല്ലാഹുവിന് (1775), കുറ്റങ്ങൾ | ചെയ്തുപോകുക (1776), വളരെ | പതുക്കെ (1779), മലക്കുകളെ | പ്പറ്റി (1781).
- **Honorifics.** Counted on the images: ﷺ 10 (p. 1772 ×3; 1773 ×1; 1774 ×1; 1776 ×3; 1778 ×1; 1780 ×1); (r) 17 (p. 1772 ×1; 1773 ×6; 1774 ×7; 1776 ×3); (a) 1 (Jibril). The English has the same counts. No honorific is printed after 'Umar in "'Umar did nothing", after 'Uyaynah in the story, after നബി in "sayings of the Prophet" (p. 1773), or after തിരുമേനി; none is added. The footnote's رضى الله عنه is Arabic and stays as printed.

## Translator's points, decided on the images

1. Scope and groups: confirmed (see above). No section heading.
2. Byte-exact Quran: confirmed by script. 7:194 ×2 was not bold and is now bold, as part 18 bolds Quran words in brackets (correction 1). 41:26: the printed Arabic is exactly لَا تَسۡمَعُواْ لِهَٰذَا ٱلۡقُرۡءَانِ وَٱلۡغَوۡاْ فِيهِ. The author's Malayalam goes on with "നിങ്ങൾ വിജയം നേടിയേക്കും" (لَعَلَّكُمۡ تَغۡلِبُونَ, not printed in Arabic). The English renders the printed Malayalam ("you may gain victory"), which must stay. The Arabic is not changed, so no TN. 7:206 يَسۡجُدُونَ without ۤ۩: right.
3. Unbolded Arabic: confirmed, with one fix to the hadith (correction 3).
4. Dua: printed in regular weight on this page, so it is now plain, not bold (correction 7). Colophon: plain, in square brackets, as Al-Ma'idah 19. See Points for the reviewer.
5. Footnote (\*): the asterisk follows ഉയയ്നത്തു in the story's paragraph, which ends on p. 1774 with "… ഇബ്നു അബ്ബാസ് (റ) പറഞ്ഞതിന്റെ താൽപര്യം."; the Note stands right after that paragraph. Right.
6. Kept-as-printed Malayalam: confirmed (see Malayalam).
7. p. 1773 വിവരമില്ലത്ത (for വിവരമില്ലാത്ത): an obvious letter slip, rendered by sense ("people without knowledge") without TN. Right.
8. Mirrored quirks: confirmed. p. 1774 the comma before "in short"; p. 1775 no space after "knows)"; p. 1772 the unclosed bracket of the hadith's rendering before "(Bu.Mu)"; p. 1776 the missing closing quote at the end of the second Ibn Mas'ud hadith; p. 1777 "? and." for "? എന്നും." and the missing stop after "in two ways". No TN.
9–10. Renderings: kept as earlier parts and settled practice: "those who observe caution" സൂക്ഷ്മത പാലിക്കുന്നവർ, "the God-fearing" ഭയഭക്തന്മാർ, "God-fearing reverence" ഭയഭക്തി, "good custom" / "evil custom" സദാചാരം / ദുരാചാരം, "servants" അടിയാൻമാർ / "slaves" അടിമകൾ, "guardian" രക്ഷാധികാരി, "respite" / "delay" ഒഴിവ് / താമസം, "Satan the driven away" ആട്ടപ്പെട്ട പിശാച്, "evil prompting" ദുഷ്പ്രേരണ, "enemy of the race of man" വർഗശത്രു, "meritorious people" പുണ്യവാൻമാർ, "holy souls" പുണ്യാത്മാക്കൾ, "great personages" മഹാപുരുഷൻമാർ, "great men" മഹാൻമാർ, "policy of disregard" അവഗണനാനയം, tasbih/hamd/takbir/du'a as printed with their bracketed Malayalam, "full prostration" സാഷ്ടാംഗ നമസ്കാരം, "the noble Prophet" തിരുമേനി, "you (yourself)" for താൻ. ദുർമന്ത്രങ്ങൾ was "evil whisperings" and is now "evil counsels", as Al-A'raf part 02's ദുർമന്ത്രം "evil counsel" (correction 5).
11. Supplied subjects: checked. "when He revealed this verse" (അവതരിപ്പിച്ചപ്പോൾ), "He has commanded likewise" (കൽപിച്ചിരിക്കുന്നത്), "He said, did He not" (പറഞ്ഞുവല്ലോ), "He points out", "the reply that He commanded" are active verbs with Allah from the context. Passives kept where the Malayalam is passive: "an intended sense is usually given" (p. 1777), "has been prescribed" (p. 1780), "has been fixed" (p. 1781).
12. p. 1775 "will not come to them either" (അവർക്കും വരികയില്ല): the English had "neither … nor … either", a double negative form. It now reads "the awareness and the good will … will not come to them either" (correction 4). p. 1776 "one of the two" (രണ്ടിലൊന്നായിരിക്കും) with three options listed: printed so, mirrored with no TN.
13. "(O Prophet,)" in panels «195», «199», «203»: right. Panel «194» "[എന്നാലതൊന്നു കാണാമല്ലോ]" → "[Then one may just see that, may one not]": kept.
14. DOUBTs and TNs: v. 198 table DOUBT kept (വിളികേൾക്കുന്ന confirmed on the image and the text layer). Dua DOUBT kept, its last sentence ("Kept bold … as at the end of Al-Ma'idah") removed (correction 7). Colophon DOUBT kept; it makes no calendar claim. p. 1773 TN ബ്നുഹിസ്വ്ാൻ vs بن حصن: kept (the text layer has ബ്‌നുഹിസ്വ്‌ാന്‍). Footnote TN عينية vs ഉയയ്നത്ത്: kept (300 dpi crop: عينية). p. 1776 2:268 TN removed (correction 6): the printed words are the verse's words, unvowelled, and settled practice adds no TN for a spelling-only difference or for a missing reference (Al-Ma'idah part 19, Al-A'raf part 18's 12:82). p. 1781 الذين عنده TN kept: the words are printed bold but differ from both 21:19 (وَمَنۡ عِندَهُۥ, checked in the data file) and 7:206.
15. Page markers and honorifics: confirmed (see above).

## Corrections made (before → after)

1. p. 1769 (twice): "( عِبَادٌ أَمۡثَالُكُمۡ )" → "( **عِبَادٌ أَمۡثَالُكُمۡ** )". These are Quran words (7:194), byte-exact, and part 18 bolds such bracketed quotations.
2. p. 1770: "Not only that, idols are installed in the names of some meritorious people." → "Not only that, it will be in the names of some meritorious people that idols are installed." (ആയിരിക്കും, future as printed).
3. p. 1772 hadith: "وسكنوا ولا تنفروا ـ متفق" → "وسكنوا ولاتنفروا ـ متفق". The print joins ولاتنفروا (600 dpi crop and text layer), while ولا تعسروا is spaced.
4. p. 1775: "neither the awareness nor the good will to turn back from it will come to them either." → "the awareness and the good will to turn back from it will not come to them either."
5. p. 1776: "subject to the evil whisperings of Satan" → "subject to the evil counsels of Satan" (ദുർമന്ത്രങ്ങൾ; Al-A'raf part 02).
6. p. 1776: removed "*[TN: printed without vowels; these words are from 2:268.]*" (see point 14).
7. p. 1781 dua: "**الحمد لله اولا واخرا ـ اللهم لك المنة والفضل**" → plain, as printed in regular weight. The DOUBT's last sentence "Kept bold as a closing formula, as at the end of Al-Ma'idah." was removed.
8. `part.json`: status "checked", checked_on 2026-12-28.

## Open DOUBTs and TNs

- DOUBT v. 198 table വിളികേൾക്കുന്ന പക്ഷം "in case of hearing the call" (may be meant as വിളിക്കുന്ന പക്ഷം). Kept.
- DOUBT p. 1781 dua: no Malayalam is printed; the English offered is not the author's. Kept.
- DOUBT p. 1781 colophon: no Malayalam is printed; the English offered is not the author's; "م ـ م نى" is probably the author's initials. Kept.
- TN p. 1773 ബ്നുഹിസ്വ്ാൻ (ibn Hiswan) in the Malayalam vs بن حصن in the footnote. Kept.
- TN p. 1773 footnote عينية vs the Malayalam ഉയയ്നത്ത്. Kept.
- TN p. 1781 الذين عنده printed bold, not a Quran substring. Kept.

## New terms (for the reviewer)

- None beyond those listed in point 9–10. "evil counsels" (ദുർമന്ത്രങ്ങൾ) follows Al-A'raf part 02; Al-An'am part 04 used "evil mantras".

## Points for the reviewer

1. **Dua weight.** On this page the dua is printed in regular type, so it is plain; the earlier surahs' duas are bold because they were printed bold there. If the reviewer prefers every surah-end dua bold, change it here.
2. **41:26 (p. 1778).** The Arabic quoted stops at فِيهِ, but the author's Malayalam also renders the rest of the verse ("you may gain victory"). The English follows the Malayalam.
3. **'Uyaynah's name.** The English gives "'Uyaynah … ibn Hisn" from the footnote's Arabic, with TNs on the printed ഹിസ്വ്ാൻ and عينية.
4. **p. 1776 "one of the two".** The print lists three possible reasons and then says "one of the two"; this is mirrored.
