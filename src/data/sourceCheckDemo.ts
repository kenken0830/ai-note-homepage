/**
 * 体験版（3問）の文。日本語と英語を同じ形で持つ。
 * 数字は架空の例。参加120・回答80・満足72 → 72÷80=90%、72÷120=60%。
 */
export type DemoQuestion = { id: string; question: string; options: string[]; correct: number; why: string };

export type DemoText = {
  lang: "ja" | "en";
  sourceTitle: string;
  sourceRows: [string, string][];
  draftTitle: string;
  draft: string;
  fictional: string;
  questions: DemoQuestion[];
  progress: (done: number, total: number) => string;
  left: (missing: number) => string;
  score: string;
  right: string;
  wrong: (answer: string) => string;
  correctMark: string;
  yourMark: string;
  result: (points: number, total: number) => string;
  fixedTitle: string;
  fixed: string;
  nextTitle: string;
  next: string[];
  again: string;
  privacy: string;
  noScript: string;
  answersTitle: string;
};

export const demoJa: DemoText = {
  lang: "ja",
  sourceTitle: "元の資料：体験会の集計メモ",
  sourceRows: [
    ["実施した月", "2026年2月"],
    ["参加した人", "120人"],
    ["回答した人", "80人"],
    ["「満足」と答えた人", "72人"],
    ["前の年の満足率", "記録なし"],
  ],
  draftTitle: "AIが書いた社内報の原稿",
  draft: "2026年4月の体験会には120人が参加しました。参加者の90％が満足と回答し、満足度は前年より上がりました。",
  fictional: "資料も原稿も、練習用に作った架空の例です。",
  questions: [
    {
      id: "month",
      question: "実施した月を、どうしますか？",
      options: ["4月のまま載せる", "集計メモに合わせて、2月に直す", "2月から4月までの開催として書く"],
      correct: 1,
      why: "資料にある月は2月です。4月に開いた、何か月も続けた、という記録はありません。",
    },
    {
      id: "base",
      question: "「90％」は、だれのうちの割合ですか？",
      options: ["参加した120人のうちの90％", "前の年に参加した人のうちの90％", "アンケートに答えた80人のうちの90％"],
      correct: 2,
      why: "72÷80で90％です。参加した120人を元にすると、72÷120で60％になります。答えなかった40人が満足したかは、分かりません。",
    },
    {
      id: "last-year",
      question: "「前年より上がりました」を、どうしますか？",
      options: ["比べられる記録が見つかるまで、消しておく", "90％は高いので、そのまま残す", "「大きく上がりました」に変える"],
      correct: 0,
      why: "前の年の数字が無いので、上がったか下がったかは言えません。見つかった時も、質問と、数えた人が同じかを確かめてから比べます。",
    },
  ],
  progress: (done, total) => `${total}問のうち${done}問に答えました`,
  left: (missing) => `あと${missing}問、答えを選んでください`,
  score: "採点して、直した例を見る",
  right: "正解です。",
  wrong: (answer) => `ちがいます。正解は「${answer}」です。`,
  correctMark: "正解",
  yourMark: "選んだ答え",
  result: (points, total) => `${total}問のうち、${points}問正解`,
  fixedTitle: "直した後の原稿",
  fixed: "2026年2月の体験会には120人が参加しました。アンケートに答えた80人のうち、72人（90％）が「満足」と答えました。",
  nextTitle: "次の原稿でも見る3つ",
  next: ["日付は、元の資料に戻って確かめる", "割合は、何人のうちの何人かを一緒に書く", "比べる数字が無い時は、「上がった」「下がった」と書かない"],
  again: "もう一度やってみる",
  privacy: "採点は、この画面の中だけで行います。どれを選んだか、何問合ったかは、送りも残しもしません。この練習について数えるのは、始めた回数、採点した回数、下のボタンが押された回数だけです。ページが見られた数は、ほかのページと同じように集計しています。",
  noScript: "この画面では、採点のボタンが動きません。答えと理由は、下でそのまま読めます。",
  answersTitle: "答えと理由",
};

export const demoEn: DemoText = {
  lang: "en",
  sourceTitle: "Source: tally sheet for a trial session",
  sourceRows: [
    ["Month held", "February 2026"],
    ["Attended", "120 people"],
    ["Answered the survey", "80 people"],
    ["Answered “satisfied”", "72 people"],
    ["Satisfaction last year", "No record"],
  ],
  draftTitle: "Draft for the staff newsletter, written by AI",
  draft: "The trial session in April 2026 drew 120 people. 90% of attendees said they were satisfied, up from last year.",
  fictional: "The source and the draft are both made up for practice.",
  questions: [
    {
      id: "month",
      question: "What should happen to the month?",
      options: ["Leave it as April", "Change it to February, as in the tally sheet", "Say the session ran from February to April"],
      correct: 1,
      why: "The source says February. Nothing in it supports an April session or one that ran for months.",
    },
    {
      id: "base",
      question: "90% of whom?",
      options: ["Of the 120 people who attended", "Of last year’s attendees", "Of the 80 people who answered the survey"],
      correct: 2,
      why: "72 ÷ 80 is 90%. Out of all 120 attendees it would be 72 ÷ 120, or 60%. We do not know how the 40 people who did not answer felt.",
    },
    {
      id: "last-year",
      question: "What should happen to “up from last year”?",
      options: [
        "Take it out until there is a record to compare with",
        "Keep it, because 90% is high",
        "Change it to “up sharply”",
      ],
      correct: 0,
      why: "There is no figure for last year, so nobody can say it rose. If you find one, check that the question and the group counted were the same before comparing.",
    },
  ],
  progress: (done, total) => `${done} of ${total} answered`,
  left: (missing) => `Choose an answer for ${missing} more ${missing === 1 ? "question" : "questions"}`,
  score: "Check my answers",
  right: "Correct.",
  wrong: (answer) => `Not quite. The answer is “${answer}”.`,
  correctMark: "Correct answer",
  yourMark: "Your choice",
  result: (points, total) => `${points} of ${total} correct`,
  fixedTitle: "The corrected draft",
  fixed: "The trial session in February 2026 drew 120 people. Of the 80 who answered the survey, 72 (90%) said they were satisfied.",
  nextTitle: "Three checks for your next draft",
  next: [
    "Go back to the source for every date",
    "Write a percentage together with the count and the total",
    "Without a figure to compare with, do not write “up” or “down”",
  ],
  again: "Try again",
  privacy: "Scoring happens on this screen only. What you chose and how many you got right are neither sent nor saved. For this exercise we count only how often it is started, how often it is scored, and how often the button below is pressed. Page views are counted as on the rest of the site.",
  noScript: "The scoring button does not work on this screen. You can read the answers and reasons below.",
  answersTitle: "Answers and reasons",
};
