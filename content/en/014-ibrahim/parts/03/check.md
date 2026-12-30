# Check: Ibrahim part 03 (verses 22–34)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, and the Ibrahim part 01–02 and Ar-Ra'd checks for their decisions.

## What was compared

- **Source.** `/mnt/project-files/14. Ibrahim.pdf`, PDF pp. 30–41 = book pp. 2411–2422. I rendered every page myself at 150 dpi (gray) and compared every sentence of `commentary.md` with the images, in order. I compared every `verses.json` `ml` with its panel, every `words.json` `ml` with its table, and every `en` with its Malayalam. I used 300 dpi crops for the v. 29 and v. 30 quote marks, the 21:23 line (p. 2417), the last line of p. 2417, the kalima (p. 2415) and the Shafi'i sentence (p. 2422). The text layer (ml2uni) was used for spelling only. There are no footnotes on these pages.
- **Scope (translator's point 1).** The part starts with "വിഭാഗം - 4" and the v. 22 panel on p. 2411, below part 02's "… അവയിൽനിന്ന് മനസ്സിലാക്കാം.". It ends on p. 2422 with "… ഉൾപ്പെടുത്തി അനുഗ്രഹിക്കട്ടെ. ആമീൻ.". The text layer of PDF p. 42 begins with "വിഭാഗം - 6". The groups are [22], [23], [24–26], [27], then "വിഭാഗം - 5" (p. 2418), [28–30], [31], [32–34]. Confirmed.
- **Page markers.** [p. 2412]–[p. 2422], one per page, none repeated from part 02 (p. 2411). Where a sentence runs across a page, the marker is inside it: ഐതിഹ്യങ്ങൾ | മാത്രമാണ് (2413), ഉണങ്ങി | കാരക്കയാകുന്നതുവരെ (2416), ധരിക്കാറുള്ളത് | പോലെ (2418), ഖുർആന്റെ | പതിവാകുന്നു (2420), മറ്റു | വചനങ്ങളോ (2422). The others are at the start of the page's prose. Confirmed.
- **Quran Arabic (byte-exact check).** I ran a script with plain `seg in verse` and no normalisation. All 17 bold Quran segments occur byte for byte: 14:22 (end, and ٱلشَّيۡطَٰنُ), 14:24 كَلِمَةٗ طَيِّبَةٗ and شَجَرَةٖ طَيِّبَةٍ, 14:26 كَلِمَةٍ خَبِيثَةٖ and شَجَرَةٍ خَبِيثَةٍ ×2, 21:23, 18:49, 40:31, 14:27 ×2, 31:20, 14:34 ×3, 34:13. All 157 `ar` are byte-exact in 14:22–34 and in order. Each verse's table, joined, equals the verse once the pause marks are dropped. None needed re-copying. No Malayalam letters inside any Arabic. The other bold Arabic is الله اعلم ×3 and the kalima لاَ الَه الا الله (bold as printed, the settled practice for the kalima).
- **Non-Quran Arabic, plain:** شَجرة (p. 2416, one word), (براء بن عازب - رض), "- الى قوله", and the Shafi'i sentence (p. 2422). The print sets the Shafi'i sentence in bold type, but it is not Quran, so it stays plain, as the hadith dua in part 02. The mark over لله (translator's point 12) is the font's usual ligature for the name Allah, with a shadda and a small alif. It is not a different word, so plain لله is right.
- **Honorifics.** ﷺ 7 (p. 2416 ×3, p. 2417 ×3, p. 2418 ×1); (r) 6 (Ibn 'Umar; Abu Bakr and 'Umar, one (r); Ibn Jarir; Anas ibn Malik; Bilal and Suhaib, one (r); Imam Shafi'i); (a) 0; "the noble Rasul ﷺ" 1 (റസൂൽ തിരുമേനിﷺ). رض inside the Arabic name stays Arabic, with no (r) added.
- **Site text** (`/mnt/project-files/site-text/014/014_022-034.txt`) was not needed. The print is followed.

## Translator's points, decided

1. **Scope:** confirmed (above).
2. **Mirrored unclosed quotes and brackets:** the v. 22 panel's opening ‘ is never closed. So are the v. 24 "നല്ല (വിശിഷ്ടമായ ഒരു വാക്കിനെ" bracket, the hadith quote ‘അത് ഈത്തപ്പനയാണ്. (p. 2416), and the 31:20 "(സാരം:" bracket, which is closed only by "(31:20)". All are on the images. Mirrored, with no TN. Accepted.
3. **Turned closers:** at 300 dpi the closers in v. 29 (‘ജഹന്നമി‘ൽ) and v. 30 (…ലേക്കായിരിക്കും.‘) are drawn ‘. The `ml` now keeps ‘ as printed and the `en` uses ’, as in Ibrahim 02 and Ar-Ra'd 03 (correction 1). The v. 23 ‘സലാം’ closer is a normal ’. The turned ‘വൃക്ഷ‘ (p. 2416) is in the commentary and is rendered with ’.
4. **Slips by sense, no TN:** എനിക്കുണ്ടയിരുന്നതുമില്ല (v. 22 table), ഉൾപ്പെടുത്താവുന്നതാകന്നു (p. 2415) and ഉദ്ദേശിക്കന്നത് (p. 2417) are all on the images. Each is kept in `ml` and rendered by sense. None changes the meaning. Accepted.
5. **p. 2418 സത്യവിശ്വാസികൾ … ചോദ്യം ചെയ്യുമ്പോഴത്തെ:** the verb is printed active, with the true believers as its grammatical subject. The context (the angels' questioning in the grave, p. 2417) shows that the believers are the ones questioned. So it is a dropped -പ്പെടു-, a slip that does not reverse the meaning. The noun phrase "at the time of questioning of the true believers in the grave" keeps both readings open. Kept, with no DOUBT. The clause order of the sentence is restored (correction 5).
6. **p. 2417/2418 page split:** at 300 dpi the last line of p. 2417 ends "ധരിക്കാറുള്ളത്" with no hyphen. p. 2418 begins "പോലെ,". The marker is placed after "as some are accustomed to suppose". Accepted.
7. **Prefix-dropped slices:** شَجَرَةٖ طَيِّبَةٍ and شَجَرَةٍ خَبِيثَةٍ leave out the verse's كَ, because the print has (شَجَرَة طيبة) and (شَجَرَة خبيثة) without it. This follows the أَيَّىٰمِ ٱللَّهِ precedent in part 02. The print's unvowelled طيبة and خبيثة take the data-file form, with no TN. Accepted.
8. **Spelling differences, no TN:** the print has نِعْمَةَ (with ة) where the data file has نِعۡمَتَ (with the Uthmani ت). It also has the full alif in ٱلظَّالِمِينَ, the hamza seat in يُسْأَلُ, and ى for ي in وفى and عبادى. In each case the same word is written in a different spelling, and the wording is the same, so the data-file form is used with no TN (settled practice: hand-typed Quran words equal to the verse). Accepted.
9. **18:49 stop:** the print has "أَحَدًا.(" with a stop right after the Arabic and no space. Mirrored as "**…أَحَدٗا**.(Your Rabb …)". Accepted.
10. **Unquoted references:** 13:23, 24; 25:75; 36:58 (p. 2414) and 2:274; 13:22; 35:29 (p. 2420) are references only, with no quotation, so no claim is made about them. 21:23, 18:49 and 40:31 are quoted without references, as printed. I did not add any reference. Accepted.
11. **Renderings:**
    - സമാധാനശാന്തി "peace and tranquillity" is kept. It is the established rendering in Ar-Ra'd 03's table "salam (peace and tranquillity)" and in Al-An'am 05's panel. A form like "peace-tranquillity" would break with those.
    - ആട്ടങ്ങ (കാട്ടുവെള്ളരി) "colocynth (wild cucumber)" is new and accepted.
    - പിശാച് "Satan" is kept, as in every earlier table.
    - ദുർമാർഗം: "the wrong path" is kept where it stands against നേർമാർഗം "the right path" (p. 2412), and "wrong paths" for ദുർമാർഗങ്ങൾ. ദുർമാർഗികൾ is now "misguided", as Al-A'raf's "the misguided" (correction 2).
    - തോന്നിയവാസം "licentiousness" is kept, as Ar-Ra'd 04 and Hud 07.
    - ‘Qada'qadr’ is kept for ‘ക്വദ്വാക്വദ്ർ’, which is printed without a hyphen here. Ar-Ra'd 01 uses the same form. Ar-Ra'd 04's ‘Qada'-Qadr’ renders a printed hyphen (ക്വദ്വാ-ക്വദ്റ്).
    - വിധേയമാക്കുക "make subservient" is kept, as in An-Nisa' 27 (45:13). The table's കീഴ്പ്പെടുത്തുക (വിധേയമാക്കുക) is "made subject (made subservient)".
    - ഉപജീവനം "livelihood" is kept, as in earlier tables.
    - ഭവനം and താവളം are both "abode", as in earlier parts (Ar-Ra'd 03/04 ഭവനം; Hud 01 താവളം). Here ഭവനം is in v. 28 and താവളം in v. 29. They render different Arabic words (دَارَ and ٱلۡقَرَارُ), but both renderings are established. See Points for the reviewer.
12. **Shafi'i sentence لله:** decided above (plain لله).
13. **Run-ons:** "**الله اعلم** either way …" (p. 2413), "‘good word’ all words …" (p. 2415, no comma) and "**الله اعلم**(The conditions …" (p. 2418) are on the images. Mirrored. Accepted.
14. **Hyphen:** "മുഖേന-ഞാനും" (p. 2412) is printed with the hyphen and no spaces, and is mirrored as "people-I". Accepted.
15. **Clause order in long sentences:** I read pp. 2412, 2415, 2417 and 2421 against the Malayalam. Clauses were moved back to the author's order on pp. 2417, 2418, 2420, 2421 and 2422 (corrections 4–9). The p. 2412 and p. 2415 sentences already follow the author's order.

## Corrections (before → after)

1. vv. 29, 30 `ml`: closing ’ → ‘ (‘ജഹന്നമി‘ൽ; …ലേക്കായിരിക്കും.‘), as drawn on the image.
2. p. 2412: "to those who, yielding to his evil counsels, became ones on the wrong path." → "… became misguided." (ദുർമാർഗികൾ, as Al-A'raf "the misguided").
3. p. 2413: "But, that here what is meant by ‘Satan’ is not that we can say outright." → "… is not that, we can say outright." I added the comma because without it the sentence reads as "we cannot say it", the reverse of …അതല്ലെന്ന് നമുക്ക് തീർത്തും പറയാവുന്നതാണ്.
4. p. 2417: "So too at the time of questioning that takes place in the graves in the interval up to the resurrection after the life of this world ends." → "After the life of this world ends, at the time of questioning that takes place in the graves in the interval up to the resurrection too, it is just so." (author's order; …ചോദ്യവേളയിലും അങ്ങിനെതന്നെ).
5. p. 2417–18: "… *[p. 2418]* the purport of those hadiths is not that this verse is intending only the state …" → "… *[p. 2418]*, that this verse is intending only the state … in the grave is not the purport of those hadiths." (author's order).
6. p. 2420: "The day of Qiyamah is a day on which safety is not got other than by way of good deeds, by giving any recompense or ransom value, or by the influence …" → "A day on which, other than by way of good deeds, safety is not got by giving any recompense or ransom value, or else by the influence of affections and interests is the day of Qiyamah." (author's order; അല്ലെങ്കിൽ "or else"). The old wording could be read as listing ways by which safety is got.
7. p. 2421: "The meaning is not that man can change and reverse …" → "That man can change and reverse … at his will is not the meaning." (author's order).
8. p. 2421: "discovering some discoveries by which some knowledge and benefits that were not there before are obtained through them," → "discovering some discoveries such that through them some knowledge and benefits that were not there before are obtained," (one "through them", as അവ മൂലം … സിദ്ധിക്കുമാറുള്ള).
9. p. 2422: "Then, if man conducts observations and experiments not there before, in the upper sky, or in the earth, …" → "Then, if in the upper sky, or in the earth, man conducts observations and experiments not there before, …" (author's order). Also "Other than that, the intent is not that He gave all that human beings asked with the mouth." → "Other than that, that He gave all that human beings asked with the mouth is not the intent." (author's order).

## Open DOUBTs and TNs

- DOUBT, v. 34 `en`: (എന്ന്വേണ്ടാ) is rendered "(Not only that)". The DOUBT gives "in short" as the other option. I kept it. The idiom can carry either sense here, and I cannot settle it from the page.
- TN, p. 2417: I verified it on the data file and the image. The print has وَمَا اللهُ يُرِيدُ ظُلْمًا لِلْعِبَادِ, the end of 40:31. Its Malayalam ലോകരെ ("the people of the world") matches the end of 3:108, وَمَا ٱللَّهُ يُرِيدُ ظُلۡمٗا لِّلۡعَٰلَمِينَ. These are the only two verses in the data file with يُرِيدُ ظُلۡمٗا. The TN is kept as written.

## New terms

- ആട്ടങ്ങ "colocynth"; കാട്ടുവെള്ളരി "wild cucumber"; ധിക്കാരജീവിതം "life of defiance"; സൈരവിഹാരം "free roaming"; മോചനമൂല്യം "ransom value"; ഉപരിയാകാശം "the upper sky"; കൈകാര്യ നിയന്ത്രണം "the control of management".

## Points for the reviewer

- ഭവനം (v. 28, دَارَ) and താവളം (v. 29, ٱلۡقَرَارُ) are both "abode", following the earlier parts. If you want them kept apart (e.g. താവളം "resting-place"), it should be decided for all surahs.
- p. 2418: the print's active ചോദ്യം ചെയ്യുമ്പോഴത്തെ (with the true believers as subject) is read as the believers being questioned. I did not add a TN.
- Restoring the author's order leaves some English sentences verb-final (pp. 2417, 2420, 2421, 2422). This is the same style as the earlier parts.
- p. 2413: one comma that is not printed was added, to avoid a reading that reverses the meaning (correction 3).

## Script checks

- 13 of 13 verse `ml` and 157 of 157 table `ml` compared with the images.
- 17 bold Quran segments and all 157 `ar` byte-exact, tables join; no Malayalam letters inside Arabic.
- Honorifics: ﷺ 7, (r) 6, (a) 0, "the noble Rasul ﷺ" 1.
- `npm run check`: see the usage log row.
