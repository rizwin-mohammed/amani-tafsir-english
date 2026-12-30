# Check: Yusuf part 07 (verses 80–93; Section 10)

An independent checker session checked this part on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md. I took settled decisions from the Yusuf part 01–06 checks and the earlier parts named below.

## What was compared

- **Source.** `/mnt/project-files/12. Yusuf.pdf`, PDF pp. 73–82 = book pp. 2311–2320. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I read every `verses.json` `ml` against its panel and every `words.json` `ml` against its table, and checked every `en` against its Malayalam. I made 400 dpi crops of the p. 2316 hadith line and the 15:56 quote marks.
- **Scope.** The part starts at "വിഭാഗം - 10" on p. 2311, after the ٱلۡعَزِيزُ paragraph that ends part 06. It ends on p. 2320 with "… കൽപിക്കുകയും ചെയ്തു.". The Section 11 heading begins p. 2321. The groups are [80–82], [83–84], [85–86], [87], [88], [89–90], [91–92] and [93]. Each group runs from its panel through its table to its commentary, and the `*[Verse…]*` lines follow that layout. The p. 2315 commentary ends with "അങ്ങനെ, അദ്ദേഹം മക്കളോട് പറഞ്ഞു:", and the v. 87 panel follows on p. 2316.
- **Page markers.** *[p. 2312]*–*[p. 2320]*, one per page. None for p. 2311, because part 06 carries it. The p. 2313, p. 2315 and p. 2317 markers fall inside sentences, beside the words where the page turns (യാത്രാ|സംഘത്തിൽ, വ്യസനപ്പെട്ടവർ തന്നെ|യാകുന്നു, യൂസു|ഫിനെയും).
- **Quote marks.** Checked against the images. The verse panels have none, although the text layer has some (vv. 80, 81, 82, 84, 86, 87, 89, 90, 91, 92). In the commentary the print has only these: the closing ’ after the p. 2314–15 hadith ("…യാകുന്നു.’ (ബു; മു)", with no opening mark on p. 2314), and ‘…?!’ around 15:56 on p. 2316 (400 dpi). There are no quote marks around "ഇനി ഭംഗിയായി ക്ഷമിക്കുക!" or the other p. 2314 quotations, although the text layer shows some. The English matches. The unopened hadith quote is mirrored with no TN, as settled.
- **Quran Arabic (byte-exact check).** A script checked with plain `seg in text` and no normalisation. There are no bold Quran segments: 15:56 is quoted in Malayalam only. All 169 `ar` are byte-exact in their verses and in order. Joined per verse, they give vv. 80–93 in full, apart from the dropped pause marks. A script found no Malayalam letters inside any Arabic and no Arabic in any `ml`.
- **Other Arabic.** The formula **والله اعلم** (p. 2318) stays bold, with no translation and no DOUBT. The hadith انا عند ظن عبدى بى (p. 2316) is bold in the print but stays plain, because non-Quran Arabic is plain (Yunus and Hud checks). I compared it with a 400 dpi crop: عبدى and بى are both printed with dotless ى.
- **Site text (aid only).** I used `/mnt/project-files/site-text/012/012_069-093.txt` only as an aid and followed the PDF.
- **Honorifics.** ﷺ 2 (p. 2314, p. 2316). (r) 1: Bukhari and Muslim (p. 2316). (a) 19, per page: 2313 1, 2314 2, 2315 2, 2316 2, 2317 2, 2318 1, 2319 5, 2320 4. Bare തിരുമേനി 1 (p. 2314) is "the noble Prophet" with no ﷺ, as in Yunus. "യഅ്ക്വൂബ് നബിയുടെ ചരിത്രം" (p. 2316) has no (അ) in the print, so it has no (a). The English matches.

## Translator's points, decided

