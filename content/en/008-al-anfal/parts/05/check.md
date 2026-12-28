# Check: Al-Anfal part 05 (verses 59–75, Sections 8–10, end of the surah)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and site-source.md.

## What was compared

- **Source.** Al-Anfal has no PDF, so **no page images exist**. The authority is the site text of https://amanithafseer.com/080_059-075/ (the slug typo is the site's), saved as `/mnt/project-files/site-text/008/008_059-075.txt` / `.html`. The checker's copy is byte-identical with the translator's. This part covers the whole post, from GROUP 8:59 to the end of the surah. Every English sentence of `commentary.md` was compared with the site Malayalam, in order. No `ml2uni.py` text layer or page image was used. There are no page markers.
- **Boundaries.** Part 04 ended with the last sentence of the previous post, "… തന്റെ തീരുമാനത്തില്‍ നിന്നു മടങ്ങുകയുണ്ടായി. (അ; ദാ; തി; ന)." This post begins with "വിഭാഗം - 8" and GROUP 8:59. It ends with verse 75's "… അനന്തരാവകാശം ഏര്‍പ്പെടുത്തുകയും ചെയ്തു.’ والله أعلم", followed by three centred lines: the dua اللهم لك الحمد والمنة, the colophon, and (after a line break in the same paragraph) والحمد لله اولأ وآخرا. Nothing in between is missing.
- **Groups and headings.** "### Section – 8", [59], [60], [61–63], [64], "### Section – 9", [65–66], [67–69], "### Section – 10", [70–71], [72–73], [74], [75]. These are exactly the site's GROUP blocks, and its Rukoo lines "വിഭാഗം - 8 / 9 / 10" stand at GROUP 8:59, 8:65 and 8:70. The commentary is 29,262 Malayalam-script characters (counted by script), a little above the usual 20–30k. The post is the last of the surah and ends at a group boundary, so the whole post as one part is right.
- **Files.** `part.json`, `verses.json` (17 verses), `words.json` (229 entries after correction 13), `commentary.md`. Apart from the corrections below, no sentence is missing and none is added.
- **Footnotes.** Four, all present: (\*) and (\*\*) of verse 64 (both Arabic only), and (\*) and (\*\*) of vv. 70–71 (Malayalam). Each is given as "> **Note:** …" after the paragraph that carries its marker.
- **Malayalam.** A script (`ck-008-p05/scripts/cmp.py` in the scratch folder) compared every `verses.json` `ml` with the site's TR text, and every `words.json` `ml` with the site's WBW string split at the Arabic runs. After chillu normalisation and collapsed spaces, all 17 verses match. Before correction 13, all table entries matched except v. 67, where the table had 15 entries against the site's 16 pairs. After it, all 229 match and the count per verse equals the site's pairs. The site splits the TR of v. 60 into two lines; `verses.json` joins them with a space, as parts 02–04 did. The site's slips stay in `ml` as printed (for example v. 69 verse and table വിഷിഷ്ടമായും / വിഷിഷ്ടമായി, v. 60 table അറിയുതല്ല, v. 61 table തുനിഞാൽ, v. 71 table സാധ്യമാകി).
- **Quran Arabic (byte-exact check).** A script (`ck-008-p05/scripts/quran.py`) checked every bold Arabic segment in `commentary.md` against `data/quran-uthmani.json` with plain `seg in text`, no normalisation. All 37 Quran segments occur byte for byte, each in the verse the author is speaking of: 8:59; 8:60 ×4; 8:63 ×2; 8:62; 8:65 ×2; 8:66 ×4; 8:67 ×6; 8:68; 8:69 ×3 (فَكُلُواْ … طَيِّبٗا, and وَٱتَّقُواْ ٱللَّهَ / إِنَّ ٱللَّهَ غَفُورٞ رَّحِيمٞ split at the ۚ, which is dropped); 8:70; 8:72 ×8; 8:73 ×2; 8:75 ×2. The v. 59 لَا يَحۡسَبَنَّ is sliced from inside وَلَا يَحۡسَبَنَّ, because the site types it without the و. Every `words.json` `ar` is a byte-exact substring of its verse, in verse order. Joined, they equal each verse apart from the dropped pause marks and the dropped ۞ of v. 61, as settled. None needed re-copying.
- **Non-Quran Arabic.** Every unbolded Arabic run outside the DOUBTs was checked by script against the site bytes. Two did not match and were re-copied from the site (corrections 1 and 2). They are the variant reading لَا تَحْسَبَنَّ, which had the shadda and fatha in the other order, and the hadith أَلآ إِنَّ الْقُوَّةَ الرَّمْىُ, which had been saved in normalised mark order. All the rest are site bytes: the two Arabic footnotes of v. 64, اثخنه المرض, اثخن في الامر, اثخن في العدو, يَغْلِبُ, يبالغ في القتل, أعمش, قثم, أقية, and the three closing lines. يَغْلِبُ is Bukhari's gloss of يُثۡخِنَ, not a Quran quotation, so it stays plain. So does the variant reading لَا تَحْسَبَنَّ, which is not the text of the verse in the data file. The formula **والله أعلم** (end of the v. 68 list and end of v. 75) is bold site bytes, with no translation and no DOUBT, as settled.
- **References.** These are as on the site, and I checked each in the data file: "(3:196, 197)" (the free roaming in the lands, a small enjoyment, then Hell); "2:261)" (the sevenfold ears of grain); "Su: Tawbah verses 120, 121" (what is spent and endured in the way of Allah is written for them); "the 62nd verse" (هُوَ ٱلَّذِيٓ أَيَّدَكَ … is in 8:62); "the past 33rd verse" (8:33, no punishment while you are among them and while they seek forgiveness); "the 69th verse"; "(14:36; 5:121)" and "(10:88; 71:26)"; "the 4th verse of Su: Muhammad" (47:4, striking the necks, then binding fast, then grace or ransom). 14:36 is Ibrahim's words "whoever follows me … ", 10:88 is Musa's prayer against Fir'awn's people, and 71:26 is Nuh's prayer. Al-Ma'idah has 120 verses in the data file. 5:118 is 'Isa's "If You punish them … and if You forgive them …", so the author's 5:121 is 5:118 (see point 10).
- **Honorifics.** Counted by script on the site text of this part (commentary only): (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ) 38; (رَضِيَ اللهُ تَعَالَى عَنْهُ) 28; (رَضِيَ اللهُ تَعَالَى عَنْهُما) 1; (رحمه الله) 8; (رحمهم الله) 2; (റ) 5; (عليه الصلاة والسلام) 4. The English has ﷺ 38, (r) 44 (28 + 1 + 8 + 2 + 5) and (a) 4. Each stands where the site has it.
- **തിരുമേനി.** Bare തിരുമേനി (ﷺ) is "the noble Prophet ﷺ"; നബി (ﷺ) തിരുമേനി "the noble Prophet ﷺ"; റസൂല്‍ (ﷺ) തിരുമേനി "the noble Rasul ﷺ"; bare നബി "the Prophet"; റസൂല്‍ (ﷺ) "the Rasul ﷺ". These are as in parts 01–04.
- **Mirrored site punctuation.** Kept with no TN, as settled for print:
  - v. 59: the quotation of 3:196–197 opens with “ and is never closed, and ends ".: (3:196, 197).".
  - v. 60: "(Arabic) so He has also promised." after the full stop; "in 2:261)" with no opening bracket.
  - The comma splices "… with each other, they have a long history …" (vv. 61–63), "… temporary gain, Allah's intention is …, it was the way …" (vv. 67–69) and "… in the complete sense, the believers who …" (v. 74).
  - The dashes "– they became" and "Shu'ab al-Iman –" (vv. 61–63); "– or, … ten times as many –." (vv. 65–66); "– that I had with me –" (vv. 70–71); "– in every matter –" (vv. 67–69).
  - "It is thus:-", "The summary of the event is thus:-", "from many great men:-" and "Allah says:-".
  - "(\*)." / "(\*\*)." and "(\*) ." with the site's space.
  - Unclosed or unopened quotes and brackets: the Bukhari hadith of vv. 65–66 closes with ’ but was never opened; Razi's quotation opens with ‘ and is never closed; in vv. 70–71 "‘No, that is what Allah gave us …" is never closed, and the Zuhri report's outer ‘ and 'Abbas's last ‘ are not closed; in vv. 72–73 "(those who have believed, … with self." has no closing bracket.
  - v. 67–69 item 1 has no stop after the Arabic. So do the list in v. 68 item 2 ("A'mash (أعمش) Ibn Jubair" with no comma), vv. 72–73 item 3 ("… with the Muslims it is about these …"), "Yes in help …" with no comma, "… bond of friendship … **Arabic** ." and "**Arabic** ." with the site's space before the stop, and the v. 73 "(… great ruin) living …" with no stop after the bracket.
