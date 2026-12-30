# Check: Ibrahim part 04 (verses 35–52; Sections 6 and 7, end of the surah)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I used the Ibrahim part 01–03 checks and the Ar-Ra'd part 04 check (surah end) for settled practice.

## What was compared

- **Source.** `/mnt/project-files/14. Ibrahim.pdf`, PDF pp. 42–55 = book pp. 2423–2436. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I read every `verses.json` `ml` against its panel, every `words.json` `ml` against its table, and every `en` against its Malayalam. I used 400 dpi crops for the p. 2432 Arabic footnote and the p. 2436 dua and colophon. The text layer (ml2uni) was used for spelling only.
- **Scope.** The part starts with "വിഭാഗം - 6" at the top of p. 2423, below part 03's "… ആമീൻ.". It ends on p. 2436 with the dua and the two-line colophon in ornate brackets. The rest of p. 2436 is blank, and PDF p. 55 is the last page. "വിഭാഗം - 7" is on p. 2429. The groups are [35–36], [37], [38–39], [40–41] (Section 6) and [42–43], [44–45], [46], [47–48], [49–51], [52] (Section 7). Confirmed.
- **Page markers.** [p. 2423]–[p. 2436], one per page, none repeated from part 03. p. 2426 is inside the v. 37 paragraph (it begins "ജാഹിലിയ്യത്തിലും…"). p. 2429 is inside the hadith (ആയ | കാര്യത്തിന്). p. 2434 is inside item 3 (മല|കൾ). The others are at the start of the page's prose. Confirmed.
- **Footnote.** The single footnote (\*) on p. 2432 (Arabic only) is present after its paragraph.
- **Quran Arabic (byte-exact check).** I ran a script with plain `seg in verse` and no normalisation. All 8 bold Quran segments occur byte for byte: هَٰذَا ٱلۡبَلَدَ (14:35), 2:126, 14:35, 16:38, أَوَلَمۡ تَكُونُوٓاْ (14:44), وَإِن كَانَ (14:46), 17:37 and 40:16. All 179 `ar` are byte-exact in 14:35–52 and in order. Each verse's table, joined, equals the verse once the pause marks are dropped. None needed re-copying. No Malayalam letters inside any Arabic. The other bold Arabic is والله اعلم ×1, الله اعلم ×2, the Arabic footnote, the dua اللهم لك الحمد ولك المنة والفضل and the colophon. قطران (p. 2435, one unvowelled word) is plain.
- **TN, p. 2432:** I verified it on the data file. The Malayalam the author gives with "(19:20)" renders 19:90 (تَكَادُ ٱلسَّمَٰوَٰتُ …), and 19:20 is Maryam's question قَالَتۡ أَنَّىٰ يَكُونُ لِي غُلَٰمٞ. Both Arabic strings in the TN are byte-exact. Kept; "the words quoted here" is now "the words rendered here are those of", because the print gives only dots, not the Arabic (correction 7).
- **Honorifics.** ﷺ 5 (pp. 2427, 2428, 2429, 2431, 2434); (r) 6 (Ibn Kathir; Tirmidhi ×2; Anas; Ibn 'Umar; Sahl ibn Sa'd); (a) 18 (all as printed; നബി(അ) "the Prophet X (a)", bare name with (അ) "Ibrahim (a)" etc.); "the noble Prophet" 2 (bare തിരുമേനി p. 2429; നബി തിരുമേനിﷺ p. 2429).
- **Site text** (`/mnt/project-files/site-text/014/014_035-052.txt`) was not needed. The print is followed.

## Points decided