1. **Word tables.** The tables run right to left, and their glosses wrap onto the next line. I matched each entry by meaning and by its place on the image. All pairings are right, including نَجِيّٗا "സ്വകാര്യം പറയുന്നവരായി" (the gloss wraps after സ്വകാര്യം), وَإِنَّا "നിശ്ചയമായും ഞങ്ങൾ", سَوَّلَتۡ لَكُمۡ (printed as one entry) "നിങ്ങൾക്ക് ഭംഗിയാക്കി തന്നു", تَفۡتَؤُاْ "നിങ്ങൾ ആയിക്കൊണ്ടിരിക്കും" and مَا لَا تَعۡلَمُونَ "നിങ്ങൾ(ക്കു) അറിയാത്തത്.". The (ക്കു) begins the next line, and it is joined with no space.
2. **Slips.**
   - v. 80 table: أَنَّ أَبَاكُمۡ is glossed "ഞങ്ങളുടെ പിതാവ് എന്ന്" ("our father"). This changes the meaning, because the Arabic and the panel have "your father". The English had silently changed it to "your". It now renders the print, "that our father", with a TN (correction 3), as An-Nisa' and other parts did for table glosses that differ from the panel.
   - Letter slips rendered by sense, with no TN, and kept as printed in `ml`: പാതാവേ (v. 81 table), ആദൃശ്യകാര്യത്തെ (v. 81 table), ആദ്ദേഹം (v. 89 panel). In the commentary: ചെയ്തിളൊക്കെ (p. 2313), ആക്ഷപത്തിന്റെ (p. 2320), എനി = ഇനി (p. 2312).
3. **Quote marks.** As printed (see above). Accepted.
4. **Image over text layer.** v. 91 (ശ്രേഷ്ഠനാക്കി) (the text layer has ശ്രഷ്ഠ), the quote marks, and the separated virama after എന്ന in the v. 84 panel (not a quote mark). Accepted.
5. **Supplied subjects and structure.**
   - p. 2314: "He has stated so in the 18th verse, has He not." supplied an unprinted "He" and split the author's single sentence. The Malayalam is one sentence: "…അവർ പറഞ്ഞപ്പോൾ യഅക്വൂബ് നബി (അ) അവരോട്: … ക്ഷമിക്കുക! എന്ന് പറഞ്ഞതായി 18-ാം വചനത്തിൽ പ്രസ്താവിച്ചുവല്ലോ." No subject is printed for പ്രസ്താവിച്ചു, so it is now one sentence with a passive: "When, earlier, … they said that the wolf had seized him, it was stated in the 18th verse, was it not, that the Prophet Ya'qub (a) said to them: … beautiful way!" (correction 9).
   - p. 2313 അല്ലാതെന്തു ചെയ്യും?: see correction 8.
   - p. 2320 "We saw in the 84th verse, did we not" (കണ്ടുവല്ലോ) and "He also commanded" (കൽപിക്കുകയും ചെയ്തു; Yusuf, the subject of the sentence before). Accepted.
6. **Additions or softening.**
   - p. 2312 "ended up detaining": "ended up" is not printed. പിടിച്ചുവെച്ചു കളഞ്ഞു is now "detained" (correction 7). The auxiliary കളഞ്ഞു has no English equivalent.
   - p. 2317 "They reminded that" is not English without an object (ഉണർത്തി). It is now "They pointed out that" (correction 10).
   - p. 2313, p. 2319 and p. 2320: compared sentence by sentence. Nothing is added or left out.
7. **Repeated wahy sentence (p. 2315).** "വഹ്യ് മൂലം മറ്റുള്ളവർക്ക് ലഭിക്കാത്ത പല വിവരങ്ങളും അദ്ദേഹത്തിന് വഹ്യ് മൂലം ലഭിക്കുന്നു." The print has വഹ്യ് മൂലം twice, and the English keeps both. Accepted.
8. **Renderings.**
   - Kept: സുപ്രതീക്ഷ and സൽപ്രതീക്ഷ "good hope" (സുപ്രതീക്ഷ as in earlier checks); ശുഭപ്രതീക്ഷ "optimism"; വ്യസനം "sorrow"; സങ്കടം "grief" and സങ്കടപ്പെടുക "grieve"; വിഷാദം "dejection"; ദുഃഖം "sadness"; ധർമം "charity" (the earlier term tables have ദാനധർമം / ധർമം "almsgiving / charity"); ചരക്ക് "merchandise"; ദ്രവ്യങ്ങൾ "items of property"; സൗജന്യം "free allowance"; ആശ്വാസം "relief" (തുറവി "opening"); "Rubin" (Yusuf 01 "Ruben (Rubin)"); പ്രവാചകവര്യൻ "eminent prophet" (as earlier term tables); സാരം "Gist:"; (ബു; മു) "(Bu; Mu)"; അഥവാ "Or" (as settled).
   - Changed: വേവലാതി "anxiety" → "agitation", as in the Al-Baqarah 24 term table (correction 4). In the v. 86 table, സങ്കടപ്പെടുക "(lament)" → "(grieve)", because "lament" renders വിലപിക്കുക on p. 2314 (correction 6).
   - Changed: the (സത്യം) oath. Parts 05–06 settled "By Allah indeed (I swear)!", and the "By Allah Himself (on oath)" forms are corrected (corrections 1–2, 5).
