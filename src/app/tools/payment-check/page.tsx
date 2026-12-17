import type { Metadata } from "next";
import { ToolNext } from "@/components/ToolNext";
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
    <main className="tm-shell py-10 sm:py-14">
      <div className="max-w-5xl space-y-10 leading-7 text-stone-700">
        <header className="space-y-3 border-b border-stone-900 pb-6">
          <p className="tm-kicker">登録なしで使える計算ツール</p>
          <h1 className="text-3xl font-bold leading-tight text-stone-950 sm:text-[2.75rem]">入金チェック</h1>
          <p className="text-base leading-8 sm:text-lg">
            請求額と入金額を貼って、残っている金額を確かめます。
          </p>
        </header>

        <PaymentChecker />

        <ToolNext current="/tools/payment-check" />
      </div>
    </main>
  );
}