1. **Renderings.** പ്രാർഥന "supplication" (നമസ്കാരം "prayer"), രാജ്യം "country", സന്തതികൾ "progeny" (മക്കൾ "children"), സർവാധികാരി "who holds all authority" (as Al-An'am 02/05, Yusuf 03, Ar-Ra'd 02), മുന്നറിയിപ്പ് "forewarning" and താക്കീത് "warning" (as earlier tables), ബുദ്ധിമാൻമാർ "men of reason" (settled), ആരാധ്യൻ "object of worship" (as earlier tables), ജനകോടികൾ "crores of people": all consistent, accepted. തന്ത്രം is "scheme" throughout this part (verse, table, commentary), the same as Ar-Ra'd 04 for the same Arabic مَكۡر (13:42). കുതന്ത്രം (p. 2432) is now "evil stratagem", as Yusuf 08 and Ar-Ra'd 04 (correction 6). See Points for the reviewer.
2. **v. 50 പന്തം:** the DOUBT is kept. The author himself says on p. 2435 that he rendered قطران as ‘പന്തം’, and that it is also explained as ‘കീൽ’ or ‘താർ’. "torch" is literal; the DOUBT says "pitch" may be the sense.
3. **Quote glyphs.** At 150 dpi the v. 37 and v. 39 closers are drawn ‘. The `ml` keeps ‘ as printed and the `en` uses ’, as in Ibrahim 02/03. The commentary's ‘…’ pairs are rendered with ‘…’.
4. **Unclosed marks, mirrored with no TN:** the v. 35 panel's opening ‘; the v. 40 bracket "(നമസ്കാരം നിലനിറുത്തുന്നവരെ"; the v. 48 bracket "(ഈ ഭൂമിയല്ലാത്തതായും,"; p. 2427 ‘എന്നെയും എന്റെ സന്തതികളിൽ നിന്നും,; the 16:38 and 17:37 and 19:90 brackets closed only by the reference; 77:8,9 opening ‘; "4)" with no opening bracket; "(3:95) Keeping" and "(60:4, 6) That" with no stop. All on the images. Accepted.
5. **v. 41:** the panel ends "തരേണമേ!" with no dash on the image (the text layer's "-" is an artefact). No dash in `ml` or `en`. Accepted.
6. **Markers:** see above. Accepted.
7. **Supplied words.** p. 2434 item 6: "He will pulverise and scatter the mountains, and then make them level." The Malayalam has no subject and one object, മലകളെ, shared by both verbs (പൊടിച്ചു പാറ്റുകയും … സമനിരപ്പാക്കുകയും). "them" is that shared object, so it is kept; "He" is the implied subject (settled: active voice, subject from the context). "you will not see" (കാണുകയില്ല) likewise. p. 2435 "we have assigned" (അർഥം കൽപിച്ചത്, the author speaking of his own translation) is kept.
8–10. **Tables.** All 179 entries read against the tables, including the glosses that cross lines or pages (എന്നാ-|ലവൻ p. 2423/2424; വായു-|വായിരിക്കും p. 2429/2430; ദിവസ|ത്തെപ്പറ്റി p. 2430/2431). Joined as printed. Accepted.
11. **Quotations:** 2:126 and 14:35 (p. 2424), 16:38 and 14:44 (p. 2431), 17:37 and 40:16 (pp. 2432, 2434) take the data-file form. The print's differences are spelling only (ا/ء, missing Uthmani marks), with the same words, so no TN. 40:16 has no printed reference; none added.
12. **40:16 bracket comma:** the print has "സർവാധികാരിയായ ഏകനായ അല്ലാഹുവിനു തന്നെ" with no comma. The comma is removed, and the bracket now follows the author's order (correction 10).
13. **Heavy sentences.** I read pp. 2423, 2424, 2428, 2429, 2433 and 2434 against the Malayalam. Clauses were moved back to the author's order in corrections 1–4, 8, 9 and 11.

## Corrections (before → after)

1. p. 2423: "But, as for the Prophet Ibrahim (a), the person whom they take pride in as their forefather, and the founder of the Ka'bah and of the Haram, he was a firm believer in one God." → "But, the person whom they take pride in as their forefather, and the founder of the Ka'bah and of the Haram, the Prophet Ibrahim (a), as for him, he was a firm believer in one God." (author's order; …ഇബ്റാഹീം നബി(അ)യാകട്ടെ).
2. p. 2424: "Other than that, the intent is not that even if they keep carrying on idol-worship You will forgive it." → "Other than that, that even if they keep carrying on idol-worship You will forgive it is not the intent." (author's order, as the same construction in part 03).
3. p. 2428: "…such as provision-He has also determined that He will give to all in general without distinction of right guidance and misguidance." → "…such as provision-that without distinction of right guidance and misguidance He will give to all in general He has also determined." (author's order; the dash stands before സൻമാർഗ ദുർമാർഗവ്യത്യാസമില്ലാതെ).
4. p. 2429: "(5) Expressing gratitude at the time of supplication for the favours Allah has done for the one who prays, and sentences …" → "(5) For the favours Allah has done for the one who prays, expressing gratitude at the time of supplication, and sentences …" (author's order).
5. p. 2432: "Nothing has gone unknown to Allah." → "Allah has not gone without knowing anything." (ഒന്നും അല്ലാഹു അറിയാതെ പോയിട്ടില്ല is active, with Allah as subject).
6. p. 2432: "because of their evil scheme" → "because of their evil stratagem" (കുതന്ത്രം, as Yusuf 08 / Ar-Ra'd 04).
7. p. 2432 TN: "the words quoted here are Maryam 90 (19:90)" → "the words rendered here are those of Maryam 90 (19:90)".
8. p. 2434: "‘Like bread made from pure (sifted) flour," → "‘Like bread made from (sifted) pure flour," ((തരിച്ചെടുത്ത) ശുദ്ധമായ മാവ്, printed order).
9. p. 2434: "…from those places-to the place of reckoning before Allah." → "…from those places-before Allah to the place of reckoning." (അല്ലാഹുവിന്റെ മുമ്പാകെ വിചാരണാനിലയത്തിലേക്ക്).
10. p. 2434, 40:16 bracket: "(To whom is the royal authority on that day ? To the One Allah indeed, who holds all authority)" → "(On that day to whom is the royal authority ? To the One Allah who holds all authority indeed)" (unprinted comma removed; അന്ന് first, തന്നെ last, as printed; the space before "?" mirrored).
11. p. 2434: "What the states of the criminals who are misguided will be on that occasion Allah describes:-" → "On that occasion what the states of the criminals who are misguided will be Allah describes:-" (ആ അവസരത്തിൽ first).
12. p. 2433 DOUBT: "most likely means the later surahs towards the end of the Quran" → "probably refers to the surahs towards the end of the Quran (five of the six examples that follow are from Surahs 52–82)" (the six examples are 52, 77, 78, 81, 82 and 20).
13. p. 2432 footnote DOUBT: "The closing هـ is probably the abbreviation for انتهى …, but this is not certain." → "The closing هـ may be an abbreviation for انتهى (\"end of the quotation\"); this is only a possibility." Also "(500 dpi crop)" removed from this DOUBT and "(450 dpi crop)" from the colophon DOUBT; I re-read both on 400 dpi crops, and the words and digits match the file.

## Open DOUBTs and TNs

- DOUBT, v. 50 `en`: പന്തം "torch" (or "pitch"); see point 2.
- DOUBT, p. 2433: താഴെ സൂറത്തുകൾ "the lower surahs".
- DOUBT, p. 2432: the Arabic-only footnote, with its likely meaning, and هـ worded as a possibility.
- DOUBT, p. 2436: the colophon, with its likely meaning; "هـ م نى" not explained. The digits are kept in the order they stand (٧٧/٧/١٥, ٧٩/٣/٢٣), as Ar-Ra'd 04. I make no calendar claim.
- TN, p. 2432: the print's (19:20) for the words of 19:90, verified on the data file.

## New terms

- ജനകോടികൾ "crores of people"; ക്വബ്ർസ്ഥാനങ്ങൾ "grave-places"; അഖിലാണ്ഡം "universe"; ലോകവ്യവസ്ഥ "world order"; സ്ഥാപനരൂപം "affirmative form"; നിഷേധ രൂപം "negative form"; കീൽ "pitch"; താർ "tar"; പന്തം "torch" (DOUBT).

## Points for the reviewer

- തന്ത്രം is "scheme" here, as in Ar-Ra'd 04 (13:42, the same Arabic مَكۡر), but "stratagem" in Al 'Imran, Al-An'am, Al-A'raf, Al-Anfal, Yunus, Hud and Yusuf. If you want one rendering for all surahs, it should be decided once and applied everywhere.
- Restoring the author's order leaves several English sentences verb-final (pp. 2424, 2428, 2429, 2434), the same style as the earlier parts.
- p. 2434 item 6 keeps "them" (the Malayalam's shared object മലകളെ), though in 20:106 the Arabic's object is the land; this is the author's paraphrase, so it is followed.

## Script checks

- 18 of 18 verse `ml` and 179 of 179 table `ml` compared with the images.
- 8 bold Quran segments and all 179 `ar` byte-exact, tables join; no Malayalam letters inside Arabic.
- Honorifics: ﷺ 5, (r) 6, (a) 18, "the noble Prophet" 2.
- `npm run check`: passes (exit 0); the Ibrahim section lists the footnote, dua and colophon under "Not found in the Quran text", as expected for non-Quran Arabic.
