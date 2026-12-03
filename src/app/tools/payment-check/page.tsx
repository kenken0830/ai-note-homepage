import type { Metadata } from "next";
import { PaymentChecker } from "./PaymentChecker";

const title = "無料の入金チェック｜請求額を貼って未入金・一部入金を確認";
const description = "請求額と入金額を2列で貼るだけ。未入金・一部入金・入金済みを判定し、残額を表示します。登録不要で、入力は送信も保存もしません。";
const canonical = "/tools/payment-check";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical, locale: "ja_JP", type: "website" },
  twitter: { title, description },
};

export default function PaymentCheckPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-10 px-5 py-10 leading-7 text-stone-700 sm:px-8 sm:py-14">
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <h1 className="text-2xl font-semibold leading-tight text-stone-950 sm:text-4xl">入金チェック</h1>
        <p className="text-base leading-8 sm:text-lg">
          請求額と入金額を貼って、残っている金額を確かめます。
        </p>
      </header>

      <PaymentChecker />
    </main>
  );
}
