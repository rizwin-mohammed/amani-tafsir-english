# Check: Hud part 01 (meta.json, intro, verses 1–11; Section 1 and the start of Section 2)

Checked by an independent checker session on 2026-12-30. I followed TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and standing-rules.md, with the Yunus 05 and Al-A'raf checks for settled renderings.

## What was compared

- **Source.** `/mnt/project-files/11. Hud.pdf`, PDF pp. 1–10 = book pp. 2147–2156. I rendered every page at 150 dpi and read the panels, word tables and hard spots in 300 and 600 dpi crops. I compared every sentence of `intro.md` and `commentary.md` with the page images, in order, and every `verses.json` and `words.json` `en` with its Malayalam. The `ml2uni.py` text layer (Malayalam on PDF pp. 1–4 only) was used for spelling on pp. 2147–2150.
- **Image-transcribed Malayalam (vv. 6–11).** PDF pp. 5–10 have no Malayalam text layer. I compared every word of the verse `ml` and the table `ml` for verses 6–11 with the images (300 dpi crops of each panel and table). All of them match the print. As a cross-check only, a script compared all 11 verse `ml` and all 138 table `ml` with the site text of amanithafseer.com (see below). The only differences are spelling conventions of the site's edition (ന്നു for ന്ന്, ർമ്മ, ർണ്ണ, ൻറ), and these words, where the PDF image is followed: v. 6 (ബാദ്ധ്യത) (site ബാധ്യത), v. 6 സൂക്ഷിപ്പ് സ്ഥാനവും (site സൂക്ഷിപ്പുസ്ഥാനവും), v. 7 കർമങ്ങളിൽ (site കര്‍മ്മത്തില്‍), v. 8 കാലയളവ്‌വരെ (site കാലയളവുവരെ), v. 1 table അതിന്റെ ആയതുകൾ (site ആയത്തുകള്‍), v. 3 table പിന്നെ നിങ്ങൾ പശ്ചാത്തപിക്കുവിൻ (site has no നിങ്ങൾ), v. 7 table പ്രവൃത്തിയിൽ (site പ്രവൃത്തി), v. 8 table അവർ പരിഹസിക്കും (site പരിഹസിക്കുക), v. 9 table നന്ദികെട്ടവൻ ആയിരിക്കും (site നന്ദികെട്ടവന്‍.).
- **Site posts (cross-check only).** Category 357 lists the Hud posts: https://amanithafseer.com/011_001-005/ , /011_006-027/ , /011_028-049/ , /011_050-076/ , /011_077-100/ , /011_101-123/. This part uses the first two. The raw HTML and extracted text are saved in the scratch folder and in `/mnt/project-files/site-text/011/`.
- **Boundaries.** The part starts with the cartouche سورة هود and "11. സൂറതു ഹൂദ്" on p. 2147 and ends with the last line of p. 2156, "… ഈ ദുർഗുണങ്ങൾ തീണ്ടാത്തവരായി ഉണ്ടായിരിക്കുകയുള്ളൂവെന്നും അല്ലാഹു ചൂണ്ടിക്കാട്ടുന്നു." The groups are [1–4] (panels on pp. 2147–2148, tables pp. 2148–2149, commentary p. 2149), [5], [6] (after "ജുസ്ഉ് - 12" at the top of p. 2151), [7–8], and [9–11] (after "വിഭാഗം– 2" on p. 2155). Treating vv. 1–4 as one group is right: the print has one table run and one commentary for them.
- **Page markers.** [p. 2147] in the intro; [p. 2149]–[p. 2156] in the commentary, each where the page starts. None for p. 2148, which holds only panels and tables. Correct.
- **Footnotes.** None on these pages.
- **meta.json.** Last page 2238 confirmed on the image of PDF p. 92 (the colophon page, numbered 2238). The pages do not print a volume number (the running head is "ഭാഗം 11/12", the Juz'). "Volume 4" follows At-Taubah's meta.json (Volume 4, pages 1896–2059) and is kept. Status stays "draft".
- **Intro heading.** "## 11. Suratu Hud" matches the print "11. സൂറതു ഹൂദ്" and the "Suratul A'raf / Suratul An'am" pattern of earlier intros. The subtitle line follows the earlier intros. Kept.
- **Quran Arabic (byte-exact check).** A script checked every bold Arabic segment with plain `seg in text`, no normalisation. The Bismillah is byte-exact (1:1). الٓر (11:1), يَثۡنُونَ صُدُورَهُمۡ (11:5), وَكَانَ عَرۡشُهُۥ عَلَى ٱلۡمَآءِ ×2 and ٱلۡمَآءِ ×2 (11:7), لِيَبۡلُوَكُمۡ أَيُّكُمۡ أَحۡسَنُ عَمَلٗا (11:7) and أُمَّةٖ (11:8) all occur byte for byte. The print's unvowelled يثنون صدورهم has the same letters as the verse, so the data-file form needs no TN. The other bold segments are the formulas الله اعلم, وَاللهُ اَعْلَم and the title cartouche سورة هود (bold as in earlier intros). Every `words.json` `ar` is a byte-exact substring of its verse. The entries are in verse order, and joined they give each verse apart from the dropped pause marks and ۞ (v. 6). None needed re-copying.
- **Non-Quran Arabic.** (الامام المقتدى), (الدِين وَالملة), (جَمَاعَة), (طَائِفَة), (أُمة الدَعْوَة), (أمة الاجابة) are plain, as printed, with no translation beyond the author's Malayalam.
- **References.** 11:50–60 is the Hud passage (11:50 وَإِلَىٰ عَادٍ أَخَاهُمۡ هُودٗا … 11:60 … لِّعَادٖ قَوۡمِ هُودٖ). A'raf 54 is the six-days/'Arsh verse. Yusuf 45, Nahl 120, Zukhruf 23, Qasas 23, A'raf 159, Yunus 47 and Al 'Imran 110 each contain أمة (checked in the data file). "Su: Yusuf 45" is "Su:" because the book abbreviates it as സൂ:.
- **Honorifics.** Printed: ﷺ 6 (p. 2147 നബി; p. 2149 (മുഹമ്മദ്); p. 2150 റസൂൽ തിരുമേനി; p. 2153 നബി; p. 2154 നബി…യുടെ; p. 2155 നബി), (റ) 2 (Hakim p. 2147; "Imam Ahmad, Bukhari, Muslim (r)" p. 2153), (അ) 1 (Hud, p. 2147). The English has ﷺ 6, (r) 2, (a) 1. The bare തിരുമേനി on p. 2147 is "the noble Prophet" with no honorific, as printed (settled practice: none added at a bare തിരുമേനി).

## Translator's points, decided

1. **Image-transcribed `ml`, vv. 6–11.** Every word was checked against the 300 dpi images. No error found.
2. **v. 8 കാലയളവ്‌വരെ.** Kept with ZWNJ. The image shows a separated virama on വ് followed by വരെ, not the conjunct വ്വ. The line is justified with wide letter spacing, so a space cannot be told apart, and settled practice keeps a ZWNJ where the image shows a separated virama. The table's ഒരു കാലയളവുവരെ is printed with ു and is kept so.
3. **ആഹ്ളാദ (v. 10 panel and table).** Kept with ള. The 600 dpi crop shows ഹ്ളാ, and the site has the same ആഹ്ളാദഭരിതനും / ആഹ്ളാദ.
4. **v. 6 സൂക്ഷിപ്പ് സ്ഥാനവും.** Kept with a space. The 300 dpi crop shows a clear gap after the visible virama in the panel. The table prints സൂക്ഷിപ്പുസ്ഥാനവും as one word, and is kept so.
5. **Table pairings.** Where the print places adjacent Arabic in reverse (e.g. v. 5 يَسْتَغْشُونَ / ثِيَابَهُمْ, v. 6 فِي كِتَابٍ / مُبِينٍ, v. 3 إِلَىٰ أَجَلٍ / مُسَمًّى), the entries follow verse order with their own glosses. The joined `ar` reproduces each verse. Confirmed.
6. **vv. 1–4 one group.** Confirmed (see Boundaries).
7. **Supplied subjects.** Each one stands for an active verb with no printed subject, and the subject is clear from the context. All kept: "we have already explained" (p. 2149, the author), "you must ask for pardon" (p. 2149, the addressees of the passage, as നിങ്ങൾ in the next sentences), "we do not see the need" (p. 2150, the author), "He states" (p. 2153), "we have explained" (p. 2153, A'raf 54), "that He said" (p. 2154), "He states" (pp. 2153, 2154), "He gives them respite" (p. 2155). The p. 2154 DOUBT on പറയുമ്പോൾ is kept: "he" (the Prophet, addressed in v. 7) fits, but a general "one" is also possible. Passives are kept where the Malayalam is passive.
8. **ലക്ഷ്യം.** Both places (p. 2153 "what the aim of having created men is"; p. 2154 "the aim of the test") are "aim" with no DOUBT. The standing DOUBT is about ലക്ഷ്യം meaning "evidence(s)". Here the sense of purpose is certain, as in the Yunus 05 "destination" case. Where "evidence" was possible (Yunus 05, vv. 99–100), the DOUBT was kept.
9. **അഹങ്കാരി / ദുരഭിമാനി.** "arrogant" / "conceited", as the one earlier table that has both words (ദുരഭിമാനിയായ, അഹങ്കാരി "conceited, arrogant"). For consistency, the vv. 9–11 commentary's അഹങ്കാരവും ദുരഭിമാനവും is now "arrogance and conceit" (correction 7).
10. **Other renderings.** Kept, with precedent: അഗാധജ്ഞൻ "Profoundly Knowing", യുക്തിമാൻ "Sagacious", സൂക്ഷ്മജ്ഞൻ "of minute knowledge", ജാലവിദ്യ "jugglery", ആഭിചാരം "sorcery", റസൂൽ തിരുമേനി "the noble Rasul", ഇലാഹ് / റബ്ബ് (ആരാധ്യൻ / രക്ഷിതാവ്) "the Ilah and the Rabb (the object of worship and the Lord)", രിവായത്ത് "riwayah". Changed to precedent: ദൈവദൂതൻ "divine messenger" (correction 1), താവളം "abode" (as Yunus 05; correction 11), plural നബിമാർ "Nabis" (correction 6). New in this part, no precedent found: സൂക്ഷിപ്പ് സ്ഥാനം "place of keeping", ചൂഷണരീതികൾ "methods of exploitation", ശുഷ്കബുദ്ധികൾ "dry intellects", ദിക്ർ (പ്രമാണരേഖ) "‘Dhikr’ (the document of record)", മാതൃകാനേതാവ് "model leader". Reviewer points.
11. **Intro heading.** Confirmed (see above).
12. **meta.json.** Last page 2238 confirmed. "Volume 4" is not printed on the pages, and is kept as At-Taubah's meta.json has it. Reviewer point.
13. **References.** All verified (see above).
14. **Mirrored dashes and stops.** The print's dashes are kept: v. 7 "upon the water- in order to test you", v. 11 "Those people- for them", p. 2155 "jugglery- or else- sorcery- a stratagem to deceive us-". In p. 2150 the dashed aside "- at night or the like-" was moved back to where the print has it, after "they" (correction 2). The vv. 9–11 commentary's two sentence fragments ("When some hardship … at once showing despair …"; "On the contrary, … forgetting oneself …") mirror the print's verbless sentences ending പ്രകടമാക്കുക / ചെയ്യുക, and are kept with no TN.
15. **Paragraphing and formulas.** The paragraphs follow the print. p. 2151 has two paragraphs, the second of which runs onto p. 2152, and p. 2152 starts a third ("The meaning of what Allah has said …"). The *[p. 2152]* marker stands inside the word നിക്ഷേപിച്ചുവെച്ചി|ട്ടുള്ള, at "deposited". The second paragraph of p. 2151 is set in a smaller type size in the print. It is not marked as a note, and nothing in it reads as a footnote, so it stays a normal paragraph (reviewer point). الله اعلم (p. 2150) and وَاللهُ اَعْلَم (p. 2150) are bold, with no translation. The Bismillah is byte-exact from 1:1. Honorifics are as above.

## Print slips rendered by sense (no DOUBT; the meaning is certain)

- എനിയും (p. 2155; ഇനിയും, "yet"), as in earlier parts.

## Corrections made (before → after)

1. p. 2149, ദൈവദൂതനാണ് ഞാൻ: "I (Muhammad ﷺ) am the messenger of God who has been sent" → "I (Muhammad ﷺ) am the divine messenger who has been sent" (settled ദൈവദൂതൻ "divine messenger").
2. p. 2150, അവർ- രാത്രിയിലോ മറ്റോ- വസ്ത്രമിട്ടു മൂടിപ്പുതച്ചു കിടക്കുമ്പോൾപോലും: "even when they lie wrapped and covered, putting on a garment- at night or the like-, they do not get hidden" → "even when they- at night or the like- lie wrapped and covered, putting on a garment, they do not get hidden" (the dashes as printed; the comma after the second dash was not printed).
3. p. 2151, നാട്ടിലോ, കാട്ടിലോ, കരയിലോ, വെള്ളത്തിലോ: "in the land, or in the forest, or on the shore, or in the water" → "in the inhabited land, or in the forest, or on dry land, or in the water" (കര here is dry land as against water, not the shore. നാട് is settled land as against forest).
4. p. 2154 hadith, അവന്റെ ‘അർശ്’ വെള്ളത്തിന്മേലായിരുന്നു: "His ‘'Arsh’ was on the water" → "was upon the water".
5. p. 2154, (അവന്റെ അർശ് വെള്ളത്തിന്മേലായിരുന്നു): "(His 'Arsh was on the water)" → "(His 'Arsh was upon the water)". The p. 2153 bracket (വെള്ളത്തിലായിരുന്നു) keeps "on the water", so the two printed forms stay distinct, and വെള്ളത്തിൻമേൽ is "upon the water" as in v. 7.
6. p. 2155, നബിമാരുടെ സമുദായങ്ങളെപ്പറ്റി: "the communities of the prophets" → "the communities of the Nabis" (settled: plural "Nabis").
7. p. 2156, അഹങ്കാരവും ദുരഭിമാനവും: "showing conceit and false pride" → "showing arrogance and conceit" (as v. 10 അഹങ്കാരി "arrogant" / ദുരഭിമാനി "conceited").
8. `verses.json` v. 7: "(O Prophet) if you happen to say" → "(O Prophet,) if you happen to say" (settled form for (നബിയേ)).
9. `words.json` v. 5 يَسۡتَغۡشُونَ (അവർ മൂടിയിടുന്ന (പുതപ്പിടുന്ന)): "when they cover (wrap) themselves" → "when they cover (wrap)" ("themselves" not printed).
10. `words.json` v. 5 ثِيَابَهُمۡ (അവരുടെ വസ്ത്രങ്ങളെ): "with their garments" → "their garments" ("with" not printed; the Malayalam is the object).
11. `words.json` v. 6 مُسۡتَقَرَّهَا (അവയുടെ താവളം, വാസസ്ഥലം, തങ്ങുന്ന ഇടം): "their resting place, …" → "their abode, …" (താവളം "abode", as Yunus 05).

## Open doubts and TNs

- 1 DOUBT: p. 2154, the subject of പറയുമ്പോൾ ("when he speaks"; the Prophet, or general).
- 0 TNs.

## Points for the reviewer

- "Volume 4" in meta.json is not printed in the PDF (taken from At-Taubah's meta.json).
- p. 2154 "the sentence in order to test you": the print has നിങ്ങളെ പരീക്ഷിക്കുവാൻവേണ്ടി എന്ന വാക്യം with no quotation marks, so none are added (settled practice: no unprinted quotes). Changed by the coordinator after the check.
- The bare തിരുമേനി in the intro (p. 2147) has no ﷺ in the print. Following the brief and the earlier parts, none was added. If Rizwin's rule of 29 Dec on adding honorifics (ﷺ for the Prophet Muhammad) is meant to apply to printed parts too, "the noble Prophet ﷺ" can be written there.
- The smaller-type paragraph on p. 2151 ("Then, it is certain indeed that the panic …") is treated as body text.
- The new renderings listed in point 10.

## Script checks

- 11 of 11 verse `ml` and 138 of 138 table `ml` compared with the images (vv. 6–11 word by word at 300 dpi; vv. 1–5 also against the text layer) and, as a cross-check, with the site text.
- All 138 `ar` are byte-exact and joined to their verses. 9 of 9 Quran bold segments (plus the Bismillah) are byte-exact.
- Honorific counts: ﷺ 6, (r) 2, (a) 1.
- `npm run check` passes.

## Note added 2026-12-30 (Hud part 02 check)

The vv. 9–11 commentary was missing its last paragraph, printed at the top of p. 2157 (PDF p. 11) above the verse 12 panel: "ഒരു നബി വചനം ഇവിടെ സ്മരണീയമാകുന്നു. തിരുമേനി പറയുന്നു: ‘സത്യവിശ്വാസിയുടെ കാര്യം അൽഭുതംതന്നെ. … ഇത് സത്യവിശ്വാസികൾക്കല്ലാതെ മറ്റാർക്കും ഇല്ലാത്തതാണ്.’ (ബു ; മു)". The Hud part 02 translator had put it at the top of part 02. The part 02 checker compared it with a 300 dpi crop of the page, sentence by sentence, and moved it to the end of this part's `commentary.md`, with a *[p. 2157]* marker before it. The bare തിരുമേനി is "the noble Prophet" with no honorific, as printed (the site text adds (സ്വ); the print does not). The print has അവന്നൊര് സന്തോഷം (virama) and അവന്നൊരു ദുരിതം; both are "a". This part's status is unchanged. `part.json` still says pages 2147–2156; this part now also holds this one paragraph from p. 2157 (reviewer point).
