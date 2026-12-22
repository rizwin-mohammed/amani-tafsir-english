# Check: Al-A'raf part 04 (verses 33–43)

Checked on 2026-12-22 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 31–41 (book pp. 1610–1620). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300 dpi crop: panel «34» ചെയ്കയില്ല (p. 1611).
- **Boundaries.** Part 03 ends at the foot of p. 1609 with "… അല്ലാഹുവിൽ ശരണം!". This part starts with panel «33» at the top of p. 1610. It ends on p. 1620 with "… എന്റെ കർമം എന്നെയും സ്വർഗത്തിൽ പ്രവേശിപ്പിക്കുകയില്ല’ (ബു, മു).", above panel «44» on the same page. Nothing is missing.
- Groups: *[Verse 33]* (panel, table and commentary p. 1610, commentary p. 1611) | *[Verse 34]* (panel and table p. 1611, commentary pp. 1611–1612) | *[Verses 35–36]* (panels p. 1612, table pp. 1612–1613, commentary p. 1613) | *[Verse 37]* (panel pp. 1613–1614, table and commentary p. 1614) | *[Verses 38–39]* (panel and table p. 1615; panel «39», table and commentary p. 1616) | "Section – 5" heading, then *[Verses 40–41]* (panel pp. 1616–1617, table and commentary p. 1617, commentary p. 1618) | *[Verse 42]* (p. 1618) | *[Verse 43]* (panel and table p. 1619, commentary pp. 1619–1620). Right.
- Files: `part.json`, `verses.json` (11 verses), `words.json` (176 entries), `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. No sentence is missing and none is added. No footnotes.
- **Verse numbering.** Panels «33»–«43» match `data/quran-uthmani.json` 7:33–43. No numbering TNs.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images, including പങ്കുചേർക്കുന്നതും (panel «33», one word, letter-spaced by justification), (എത്തി)കിട്ടുന്നതാണ് (panel «37»; the bracket ends a line, so no space can be seen), വിളിച്ചു (പ്രാർത്ഥിച്ചു)കൊണ്ടിരുന്നവ, (ഒരു മിച്ചു കൂടിയാൽ) (v. 38 table, spaced as printed), അവസാനത്തവരെക്കുറിച്ച് (v. 39 table, as printed beside അവസാനത്തെവരോട്), ശ്രേഷ്ഠത (panel «39», v. 39 table: the image has േ; the text layer's ശ്രഷ്ഠ is the converter's error). **ZWNJ**: panel «34» ചെയ്കയില്ല shows a visible chandrakkala on യ at 300 dpi, but യ്ക has no conjoined form in this font or in Unicode, so there is no separated-versus-joined distinction to mark. All 35 earlier occurrences of ചെയ്ക(യില്ല) in the site are without ZWNJ. Kept without ZWNJ.
- **Word tables.** Set right to left. Every pairing was read in logical order and checked by sense against the Arabic. v. 33: إِنَّمَا حَرَّمَ is one item (നിഷിദ്ധമാക്കിയത് (ഇവ മാത്രം), നിശ്ചയമായും ഹറാമാക്കി). v. 37: مَا كُنتُمۡ (നിങ്ങളായിരുന്നത്, ആയിരുന്നവ) and تَدۡعُونَ (നിങ്ങൾ വിളിക്കും, പ്രാർത്ഥിക്കും) are separate. v. 38: حَتَّىٰٓ (അങ്ങനെ) and إِذَا ٱدَّارَكُواْ (whose gloss starts the next line). v. 43: ٱلۡحَمۡدُ ((സർവ്വ) സ്തുതിയും) and لِلَّهِ (അല്ലാഹുവിനാകുന്നു) are two items. All right. Every `ar` is a substring of its verse (`npm run check`).
- **Quran Arabic** (script): **مَا تَسۡبِقُ مِنۡ أُمَّةٍ أَجَلَهَا وَمَا يَسۡتَـٔۡخِرُونَ** (23:43, the whole verse), **إِلَيۡهِ يَصۡعَدُ ٱلۡكَلِمُ ٱلطَّيِّبُ وَٱلۡعَمَلُ ٱلصَّـٰلِحُ يَرۡفَعُهُۥ** (35:10), **أُورِثۡتُمُوهَا بِمَا كُنتُمۡ تَعۡمَلُونَ** (7:43): byte-exact data-form substrings; the book's hand-typed wording is the same. The book's Arabic reference "-المؤمنون:٤٣" after the 23:43 quotation is kept as printed.
- **Dua p. 1618**: **أعاذنا الله من عذاب جهنم** is printed with the book's own bracketed Malayalam (നരക ശിക്ഷയിൽ നിന്നു അല്ലാഹു നമ്മെ കാത്തു രക്ഷിക്കട്ടെ!). The settled practice of no translation applies to closing formulas the book leaves untranslated; here the bracket is the author's text, so it is translated. Kept bold, unvowelled as printed.
- **References**: Su: Hijr 5; Al-Baqarah 38,39 (no "Su:" printed); Su: Fatir … (Fatir:10); (Bu; Mu); (A; Da; Na; Ja); (A; Mu; Darimi; Ibn Jarir); (Bu, Mu). As printed.
- **Page markers.** None for 1609 (part 03 carries it). 1610 at the first commentary line below the v. 33 table. 1611 "and honour *[p. 1611]* that He has prohibited" (അഭിമാന|ത്തിനും). 1612 "Suratul *[p. 1612]* Mu'minun" (സൂറ|ത്തുൽ). 1613, 1614, 1616, 1617, 1619 at the first commentary line of the page. No 1615 marker: the page holds only panel «38» and its table. 1618 "the angels of the heaven *[p. 1618]* a great welcome" (ആകാ|ശത്തെ). 1620 "none of it will remain *[p. 1620]* in them" (അവശേഷി|ക്കുകയില്ല). One per page. Right.
- **Honorifics** on the images: ﷺ 3 (p. 1610 ×1, p. 1620 ×2; the text layer drops them, the images show them). (r) 2 (Ibn Mas'ud p. 1610, Abu Hurayrah p. 1620). (a) 2 (നൂഹ് നബി(അ) p. 1611 "the Prophet Nuh (a)"; ആദം (അ) p. 1613 "Adam (a)", no നബി printed). The English has the same.
- **Mirrored print quirks, no TN:** panel «35» unclosed dash "-ആർ"; panel «37» second quotation opened and never closed; p. 1611 item (3) without a full stop; p. 1614 "in order to take them away- in order to cause them to die-" (closing dashes only); p. 1617 the 35:10 gloss bracket closed only by "(Fatir:10)"; panel «43» "!-" after സ്തുതിയും and the panel ending "… എന്ന്" with no stop ("… thus").
- **Slips rendered by sense, no TN:** കുട്ടിച്ചേർക്കൽ (for കൂട്ടിച്ചേർക്കൽ, p. 1611), നരകാഗ്നിയൽ (for നരകാഗ്നിയിൽ, p. 1618), ആസൂയ (for അസൂയ, p. 1620). None changes the meaning.
- `part.json`: verses "33-43", pages "1610-1620", pdf_pages "31-41" are correct. `status` is set to "checked" and `checked_on` to 2026-12-22.

## Corrections made (before → after)

1. p. 1611: the DOUBT on അല്ലാഹുവിനോടുള്ള വെറുപ്പ് → a TN: "*[TN: the book prints അല്ലാഹുവിനോടുള്ള വെറുപ്പ് ("the hatred towards Allah"); the hatred is towards the things (കാര്യങ്ങളോട്), so the sense is Allah's hatred (അല്ലാഹുവിനുള്ള).]*". The sentence already has its object (കാര്യങ്ങളോട്, "towards things that injure decency …"), and Allah is the one who prohibits, so only one reading is possible: nothing is uncertain. The printed form changes who hates whom if read literally, so a TN (not a silent fix), and the English keeps "Allah's hatred". This is the same treatment as the p. 1610 അവർ TN.
2. Panel «33» `en`: "what my Rabb has made unlawful is: vile deeds, … what you do not know (only)." → "what my Rabb has made unlawful is (only): vile deeds, … what you do not know." The printed (മാത്രം) goes with ആകുന്നു ("is"), which English places before the colon; at the end of the sentence "(only)" read as if it qualified "what you do not know". The bracket is kept and placed naturally, as settled practice says.
3. p. 1610: "one may then ask, may one not, what kind of things, then, He has made unlawful" → "one may ask, may one not, what kind of things, then, He has made unlawful". എന്നാൽ പിന്നെ is one phrase ("then, in that case") and was rendered twice.
4. p. 1614: "deny His evidence-signs *[DOUBT: … “evidence-signs” …]*" → "deny His evidences and signs *[DOUBT: ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ: "evidences and signs" or "aims and signs"; the same standing question as ലക്ഷ്യങ്ങൾ in earlier parts.]*". Earlier parts render ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ "evidences and signs" with this DOUBT wording.
5. p. 1613: the standing ലക്ഷ്യങ്ങൾ DOUBT reworded to the earlier short form: "*[DOUBT: ലക്ഷ്യങ്ങൾ: "evidences" or "aims"; the same standing question as in earlier parts.]*"; the ആധാരം DOUBT reworded: "*[DOUBT: ആധാരം, literally "support, basis", rendered "resort" (what they are left to rely on); the option is "lot".]*" (straight quotes, as the earlier markers).
6. p. 1620: "as a sort of explanation of the sentence that begins it will be called out to them" → "… the sentence that begins with it will be called out to them". No quotation marks are printed, so none are added; "with" makes the quoted words readable.
7. v. 43 table أَن تِلۡكُمُ (അത് (ആണ്) എന്ന്): "that that (is)" → "that (is), thus". എന്ന് is the quotative, rendered "(thus)" in the next item (ٱلۡجَنَّةُ സ്വർഗമാണ് (എന്ന്) "is Paradise (thus)"); the item now follows the printed order.

## Points the brief asked about

1. **p. 1610 TN (അവർ for അവൻ)**: confirmed on the image (അവർ നിഷിദ്ധമാക്കിയിട്ടില്ല). The letter slip changes who does what, so the TN stays and the English has "He". **p. 1611**: correction 1.
2. **Other DOUBTs**: ലക്ഷ്യങ്ങൾ (standing) and ആധാരം kept (correction 5); ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ (correction 4).
3. **Panel «33» (മാത്രം)**: correction 2.
4. **അവകാശം (v. 43)**: the panel's അവകാശമായി നൽകപ്പെട്ടിരിക്കുന്നു "has been given to you as an inheritance", the gloss's അവകാശമാക്കപ്പെട്ടിരിക്കുന്നു "has been made an inheritance for you", അവകാശികളാക്കിയിരിക്കുന്നു "has made you heirs", and അവകാശപ്പെട്ടു വാങ്ങാം "may claim it and receive it as their right" are right. أُورِثۡتُمُوهَا means "you have been made to inherit it", so "inheritance" is the sense of the verse. The author's contrast (a gift inherited, not a claim earned) carries in English, though the one Malayalam word അവകാശം ("right" and "inheritance") becomes two English words. Reviewer point 2.
5. **Panel «43» ending and "!-"**: confirmed as printed.
6. **Mirrored quirks**: confirmed (above).
7. **Malayalam forms and slips**: confirmed (above); ചെയ്കയില്ല ZWNJ decided above.
8. **Table pairings**: confirmed (above).
9. **Quotations and the dua**: confirmed (above).
10. **Supplied subjects**: "one says … one may ask" (p. 1610, impersonal പറയുമ്പോൾ / ചോദിക്കാമല്ലോ); "We have explained" (p. 1610, വിവരിച്ചിട്ടുണ്ട്, the author); "He says in Suratul Mu'minun" (p. 1611, പറയുന്നു, Allah); "His having said" (p. 1611, പറഞ്ഞത്, Allah, the speaker of the verse); "He describes in this verse" and "He says:-" (p. 1618, വിവരിക്കുന്നു / പറയുന്നു, Allah, named in the sentences around them). All active as printed, subjects from the context. Right. Passives kept where printed: "has been made clear" (p. 1610), "have been laid down" (p. 1611), "it will be called out to them", "It has been narrated" (p. 1620).
11. **Renderings** (see New terms): സ്ഥിരവാസികൾ "permanent residents" and നിത്യവാസികൾ "permanent dwellers" as Al-Baqarah, Ali 'Imran, An-Nisa' and Al-An'am; ശാശ്വതർ "everlasting ones" as Ali 'Imran part 09; ശാസിക്കുക "charge" as Al-Baqarah and Al-An'am part 15; വഴിചേർക്കുക "bring onto the way" and സന്മാർഗത്തിലാക്കുക "put on the right path" as Al-Ma'idah part 17 and Al-An'am parts 11 and 13; കളവാക്കുക "treat as lies" as Al-Baqarah part 13 and Al-An'am part 14; തിരുമേനി "the noble one" as Ali 'Imran and An-Nisa'; ദൈവദൂതന്മാർ "divine messengers" as settled. നേർമാർഗം "the right way" as part 03; നേർവഴി "the right path" as Al-Baqarah parts 09 and 30 (other parts have "the straight way" or "the right way": mixed precedent). ആസ്വദിക്കുക "savour" as Al-Ma'idah part 15 and Al-An'am part 03 (Ali 'Imran parts 11 and 20 have "taste"). The rest have no earlier occurrence.
12. **Page markers**: confirmed (above).
13. **p. 1620 sentence**: correction 6. **Colon device** (p. 1614 "…?!: in this way those angels will ask", "…!: that will be their reply"; p. 1616 "…: so they will request of Allah", "…: things like these"): it closes unquoted speech where എന്നിങ്ങിനെ / എന്ന് / എന്നൊക്കെ follows it, as earlier parts do. Kept.
14. **Honorifics**: confirmed (above).

## Open doubts

1. p. 1613: ലക്ഷ്യങ്ങൾ "evidences" or "aims" (standing).
2. p. 1613: ആധാരം "resort" or "lot".
3. p. 1614: ലക്ഷ്യദൃഷ്ടാന്തങ്ങൾ "evidences and signs" or "aims and signs" (standing).

3 DOUBT markers. 2 TNs (p. 1610 അവർ; p. 1611 അല്ലാഹുവിനോടുള്ള).

## Points for the reviewer

1. The two TNs (pp. 1610, 1611) both render a printed form by its evident sense and say what is printed.
2. v. 43 and p. 1620: അവകാശം is rendered "inheritance" / "heirs" where it renders أُورِثۡتُمُوهَا, and "claim … as their right" in the author's contrast (point 4).
3. v. 39 table എനി is rendered "now" ((എനി-അപ്പോൾ) "(now-then)", as Ali 'Imran part 11's "(therefore- now)"), and "henceforth" in the p. 1620 hadith, where it means "from now on".
4. ചെയ്കയില്ല is kept without ZWNJ (see Malayalam above), as in every earlier part.

## New terms (not in the glossary; used consistently in this part)

| Malayalam | Arabic | Rendering used |
| --- | --- | --- |
| നാഴിക (നേരം) | sāʿah | an hour's time |
| രോഷം | — | indignation |
| ഉൾപക | ghill | rancour |
| ഉന്മൂലനാശം / ഉന്മൂലശിക്ഷകൾ | — | annihilating destruction / annihilating punishments |
| (അധികൃത) രേഖ | sulṭān | (authoritative) record |
| ജഹന്നം | jahannam | ‘Jahannam’ [Hell] (panel), Jahannam (table) |
| ദ്വാരം | samm | hole |
| ആസ്വദിക്കുക | dhūqū | savour |
| സത്യനിഷേധികൾ | — | deniers of the truth |
| ആധാരം | — | resort (DOUBT) |
| എനി | — | henceforth / now |