- **Plain site slips rendered by sense (no DOUBT).** For each, the meaning is certain from the sentence:
  - പട്ടി (പറ്റി, "about": "… കെട്ടിനിറുത്തുന്നതിനെ പട്ടി പ്രത്യേകം എടുത്തു പറയുവാന്‍", v. 60)
  - അക്രമണവാഞ്ഛ (ആക്രമണ-); കുട്ടുപിടിക്കുകയും (കൂട്ടു-); ഏക്‌ ശരീരംഗങ്ങളെപ്പോലെ (ഏക ശരീരാംഗങ്ങളെ-); സ്നേഹിക്കളും (സ്നേഹിക്കലും) (all vv. 61–63)
  - തെറ്റാല്ലെന്നും (തെറ്റല്ലെന്നും); സഹായാവും (സഹായവും) (both v. 64)
  - ത്വത്വം (തത്വം); ജയിച്ചടക്കിയത്തിനും (-യതിനും); ഉദാഹരങ്ങള്‍ (ഉദാഹരണങ്ങള്‍) (all vv. 65–66)
  - ശിക്ഷാ (ശിക്ഷ); അവന്റെ അടിയാന്‍മാരെ സത്യവിശ്വാസികള്‍ക്കു ("to His servants, the believers"; correction 7) (both vv. 67–69)
  - രണ്ടും സഹോദരപുത്രന്‍മാര്‍ക്കും (രണ്ടു); കൊടുത്ത്. (കൊടുത്തു.) (both vv. 70–71)
  - മുസ്ലിംകളോടോപ്പം (-ഒപ്പം); ഓര്‍മ്മിപ്പിചിരിക്കുന്നു (-പ്പിച്ചിരിക്കുന്നു); നാലാമാത്തെ (നാലാമത്തെ); ഗൂഡമായും (ഗൂഢ-); അവിശാസികള്‍ (അവിശ്വാസികള്‍) (all vv. 72–73)
  - ചെയപ്പെടുകയുണ്ടായി (ചെയ്യപ്പെടുക-); സഹോദര്യബന്ധം (സാഹോദര്യ-) (both v. 75)
  
  The v. 60 word വ്യാപ/കാര്‍ത്ഥത്തിലുള്ളതാണ് is broken across a paragraph break on the site (correction 3). "അല്ലാഹു തന്നെയാണ!" (vv. 70–71) is the oath form, "By Allah!", not a slip.

