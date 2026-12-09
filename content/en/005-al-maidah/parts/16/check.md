# Check: Al-Ma'idah part 16 (verses 96–102; the book's verses 99–105)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/05. Al-Ma'idah.pdf`, PDF pages 156–165 (book pp. 1375–1384). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer. Spot re-read at 300 dpi: the opening of panel «104» (p. 1381, ഹേ, വിശ്വസിച്ചവരേ, ചില … ചോദിക്കുന്നതായാൽ,).
- **Boundaries.** Part 15 ends on p. 1375 with "… കൽപിച്ചുകൂട്ടി ചെയ്തവർ മാത്രമേ അല്ലാഹുവിങ്കൽ കുറ്റക്കാരാവുകയുളളൂവെന്നതിൽ സംശയമില്ല."; directly below it is the book's panel «99» (أُحِلَّ لَكُمۡ صَيۡدُ ٱلۡبَحۡرِ = site 5:96), where this part starts. This part ends on p. 1384 with "… അറിയാത്ത കാര്യങ്ങൾ അന്വേഷിച്ചു മനസ്സിലാക്കണമെന്നുള്ളത് ക്വുർആനിൽ നിന്നും ഹദീഥിൽ നിന്നും അറിയപ്പെട്ടിട്ടുള്ളതാകുന്നു."; directly below it is the book's panel «106» (مَا جَعَلَ ٱللَّهُ مِنۢ بَحِيرَةٖ = site 5:103), the next group. Nothing printed in between is missing.
- **Section heading.** "വിഭാഗം - 14" is printed on p. 1381, with no introduction, directly above panel «104». The file has "### Section – 14" after the commentary on the book's 103 and before *[Verses 101–102]*. Right.
- Groups: *[Verse 96]* (book 99: panel pp. 1375–1376, table and commentary p. 1376, commentary p. 1377) | *[Verses 97–99]* (book 100–102: panels pp. 1377–1378, table p. 1378, commentary p. 1379) | *[Verse 100]* (book 103: panel pp. 1379–1380, table and commentary p. 1380, commentary p. 1381) | Section 14 | *[Verses 101–102]* (book 104–105: panels pp. 1381–1382, table and commentary p. 1382, commentary pp. 1383–1384). Right.
- Files: `part.json`, `verses.json` (verses 96–102), `words.json` (82 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes in these pages.
- `verses.json` and every `words.json` gloss match the images in the printed order, including the table slip ഇറക്ക(അവതരപ്പിക്ക)പ്പെടുന്ന (p. 1382), kept as printed in `ml`.
- `[p. N]` markers 1376, 1377, 1379–1384. P. 1375 holds only the end of part 15 and the start of panel «99», and p. 1378 only panels and the word table (no marker, as part 15's p. 1366). 1376, 1379, 1380 and 1382 stand at the first commentary line after the panels/tables; 1377 "Many important *[p. 1377]* hadith scholars" (പ്രധാനപ്പെട്ട പല / ഹദീഥു പണ്ഡിതന്മാരും); 1381 "liquor-*[p. 1381]*drinking" (മദ്യ / പാനം); 1383 "in such-and-such a manner, *[p. 1383]* there will be" (…വിശദീകരിക്കപ്പെട്ടിട്ടില്ലാത്തപ്പോൾ / ജനങ്ങൾക്ക് …); 1384 "is understood from hadiths *[p. 1384]*." (ഹദീഥു / കളിൽ നിന്ന് മനസ്സിലാകുന്നു). Right (see point 3 below).
- Honorifics: ﷺ printed 8 times (p. 1377 ×3, p. 1380 ×1, p. 1383 ×3, p. 1384 ×1); the ﷺ on p. 1375 belongs to part 15; ഒരു നബി വചനം (pp. 1376, 1384) and തിരുമേനി "the noble one" carry none, and none was added. (r) 7 times (p. 1377 Abu 'Ubaidah, Muslim; p. 1381 Ghazali; p. 1383 'Umar, Muslim, Hakim; p. 1384 Sa'd). (a) 6 times (p. 1379 ×5, p. 1383 Musa). The English has the same counts in the same places (checked by script).
- Quran quotations in the commentary are printed only in Malayalam (11:17, 12:21, 12:38); each matches the end of its verse in `data/quran-uthmani.json` (وَلَٰكِنَّ أَكۡثَرَ ٱلنَّاسِ لَا يُؤۡمِنُونَ / لَا يَعۡلَمُونَ / لَا يَشۡكُرُونَ); references as printed. "Surat al-Baqarah 67–71" as printed. Hand-typed non-Quran Arabic kept plain as printed: صيد, طعام (p. 1376), حذافة (p. 1383). Every `ar` in `words.json` is in its verse, in order (checked by script), byte-exact and paired with the right gloss; ۞ kept on ۞جَعَلَ ٱللَّهُ (printed in the panel, as in earlier parts' practice), pause marks left out as parts 12–15.

## The book's verse numbering

Checked against the book's panels and `data/quran-uthmani.json`: «99» (أُحِلَّ لَكُمۡ صَيۡدُ ٱلۡبَحۡرِ) = 5:96; «100» (جَعَلَ ٱللَّهُ ٱلۡكَعۡبَةَ) = 5:97; «101» (ٱعۡلَمُوٓاْ أَنَّ ٱللَّهَ شَدِيدُ ٱلۡعِقَابِ) = 5:98; «102» (مَّا عَلَى ٱلرَّسُولِ) = 5:99; «103» (قُل لَّا يَسۡتَوِي) = 5:100; «104» (لَا تَسۡـَٔلُواْ عَنۡ أَشۡيَآءَ) = 5:101; «105» (قَدۡ سَأَلَهَا قَوۡمٞ) = 5:102; «106» (مَا جَعَلَ ٱللَّهُ مِنۢ بَحِيرَةٖ) = 5:103. Offset 3 throughout; no split in this part.

- Commentary references by the book's number (p. 1379): "100-ാം വചനത്തിൽ" = 97; "101, 102 വചനങ്ങളിലെ" = 98 and 99, in the two-verse TN form of part 12 ("the book's verses N and N are verses M and M in this site's numbering"). Right.

## Corrections made (before → after)

### Meaning

1. p. 1382: "Henceforth no one should do so." → "Henceforth no one must do so." The print has the prohibitive ചെയ്യരുത് (മേലിൽ ആരും അങ്ങിനെ ചെയ്യരുത്); "should" softened it.

### Renderings

2. p. 1381: "liquor-drinking, adultery, and encroaching" → "liquor-drinking, fornication, and encroaching". വ്യഭിചാരം is "fornication" in every earlier Al-Ma'idah part (01, 03, 07, 08, 09) and in the An-Nisa' term tables ("വ്യഭിചാരം | zina | fornication"); the "fornication" / "adultery" question stays open for the reviewer from An-Nisa' part 05.

3. v. 100 (`verses.json`, `words.json`) and p. 1380: ബുദ്ധിമാന്മാരേ / ബുദ്ധിമാന്മാർ "O men of intelligence" / "men of intelligence" → "O men of reason" / "men of reason"; the table's "(സൽ) ബുദ്ധിയുള്ളവരേ" "O those who have (good) intelligence" → "O those who have (good) reason". ulu al-albab is "men of reason" in every earlier part (Al-Baqarah 27, 32, 45, 47; Ali 'Imran 01, 20: "for men of reason, for those who have good reason"); "men of intelligence" occurred nowhere else.

### Punctuation

4. p. 1376: "classified into two kinds - hunted-and-caught animal (صيد)s and food item (طعام)s -, many people" → "classified into two kinds, hunted-and-caught animal (صيد)s and food item (طعام)s, many people". No dashes are printed (… ജന്തു (صيد)ക്കളും, ഭക്ഷ്യവസ്തു (طعام)ക്കളും എന്ന് രണ്ടുതരമായി …); in this text a dash reads as the author's own (as Al-Baqarah part 48, correction 8).

No reversed negations, changed numbers, tense or may/will errors, added honorifics, silently corrected misprints, or re-vowelled Quran Arabic were found.

## Points checked with special care

- **Sea game (p. 1376–1377).** What is hunted from the sea and the food from it are permissible, for the use of everyone and especially sea travellers; all that is usually hunted from the sea and used for food is permissible, and all sea products "that are not filthy and that are not harmful may be eaten"; sea creatures may be eaten "even if they die" ("the carcass in it is permissible"). Abu 'Ubaidah's (r) band of three hundred, one dried date each, the whale, two ribs and the camel, the Prophet's ﷺ "give us too to eat" and his eating of it (Bu., Mu.). Right.
- **Land game in ihram (p. 1377).** Not permitted: to hunt land creatures, or to eat what has been hunted; from hadiths also not permitted: to take any part in hunting, or to eat what someone else hunted and brought "intending him"; a hint in the verse's last sentence that even partial interventions helpful to the hunt must be guarded against, "even if part is not taken in the hunt directly". All negatives and conditions as printed. Right.
- **Haram and sacrificial animals (p. 1379).** Four months in which war was prohibited; no assault in the Haram even between bitter enemies; trees and plants inside the Haram boundary not to be destroyed, animals not to be killed; one in ihram for Hajj or 'Umrah must not hunt "even if they are outside the Haram"; no one may harm the animals brought for sacrifice; a sandal or the like hung on their necks so that no one harms them. Right.
- **Questions (pp. 1382–1384).** Forbidden: unnecessary questions and unbeneficial inquiries; questions while the Quran was coming down would be answered; past questions pardoned. The Hajj hadith ("If I say ‘yes’, it will indeed become obligatory … do of it as much as you can … leave it (altogether)"), the Hudhafah hadith, Sa'd's (r) hadith and the "silence … not because of having forgotten" hadith; and the closing limitation: what is forbidden is unnecessary, hypothetical, not-yet-happened, argumentative or testing questions, not asking about unknown matters. Right.

## Points the translator asked about

1. **നിലനിൽപ് "mainstay"**: An-Nisa' part 03 (4:5 قِيَٰمٗا) and its term table use "mainstay"; used here in v. 97 (panel and table), "mainstay-centre" (നിലനിൽപുകേന്ദ്രം), "means of this mainstay" (നിലനിൽപിന്റെ ഉപാധികൾ) and "their mainstay and prosperity". "(has made a mainstay for them)" is the printed (അവർക്ക് നിലനിൽപാക്കിയിരിക്കുന്നു). Consistent and faithful. Kept.
2. **Arabic**: right (see above).
3. **Page markers**: right. On p. 1384 the page turns inside ഹദീഥു/കളിൽ; the English "That … is understood from hadiths *[p. 1384]*." keeps the author's order (the clause before എന്ന്, then "is understood from hadiths") and the meaning; nothing else from p. 1384 is moved before the marker except the verb, which in Malayalam also stands on p. 1384. Kept.
4. **Mirrored quirks and slips**: confirmed on the images. Panel «103» opens ‘ before ചീത്തയും and never closes it (the panel continues on p. 1380 and ends …പ്രാപിച്ചേക്കാം.); mirrored in `ml` and `en`. The Hajj hadith: the Prophet's ﷺ reply has no outer quotation marks, only ‘അതെ’; mirrored. ഇറക്ക(അവതരപ്പിക്ക)പ്പെടുന്ന (table, p. 1382) kept in `ml`. വ്യാക്യങ്ങളുടെ (p. 1379), നീചരത (p. 1380), അഗീകരിച്ചു (p. 1381), ഉദ്ധരിച്ചിട്ടുണ്ടുതാനും (p. 1383) rendered by sense ("sentences", "baseness", "accepts", "has also quoted … moreover"), no TN, as earlier parts' minor slips. Kept.
5. **Stray stop on p. 1384** (… തേടിക്കൂടാ എന്നോ അല്ല. ഇതുപോലെയുള്ള … പൊരുൾ.): the two printed pieces are one sentence ("… എന്നോ അല്ല … പൊരുൾ"); joining them is the only way to keep the meaning, as earlier parts joined split sentences. **Sa'd's hadith** (വമ്പിച്ച തെറ്റുകാരൻ യാതൊരുവനാകുന്നു: … അവന്റെ ചോദ്യം നിമിത്തം നിഷിദ്ധമാക്കപ്പെട്ടു): the യാതൊരുവൻ … അവൻ construction is a relative clause, rendered as such throughout (e.g. v. 96 "the One to whom you will be gathered together"). Faithful. Kept.
6. **Legal rulings**: right (see above).
7. **Reference TNs**: right (see numbering above).
8. **Honorifics and Quran quotes**: right (see above).
9. **New terms**: checked by grep. "dried date" for കാരക്ക (earlier parts, 9 uses); "occasion of revelation" for അവതരണഹേതു (earlier parts); "wrong customs" for അനാചാരങ്ങൾ (Al-Baqarah 25, Ali 'Imran 11, Al-Ma'idah 07; other Al-Baqarah parts have "improper customs", so the reviewer may want one rendering); "men of intelligence" for ബുദ്ധിമാന്മാർ had no precedent and was changed to the established "men of reason" (correction 3); "democracy / populism" for ജനായത്തം / ജനകീയം (new). Kept.

## Checked and left as they are

- p. 1379 "there was no way of committing any assault" for നിവൃത്തിയില്ല (present tense in a past description, beside സാധിക്കുമായിരുന്നു). Left.
- p. 1379 "That land flourished as indeed the centre, not only of worship, but of refuge, and of trade, and of culture, all." for ആരാധനാകേന്ദ്രം മാത്രമല്ല, അഭയത്തിന്റെയും … കേന്ദ്രം തന്നെയായി ആ രാജ്യം പരിലസിച്ചു. Same meaning. Left.
- v. 97 panel "(it is in order that you may know) also that …": the bracket is printed at the end (…അറിയുന്നവനാകുന്നുവെന്നും (അറിയുവാൻ വേണ്ടിയാണ്)); it supplies the verb, which English needs before the clause. Left.
- v. 97 table "the things hung on the necks (of the sacrificial animals)" for (ബലിമൃഗങ്ങളുടെ) കഴുത്തിൽ തൂക്കപ്പെട്ടവയും: English needs the bracket after "necks". Left.
- `part.json` verses "96-102", pages "1375-1384", PDF pages "156-165": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Open doubts for the reviewer

1. No DOUBT markers in this part.
2. **വ്യഭിചാരം** "fornication" (correction 2) vs "adultery" in some Al-Baqarah and Ali 'Imran parts: open from An-Nisa' part 05.
3. **അനാചാരം** "wrong customs" here (as Al-Baqarah 25, Ali 'Imran 11, Al-Ma'idah 07); "improper customs" in Al-Baqarah parts 17, 32, 37.
4. **Verse numbering**: as parts 01–15 (site numbering with TNs); offset 3, no split in this part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| നിലനിൽപ് / നിലനിൽപുകേന്ദ്രം | qiyam | mainstay (as An-Nisa' part 03) / mainstay-centre |
| അലംഘനീയ വീട് / മാസം | al-bait al-haram / al-shahr al-haram | unbreachable house / month |
| അനാചാരങ്ങൾ | — | wrong customs |
| ജനായത്തം / ജനകീയം | — | democracy / populism |
| അവതരണഹേതു | sabab al-nuzul | occasion of revelation |
| കാരക്ക | — | dried date |
| ചീത്ത / നല്ലത് | khabith / tayyib | the bad / the good |
