# Check: Yusuf part 04 (verses 43–57; Section 6, Section 7)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I took settled decisions from the Yusuf part 01–03 and Hud checks.

## What was compared

- **Source.** `/mnt/project-files/12. Yusuf.pdf`, PDF pp. 40–52 = book pp. 2278–2290. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table, and checked every `en` against its Malayalam. I made 250–400 dpi crops of the p. 2281 table (v. 48/49 pairings), the p. 2283 table (v. 50 pairings), കേട്ടി and the hadith on p. 2283, and the إِنَّ quotation and the Ibn Kathir closing on p. 2286.
- **Scope.** The part starts at "വിഭാഗം - 6" and the v. 43 panel at the foot of p. 2278. It ends after the vv. 56–57 commentary on p. 2290 ("…ഓർമിപ്പിക്കുന്നു."), before "വിഭാഗം - 8". The groups are [43–45], [46–49], then "വിഭാഗം - 7" on p. 2282, then [50], [51–53] (the "ജുസ്ഉ് - 13" heading is printed inside this group), [54–55] and [56–57].
- **Page markers.** *[p. 2280]*, *[p. 2282]*, *[p. 2283]*, *[p. 2285]*–*[p. 2290]*, one per page. None for p. 2278 (part 03 carries it), and none for pp. 2279, 2281 and 2284, which hold only panels and tables. Inside sentences: p. 2286 in "his wife's | demand", p. 2288 at the start of a sentence in mid-paragraph, p. 2289 inside the Hudhaifah hadith ("they say, | it will be said"). All placed correctly (translator's point 10).
- **Quote marks.** As printed: v. 45 ‘…[ഞാൻ പോയിവരട്ടെ]’; p. 2286 a closing ’ only (after തന്നെയാണ്….); p. 2288 ‘നിശ്ചയമായും…ഇല്ല.’, ‘നമ്മുടെ…അല്ല.’, ‘ആരെങ്കിലും…ഏർപ്പെടുത്തും.’ and the hadith opening ‘…….; the Bible quotation ‘ഫറവോൻ…ഇട്ടു….’. None around the p. 2283 hadith, the Ibn Kathir summary or the p. 2290 sentences. The English matches (point 3).
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation.
  - 8 bold segments: 12:45 أُمَّةٍ; 12:52 ذَٰلِكَ لِيَعۡلَمَ and وَأَنَّ ٱللَّهَ لَا يَهۡدِي; 12:53 وَمَآ أُبَرِّئُ نَفۡسِيٓۚ إِنَّ ٱلنَّفۡسَ; 12:54 إِنَّكَ ٱلۡيَوۡمَ لَدَيۡنَا; 12:21 وَكَذَٰلِكَ مَكَّنَّا and وَلِنُعَلِّمَهُۥ مِن تَأۡوِيلِ; 12:56 يَتَبَوَّأُ مِنۡهَا حَيۡثُ يَشَآءُ. The 12:53 segment was in Unicode-normalised form (precomposed آ, shadda after the vowel) and did not occur in the data file. It is now sliced from the data file (correction 1). It keeps the data file's pause mark ۚ after نَفۡسِيٓ, as in Al-Ma'idah 01 and Al-An'am 07, because a plain substring needs it. All 8 now occur byte for byte.
  - All 176 `ar` are byte-exact in their verses and in order. Joined per verse, they give vv. 43–57 in full, apart from ۞ (v. 53) and the pause marks.
  - No Malayalam letters inside any Arabic word (script check), and no Quran Arabic outside bold. The plain Arabic is إِنَّ اللهَ لَا يَهْدِي (inside the TN; now only إِنَّ is quoted there), (ابن كثير هـ), and هـ / انتهى inside the DOUBT.
- **Site text (aid only).** `/mnt/project-files/site-text/012/012_030-049.txt` and `012_050-068.txt`. The PDF was followed.
- **Honorifics.** ﷺ 4 (p. 2283 നബിﷺ; p. 2288 നബിﷺയുടെ, റസൂൽ തിരുമേനിﷺ, നബിﷺ പറഞ്ഞതായി), (r) 10 (7 on p. 2286, 3 on p. 2288), (a) 16, bare തിരുമേനി 1 (p. 2288, "the noble Prophet", no honorific, as printed). The English matches. Text-layer counts of (അ) per page: 2, 2, 1, 2, 5, 2, 1, 1 = 16.

## Translator's points, decided

1. **Table pairings** (checked on the images and crops). v. 43 يَـٰٓأَيُّهَا ٱلۡمَلَأُ is one Arabic block before "ഹേ, പ്രധാനികളേ, സംഘമേ". v. 48 مِنۢ بَعۡدِ ذَٰلِكَ is one block before "അതിന്റെശേഷം". v. 49 is split: مِنۢ بَعۡدِ "ശേഷം", ذَٰلِكَ "അതിന്റെ" (300 dpi crop). v. 50 ٱلَّـٰتِي قَطَّعۡنَ is one block before "മുറിപ്പെടുത്തിയ" (250 dpi crop). v. 55 عَلَىٰ خَزَآئِنِ is one block before "ഭണ്ഡാര (നിക്ഷേപ)ങ്ങളുടെ മേൽ". All accepted. Every other table row also matches the image.
2. **Supplied subjects.** p. 2282 "you" (കൃഷി നടത്തണം, സൂക്ഷിച്ചു വെക്കണം …, in Yusuf's reply, as in v. 47 നിങ്ങൾ): accepted. p. 2283 "the king and others" as the ones who hold the inquiry and become convinced (രാജാവിനും മറ്റും ബോധ്യപ്പെട്ട): accepted. p. 2290 "He" (Allah) for പ്രസ്താവിച്ച / പറഞ്ഞു / ഓർമിപ്പിക്കുന്നു: accepted. The p. 2282 "as much as one wishes" (ഇഷ്ടംപോലെ) is now "in plenty", so no subject is supplied (correction 2). The "one" in p. 2289 ("one will fulfil it", "one may come forward") is kept: the verbs are active.
3. **Quote marks:** as printed (see above). Accepted.
4. **Dots after abridged Arabic.** In the print the dots stand at the left of the Arabic, which is its end in Arabic reading order. So the dots come after the bold segment: ذَٰلِكَ لِيَعۡلَمَ..., وَأَنَّ ٱللَّهَ لَا يَهۡدِي...., وَمَآ …ٱلنَّفۡسَ...., إِنَّكَ ٱلۡيَوۡمَ لَدَيۡنَا..., وَكَذَٰلِكَ مَكَّنَّا..... Accepted.
5. **أُمَّةٍ** (p. 2280, printed أُمَّة without tanwin): bold in the data-file form with no TN. The difference is a vowel only, and the paragraph is about this verse's word ("It is in this meaning that it is here"). Accepted.
6. **Print slips read by sense** (the `ml` keeps the printed forms):
   - എനി (p. 2285) = ഇനി "Now". Accepted.
   - പ്രവേശിപ്പിച്ചു (p. 2288) is rendered "went in". The print form is causative ("caused to enter"), but the sentence has no object: its subject is "I and two of my paternal cousins", and they are the ones who go in. The site text has the same form. I read it as the author's form or a slip for പ്രവേശിച്ചു. Either way the sense does not change, so there is no TN. Accepted.
   - അല്ലാഹുവിനെത്തന്നെയാണ- (the oath "By Allah Himself"; the site has …യാണ!), കാണക്കാക്കുന്നത് (കണക്കാക്കുന്നത്), അന്വഷണം (അന്വേഷണം), ചെയ്യപ്പട്ട (ചെയ്യപ്പെട്ട), ആവശ്യപ്പടുന്നത്: accepted.
7. **Renderings.** പേക്കിനാവ് "nightmare", പ്രധാനികളേ "O leading men", സ്ഥാനി "one of (great) position", സൗകര്യം "provision" (in the مَكَّنَّا sense; elsewhere സൗകര്യം has been "convenience"), നേർവഴി "the right way" (the most frequent rendering in earlier parts; നേർമാർഗം in the commentary is "the right path"), സൂക്ഷ്മത പാലിക്കുക "observe caution" (as earlier tables), നിലപാട് "standing" (as earlier), സത്യവിശ്വാസികൾ "the true believers", വിശ്വാസം "faith" (beside വിശ്വസ്തത "trustworthiness"). Citation forms "Su: Hud" (സൂഃ abbreviated) and "(Genesis: ch: 41)". All accepted.
8. **ml details.** The only ZWNJ is in എനിക്ക്‌വേണ്ടി (v. 54), where the image shows a visible virama. ഞാനത്രെ (v. 51) as printed (the text layer has ഞാനത്ര). (ഒരു)വിധി and അപ്രകാരം,യൂസുഫിന് without a space, as printed. Accepted.
9. **Mirrored dashes:** "this interpreter- the Prophet Yusuf (a)- and", "Him- or the Aziz, my husband-", "he- Yusuf-", "he- my master, the Aziz-", "my own self- or my mind-", "this land- of this country-", "On this occasion- … -", "We- By Allah Himself-", and the single dash in the v. 46 panel. Accepted.
10. **Markers inside sentences:** accepted (see above).

DOUBTs and TNs from the translator:
- p. 2283 കേട്ടി: confirmed on a 300 dpi crop (കേട്ടിയായിക്കൊണ്ട്). The site text has കേടിയായിക്കൊണ്ടു (checked). The DOUBT is kept.
- p. 2286 (ابن كثير هـ): kept as plain Arabic with its DOUBT (هـ most likely stands for انتهى). In the image هـ is at the left end, which is the end in Arabic reading order.
- Juz' 13 TN: the wording follows Al-An'am 16 ("the book prints this heading after its verse 154, directly above verse 155") and At-Taubah 15. Kept.
- p. 2286 إِنَّ / وَأَنَّ TN: confirmed on a 400 dpi crop. The print has إِنَّ اللهَ لَا يَهْدِي. The TN now names only the letter difference (correction 9), so that it makes no claim about the printed vowels.

## Corrections (before → after)

1. p. 2286: bold 12:53 segment, normalised form → sliced byte-exact from the data file: **وَمَآ أُبَرِّئُ نَفۡسِيٓۚ إِنَّ ٱلنَّفۡسَ**.
2. p. 2282: "what will come is a pleasant year, with rain and the like obtained as much as one wishes" → "what will be obtained is a pleasant year, with rain and the like received in plenty" (വർഷമായിരിക്കും ലഭിക്കുക; ഇഷ്ടംപോലെ).
3. p. 2283 hadith: "If I had stayed …" → "Even if I had stayed …". The print has താമസിച്ചിരുന്നുവെങ്കിലും (300 dpi crop), a concessive form. A DOUBT is added because the site text has താമസിച്ചിരുന്നുവെങ്കില്‍ ("if").
4. p. 2285: "Now the truth has come out; in truth" → "…come out, in truth" (the print has a comma).
5. p. 2286: "so that he (the Aziz) might know that I did not betray him in the matter of the wife of the Aziz" → "so that he might know that, in the matter of the wife of the Aziz, I did not betray him (the Aziz)". The print's (അസീസിനെ) follows അദ്ദേഹത്തെ ("him"), not the subject.
6. p. 2286: "my own self- or my mind-; the mind" → "…mind-, the mind" (the print has a comma).
7. p. 2288: "I will manage it well; I will carry out" → "…well, I will carry out" (the print has a comma).
8. p. 2288–2289 hadith: "it will be said; it will be said of a man … a thinker; and yet … faith even of the weight of a mustard seed" → "it will be said, it will be said of a man … a thinker, and yet … faith even as much as a mustard seed". The print has commas, and കടുക്മണിയോളം does not say "weight".
9. p. 2286 TN: "the print has إِنَّ اللهَ لَا يَهْدِي; the verse (12:52) reads وَأَنَّ ٱللَّهَ لَا يَهۡدِي." → "the print has إِنَّ (inna) at the start of this quotation; the verse (12:52) has وَأَنَّ (wa-anna)."
10. v. 46 `en`: "so that I can go back to (those) men - so that they may know (with it)." → "so that I can go back (with it) to (those) men - so that they may know." (അതും കൊണ്ട് goes with മടങ്ങിച്ചെല്ലാം "go back").
11. v. 48 `en`: "what you keep (guarded and) stored" → "what you keep guarded (and stored)". The bracket is on സൂക്ഷിച്ചു, as in "kept (stored)" earlier in the verse.
12. v. 56 table, مِنۡهَا "അതിൽനിന്ന്": "in it" → "from it".

## Open DOUBTs and TNs

- 3 DOUBTs:
  - p. 2283 കേട്ടി read as കേടി "(suspected) criminal" (translator's; kept).
  - p. 2283 വെങ്കിലും "even if" in the print, വെങ്കില്‍ "if" in the site text (new).
  - p. 2286 (ابن كثير هـ), هـ = انتهى (translator's; kept).
- 2 TNs: the Juz' 13 heading placement; p. 2286 إِنَّ for وَأَنَّ.

## New terms

പാനീയ കാര്യസ്ഥൻ "drinks steward"; പേക്കിനാവ് "nightmare"; പ്രധാനികളേ "O leading men"; സ്ഥാനി "one of position"; ഖജാന "treasuries"; ഭണ്ഡാരം "storehouses"; ധനകാര്യമന്ത്രി "Minister of Finance"; സൗകര്യം "provision" (in the مَكَّنَّا sense).

## Points for the reviewer

- v. 53 bold quotation keeps the data file's pause mark ۚ (byte-exact rule). Settled practice says pause marks are dropped, but here dropping it would break the plain-substring check. Al-Ma'idah 01 and Al-An'am 07 kept marks in the same way.
- p. 2283 hadith: "Even if" follows the printed വെങ്കിലും. If the site wording ("if") is the intended one, change it to "If I had stayed …" and remove the DOUBT.
- p. 2288 താൻ നമ്മുടെ അടുക്കൽ … ആണെന്ന് is kept as "that he was one having a very high position with us …". The mixed person (താൻ beside നമ്മുടെ, "us") is in the print.
- പ്രവേശിപ്പിച്ചു rendered "went in" (point 6).
- p. 2289 list: the translator's semicolons between the conditions are kept for readability (the print has commas); the meaning is unchanged.

## Script checks

- 15 of 15 verse `ml` and 176 of 176 table `ml` read against the images.
- All 176 `ar` byte-exact, in order, and join to vv. 43–57. 8 of 8 bold Quran segments byte-exact (after correction 1).
- Honorifics: ﷺ 4, (r) 10, (a) 16, bare തിരുമേനി 1.
- `npm run check`: passes (exit 0).