## Translator's points, decided

1. **Scope, groups, footnotes.** Confirmed (see Boundaries, Groups, Footnotes).
2. **ml from the site TR/WBW.** Confirmed by script. The pair count is 229, not 228: the v. 67 table had joined two site pairs (correction 13).
3. **Byte-exact Quran.** Confirmed. ۞ is dropped from the v. 61 table, لَا يَحۡسَبَنَّ is cut from inside وَلَا يَحۡسَبَنَّ, and 8:69 is split at the ۚ. The variant reading لَا تَحْسَبَنَّ and Bukhari's gloss يَغْلِبُ stay plain, but لَا تَحْسَبَنَّ was not site bytes and is re-copied (correction 1).
4. **v. 70 "what we took from you".** The TR has the relative participle വാങ്ങിയതിനെക്കാള്‍ with no subject. The speaker is the Prophet, telling the captives what Allah says, so "we" is not certain: it could be the Muslims, or no one in particular. The author's own table glosses the phrase in the passive (മേടിക്ക (എടുക്ക - വാങ്ങ) പ്പെട്ടതിനെക്കാൾ, "than what has been taken"), and his commentary speaks of "നിങ്ങളില്‍ നിന്നു വസൂലാക്കപ്പെട്ട ധനം" (passive). The English is now "what was taken from you" (correction 12). No subject is invented.
5. **"And Allah intends the hereafter".** Kept. It renders the -ഉം of "അല്ലാഹു പരലോകവും ഉദ്ദേശിക്കുന്നു" as "and", as part 02's check decided for the same gist (8:67, point 9) and as `verses.json` 67 has it ("and Allah, for His part, intends the hereafter"). "too" would make Allah intend this world as well, which the sentence contrasts.
6. **Supplied subjects.** Each one is for an active verb with no printed subject, and each takes the subject the context gives:
   - "He" (Allah): "He specially mentions" (v. 60, for എടുത്തു പറയുവാൻ), "what He said", "He will give", "He also states" (v. 60), "He commands", "he sees" (the Prophet, who is commanded), "He has said" (v. 64), "He says" (vv. 65–66), "He commanded" ×2 (vv. 65–66), "He said", "He has stated", "He speaks", "He has reminded", "He states".
   - "we" (the author): "We do not intend" (vv. 65–66) and "We said before" (v. 75).
   - "People are wont to say" (v. 67–69, പറയാറുണ്ട്).
   - "one" in the impersonal statements: "one must confront", "one may withdraw", "if one meets the disbelievers …" (47:4).
   - "you" in the address to the believers: "you will defeat them" (vv. 65–66), "You must not reckon them" (v. 75).
   
   Passives are kept where the Malayalam is passive ("It has been reported", "has been annulled", "was discontinued", "was maintained", "have been legally given"). "let them not think" (v. 59) for കരുതേണ്ട is kept: the verse's subject is the disbelievers.
