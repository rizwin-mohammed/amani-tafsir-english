# Check: Al-Anfal part 02 (verses 11–26, Section 2 and the start of Section 3)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5, /mnt/project-files/claude-briefs/checker.md, settled-practice.md and site-source.md.

## What was compared

- **Source.** Al-Anfal has no PDF, so **no page images exist**. The authority is the site text of https://amanithafseer.com/008_001-019/ (verses 11–19) and https://amanithafseer.com/008_020-037/ (verses 20–26), saved as `/mnt/project-files/site-text/008/008_001-019.txt` / `.html` and `008_020-037.txt` / `.html`. This part covers lines 148–255 of `008_001-019.txt` (GROUP 8:11-11 to the end of GROUP 8:19-19) and lines 3–80 of `008_020-037.txt` (GROUP 8:20-21 to the end of GROUP 8:26-26). Every English sentence of `commentary.md` was compared with the site Malayalam, in order. No `ml2uni.py` text layer or page image was used. There are no page markers.
- **Boundaries.** The part starts with the site's "വിഭാഗം - 2" ("### Section – 2") and panel 8:11, directly after part 01's last sentence "… അല്ലാഹു നമുക്കു സൽബുദ്ധിയും സത്യാന്വേഷണ ബുദ്ധിയും പ്രദാനം ചെയ്യട്ടെ. ആമീൻ." It ends with verse 26's commentary "… ‘സത്യവിശ്വാസികളേ’ എന്നു വിളിച്ചുകൊണ്ടു വീണ്ടും അല്ലാഹു ഉപദേശിക്കുന്നു:". GROUP 8:27-28 follows on the site. Nothing in between is missing.
- **Groups.** [11], [12], [13–14], [15–16], [17–18], [19], "### Section – 3", [20–21], [22–23], [24], [25], [26]. The site's group 8:15 has an empty commentary, and the commentary under 8:16 covers both verses, so *[Verses 15–16]* is right. GROUP 8:13-14 is one site group, so *[Verses 13–14]* is right. The site's "വിഭാഗം - 3" stands at GROUP 8:20-21. The commentary is 28,759 characters of Malayalam (counted by script) and ends at a group boundary, as site-source.md asks.
- **Files.** `part.json`, `verses.json` (16 verses), `words.json` (176 entries), `commentary.md`. Apart from the corrections below, no sentence is missing and none is added. All 3 footnotes are present: Hubab ibn al-Mundhir (v. 11), and the two Arabic-only footnotes (\*) and (\*\*) (v. 24). Each stands as "> **Note:**" after the paragraph that holds its asterisk, as on the site.
- **Malayalam.** A script compared every `verses.json` `ml` with the site's TR text, and every `words.json` `ml` with the site's WBW string split at the Arabic runs (`ck-008-p02/scripts/cmp.py` in the scratch folder). After chillu normalisation (ന്‍ ല്‍ ര്‍ ള്‍ ണ്‍ → ൻ ൽ ർ ൾ ൺ) and collapsed spaces, all 16 verses and all 176 table entries match, and the number of entries per verse equals the site's pairs. The site splits the TR of vv. 13, 14 and 16 into two lines. `verses.json` joins them with a space into one `ml` string, as verse text is one string; the words are unchanged. The site's slips stay in `ml` as printed (v. 12 "(അതായാതു)", v. 14 table ആസ്വദിക്കുവീൻ, v. 18 ബലഹീനമാക്കുന്നുവനാണ് / ബലഹീനമാക്കുന്നുവൻ).
- **Quran Arabic (byte-exact check).** A script (`ck-008-p02/scripts/quran.py`) checked every bold Arabic segment in `commentary.md` against `data/quran-uthmani.json` with plain `seg in text`, no normalisation. All occur byte for byte: 8:12 أَنِّي مَعَكُمۡ and فَٱضۡرِبُواْ, 40:56, 9:40, 33:9, 48:4 (also 48:7), 74:31, 9:14, 8:17, 4:80, 8:67, 29:64 (two segments, split at the ۚ as the site splits it), 3:8 (two segments, split at the ۚ). Every `words.json` `ar` is a byte-exact substring of its verse, in verse order. Joined, they equal the verse apart from the dropped pause marks and ۞ (v. 22), and v. 15, where the site's table splits تُوَلُّو / هُمُ. That split follows the site's own WBW pairing (two glosses), so it is kept. None needed re-copying.
- **Non-Quran Arabic.** Unbolded Arabic is the site's bytes (checked by script): حباب بن المنذر, غيب, -المدثر, التوبة: ١٤, شاهت الوجوه, لا وَمُقَلِّبِ الْقُلُوبِ, and the two footnotes. **الله أعلم** and **والله المستعان** are bold, with no translation and no DOUBT, as settled.
- **References.** "Ali 'Imran 154", "201, 202 of the previous chapter", "40:56", "9:40", "33:9", "48:4;7", "74:31", "Su: Tawbah" (التوبة: ١٤), "66th verse", "32nd verse", "4:80", "(8: 67)", "(29: 64)", "Su: Ali 'Imran, the 8th verse" are as on the site. Each quoted verse was found at the number given.
- **Honorifics.** Counted on the site text of this part: (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ) 26; (رَضِيَ اللهُ تَعَالَى عَنْهُ) 13 and عَنْها 1, of which one stands after റസൂൽ (see DOUBTs); (رحمه الله) 4; (റ) 1 (Abu Ya'la); (عليه الصلاة والسلام) 1. The English has ﷺ 27 (26 + the slip formula after റസൂൽ), (r) 18 (14 − 1 + 4 + 1), (a) 1. No honorific stands inside a DOUBT's own wording.
- **തിരുമേനി.** Bare തിരുമേനി is "the noble Prophet" throughout; റസൂൽ (ﷺ) തിരുമേനി "the noble Rasul ﷺ"; നബി (ﷺ) തിരുമേനിയും "The noble Prophet ﷺ too", as part 01. അവിടുത്തെ "his" (lower case, mid-sentence).
- **Hadith abbreviations.** (Bu; Mu), (A; Ti), (A), (A; Mu; Na), (A; Bu; Ti), (A; Da; Ja), (Malik): as printed (ബു; മു, അ; തി, അ, അ; മു; ന, അ; ബു; തി, അ; ദാ; ജ, മാലിക്), in the form used in earlier parts.
- **Mirrored site punctuation.** Kept, with no TN, as settled for print: the run-on sentence in v. 11 point (1) ("… something extraordinary at the same time it will also be helpful …"); "revealed.)."; "(\*)."; "resistance.."; "**الله أعلم** ."; the dash before "can only be to the angels"; "….**فَٱضۡرِبُواْ**"; the unclosed brackets of the 40:56 gist ("(Gist: … deserve….. (40:56).") and of the 29:64 gist ("(29: 64)."); the doubled close "(8: 67))."; the mixed quotation marks in 8:17 (“ … ’), in Ibn 'Abbas's account (the inner quotation is never closed), in v. 19 ("at first sight itself.’ If this very thing …"), in the hadiths of vv. 24–25 (“ … ’, ‘ … with no close, "Then these said;"), and in v. 22–23 "the matter:".

## Translator's points, decided

1. **Scope and groups.** Confirmed (see Boundaries and Groups).
2. **Byte-exact Quran.** Confirmed by script, including the v. 15 table split تُوَلُّو / هُمُ as the site pairs it.
3. **Unbolded Arabic and closing formulas.** Confirmed.
4. **v. 11 run-on; "standing drawn up on the field".** The run-on mirrors the site's missing stop and is kept. കളം പകുത്തു നിൽക്കുന്ന "standing drawn up on the field" is kept.
5. **Mirrored quotes and brackets.** Confirmed (see above).
6. **Supplied subjects.** The translator's supplied subjects for active verbs are kept ("He will indeed punish", "Later He also commanded", "He points out", "He is reminding"). Several other active verbs had been rendered as passives or given another subject; they now take the subject the context gives (corrections 1–9). Passives are kept where the Malayalam is passive: "has been stated here" (പറയപ്പെട്ടിരിക്കുന്നത്), "have been given" (നൽകപ്പെട്ടിട്ടുണ്ട്), "the messages that are made to be heard", "you will be gathered", "they will be brought to be present", "It has been reported", "What will be done to them?", "the enemy will not fail to be set over them", "a saying … that has been reported". "it has been recorded" (രേഖപ്പെടുത്തിയിട്ടുള്ളതും, v. 12) is kept as part 01 kept it.
7. **Renderings.** None of these is in the glossary; each is used consistently in this part and agrees with earlier parts where they exist:
   - ബോധനം "inspiration" (v. 12 commentary, panel and table "wahy (inspiration)"); ബോധാനം ×2 is a site slip for it.
   - ജീവസ്സ് "vitality" (as an earlier table: "what has vitality").
   - തുറവി "opening" (as earlier tables: "an opening", "open up").
   - ചേരി പിരിയുക "split into sides" (an earlier table has "broke off into another camp (party)"; the sense is the same).
   - മിനുക്കു നയം "a policy of glossing over" (new).
   - ദേഹം "a body" (the seven great sins), literal; new.
   - ദുർമ്മന്ത്രം "evil counsel" (as Al-A'raf: "Satan's evil counsel").
   - സദാചാരം / ദുരാചാരം "good custom" / "evil custom" (as earlier tables).
   - താൻ in v. 17 ("O Prophet, … with തന്റെ hand … താൻ who threw") is the respectful second person, "your" / "you". The translator's unprinted brackets "(own)" and "(yourself)" were removed (correction 10).
8. **v. 18 "all their secret stratagems"** (എല്ലാ ഗൂഡതന്ത്രങ്ങളെയും). Kept. "their" stays as ambiguous as the Malayalam അവരുടെ.
9. **8:67 gist "അല്ലാഹുവാകട്ടെ, പരലോകത്തെയും ഉദ്ദേശിക്കുന്നു".** The -ഉം joins the two clauses ("you intend …; and Allah, for his part, …"). "too" would make Allah intend this world as well, which the sentence does not say. "And Allah, for His part, intends the hereafter" is kept.
10. **v. 23 tense and table.** "(Now) even if He had made them hear, they will turn away" follows the printed tenses (കേൾപ്പിച്ചിരുന്നാൽ … തിരിഞ്ഞുകളയുന്നതാണ്). The table glosses are right.
11. **Hadith abbreviations.** Confirmed.
12. **Footnotes.** Confirmed. In v. 24 the site sets (\*) after "ഞങ്ങൾ പറഞ്ഞു:" though its Arabic is the prayer before it. The English keeps the marker where the site has it, and the footnote's DOUBT says so.
13. **Joined TR lines, vv. 13, 14, 16.** Confirmed (see Malayalam).
14. **DOUBTs.**
    - മലക്കുകല്ദുഎ (v. 12): **removed.** The broken word stands between "മലക്കുകൾക്കും, പിശാചിനും മനുഷ്യരിൽ പ്രവേശനമുണ്ടെന്നും" and the parallel "പിശാചിന്റെ പ്രവേശനം", so മലക്കുകളുടെ "of the angels" is the only possible sense. Under site-source.md a DOUBT is only for slips whose meaning could be in question, so it is rendered by sense and listed below (correction 11).
    - കില്ല "curtain" (v. 19): kept, reworded so that it claims nothing about the word's use.
    - (رَضِيَ …) after റസൂൽ (v. 24): kept. This is a wrong formula, not a spelling slip, and the English gives a different honorific from the site's. Its Arabic was in Unicode-normalised form, and the ﷺ formula in it was not the site's bytes. It now quotes only the site's own bytes for the formula that is printed (correction 12).
    - Oath "ഹൃദയങ്ങളെ തിരിച്ചു മറിക്കുന്നവൻ തന്നെയാണ്!": kept. The English follows the Malayalam, and the DOUBT gives the oath sense.
    - Arabic-only footnotes ×2: kept. Settled practice: "an Arabic-only footnote keeps a DOUBT giving its likely meaning".
    - v. 25 subjectless sentence: kept.
    - Hadith numbering "(2)." twice: kept as the translator set it, "(1)." with the DOUBT. site-source.md asks for the author's evident sense with a DOUBT for a site typing fault (its example is a missing verse number). The next hadiths are (2), (3), (4), so (1) is evident, and the DOUBT records the site's "(2)".
    - ഇല്ലാതെ: "Of course!" → "Not so!", the rendering part 01 gives ഇല്ലാതേ in the same kind of reply to a negative question. The DOUBT now cites part 01 and Al-Baqarah part 45 ("not without", with a DOUBT, checked) (correction 13).
15. **Plain site slips rendered by sense with no DOUBT.** I could not see the translator's own list of 13. These are the ones I found in this part's commentary. For each, the meaning is certain:
    ക്ഷാമമില്ലതാനും (ക്ഷാമമില്ലാതാനും, "have no shortage"); ഓർമ്മിപിക്കുന്നു (reminds); ബോധാനത്തിൽ ×2 (ബോധനം, inspiration); അതിനെ പേരിൽ (അതിന്റെ പേരിൽ, "on account of it"); കഴിഞ്ഞതുഅല്ലാഹുവിന്റെ (missing space); തത്രപരമായ (തന്ത്രപരമായ, tactical); വംബിച്ചതും (വമ്പിച്ചതും, so great); അമ്പൈതപ്പോൾ / അമ്പൈതതു / അമ്പൈതുവെന്നോ (അമ്പെയ്ത-, shot arrows); അപേക്ഷിച്ചത്തുകൊണ്ടുദ്ദേശ്യം (അപേക്ഷിച്ചതുകൊണ്ടുദ്ദേശ്യം); സന്മാർഗ്ഗനിഷ്ഠയുള്ളവാനുമായി (-ഉള്ളവനുമായി); അളത്തവും (അളവും, the measure); വ്യഭിചാരരോപണം (വ്യഭിചാരാരോപണം); മലക്കുകല്ദുഎ (മലക്കുകളുടെ, see point 14). The table and panel slips stay in `ml` as printed (see Malayalam). എനി (for ഇനി) is the site's usual spelling (8 times on these two pages, against 1 ഇനി), not a slip.
16. **Honorifics.** Confirmed: ﷺ 27, (r) 18, (a) 1 (see above).

## Corrections made (before → after)

1. v. 11: "… that this verse states." → "… that He states in this verse." (ഈ വചനത്തിൽ പ്രസ്താവിക്കുന്നത്).
2. v. 12: "All the favours that were stated in the previous verse …" → "All the favours that He stated in the previous verse …"; "The favour stated in this verse is one …" → "The favour that He has stated in this verse is one …" (പ്രസ്താവിച്ച).
3. v. 12: "after it has been said that Allah gave a message to the angels" → "after saying that Allah gave a message to the angels" (പറഞ്ഞതിനുശേഷം).
4. v. 12: "The gist of what was said at the end" → "The gist of what He said at the end" (പറഞ്ഞതിന്റെ).
5. vv. 17–18: "It was described before that …" → "He described before that …" (വിവരിച്ചു; the next sentence's "Later He also commanded" has the same subject).
6. vv. 17–18: "Then, the gist of what was said, ‘When you threw …’" → "… of what He said …" (പറഞ്ഞതിന്റെ).
7. vv. 17–18: "such as were indicated above" → "such as we indicated above" (സൂചിപ്പിച്ചതുപോലുള്ള).
8. v. 19: "praying for a decision to be made between themselves and the Muslims and a solution to be given to this state of uncertainty" → "praying for Him to make a decision between themselves and the Muslims and give a solution to this state of uncertainty" (തീരുമാനമുണ്ടാക്കി … പരിഹാരം നൽകുവാൻ). "and for opening and peace to be obtained by you" → "and for you to obtain opening and peace" (നിങ്ങൾക്കു … ലഭിക്കുകയും). "that is what has been said there to have been their prayer" → "that is what He has said there that they prayed" (പ്രാർത്ഥിച്ചതായി പറഞ്ഞിരിക്കുന്നത്).
9. v. 24: "It is three matters that have been advised in this verse" → "… that He has advised in this verse" (ഉപദേശിച്ചിരിക്കുന്നത്). v. 25 (ship parable): "if they are left to their own way … If their hands are held" → "if those above leave them to their own way … If they hold their hands" (വിട്ടാൽ, കൈക്കു പിടിച്ചാൽ; active, and those above are the ones the parable sets against those below).
10. vv. 17–18: "with your (own) hand" → "with your hand"; "it is you (yourself) who threw" → "it is you who threw". The brackets are not printed.
11. v. 12: the DOUBT on മലക്കുകല്ദുഎ was removed. The English already read "the access of the angels".
12. v. 24: DOUBT on the formula after റസൂൽ: "… (رَضِيَ اللهُ تَعَالَى عَنْهُ), after റസൂൽ here; taken as an error for (صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ)." (normalised mark order, not the site's bytes) → "… (رَضِيَ اللهُ تَعَالَى عَنْهُ) [site bytes], after റസൂൽ here; it is taken as a slip for the Prophet's formula and rendered accordingly."
13. v. 25: "The noble Prophet ﷺ said: Of course! [DOUBT …]" → "… said: Not so! *[DOUBT: ഇല്ലാതെ is taken as an affirming reply to Umm Salamah's negative question ("not so": there will be righteous people among them), as ഇല്ലാതേ is rendered in part 01 (verses 2–4). Al-Baqarah part 45 renders ഇല്ലാതേ "not without" with a DOUBT. Please confirm the rendering.]*"
14. v. 19: the കില്ല DOUBT: "… which is not a common Malayalam word; it is taken as "curtain", the covering of the Ka'bah." → "the site text reads "കില്ല"; it is taken as "curtain", the covering of the Ka'bah. Please confirm."
15. `words.json` v. 14 عَذَابَ ٱلنَّارِ (നരകശിക്ഷ): "the punishment of the Fire" → "the punishment of Hell", as `verses.json` v. 14 and the v. 13–14 commentary render നരകം.

## Open DOUBTs and TNs

Eight DOUBTs, no TNs:
- v. 19: കില്ല taken as "curtain" of the Ka'bah.
- v. 24: the Sahabi formula after റസൂൽ, rendered ﷺ.
- v. 24: the oath لا وَمُقَلِّبِ الْقُلُوبِ and its Malayalam "… തന്നെയാണ്!".
- v. 24: footnote (\*), Arabic only (its marker is placed by the site after "we said:").
- v. 24: footnote (\*\*), Arabic only.
- v. 25: the subjectless sentence "ഒരു ജനതയിലെ ചില പരീക്ഷണങ്ങൾക്കു വിധേയരാകുന്നു."
- v. 25: the hadith numbered "(2)." twice on the site, set as (1).
- v. 25: ഇല്ലാതെ "Not so!".

## New terms

- മിനുക്കു നയം "a policy of glossing over"; ദേഹം "a body" (in the seven great sins); ശിക്ഷണ പരീക്ഷണങ്ങൾ "disciplinary trials"; നയോപായങ്ങൾ "stratagems"; ഗൂഡതന്ത്രങ്ങൾ "secret stratagems".
- ബോധനം "inspiration", ജീവസ്സ് "vitality", തുറവി "opening", ചേരി പിരിയുക "split into sides", ദുർമ്മന്ത്രം "evil counsel" and സദാചാരം / ദുരാചാരം "good custom" / "evil custom" are not in the glossary but follow earlier parts (point 7).

## Points for the reviewer

- This surah has no PDF. The site text is the authority, and no page image was seen. Every site slip rendered by sense is listed under point 15.
- മലക്കുകല്ദുഎ: the DOUBT was removed because the meaning is certain (point 14). site-source.md also names "broken word" among faults that take a DOUBT. If you want a DOUBT on every broken word whatever its sense, it can go back.
- ഇല്ലാതെ / ഇല്ലാതേ is now "Not so" in both Al-Anfal parts. It is the same open question as in earlier surahs.
- Bare തിരുമേനി is "the noble Prophet" here, as settled; the glossary still has no entry for it.
