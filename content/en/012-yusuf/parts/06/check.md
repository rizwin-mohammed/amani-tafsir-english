# Check: Yusuf part 06 (verses 69–79; Section 9)

An independent checker session checked this part on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I took settled decisions from the Yusuf part 01–05 checks, the Hud checks and the earlier oath decisions (Al-An'am 02, At-Tawbah, Yunus 03).

## What was compared

- **Source.** `/mnt/project-files/12. Yusuf.pdf`, PDF pp. 62–73 = book pp. 2300–2311. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table, and checked every `en` against its Malayalam. I made 300–600 dpi crops of the p. 2301 table and the سِقَايَةَ / صُوَاع lines, the p. 2305 table line with യൂസുഫിന്‌വേണ്ടി, the p. 2307 كيد line and the Arabic footnote, and the top of p. 2311.
- **Scope.** The part starts at "വിഭാഗം - 9" on p. 2300, after point 3 that ends part 05. It ends with the p. 2311 paragraph on ٱلۡعَزِيزُ, before "വിഭാഗം - 10" and the v. 80 panel. The groups are [69], [70–72], [73–75], [76], [77] and [78–79].
- **Page markers.** *[p. 2301]*–*[p. 2311]*, one per page. None for p. 2300: part 05 carries it. The p. 2303, p. 2304, p. 2307, p. 2308 and p. 2309 markers fall inside sentences and stand next to the words where the page turns.
- **Quote marks.** Checked against the images. The panels have ‘…’ in vv. 69, 75 and 77, and only an opening ‘ in v. 74. There are none in vv. 70–73, 76, 78 and 79, although the text layer has a ’ at the end of v. 70. In the commentary the only quote marks are ‘ഞങ്ങൾ അക്രമികൾക്ക് അപ്രകാരമാണ് പ്രതിഫലം നൽകുക’ (p. 2304). The English matches. The unclosed v. 74 mark is mirrored, with no TN (point 1).
- **Joined panels.** The v. 76 panel has two paragraphs (p. 2304–2305), and so do vv. 77 and 78. The `ml` and `en` join them with a space.
- **Quran Arabic (byte-exact check).** A script checked every bold segment and every `words.json` `ar` with plain `seg in text`, with no normalisation.
  - 7 bold Quran segments: 12:70 سِّقَايَةَ (the data word without ٱل, as printed); 12:72 صُوَاعَ; 12:70 إِنَّكُمۡ لَسَٰرِقُونَ; 12:76 مَا كَانَ لِيَأۡخُذَ أَخَاهُ; 12:76 كَذَٰلِكَ كِدۡنَا لِيُوسُفَۖ مَا كَانَ لِيَأۡخُذَ أَخَاهُ; 12:77 إِن يَسۡرِقۡ فَقَدۡ سَرَقَ; 12:78 ٱلۡعَزِيزُ. All 7 occur byte for byte. The printed vowel differences (no shadda after the dropped ٱل, العَزِيز without the small marks) are vowels only, so the data form is used with no TN (point 2). The alternative reading صَاع is not the data text and stays plain.
  - 12:76 keeps the data file's pause mark ۖ inside the bold segment, because dropping it would break the plain-substring check. Yusuf part 04 (12:53), Al-Ma'idah 01 and Al-An'am 07 did the same (point 3).
  - All 119 `ar` are byte-exact in their verses and in order. Joined per verse, they give vv. 69–79 in full, apart from the pause marks and the ۞ before v. 77.
  - A script found no Malayalam letters inside any Arabic.
  - Formulas: **الله اعلم** (p. 2301, p. 2304) and **آمين** (p. 2309) stay bold, with no translation and no DOUBT, as settled-practice.md says for Arabic closing formulas (earlier parts also print **آمين** in bold).
- **Site text (aid only).** I used `/mnt/project-files/site-text/012/012_069-093.txt` only as an aid and followed the PDF.
- **Honorifics.** ﷺ 0. (r) 3: Ibn Kathir (p. 2300), Razi (p. 2302), Imam Raghib (p. 2307). (a) 22, per page: 2302 3, 2304 2, 2306 3, 2307 6, 2308 4, 2309 2, 2310 2. The English matches.

## Translator's points, decided

1. Quote marks: as printed (see above). Accepted.
2. سِّقَايَةَ bold as the data word without ٱل; صُوَاعَ in data form; صَاع plain. Accepted.
3. 12:76 keeps ۖ. Accepted.
4. Renderings:
   - (സത്യം) oath: changed to the settled form. Al-An'am 02 v. 23 and Yunus 03 v. 53 render "… തന്നെയാണ (സത്യം)!" as "By … indeed (I swear)!". At-Tawbah's "By Allah Himself!" is for the other printed form, … തന്നെ സത്യം. So v. 73 "അല്ലാഹു തന്നെയാണ(സത്യം)!" is now "By Allah indeed (I swear)!", and the table's "അല്ലാഹുവിനെത്തന്നെയാണ (സത്യം)" is now "by Allah indeed (I swear)" (corrections 1–2).
   - ഇനാം: "bounty" → "prize", as in Ali 'Imran 19 (correction 7).
   - Kept: സമ്മാനം "reward" for the prize the herald offered (v. 72, p. 2302) and "gift" where it is a present (pp. 2307–2309); തന്ത്രം "stratagem"; ഗൂഢതന്ത്രം "secret stratagem"; സൂത്രം "device" (part 05); ഉപായം "ruse"; കൗശലം "cunning"; ചിറ്റമ്മനയം "stepmotherly treatment"; ധർമസങ്കടം "dilemma"; the proverb വെളുക്കാൻ തേച്ചത് പാണ്ടായി, rendered literally; "idangazhi", "nazhi"; യെഹൂദ "Yehuda"; "(Gen: ch: 44, at 14-17)", as Yusuf 01 "(Gen: 37, at 12-25)" and Al-Baqarah's "(Exodus ch: 21, at 23-25)".
   - "a Nabi" → "a Prophet" (correction 11). Settled practice is "Prophet" for നബി, and earlier parts render ഒരു നബി as "a Prophet" (for example Al-Anfal v. 67 "any Prophet").
5. Supplied subjects (He = Allah on p. 2309; "he" for the herald on p. 2302): accepted. All the verbs are active.
6. p. 2307 opening sentence. The Malayalam lists four things before "- ഇതെല്ലാം": തോന്നിപ്പിച്ചത്, …അവസരം ലഭിച്ചു, …പറഞ്ഞത്, …സാധിച്ചത്. Three are verbal nouns. The second is a finite verb (ലഭിച്ചു) standing in the comma list. The English renders all four as noun phrases ("Making him think of …, the chance being got …, the brothers' saying …, being able …"), and then gives the author's own order: "that all this was … Allah has made clear." The meaning is unchanged and nothing is added or left out. Accepted. The finite ലഭിച്ചു is noted here for the reviewer.
7. Bracket renderings in the verses: checked one by one against the panels. Accepted.
8. `ml` exactness: every panel and table `ml` read against the images. A 600 dpi crop shows the separated virama in യൂസുഫിന്‌വേണ്ടി (p. 2305 table), so the ZWNJ stays. പുറത്ത്‌കൊണ്ടുവന്നു keeps its visible virama too. Print forms kept: എന്നാലെന്തക്കാണ് (v. 74 table), ഏറ്റുന്നത് (v. 72 table), the space in പിടി(ച്ചു വെ)ക്കുന്നതിനെക്കുറിച്ച് (v. 79) and in (എടുക്കുന്ന) തിനെക്കുറിച്ചു (v. 79 table), സഹോദരൻമാർ (vv. 69, 77) beside സഹോദരന്മാർ (v. 78).
9. Slips rendered by sense with no TN: പഞ്ഞു = പറഞ്ഞു (p. 2306), ഉപയേഗിച്ച = ഉപയോഗിച്ച (p. 2302). Accepted.
10. Mirrored dashes: checked against every image. One dash was not printed and is removed (correction 8). The rest match.
11. Table pairings (vv. 70, 72, 76, 78, 79): each Arabic entry was matched to its gloss by meaning and by its position on the image. Some rows of the vv. 78–79 table are shuffled by the bidirectional typesetting. All pairings are right.
12. Abridged quotations (the …. after مَا كَانَ لِيَأۡخُذَ أَخَاهُ, لِيُوسُفَۖ … أَخَاهُ and إِن يَسۡرِقۡ فَقَدۡ سَرَقَ): the printed words are exactly the verse's words, and the dots are the author's. No TN.

## Corrections (before → after)

1. v. 73 `en`: "By Allah Himself (on oath)!" → "By Allah indeed (I swear)!" (settled oath form).
2. `words.json` v. 73 تَٱللَّهِ: "by Allah Himself (on oath)" → "by Allah indeed (I swear)".
3. v. 75 `en`: "in whose travel-baggage it is found" → "… it was found". The verb കാണപ്പെട്ടുവോ is past.
4. v. 76 `en`: "And above every one who has knowledge" → "Above every one …". No connective is printed.
5. v. 77 `en`: "And Allah is the one who knows well" → "Allah is the one …". No connective is printed.
6. p. 2302: "whoever gives back the missing vessel" → "whoever gives the missing vessel" (ആര് തരുന്നുവോ; "back" is not printed).
7. p. 2302: "a bounty will be given" → "a prize will be given" (ഇനാം, as in Ali 'Imran 19).
8. p. 2302: "And then- as is said in the 76th verse- it is only" → "And then as is said in the 76th verse- it is only". The print has only one dash, after പോലെ.
9. p. 2306: "your state is very bad indeed. Allah knows" → "… very bad indeed Allah knows". The print has no stop after മോശംതന്നെ, and the missing stop is mirrored.
10. p. 2307: "It is this that Allah called, We used a secret stratagem for Yusuf." → "It is this that Allah said, …" (പറഞ്ഞത്).
11. p. 2307: "none of this is possible from a Nabi." → "… from a Prophet."
12. p. 2309: "from the sack of the brother (of Binyamin)" → "from the brother's (Binyamin's) sack". The bracket (ബിൻയാമീന്റെ) names the brother himself. "(of Binyamin)" read as Binyamin's brother.
13. p. 2310: "Yehuda and the brothers came to Yusuf's house." → "… went to Yusuf's house." (ചെന്നു).

Both DOUBTs were also reworded (see below).

## Open DOUBTs and TNs

- 2 DOUBTs, 0 TNs.
- p. 2307 footnote (Arabic only, no Malayalam). It is transcribed exactly as printed (400 dpi crop). The DOUBT gives its likely meaning, as settled practice asks. I reworded it so that it claims nothing I did not verify. هـ is left untranslated ("it may mark the end of the quotation"), and المفردات is said only to name the source of the Imam Raghib (r) quotation in the paragraph above.
- p. 2307 കള്ളി പറയുക (also p. 2308), rendered "tell the secret". The DOUBT now only gives the other possible reading ("tell of the trick") and asks for confirmation. The earlier wording stated a dictionary sense that I could not check.

## New terms

ഇനാം "prize" (as Ali 'Imran 19); ഉപായം "ruse"; കൗശലം "cunning"; ഗൂഢതന്ത്രം "secret stratagem"; ചിറ്റമ്മനയം "stepmotherly treatment"; ധർമസങ്കടം "dilemma"; പാനപാത്രം "drinking-cup"; അളവുപാത്രം "measuring vessel"; ഇടങ്ങഴി / നാഴി "idangazhi" / "nazhi" (traditional Kerala measures, left untranslated).

## Points for the reviewer

- ഉപായം is "ruse" here, so that it stays apart from സൂത്രം "device" (Yusuf 05) and തന്ത്രം "stratagem". Ali 'Imran 19 used സൂത്രം "ruse" and Al-Baqarah 11 used ഉപായം "stratagem". You may want one rendering for each word across the book.
- ചിറ്റമ്മനയം "stepmotherly treatment": നയം is "policies" elsewhere on p. 2307. "stepmotherly policy" would be more literal.
- The proverb "what was rubbed on to whiten has turned out as leucoderma" (വെളുക്കാൻ തേച്ചത് പാണ്ടായി) is rendered literally.
- The p. 2307 list sentence (point 6).

## Script checks

- 11 of 11 verse `ml` and 119 of 119 table `ml` read against the images.
- All 119 `ar` are byte-exact, in order, and join to vv. 69–79. 7 of 7 bold Quran segments are byte-exact. No Malayalam letters inside any Arabic.
- Honorifics: ﷺ 0, (r) 3, (a) 22.
- `npm run check`: passes (exit 0).