7. **Mirrored punctuation.** Confirmed (list above). The paragraph break that splits വ്യാപ/കാര്‍ത്ഥ is not mirrored (correction 3).
8. **Wording choices.**
   - "Not like brothers of one womb, but like the limbs of one body – they became." This follows the site's order and dash. Kept.
   - The comma before "He says" in vv. 65–66 (for the trailing "എന്ന്.") is kept.
   - The 47:4 sentence ("That, after saying that, …, can be seen in the 4th verse of Su: Muhammad.") keeps the site's order, with the "that"-clause as the subject. Kept.
   - Two Arabic quotations had been moved before the Malayalam they follow on the site. They are now placed as the site has them (corrections 4 and 9).
9. **Closing material.** The site prints no bold anywhere in this post. The dua, the colophon and the الحمد line are three centred lines in regular weight, so all three are plain, as Al-A'raf part 19 set its dua and colophon by their printed weight. Al-Ma'idah part 19 has a bold dua, but only because it was printed bold there. Each line keeps a DOUBT with a likely meaning, as at the end of every earlier surah. The والله أعلم before them is the settled bold formula. **Colophon DOUBT:** the translator's calendar conversion and suggested CE dates were removed, because I had not verified them (correction 11). The DOUBT now says only what the site shows: the unclear حيثما انتسفت; that no fair copy is named, compared with the Al-A'raf wording (checked in `007-al-araf/parts/19/commentary.md`); the run-together digits 77312 and 78121, whose reading is unclear; and "م في" set beside the "م نى" of earlier colophons. The الحمد line's DOUBT also notes the site's اولأ.
10. **5:121 TN.** "the book's" → "the author's" (correction 8). There is no book page here, and "this site's numbering" in the settled TN means our site's (`data/quran-uthmani.json`) numbering, so "the site's 5:121" would be ambiguous. I verified from the data file that Al-Ma'idah has 120 verses and that 5:118 is the verse meant.
11. **Renderings.** These follow parts 01–04 and settled practice: "guard against Allah" (as corrected in an earlier check), "price of release" (മോചനമൂല്യം), "ransom" (തെണ്ടം, with the standing DOUBT at its first occurrence), "righteous war" (ധര്‍മ്മയുദ്ധം, as earlier parts), "kin friends" (ബന്ധുമിത്രങ്ങൾ), "the Majestic", "Profoundly Knowing", "Ever-Merciful", "Much-Forgiving", "annulled", "ghanimah", "riwayah(s)", "wahy", "Din", "ayah(s)". New terms are listed below.
12. **Tables.** v. 67 لِنَبِيٍّ "for any Prophet, for any prophet" is kept. It renders ഒരു നബിക്കും, പ്രവാചകനും, with "Prophet" for നബി as settled and "prophet" for പ്രവാചകൻ, as in the commentary ("no prophet may keep …"). v. 67 وَٱللَّهُ عَزِيزٌ "is Majestic" dropped the site's separate pair وَاللَّـهُ "അല്ലാഹു". It is now two entries (correction 13).
13. **vv. 61–63 comma.** "in such a way as not to come together at any time" cannot keep the site's comma after ഒരു കാലത്തും without breaking the clause. The reordering is needed in English and adds or drops nothing. Kept.
14. **DOUBTs.** The translator had 11. I removed one: അവന്റെ അടിയാന്‍മാരെ സത്യവിശ്വാസികള്‍ക്കു is a plain slip, and its meaning ("to His servants, the believers") is certain (correction 7). I kept 10 (see below), and reworded two (corrections 5 and 11). The കേവലം DOUBT is kept: it is not a slip but a word whose sense decides whether the act was a sin, so the reviewer should see it. The ആ നാട്ടുകാരുമായി മാറുകയും DOUBT is kept, because the -ഉമായി can be read in more than one way. **TN on 'Abbas's nephews:** it states only what the site shows (പിതൃവ്യപുത്രന്‍മാരായ "paternal uncle's sons" first, then രണ്ടും സഹോദരപുത്രന്‍മാര്‍ക്കും "the two brother's sons" for the same two men). Kept.
15. **Honorifics.** Confirmed: ﷺ 38, (r) 44, (a) 4 (see above).
16. **Slips rendered by sense.** Each meaning is confirmed certain (list above).

