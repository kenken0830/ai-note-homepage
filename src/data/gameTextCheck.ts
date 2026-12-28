/** 日英のゲームの文の点検（/tools/game-text-check と /en/tools/game-text-check）の文と行き先。 */
export const gameTextCheckApp = "/game-text-check/game-text-check.html";

export const gameTextCheckCopy = {
  ja: {
    title: "ゲームの文字あふれ点検｜日本語と英語の文が枠に入るか",
    description:
      "文の表とゲームのフォントを選ぶと、枠に入らない文、フォントに無い字、訳でこわれた印を行の番号で見せます。登録不要。文は外へ送りません。",
    kicker: "ゲームの文字あふれ点検（登録なし）",
    h1: ["この文、", "ゲームの枠に", "入りますか？"],
    lead: "英語版や日本語版を足した、個人のゲームのための道具です。文の表を開くと、直す所が行の番号で並びます。",
    open: "道具を開く",
    sample: "見本のゲームで結果を見る",
    openHref: `${gameTextCheckApp}?lang=ja`,
    sampleHref: `${gameTextCheckApp}?sample&lang=ja`,
    picture: {
      large: { src: "/game-text-check/box-ja-l.webp", width: 1360, height: 758 },
      small: { src: "/game-text-check/box-ja-s.webp", width: 724, height: 906 },
      alt: "見本の結果。幅200pxの枠に、280pxのアイテムの名前が入らず、「白い羽根」が枠の外に出ている。その下では、3行の枠に4行の会話が入らず、最後の行が枠の下に出ている",
      caption: "見本のゲームの結果。枠は自分で入れた大きさ、文字は選んだフォントの幅です。",
    },
    findsHeading: "分かる事",
    finds: [
      ["枠に入るか", "枠の幅・行の数・字の大きさを入れると、はみ出す文を枠の絵で見せます。この点検は、最初の20行までです。"],
      ["字がフォントにあるか", "ゲームのフォントを選ぶと、足りない字を並べます。"],
      ["印とタグがこわれていないか", "{0}、{name}、%s、色のタグなどを、元の文と比べます。"],
      ["日本語としておかしい字が無いか", "中国語の形の漢字、半角カタカナ、「。」で始まる行を見つけます。"],
      ["訳がそろっているか", "空の訳、英語のままの文、数字のちがい、アイテムの名前の訳のゆれを見つけます。"],
    ],
    useHeading: "使い方",
    use: [
      "文の表を選びます。CSV・TSV・JSON・PO・Ren'Pyの訳のファイルが読めます。",
      "ゲームのフォントと、文字の枠の大きさを入れます。無くても、ほかの点検は動きます。",
      "「点検する」を押します。結果は、英語と日本語が両方入った1枚のHTMLで保存できます。",
    ],
    limitsHeading: "しない事と、気をつける事",
    limits: [
      "訳が正しいか、自然かは決めません。最後は人が読んでください。",
      "翻訳はしません。元のファイルも変えません。",
      "日本語でも使う字が、中国語のつもりで残っていても見つけられません。",
      "幅はフォントのファイルから計算します。字の間の細かい調整や、途中で字の大きさが変わる文は測りません。少し余裕を見てください。",
      "Excelのファイル、WOFFのフォント、RPGツクールのプロジェクトは、そのままでは開けません。",
      "パソコンで使う道具です。",
    ],
    testHeading: "確かめた物と、確かめていない物",
    test: [
      "確かめた物: Unity 2022.3.22f1とTextMeshPro 3.0.6。自分たちのゲーム2本の文から作った36,176通りのうち、36,153通りで行の数が同じでした。Windowsのフォント4組で、2026年12月28日に比べました。",
      "幅のちがいは、日本語で最大1%、英語で最大5.2%でした。Unityが、英語などの字の間をつめるためです。ほかのフォントや設定では、ちがう事があります。",
      "確かめていない物: Unity 6、Godot、Ren'Py、RPGツクールの画面での幅。Safari、Firefox、本物のスマホで道具が動くか。道具を動かして確かめたのは、WindowsのChromiumだけです。",
    ],
    privacyHeading: "文は送りません",
    privacy:
      "点検はブラウザの中だけで動きます。選んだ文やフォントを送る仕組みはなく、道具のページ自体にも、外への通信を止める設定を入れています。登録もいりません。",
    ai: "この道具とページは、AIと一緒に作り、文もAIと一緒に書いています。道具の中にAIは入っていません。",
  },
  en: {
    title: "Game Text Overflow Checker | Japanese and English game text",
    description:
      "Open your text table and game font. See which lines do not fit the box, which characters the font lacks and which markers broke. No sign-up, nothing is sent.",
    kicker: "Game Text Overflow Checker, no sign-up",
    h1: ["Will this line", "fit the box", "in your game?"],
    lead: "For solo developers who added Japanese or English to a game. Open your text table and get the lines to fix, by row number.",
    open: "Open the tool",
    sample: "See a report for a sample game",
    openHref: gameTextCheckApp,
    sampleHref: `${gameTextCheckApp}?sample`,
    picture: {
      large: { src: "/game-text-check/box-en-l.webp", width: 1360, height: 760 },
      small: { src: "/game-text-check/box-en-s.webp", width: 724, height: 906 },
      alt: "Report for the sample game. A Japanese item name 280 px wide runs out of a 200 px box. Below it, a line of dialogue needs 4 lines in a box that holds 3, so the last line falls below the box",
      caption: "From the sample game. You type the box size; the letters have the width they have in your font.",
    },
    findsHeading: "What it tells you",
    finds: [
      ["Does it fit?", "Type the width, lines and font size of your text box. Lines that do not fit are drawn in the box. This check covers the first 20 rows."],
      ["Does the font have every character?", "Choose your game font and get a list of the missing ones."],
      ["Did a marker or tag break?", "{0}, {name}, %s and colour tags are compared with the source text."],
      ["Does the Japanese look wrong?", "It finds Chinese forms of kanji, half-width katakana and lines that start with 。 or 、."],
      ["Is the translation complete?", "It finds empty cells, sentences left in English, numbers that differ and item names translated in two ways."],
    ],
    useHeading: "How to use it",
    use: [
      "Choose your text table: CSV, TSV, JSON, PO or a Ren'Py translation file.",
      "Add your game font and the size of your text boxes. The other checks work without them.",
      "Press “Check the text”. You can save the report as one HTML file with both English and Japanese inside, and send it to your translator.",
    ],
    limitsHeading: "What it does not do",
    limits: [
      "It does not judge whether a translation is correct or natural. A person who reads Japanese still has to do that.",
      "It does not translate, and it does not change your file.",
      "It cannot tell when a character that Japanese also uses was left there by a Chinese translation.",
      "Widths come from the font file. Kerning, letter spacing and size tags are not measured, so leave a little room.",
      "Excel files, WOFF fonts and RPG Maker projects cannot be opened directly.",
      "It is made for a computer.",
    ],
    testHeading: "What was tested, and what was not",
    test: [
      "Tested: Unity 2022.3.22f1 with TextMeshPro 3.0.6. The number of lines was the same in 36,153 of 36,176 cases made from the text of two of our own games, with four sets of Windows fonts, on December 28, 2026.",
      "Widths differed by up to 1% in Japanese and 5.2% in English, because Unity moves some letter pairs closer together. Other fonts and settings may give other results.",
      "Not tested: widths in Unity 6, Godot, Ren'Py and RPG Maker, and the tool itself in Safari, Firefox or on a real phone. I ran the tool in Chromium on Windows only.",
    ],
    privacyHeading: "Your text is not sent",
    privacy:
      "The check runs inside your browser. The tool has no code that sends your text or font, and its page tells the browser to block outside connections. There is no account.",
    ai: "I made this tool and page with the help of AI. The tool itself contains no AI.",
  },
} as const;
