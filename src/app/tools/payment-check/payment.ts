export const paymentLabels = {
  unpaid: "未入金",
  part: "一部入金",
  paid: "入金済み",
  review: "要確認",
  over: "過入金",
} as const;

type PaymentState = keyof typeof paymentLabels;

export type PaymentResult = {
  row: number;
  bill: number | null;
  paid: number | null;
  left: number | null;
  state: PaymentState;
};

function columns(line: string): string[] {
  if (line.includes("\t")) return line.split("\t");
  const match = line.match(/^\s*("[^"]*"|[^",]*?)\s*,\s*("[^"]*"|[^",]*?)\s*$/);
  if (match) return match.slice(1).map((value) => value.replace(/^"(.*)"$/, "$1"));
  return line.includes(",") ? [] : [line, ""];
}

function amount(value: string): number | null {
  const text = value.normalize("NFKC").trim().replace(/^¥\s*/, "").replace(/\s*円$/, "");
  if (!/^(?:\d+|\d{1,3}(?:,\d{3})+)$/.test(text)) return null;
  const number = Number(text.replaceAll(",", ""));
  return number <= 999_999_999_999 ? number : null;
}

function judge(values: string[], row: number): PaymentResult {
  const bill = values.length === 2 ? amount(values[0]) : null;
  const paid = values.length === 2 ? amount(values[1]) : null;
  let state: PaymentState = "review";
  let left = null;

  if (bill !== null && paid !== null) {
    if (paid > bill) {
      state = "over";
    } else {
      left = bill - paid;
      state = left === 0 ? "paid" : paid === 0 ? "unpaid" : "part";
    }
  }

  return { row, bill, paid, left, state };
}

export function checkPayments(input: string): PaymentResult[] {
  const entries: PaymentResult[] = [];
  let atStart = true;

  for (const [index, line] of input.split(/\r\n|\n|\r/).entries()) {
    if (!line.trim()) continue;
    const values = columns(line);
    const [billHeader, paidHeader] = values.map((value) => value.trim());
    const isHeader = values.length === 2 && billHeader === "請求額" &&
      (paidHeader === "入金額" || paidHeader === "確認した入金額");

    if (!atStart || !isHeader) entries.push(judge(values, index + 1));
    atStart = false;
  }

  return entries;
}