## Corrections made (before → after)

1. v. 59: the variant reading لَا تَحْسَبَنَّ had fatha before shadda (U+064E U+0651); it is re-copied with the site's bytes (U+0651 U+064E).
2. v. 60: the hadith أَلآ إِنَّ الْقُوَّةَ الرَّمْىُ had been saved in normalised mark order; it is re-copied with the site's bytes.
3. v. 60: "… is in a wide sense.¶Whatever kinds of strength …" → one paragraph. The site's paragraph break falls inside the word വ്യാപ/കാര്‍ത്ഥത്തിലുള്ളതാണ്, so it is a typing fault, not a paragraph of the author.
4. vv. 61–63: "Though what He said (**لَوۡ أَنفَقۡتَ …**), that even if you spent … united them, may be …" → "Though what He said, that even if you spent … united them (**لَوۡ أَنفَقۡتَ …**), may be …" (the site's order).
5. v. 59 DOUBT: "അവരെ may be a slip for അവനെ" → "അവരെ may refer to the believers, or be a slip for അവനെ". "defeating them (the believers)" also makes sense, so both options are given.
6. v. 64 footnote (\*\*) DOUBT: "بعنى is taken as يعني ("that is")" → "… يعني ("that is") or بمعنى ("meaning")".
7. vv. 67–69: the DOUBT on "അവന്റെ അടിയാൻമാരെ സത്യവിശ്വാസികൾക്കു" was removed as a plain slip with certain meaning. The English "to His servants, the believers," stands.
8. vv. 67–69: "[TN: the book's 5:121 is 5:118 in this site's numbering.]" → "[TN: the author's 5:121 is 5:118 in this site's numbering.]".
9. vv. 72–73: "Pointing out **وَٱللَّهُ بِمَا تَعۡمَلُونَ بَصِيرٞ** that Allah is seeing … or not, He has reminded …" → "Pointing out that Allah is seeing … or not, **وَٱللَّهُ بِمَا تَعۡمَلُونَ بَصِيرٞ**, He has reminded …" (the site's order).
10. Wording:
    - vv. 65–66, Bukhari hadith: "that one must not withdraw from where there are ten people" → "that one person must not withdraw …" (ഒരാള്‍).
    - vv. 67–69 item 5: "some one of these, or several" → "some or other of these, or several" (ഏതെങ്കിലും ചിലതോ, ഏതാനുമോ; "one" is not printed).
    - vv. 72–73: "(… great ruin) live as kin friends …, render help …, do not take disbelievers as friends." → "living as kin friends …, rendering help …, not taking disbelievers as friends." The four -ുക forms are one list before "മുതലായി … തത്വങ്ങള്‍" ("such as … the principles"). The site's stop after the third is kept, and the first three now read as items of that list, like the fourth ("not bringing about violation …"), not as separate commands.
    - v. 75: "according to the circumstances of the time" → "according to the temporary circumstances" (തല്‍ക്കാല സാഹചര്യങ്ങള്‍).
11. Colophon DOUBT: removed "perhaps 12-3-77 and 1-12-78; by the tabular Islamic calendar, 22 Rabi' al-Awwal 1397 falls on Sunday, 13 March 1977, and 30 Dhu al-Hijjah 1398 on Friday, 1 December 1978". These are computed calendar claims, and I did not verify them. It now says: "The CE dates stand on the site as the run-together digits 77312 and 78121; how they are to be read is not clear." "is probably a slip for "م نى", the author's initials as at the end of earlier surahs" → "may be a slip for "م نى", which closes the colophons of earlier surahs (there taken as probably the author's initials)".
12. `verses.json` v. 70: "He will give you what is better than what we took from you" → "… than what was taken from you" (see point 4).
13. `words.json` v. 67: one entry {وَٱللَّهُ عَزِيزٌ, പ്രതാപശാലിയാണു, "is Majestic"} → two entries, {وَٱللَّهُ, അല്ലാഹു, "Allah"} and {عَزِيزٌ, പ്രതാപശാലിയാണു, "is Majestic"}. The site's WBW has "وَاللَّـهُ അല്ലാഹുعَزِيزٌ പ്രതാപശാലിയാണു", which is two pairs run together with no space. The table now has 229 entries.

## Open DOUBTs and TNs

Ten DOUBTs and two TNs:
- DOUBT, v. 59: അവരെ പരാജയപ്പെടുത്തിക്കൊണ്ടു ("them" = the believers, or a slip for അവനെ).
- DOUBT, v. 64 footnote (\*): Arabic only; likely meaning given.
- DOUBT, v. 64 footnote (\*\*): Arabic only; likely meaning given, with the site's بعنى / ممنتع / السورة.
- DOUBT, vv. 67–69: തെണ്ടം "ransom" (standing DOUBT; here glossed മോചനമൂല്യം).
- DOUBT, vv. 67–69: "… കരഞ്ഞുകൊണ്ടിരുന്നതും." with no main verb.
- DOUBT, vv. 67–69: കേവലം കുറ്റകരമായ ഒരു പാപകൃത്യമല്ലെങ്കിലും ("not, as such" vs "not merely").
- DOUBT, vv. 72–73: ആ നാട്ടുകാരുമായി മാറുകയും.
- DOUBT, end: the dua اللهم لك الحمد والمنة.
- DOUBT, end: the colophon.
- DOUBT, end: والحمد لله اولأ وآخرا.
- TN, vv. 67–69: the author's 5:121 is 5:118.
- TN, vv. 70–71: പിതൃവ്യപുത്രൻമാർ vs സഹോദരപുത്രൻമാർ for Nawfal and 'Aqil.

## Surah folder

`meta.json` and `intro.md` need no change now that the last part is done. Al-A'raf part 19's check found nothing needed, and Al-Ma'idah part 19 and Al-An'am part 17 changed neither. `meta.json` gives the source as "via amanithafseer.com (no PDF available)", has no page range to complete, and stays "draft". `intro.md` gives 75 verses and 10 sections, which agrees with verse 75 being last and with Section 10 starting at verse 70.

## New terms

- മോചനമൂല്യം "price of release"; ധാത്വർത്ഥം "root meaning"; ജാത്യാവിരോധികൾ "enemies by birth"; മൽസരബുദ്ധി "spirit of rivalry"; ഊക്വിയ "uqiyah" (kept, with the author's footnote); റാത്തൽ "rattal" (kept); ജനാസ "janazah" (kept); സ്വത്തവകാശം "property-right"; രക്തച്ചാർച്ച "blood kinship".

## Points for the reviewer

- This surah has no PDF. The site text is the authority, and no page image was seen. Every site slip rendered by sense is listed above.
- The closing dua, colophon and الحمد line are plain because the site shows them in regular weight. If you would prefer every surah-end dua bold, change it here and in Al-A'raf part 19.
- The colophon's CE dates (77312, 78121) and "م في" are left as the site gives them. Please compare them with a printed copy of the book if one is at hand.
- v. 70: "what was taken from you" is passive, following the author's own table and commentary (point 4).