9. **"(See Genesis: 44, 45)"** for "(ഉൽപ്പത്തി: 44, 45 നോക്കുക)". "See" moves to the front for English, and "Genesis" stays in full because the book prints ഉൽപ്പത്തി in full (Yusuf 01). Accepted.
10. **Section and group layout:** as above. Accepted.

DOUBTs: the p. 2313 DOUBT is removed (correction 8). The p. 2317 ഇവിടുത്തെവകയായി DOUBT is kept.

## Corrections (before → after)

1. v. 85 `en`: "By Allah Himself (on oath)!" → "By Allah indeed (I swear)!" (settled oath form, part 06).
2. v. 91 `en`: the same.
3. `words.json` v. 80 أَنَّ أَبَاكُمۡ: "that your father" → "that our father *[TN: the table prints ഞങ്ങളുടെ പിതാവ് ("our father"); the Arabic and the verse panel (നിങ്ങളുടെ പിതാവ്) have "your father".]*".
4. വേവലാതി: v. 86 `en` "my anxiety" → "my agitation"; `words.json` بَثِّي "my anxiety" → "my agitation"; p. 2314 "going on being anxious" → "going on being agitated".
5. `words.json` v. 85 تَٱللَّهِ: "by Allah Himself (on oath)" → "by Allah indeed (I swear)". `words.json` v. 91 تَٱللَّهِ (printed without (സത്യം)): "by Allah Himself" → "by Allah indeed".
6. `words.json` v. 86 إِنَّمَآ أَشۡكُواْ: "I only complain (lament)" → "I only complain (grieve)".
7. p. 2312: "the Aziz and his people ended up detaining Binyamin there" → "… detained Binyamin there".
8. p. 2313: "What else would they do? *[DOUBT: …]*" → "What else is there to do?". No subject is printed. The old wording supplied "they" and needed a DOUBT about whose words these are. The new wording supplies no subject and fits both readings, so the DOUBT is no longer needed.
9. p. 2314: "… the Prophet Ya'qub (a) said to them: … beautiful way! He has stated so in the 18th verse, has He not." → "… they said that the wolf had seized him, it was stated in the 18th verse, was it not, that the Prophet Ya'qub (a) said to them: … beautiful way!" This keeps the author's single sentence and adds no unprinted subject.
10. p. 2317: "They reminded that they themselves …" → "They pointed out that they themselves …".

## Open DOUBTs and TNs

- 1 DOUBT, 1 TN.
- DOUBT, p. 2317 ഇവിടുത്തെവകയായി: "on your honour's part" (ഇവിടുത്തെ as a respectful form of address to the Aziz), or literally "on the part of this place".
- TN, v. 80 table: ഞങ്ങളുടെ പിതാവ് ("our") for أَبَاكُمۡ ("your").

## New terms

ഉണർത്തുക "point out" here (p. 2317; see the reviewer points); സൗജന്യം "free allowance"; ദ്രവ്യങ്ങൾ "items of property"; ചരക്ക് "merchandise"; വിഷാദം "dejection"; സൽപ്രതീക്ഷ "good hope" (like സുപ്രതീക്ഷ).

## Points for the reviewer

- ഉണർത്തുക is "alert" in earlier term tables. "They alerted that …" is not English without an object, and "alerted him" would add a word. So it is "pointed out" here, which is also the rendering of ചൂണ്ടിക്കാട്ടുക (p. 2316).
- സുപ്രതീക്ഷ and സൽപ്രതീക്ഷ are both "good hope", and ശുഭപ്രതീക്ഷ is "optimism". You may want one rendering for all three.
- വേവലാതി is now "agitation", as in Al-Baqarah 24. "Anxiety" would also fit بَثِّي.
- p. 2314: the passive "it was stated in the 18th verse" (no subject printed). The implied subject may be Allah ("Allah stated …").

## Script checks

- 14 of 14 verse `ml` and 169 of 169 table `ml` read against the images.
- All 169 `ar` are byte-exact, in order, and join to vv. 80–93. 0 bold Quran segments. No Malayalam letters inside any Arabic.
- Honorifics: ﷺ 2, (r) 1, (a) 19, bare തിരുമേനി 1.
- `npm run check`: passes (exit 0).
