# Check: Al-A'raf part 14 (verses 155–157)

Checked on 2026-12-28 by an independent checker session, following TRANSLATING.md section 5.

## What was compared

- Source: `/mnt/project-files/quran/07. Al-A'raf.pdf`, PDF pages 136–145 (book pp. 1715–1724). Each page was rendered at 150 dpi and read in full beside the `ml2uni.py` text layer. 300 dpi crops were used for مِيقَات (both, p. 1717), the abridged أَتُهۡلِكُنَا بِمَا قَالَ..... (p. 1717), the closing formulas on p. 1718, سِينَا / سَاعِيرِ / فَارَانِ (p. 1721), the footnote titles and the name on p. 1723, and عزر, 2:185 and the hadith on p. 1724.
- **Boundaries.** Part 13 ends on p. 1715 with "… അനന്തരം ഉണ്ടായ സംഭവമാണ് തുടർന്നു പറയുന്നത്." and carries the [p. 1715] marker. This part starts directly below it with panel «155», so it has no [p. 1715] marker. It ends at the foot of p. 1724 with "… എന്നാണ് ഇമാം റാഗിബ് (റ) മുതലായവർ അതിന് അർത്ഥം കൽപിച്ചിരിക്കുന്നത്." directly above "വിഭാഗം - 20" and panel «158». Ending at v. 157 closes Section 19 (about 9.3 pages). The next group [158] ends mid PDF p. 147 (about 11.4 pages). The translator's choice is accepted.
- **Groups.** [155–156] (panels «155» and «156» on pp. 1715–1716, tables pp. 1716–1717, commentary pp. 1717–1719) and [157] (panel p. 1719–1720, table p. 1720, commentary pp. 1720–1724). They match the book. There is no section heading inside the part.
- **Files.** `part.json`, `verses.json` (3 verses), `words.json` (87 entries) and `commentary.md`. Every English sentence was compared with the Malayalam on the images, in order. Apart from the corrections below, no sentence is missing and none is added. The one footnote (p. 1723) is present, after the paragraph that carries its (\*).
- **Numbering.** Panels «155»–«157» match `data/quran-uthmani.json` 7:155–157.
- **Malayalam.** Every `ml` in `verses.json` and `words.json` matches the images. Kept as printed: panel «155» വഴി | പിഴവിലാക്കുന്നു joined across the page break (the text layer has a hyphen there, and the table has വഴിപിഴവിലാക്കുന്നു); panel «156» with the unclosed bracket "(നിശ്ചയമായും", "[റബ്ബ്]പറഞ്ഞു" with no space, and no final stop; panel «157» with its two paragraphs joined in one string and no stops after "ചെയ്യും" and "വിജയികൾ"; the v. 157 table ററ in ത്തെപ്പററി.
- **Word tables.** They are set right to left. Every pairing was read in logical order and checked by sense against the Arabic. These are kept as printed: سَبۡعِينَ and رَجُلٗا as two entries; فَلَمَّآ أَخَذَتۡهُمُ as one entry; the v. 157 split of ٱلَّذِينَ يَتَّبِعُونَ / ٱلرَّسُولَ / ٱلنَّبِيَّ / ٱلۡأُمِّيَّ and ٱلَّذِيٓ أُنزِلَ مَعَهُۥٓ as one entry.
- **Quran Arabic (byte-exact check).** A script confirmed that each bold Quran segment occurs byte for byte in `data/quran-uthmani.json` (plain `seg in text`, no normalisation): ٱلرَّجۡفَةُ, أَتُهۡلِكُنَا بِمَا فَعَلَ ٱلسُّفَهَآءُ مِنَّآ, إِنۡ هِيَ إِلَّا فِتۡنَتُكَ, فَلَمَّآ أَخَذَتۡهُمُ ٱلرَّجۡفَةُ قَالَ (7:155), قَدۡ فَتَنَّا قَوۡمَكَ (20:85, part of the verse), ٱلنَّبِيَّ ٱلۡأُمِّيَّ and ٱلَّذِي يَجِدُونَهُۥ مَكۡتُوبًا عِندَهُمۡ (7:157), يُرِيدُ ٱللَّهُ بِكُمُ ٱلۡيُسۡرَ وَلَا يُرِيدُ بِكُمُ ٱلۡعُسۡرَ (2:185). The other bold segments are the closing formulas والله اعلم, والله الموفق and الله اعلم, which are not Quran. Every word-table `ar` is a byte-exact substring of its verse.
- **Unbolded Arabic, checked at 300 dpi.** مِيقَات ×2 (kasra under م, fatha on ق) matches. سَاعِيرِ and فَارَانِ match. سِينَا has a fatha on the ن in the print (correction 3). فَارَقَلِيط matches. The footnote titles الجَواب الصحِيح لمن بدل دين المسيح, اظهار الحق and دين الله فى كتب انبيائه match. The hadith بشروا ولاتنفّروا ويسروا ولاتعسّروا (shadda on ف and on the second س), عزر (unvowelled) and النصرة مع التعظيم also match.
- **Page markers.** P. 1716 holds only panels and tables, so it has no marker. Markers [p. 1717]–[p. 1724] are correct, at these splits: [p. 1718] inside the bracket at പരീക്ഷണമല്ലാതെ | മറ്റൊന്നുമല്ല; [p. 1719] at ഉദ്ദേ | ശിക്കുന്ന ("whom He *[p. 1719]* wills"); [p. 1720] before the commentary of v. 157, below the end of panel «157» and the table on p. 1720; [p. 1721] at അക്ഷരജ്ഞാനമില്ലാത്ത | പ്രവാചകൻ; [p. 1722] at എഴു | ന്നേൽപ്പിച്ചു, kept at the end of that clause; [p. 1723] at കാത്തിരുന്നുവെന്ന് | വ്യക്തമാണ്; [p. 1724] at നബി | തിരുമേനി, kept before "noble Prophet ﷺ".
- **Honorifics.** Counted on the images: (a) 22, ﷺ 19, (r) 4 (Ibn Taimiyyah, Rahmatullah al-Hindi, Sayyid Thana'ullahi, Imam Raghib). The English has the same. The text layer's "(-റ)" on p. 1723 is a text-layer artefact; the image has a plain (റ). On p. 1724 "നബി മുഖേന" has no ﷺ in the print, and "through the Prophet" has none either.

## Translator's points, decided on the images

1. End at v. 157: accepted (see Boundaries).
2. Bold Quran segments: all byte-exact (see above).
3. p. 1717 hypothetical أَتُهۡلِكُنَا بِمَا قَالَ.....: kept unbolded, because it is not a Quran text. The print joins بِمَاقَالَ. It also joins بِمَافَعَلَ in the real quotation just before it and in the table, so the join comes from this Arabic font's spacing. The vowels match the print. The space is kept, as in the bold 7:155 quotation. أَتُهۡلِكُنَا keeps the verse's form, which matches the print.
4. Dots: on the 300 dpi crops both sets of dots touch the left (final) end of the Arabic: "بِمَاقَالَ....." on p. 1717 and "قَالَ...." on p. 1718. Both are therefore kept after the Arabic. On p. 1718 the space between the bold Arabic and the dots was removed (correction 2).
5. Unbolded Arabic: checked (see above). The closing formulas stay bold and untranslated. On p. 1718 the print has no stop after والله الموفق; the stop belongs to the Malayalam sentence before it (correction 1).
6. Malayalam as printed: confirmed and kept (see Malayalam).
7. Table pairings: confirmed. رَجُلٗا is glossed in the singular (പുരുഷനെ), so the English is now "man" (correction 4). ٱلنَّبِيَّ "who is Nabi, who is prophet" is kept. The gloss explains the Arabic word with both the loanword നബി and the Malayalam പ്രവാചകൻ, and rendering both as "prophet" would lose that. The article is left out as in the Malayalam. Reviewer point below.
8. Renderings: സദാചാരം / ദുരാചാരം "good custom / evil custom" (Al-Baqarah part 27, Ali 'Imran 11); കഠിന കമ്പനം "severe quake" (Al-A'raf parts 07, 09); ശവം "carrion"; പന്നിമാംസം "swine-flesh"; ഗനീമത്ത് "ghanimah" (Ali 'Imran 09, 13); ശരീഅത്ത് "shari'ah" (13 uses, against 5 for "Shari'ah"); ധർമ യുദ്ധം "righteous war" (Al-Baqarah part 31); അനാചാര ദുരാചാരങ്ങൾ "wrong customs and evil customs". All are consistent. Bare തിരുമേനി on p. 1724 was changed to "the noble Prophet", as parts 08 and 13 have it (correction 6). ഉമ്മിയ്യായ "the Ummi" and കൈകടത്തലുകൾ "tamperings" are new (see New terms).
9. Bible passages: the English Bible names are kept (Moses, Jehovah, Sinai, Seir, Paran, Israel, Jesus, Elijah, Isaiah, Levites), as in Al-Ma'idah part 05 and Ali 'Imran part 20. The reference forms ("Deuteronomy: 18, at 15-18", "Book of Deuteronomy:33, at 1,2", "Genesis : 21, at 20,21", "John : 16, at 7 - 14", and the others) mirror the print. "I tell you on oath" for സത്യം ചെയ്തു പറയുന്നു is kept. The unclosed dash on p. 1718 ("Then -as most Quran commentators too say,") mirrors the print.
10. Supplied subjects: "We stated before" (p. 1717, the author), "He alerts" (p. 1719, Allah), "He stated / He has made it plain / He also specially singled out" (p. 1720, Allah in the verses), "it said / it says" (p. 1722, the Bible) and "We have described" (p. 1722) are kept, because each verb is active in the Malayalam. On p. 1724, "His decreeing" was changed to "The decreeing" (correction 7). The print does not say whose decree it was: the context, 2:54, has Musa (a) telling his people, at Allah's command. No other unprinted words were found.
11. "First opinion" (p. 1718) and "second opinion" (p. 1718) are left without a TN. On p. 1717 the majority view (a second journey after the calf) is stated first, so "the holders of the first opinion" are those who hold it. In the p. 1718 summary the same view is listed second, so "the second opinion seems more correct". Both sentences favour the same view; only the order of listing differs. This is a reviewer point.
12. p. 1723 "സയ്യിദ്ഥനാഉല്ലാഹി എന്ന മഖ്ദീതങ്ങളും(റ)": confirmed on the image (300 dpi). "the Makhdi Thangal called Sayyid Thana'ullahi too (r)" is kept: it follows the printed spelling, and the order follows English (the name "called …" after the title). The historical person is usually written Sayyid Sanaullah Makti Thangal. The English follows the print, with no TN.
13. p. 1724: the 2:185 gloss bracket is closed only by "(2: 185)". This mirrors the print, with no TN.
14. DOUBTs: both are kept (see below). The TN on p. 1721 was reworded (correction 10). Footnote placement, page markers and honorifics are confirmed (see above).

## Corrections made (before → after)

1. p. 1718: "**والله الموفق.**" → "**والله الموفق**". The print's stop stands after നിവൃത്തിയുള്ളൂ, which already has its stop in the English; there is none after the Arabic.
2. p. 1718: "قَالَ** ....(When" → "قَالَ**....(When". The printed dots touch the Arabic.
3. p. 1721: "Sinai (سِينا)" → "Sinai (سِينَا)". The print has a fatha on the ن.
4. v. 155 table: رَجُلٗا "men" → "man". The Malayalam is singular (പുരുഷനെ), as is the Arabic.
5. p. 1721: "Even so, in the Bible that exists," → "Even so, even in the Bible that exists,". The print has ബൈബ്ളിൽ പോലും.
6. p. 1724: "introducing that the noble one is that very prophet" → "introducing that the noble Prophet is that very prophet". This is bare തിരുമേനി, rendered as in Al-A'raf parts 08 and 13.
7. p. 1724: "His decreeing that the culprits must be killed" → "The decreeing that the culprits must be killed". No subject is printed (നിശ്ചയിച്ചത്), and the context does not settle whose decree is meant.
8. p. 1723 footnote: "at the same time" → "in the same period" (അതേ കാലത്ത്). "At the same time" could be read as "however".
9. Panel «157» en: "And he will (take off and) put down [relieve them of]" → "And he will (take down and) put down [relieve them of]". (ഇറക്കി) means "taking down"; the table glosses it "taking down".
10. p. 1721 TN reworded. Before: "the book prints എഴുന്നേൽപ്പിച്ചു (past, "raised up") here, while in the first part of the same quotation it prints എഴുന്നേൽപിച്ച്തരും ("will raise up"); Deuteronomy 18:18 reads "I will raise up"." After: "the book prints എഴുന്നേൽപ്പിച്ചു followed by a full stop, so it reads as past ("raised up"), while the first part of the same quotation has എഴുന്നേൽപിച്ച്തരും ("will raise up"). In the Malayalam Bible this word runs on into the next clause ("raising up … I will put"), and Deuteronomy 18:18 reads "I will raise up"." The -ച്ചു form is also a participle; the past reading comes only from the printed stop.
11. `part.json`: status "checked", checked_on 2026-12-28.

## Open DOUBTs and TNs

- DOUBT p. 1718 "ഈ ന്യായം കേവലം യുക്തമായി തോന്നുന്നുതാനും" ("quite apt" or "merely seems apt"). കേവലം is "merely" on p. 1715 (part 13). Here the author goes on to favour the same view, which suggests "quite, wholly". Kept.
- DOUBT p. 1722 കാര്യസ്ഥൻ "the Steward" (Bible: Comforter / Counsellor / Helper). Kept. The same word appears four times on this page, and every one is "Steward".
- TN p. 1721 എഴുന്നേൽപ്പിച്ചു (Deuteronomy 18:18), reworded (correction 10).

## New terms (for the reviewer)

- ഉമ്മിയ്യായ "the Ummi" (panel «157», with the printed gloss [അക്ഷരജ്ഞാനമില്ലാത്ത] "[unlettered]"); അക്ഷരജ്ഞാനമില്ലാത്ത "unlettered".
- കൈകടത്തലുകൾ "tamperings"; മാറ്റത്തിരുത്തലുകൾ "alterations and amendments"; മഹാസഭക്കാർ "the men of the great councils".
- കാര്യസ്ഥൻ "Steward" (DOUBT); സത്യത്തിന്റെ ആത്മാവ് "the Spirit of truth"; പരിശുദ്ധാത്മാവ് "the Holy Spirit"; ഫാറക്വലീത്വ "Faraqlit".
- പാടു മറിയുക "turn right about"; കവച്ചുവെക്കുക "surpass"; കെട്ടിക്കുടുക്കുകൾ "entangling shackles"; കുടുക്ക് "shackle".
- Bible references: ആവർത്തന പുസ്തകം "Book of Deuteronomy", ആവർത്തനം "Deuteronomy", ഉൽപത്തി "Genesis", യോഹന്നാൻ "John".

## Points for the reviewer

- ٱلنَّبِيَّ table gloss "who is Nabi, who is prophet": this keeps "Nabi" for the loanword നബി, so the two words of the gloss stay distinct. Everywhere else നബി is "the Prophet". Rizwin may prefer another form.
- pp. 1717–1718: "the first opinion" and "the second opinion" name the same majority view, because it is listed in a different order on each page (point 11).
- p. 1723: the Kerala author is usually known as Sayyid Sanaullah Makti Thangal. The English follows the printed spelling.
- p. 1722 marker: the page break falls inside എഴു | ന്നേൽപ്പിച്ചു, the last word of that clause. The marker stands after the TN at the end of the clause.

Note added when shipping: the sentence about the Malayalam Bible ("this word runs on into the next clause") was not checked against a copy of that Bible, so it was taken out of the TN. The TN now says only what the book prints and what Deuteronomy 18:18 reads in English.
