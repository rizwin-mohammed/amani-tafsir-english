# Check: At-Tawbah part 02 (verses 7–16, Section 2)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md and settled-practice.md.

## What was compared

- **Source.** Book pp. 1905–1914 = PDF pp. 10–19 of `/mnt/project-files/quran/09. At-Taubah.pdf`, rendered at 150 dpi (gray) and read page by page, with 300 dpi crops for the panel of «7» (ZWNJ, letter-spaced lines), the panel of «9» (വിലവാങ്ങി) and p. 1914. The `ml2uni.py` text layer was used only for spelling. Every English sentence of `commentary.md` was compared with the Malayalam of the image, in order.
- **Boundaries.** Part 01 ends on p. 1905 with "… കാരണമാവാനിടയുണ്ടെന്നും പറയേണ്ടതില്ല.". This part starts with "വിഭാഗം - 2" and panel «7» on the same page, so it has no [p. 1905] marker. It ends on p. 1914 with "… പ്രകടമായിക്കാണേണ്ടിയിരിക്കുന്നു. الله اعلم", above "വിഭാഗം - 3" and panel «17». Nothing in between is missing and nothing is added.
- **Groups.** "### Section – 2", [7], [8], [9], [10], [11–12], [13–15], [16], as the book's panels and commentary blocks. "Allah continues:-" (p. 1906) and "Allah says:" (p. 1909) are where the book prints them.
- **Page markers.** [p. 1906]–[p. 1914], one per page. Each stands where the page begins. One was moved (correction 14). [p. 1911] stands before the commentary at the foot of p. 1911, because the rest of that page is panels and tables.
- **Footnotes.** None in this part.
- **Malayalam.** Every `verses.json` `ml` (10 verses) and every `words.json` `ml` (118 entries) was compared with the panels and tables on the images. All match, including the brackets, the spaced ലക്ഷ്യ ദൃഷ്ടാന്തങ്ങൾ of «11» and its table, ശപഥ (സത്യ)ങ്ങളെ in the v. 13 table (the text layer's hyphen is not on the image), the joined വിലവാങ്ങി of «9» (the gap at 300 dpi is the line's letter-spacing; the text layer has no space), and "വിരമിക്കും" with no stop (v. 12 table). The number of table entries for each verse equals the printed pairs.
- **ZWNJ.** Kept only in മുശ്‌രിക്കുകൾ (v. 7 panel and table), where ശ്ര would otherwise join into a conjunct and the image shows ശ് separated. മസ്ജിദ്, സൂക്ഷ്മ, ഇഷ്ട and the others have no ZWNJ, as in earlier parts.
- **Quotation marks.** The panel of «7» prints ‘മസ്ജിദുൽ ഹറാമി‘ന്റെ and the panel of «11» ‘ആയത്തു‘കൾ, with the closing mark drawn as ‘. Both are stored as ‘…’, as earlier parts store a closing mark.
- **Quran Arabic (byte-exact check).** A script (`ck-009-p02/scripts/quran.py` in the scratch folder) checked every bold Arabic segment in `commentary.md` against `data/quran-uthmani.json` with plain `seg in text`, no normalisation. All Quran segments occur byte for byte, each in the verse meant: 3:118 ×2 (لَا يَأۡلُونَكُمۡ خَبَالٗا and وَمَا تُخۡفِي صُدُورُهُمۡ أَكۡبَرُ, the book's abridgement with dots between them); 49:10 (إِنَّمَا ٱلۡمُؤۡمِنُونَ إِخۡوَةٞ, in its printed brackets); 29:2 (the whole verse). Every `words.json` `ar` is a byte-exact substring of 9:7–16, in verse order, and for each verse the entries joined equal the verse once the pause marks are dropped. None needed re-copying. The abridged 3:118 needs no TN: each segment equals the verse wording and the dots are printed.
- **Closing formulas.** **والله المستعان** (end of the v. 10 commentary, bold in print) and **الله اعلم** (end of the part, regular weight in print) are both bold, with no translation and no DOUBT. Settled practice says Arabic closing formulas stay bold, so the printed weight of الله اعلم does not change this.
- **Honorifics.** ﷺ 3 (നബിﷺ pp. 1906 and 1908, റസൂൽ തിരുമേനിﷺ p. 1912), (r) 0, (a) 0. The English has the same, each in its place. The text layer drops the ﷺ glyph, but the image has it each time.
- **References.** "Su: Ali 'Imran" (സൂഃ, abbreviated) and "(Ali 'Imran 118)"; "(29:2)"; "the 8th verse"; "verses 8, 9, 10"; "the 5th verse" (9:5, prayer and zakat). Each was checked in the data file.

## Translator's points, decided

1. **Closing formulas.** Both bold (see above). Kept.
2. **Quran.** Confirmed byte-exact (see above). Kept.
3–4. **Mirrored print quirks.** Kept with no TN: the unclosed brackets of the 3:118 gist "(Gist: … (Ali 'Imran 118)" and the 29:2 gist "(Gist: … (29:2)"; the missing stop at the end of panel «10»'s first line ("… the (pact) obligation Those people …"); "Allah continues:-"; the dashes "- if one examines … too -" and "-especially of the mushriks-" (p. 1908–1909) and "-merely because … Muslims-" (v. 16); "That is the gist." after its own stop (എന്നു സാരം.).
5. **Supplied subjects.** Each is for an active verb with no printed subject, and takes the subject the context gives: "He speaks" (പറയുന്നത്), "the Muslims would wage" (നടത്തുമെന്ന്, the proclamation of 9:5), "one must indeed deal uprightly", "He said", "the Muslims must forget … and pardon", "one must indeed confront … bring them to their knees", "one must not accept", "Why should you hesitate", "He will give comfort", "He will remove", "He has said", "He will let you off". The unprinted bracket "(you) must stand upright" (p. 1906) is now plain "you must stand upright" (correction 4). The passive "were described before" (p. 1910) for the active വിവരിച്ചു is now active, with "He" (Allah, whose verses 8–10 described them) (correction 15).
6. **Renderings.** See corrections 1–3, 6–9 and the term table. ചൊവ്വിനു നിലകൊള്ളുക "stand upright" (as Ali 'Imran part 12); തോന്നിയവാസി "wayward" (as Al-Ma'idah 06, Al-A'raf 09); തോന്നിയവാസം "licentious(ness)" (correction 8); ധിക്കാരി / ധിക്കാരശീലർ "defiant / habitually defiant"; ശപഥം "solemn oath", സത്യം "oath" (as Al-Baqarah 36, Ali 'Imran 08); അഗാധജ്ഞൻ "Profoundly Knowing"; മതം "religion"; ക്ലേശം "distress"; ശമനം "relief" (verse, table and item (4)); (വെറുതെ) "(just like that)" (first occurrence). Tribe names: Banu Kinanah, Banu Damrah (ള്വംറത്ത്), Banu Bakr, Banu Khuza'ah (خزاعة), the Quraish.
7. **Text layer vs image.** On the image: ﷺ is present three times; "വേണ്ടിയുമത്രെ" (p. 1908) is "It was indeed so that …"; the v. 13 table is ശപഥ (സത്യ)ങ്ങളെ; വിലവാങ്ങി is one word. All as the translator had them.
8. **Quote marks.** Confirmed (see above).
9. **ZWNJ.** Confirmed (see above).
10. **ചുണ്ടിക്കാട്ടുന്നു** (p. 1910) is a plain slip for ചൂണ്ടിക്കാട്ടുന്നു, rendered "points out" with no TN.
11. **v. 9 table يَعۡمَلُونَ "doing."** The gloss is പ്രവർത്തിക്കും, which follows مَا كَانُواْ "അവർ ആയിരിക്കുന്നത്" ("what they have been"). "doing." completes that chain, as Al-Ma'idah part 04 renders the same gloss (يَصۡنَعُونَ പ്രവർത്തിക്കും. "doing."). Kept.
12. **Long sentences.** v. 16 (p. 1913) keeps the author's order, with the dash-clause inside. v. 8's doubled കാരണം ("it is because of all this that there is the reason for His commanding …") is the author's and is kept.
13. **"in all of these".** Rewritten (correction 13).
14. **DOUBT and TN.** The standing DOUBT on ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ (first occurrence, v. 9 commentary) is kept, worded as Al-An'am 06 and Al-A'raf 04. The v. 10 table TN on وَلَا ذِمَّةٗ was removed (correction 12). The gloss prints "(ഉത്തരവാദിത്വവും) ഇല്ല", and "(nor responsibility)" renders exactly that. The ബാധ്യതയും of the v. 8 table is not printed here, but the omission changes no meaning, and settled practice adds no TN for a mirrored print quirk.
15. **Page markers and honorifics.** Confirmed, with one marker moved (correction 14).

## Corrections made (before → after)

1. കരാർ "pact" and ഉടമ്പടി "covenant", as in every earlier part (Al-A'raf part 11 check, correction 2; Al-Anfal part 05 table v. 72 "some pact (covenant)"). The draft had "treaty" for കരാർ and "agreement" for ഉടമ്പടി.
   - Verses: v. 7 "there will be a treaty (in existence)" → "a pact (in existence)" and "made a treaty at" → "made a pact at". v. 8 "(that they will have a treaty)" → "(… a pact)". vv. 8 and 10 "the (treaty) obligation" → "the (pact) obligation". v. 12 "after their treaty" → "after their pact".
   - Tables: v. 7 عَهۡدٌ "a treaty, any agreement at all" → "a pact, any covenant at all". v. 7 عَٰهَدتُّمۡ "with whom you made a treaty (a truce)" → "… a pact (a truce)". v. 12 عَهۡدِهِمۡ "of their treaty, of their agreement" → "of their pact, of their covenant".
   - Commentary: "any treaty to be made" → "any pact"; "violations of treaties" → "violations of pacts"; "the treaty made at al-Masjid al-Haram" → "the pact"; "treaty terms" (കരാർ / കരാറു വ്യവസ്ഥകൾ) ×3 → "pact terms"; "any treaty or alliance" → "any pact or alliance"; "treaty obligations" → "pact obligations"; "any treaties or solemn oaths" → "any pacts"; "treaty and oath" → "pact and oath".
   - സന്ധി stays "truce".
2. നിശ്ചയങ്ങൾ "settlements" (as കരാറുനിശ്ചയങ്ങൾ "pact settlements", Ali 'Imran part 08), kept apart from വ്യവസ്ഥ "terms": "the truce terms" (സന്ധി നിശ്ചയങ്ങൾ, p. 1906) → "the truce settlements"; "violating the treaty terms" (കരാറു നിശ്ചയങ്ങൾ, p. 1911) → "violating the pact settlements"; "Contrary to the terms in the Hudaibiyah truce" (ഹുദൈബിയാ സന്ധിയിലെ നിശ്ചയങ്ങൾക്ക്, p. 1912) → "Contrary to the settlements in the Hudaibiyah truce".
3. സമരം "struggle" (Al-Baqarah 40 and later; യുദ്ധം is "war"), so the book's "സമരങ്ങളും യുദ്ധങ്ങളും" stays "struggles and wars": സന്ധിയില്ലാ സമരം "a war without truce" → "a struggle without truce" (pp. 1905 and 1907).
4. p. 1906: "(you) must stand upright towards them in return too" → "you must stand upright …". The bracket is not printed.
5. p. 1907: "only a war without truce must be adopted" → "a struggle without truce itself must be adopted". സമരംതന്നെ is emphatic ("itself / indeed"), not "only".
6. p. 1907 and item (2), p. 1908: വെറുപ്പും വിദ്വേഷവും "hatred and enmity" → "hatred and malice" ×2. വിദ്വേഷം is malice, and enmity would be ശത്രുത.
7. v. 12 verse: "നിങ്ങളുടെ മതത്തിൽ (ആക്ഷേപിച്ചു) കുത്തിപ്പറയുകയും" "make cutting remarks (reproaching) about your religion" → "taunt (reproaching) in your religion". The v. 12 table "അവർ കുത്തുക (കുത്തിപ്പറയുക) യും" "and they thrust (make cutting remarks)" → "and they stab (taunt)". Both follow An-Nisa' v. 46 (കുത്തിയും … കുത്തിപ്പറഞ്ഞും "stabbing … taunting"; verse "taunting [reproaching] in religion").
8. Item (6), p. 1908: തോന്നിയവാസങ്ങൾ "wanton acts" → "licentious acts" (as Al-Baqarah 35, Ali 'Imran 08, Al-Ma'idah 09).
9. p. 1910: കുത്തുവാക്കുകൾ "taunts" → "cutting words". "taunt" now renders കുത്തിപ്പറയുക (correction 7), so this keeps the two words apart.
10. v. 9 verse: "They have taken a small price" → "They took a small price" (വിലവാങ്ങി, simple past, as printed).
11. 29:2 gist: "Have men reckoned" → "Has mankind reckoned" (മനുഷ്യർ "mankind", as Al-Baqarah part 20).
12. v. 10 table وَلَا ذِمَّةٗ: the TN was removed (see point 14). The entry is now "(nor responsibility)".
13. p. 1910: "They will also be sharers in the joys and sorrows, in the rights, and in the duties of the Muslims, in all of these." → "They too will be sharers in all the joys and sorrows, the rights and the duties of the Muslims." (സുഖദുഃഖങ്ങളിലും, അവകാശങ്ങളിലും, കടമകളിലുമെല്ലാം അവരും ഭാഗഭാക്കായിരിക്കുന്നതുമാണ്: എല്ലാം "all", അവരും "they too").
14. p. 1908–1909: "if one examines *[p. 1909]* the testimonies of history and the realities of experience too" → "if one examines the testimonies of history and *[p. 1909]* the realities of experience too". p. 1908 ends with ചരിത്ര സാക്ഷ്യങ്ങളും, and p. 1909 begins with അനുഭവ യാഥാർഥ്യങ്ങളും.
15. p. 1910: "The true colours of the mushriks, and the methods …, were described before. After that, Allah points out" → "He described before the true colours of the mushriks, and the methods …. After that, Allah points out". The verb is active (വിവരിച്ചു), and verses 8–10 are Allah's description.

## Open doubts

1. p. 1907 (v. 9 commentary): ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ "evidences and signs" (standing DOUBT, first occurrence in this part; the later ones and the verse and table brackets carry none, as earlier parts).

No TNs remain.

## Points for the reviewer

1. **Part 01 alignment.** At-Tawbah part 01 (checked separately, not edited here) uses "treaty" for കരാർ (vv. 1, 4 and their tables, and the v. 1 table "കരാർ (ഉടമ്പടി)" "an agreement (a treaty)"). This part now follows the earlier parts' "pact" / "covenant" (correction 1). The two parts should be aligned one way or the other before release. "treaty" reads more naturally in At-Tawbah, so a glossary decision may be wanted.
2. സന്ധിയില്ലാ സമരം: "a struggle without truce" keeps സമരം "struggle". The context is fighting, so the reviewer may prefer "war" here. That would need a glossary exception, because v. 16 sets സമരങ്ങളും യുദ്ധങ്ങളും side by side.
3. الله اعلم at the end is printed in regular weight but stored bold, per settled practice on closing formulas.

## New terms

| Malayalam | Arabic | English |
| --- | --- | --- |
| സന്ധി / സന്ധിയില്ലാ സമരം | — | truce / a struggle without truce |
| സന്ധി നിശ്ചയങ്ങൾ / കരാറു നിശ്ചയങ്ങൾ | — | truce settlements / pact settlements |
| കരാർ വ്യവസ്ഥകൾ / കരാറ് ബാധ്യത | — | pact terms / pact obligation |
| വിദ്വേഷം | — | malice |
| കുത്തുവാക്കുകൾ | — | cutting words |
| (വെറുതെ) ഉപേക്ഷിക്കപ്പെടുക | تُتۡرَكُواْ | be left (just like that) |
| രഹസ്യക്കൂട്ടുകെട്ട് / സ്വകാര്യബന്ധു / ഉള്ളുകള്ളിക്കാർ | وَلِيجَة | secret alliance / private intimate / insiders |
| ഉപഗോത്രങ്ങൾ | — | sub-tribes |
| യുദ്ധാഹ്വാനം | — | call to war |
