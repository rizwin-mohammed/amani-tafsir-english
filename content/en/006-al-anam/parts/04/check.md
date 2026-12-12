# Check: Al-An'am part 04 (verses 40–51)

Checked on 2026-12-09 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/06. Al-An'am.pdf`, PDF pages 31–40 (book pp. 1439–1448). Each page was rendered at 150 dpi and read once in full beside the `ml2uni.py` text layer (usable on these pages, apart from the Arabic).
- **Verse numbering.** The book's panels «40»–«51» match `data/quran-uthmani.json` 6:40–51 one to one («52» on p. 1448 is 6:52). No numbering TNs are needed.
- **Boundaries.** Part 03 ends on p. 1439 with "… അവൻ നല്ലവണ്ണം അറിയുന്നവനാണ്. (6:117)."; directly below it is the panel «40», where this part starts. It ends on p. 1448 with "… അതുകൊണ്ടാണ് പ്രസ്തുത ഭയപ്പാടുള്ളവരെ താക്കീത് ചെയ്യണമെന്ന് പറയുന്നത്."; directly below it is the panel «52», which belongs to the next part. Nothing printed in between is missing.
- Groups: *[Verses 40–41]* (panels pp. 1439–1440, table and commentary p. 1440, commentary to p. 1441) | "### Section – 5" (no introduction, p. 1441) | *[Verses 42–45]* (panels and tables pp. 1441–1442, commentary pp. 1442–1443) | *[Verses 46–47]* (panels pp. 1443–1444, table p. 1444, commentary p. 1445) | *[Verses 48–49]* (panels, table and commentary p. 1445, commentary to p. 1446) | *[Verse 50]* (panel, table and commentary p. 1446, commentary p. 1447) | "### Section – 6" (no introduction, p. 1447) | *[Verse 51]* (panel pp. 1447–1448, table and commentary p. 1448). Right.
- Files: `part.json`, `verses.json` (12 verses), `words.json`, `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. There are no footnotes.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, including the printed forms "ഉൽബോധിപ്പിക്ക [ഉപദേശിക്ക]പ്പെട്ടുവോ" (panel «44») beside "ഉത്ബോധിപ്പിക്ക(ഉപദേശിക്ക)പ്പെട്ടു" (v. 44 table), "[പറഞ്ഞുതരിൻ]" (panel «47») beside "[പറഞ്ഞു തരുവിൻ]" (panel «46»), "‘ആയത്തു’ [ലക്ഷ്യം]കൾ" (panel «46») and "ആഹ്ളാദം". Words broken at a line end are joined ("പങ്കുചേർക്കുന്നതിനെ" in the v. 41 table, "ഒരുമിച്ചുകൂട്ടപ്പെടുമെന്ന്" and "കൈകാര്യകർത്താവ്" in panel «51»), as earlier parts. The ZWNJ in "നിങ്ങൾക്ക്‌വന്നു(വെങ്കിൽ)" (v. 40 table) keeps the visible virama of the image, as ചെയ്‌വാൻ in part 02.
- **Punctuation as printed** (confirmed on the images): panel «47» has no opening quotation mark and a closing ’; the spaced colon "പറയുന്നതും :" before قُلۡ هَلۡ يَسۡتَوِي... (p. 1447); "?;" inside the bracket after it. Mirrored in `en`. Panel «41» prints only one dash ("തുറവിയാക്കുന്നു-അവൻ ഉദ്ദേശിച്ചെങ്കിൽ,"); see correction 1.
- **Slips by sense, no TN** (as earlier parts treat letter slips): "ഗുണകരമയി" (p. 1443) "beneficial"; "തോന്നിവാസങ്ങൾ" (p. 1443) "licentiousness". Both confirmed on the image.
- `[p. N]` markers 1440, 1441, 1442, 1443, 1445, 1446, 1447, 1448. Pp. 1439 and 1444 hold only panels and tables (no marker, as earlier panel-only pages). 1440, 1442, 1445 and 1448 stand at the first commentary line after a table; 1441 "the supreme authority *[p. 1441]* of all these worlds" (പരമാധികാരി / യുമായ); 1443 "they *[p. 1443]* denied them" (അവർ അവരെ / നിഷേധിക്കുകയും); 1446 "and *[p. 1446]* that if that is accepted" (ഇന്നിന്നതാണെന്നും, / അതു സ്വീകരിച്ചാൽ); 1447 "Not any of the treasuries of Allah *[p. 1447]* is under my control" (ഖജനാവു / കളൊന്നും). Right.
- Honorifics counted on the images: ﷺ 7 (p. 1443 ×1, p. 1445 ×1, p. 1446 ×3, p. 1447 ×2). The English has the same 7, in the same places. No (r) or (a) is printed. "(മു)" is kept "(Mu)" without a stop, as printed (both forms occur in earlier parts).
- Arabic (checked by script against `data/quran-uthmani.json`): **وَٱلۡحَمۡدُ لِلَّهِ رَبِّ ٱلۡعَٰلَمِينَ** (6:45, p. 1443) and **قُلۡ هَلۡ يَسۡتَوِي** (6:50, p. 1447) byte-exact. Every `ar` in `words.json` is in its verse, byte-exact, in the printed order and paired with the right gloss.
- `part.json` verses "40-51", pages "1439-1448", PDF pages "31-40": correct. `status` set to "checked" and `checked_on` 2026-12-09.

## Corrections made (before → after)

### Punctuation as printed

1. `verses.json` v. 41: "that He opens up -if He wills-, and you also forget" → "that He opens up -if He wills, and you also forget". The panel prints a dash before അവൻ ഉദ്ദേശിച്ചെങ്കിൽ and none after it.

### Wording

2. `verses.json` v. 40: [ഇതൊന്നു പറയുവിൻ, കേൾക്കട്ടെ!] "[Just tell this, let it be heard!]" → "[Just tell this, let us hear!]". കേൾക്കട്ടെ is active ("let (me / us) hear"), not passive (that would be കേൾക്കപ്പെടട്ടെ). The subject is not printed (see open point 3).

### Renderings aligned with earlier parts

3. p. 1447 അനാചാരങ്ങൾ: "how many of the improper customs" → "how many of the wrong customs". Earlier parts are mixed: "improper customs" in Al-Baqarah parts 17, 32, 34, 39 (4 uses); "wrong customs" in Al-Baqarah 25, Ali 'Imran 11 and Al-Ma'idah 07, 16, 17 (8 uses). The majority and the most recent parts use "wrong customs", as the Al-Ma'idah part 16 check noted.

### DOUBT added

4. p. 1447 "however much Vedanta is recited and made heard": added *[DOUBT: വേദാന്തം (Vedanta, the Hindu philosophical school) is printed; in Malayalam the phrase എത്ര വേദാന്തം ഓതിയാലും is also an idiom for "however much wisdom (or preaching) is recited"; kept literal. Please confirm.]* The literal word may mislead an English reader into thinking the author speaks of Hindu philosophy.

No dropped sentences, reversed negatives, changed numbers or conditions, added honorifics, silently corrected misprints, or wrongly typed Malayalam were found apart from the above.

## Points the translator asked about

1. **ദൈവവാദികളായ (p. 1440)**: the DOUBT is right and is worded as in Al-Baqarah part 44 (where part 25's table has ദൈവവാദികൾ "theists"). Here the people are living and are called upon and worshipped, so "claimants to godhood" fits the context, but "theists" stays a possible reading. Kept.
2. **Arabic**: confirmed (see above).
3. **ZWNJ and joined words**: confirmed (see above).
4. **Printed forms**: panel «47» quotation mark, ഉൽ- / ഉത്ബോധിപ്പിക്ക, "(Mu)", the spaced colon, ഗുണകരമയി: all confirmed; kept.
5. **Wording.** വേദാന്തം: DOUBT added (correction 4). Panel «44» "(punished them outright)" for (ശിക്ഷിച്ചുകളഞ്ഞു): -കളഞ്ഞു is completive; kept. Panel «47» "will there be destruction except of the wrongdoing people?!" for "… ജനങ്ങളല്ലാതെ നശിപ്പിക്കപ്പെടുമോ?!": the Malayalam has no subject; a closer option is "will any be destroyed except the wrongdoing people?!"; kept. "[tell]" for [പറഞ്ഞു തരുവിൻ] / [പറഞ്ഞുതരിൻ]: kept (the v. 40 table has "(tell)" for the same words). Panel «45» "of (those) who did wrong" for "(ആ) അക്രമം പ്രവർത്തിച്ചവരുടെ": (ആ) is "(those)"; kept. p. 1442 "among you too" (നിങ്ങളിലും) after "the disbelievers": the change of person is printed; kept.
6. **Page markers**: confirmed (see above).
7. **Honorifics**: ﷺ 7 confirmed.
8. **Renderings**: അനാചാരം aligned (correction 3); the rest see the table below. തോന്നിയവാസം "licentiousness" (v. 49, p. 1443) and തോന്നിയവാസികൾ "the wayward" (p. 1443) both follow earlier parts (Al-Baqarah parts 32–33 and later for the first; Al-Baqarah 2:26, 2:99 and later for the second). കൈകാര്യകർത്താവ് "manager of affairs" (panel «51») follows An-Nisa' and the part 02 check, which keep "one in charge of affairs" for കാര്യകർത്താവ് only.

## Checked and left as they are

- v. 51: the panel has a full stop after "നീ താക്കീത് നൽകുകയും ചെയ്യുക." and then the object "… ഭയപ്പെടുന്നവരെ;"; the English joins them as one sentence ("And you give warning by means of this […] to those who fear …;"), since the object cannot stand alone in English. Nothing is added or left out. Left.
- p. 1446 "and other things -such things were the habit of the disbelievers" for "… മറ്റും ആശ്ചര്യം പ്രകടിപ്പിക്കുക മുതലായവ അവിശ്വാസികളുടെ പതിവായിരുന്നു": the dash marks the resumptive മുതലായവ, as the " - is the gist" pattern of earlier parts. Left.
- p. 1447 "The prophets are the excellent ones …; the person most excellent …": the book has a comma; a semicolon separates the two clauses in English. Left.
- അന്ത്യസമയം "the final Hour", as part 03 (6:31).

## Open points for the reviewer

1. **p. 1440 ദൈവവാദികളായ "claimants to godhood"** (DOUBT, as Al-Baqarah part 44).
2. **p. 1447 വേദാന്തം "Vedanta"** (DOUBT, correction 4).
3. **v. 40 കേൾക്കട്ടെ "let us hear"** (correction 2): the subject is unstated; "let me hear" is equally possible.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| കഷ്ടപ്പാട് / ദുരിതം / ബുദ്ധിമുട്ട് | ba'sa' / darra' | hardship / misery / difficulty |
| ക്ഷേമൈശ്വര്യങ്ങൾ / സുഖസൗകര്യങ്ങൾ | — | welfare and prosperity / comforts and conveniences |
| മാനസാന്തരം | — | change of heart |
| മഹാരഥന്മാർ | — | great stalwarts |
| പ്രകൃതിവാദം / നിരീശ്വരവാദം | — | naturalism (cf. പ്രകൃതിവാദി "naturalist") / atheism |
| ദുർമന്ത്രങ്ങൾ / ദുരഭിമാനം | — | evil mantras / false pride |
| ഉൽബോധിപ്പിക്കുക (ഉത്ബോധിപ്പിക്കുക) | dhukkiru | admonish |
| അനാശാസ്യം / നിരർത്ഥം | — | improper / meaningless |
| അനാചാരങ്ങൾ | — | wrong customs (correction 3) |
| ഖജനാവുകൾ / സൂക്ഷിപ്പുകൾ | khaza'in | treasuries / stores |
| രക്ഷാധികാരി (അഥവാ കൈകാര്യകർത്താവ്) | wali | guardian (or manager of affairs), as earlier parts |
