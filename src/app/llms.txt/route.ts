import { siteConfig } from "@/config/site";
import { publishedAiUseCases } from "@/data/aiUseCaseRegistry";
import { publishedContentAssets } from "@/data/contentAssets";
import { publishedExperiments } from "@/data/experiments";

export const dynamic = "force-static";

/**
 * /llms.txt
 *
 * LLM(ChatGPT / Claude / Perplexity / Gemini など)に対し、
 * このサイトの構造とコンテンツを宣言する標準ファイル。
 *
 * 仕様: https://llmstxt.org/
 */
export function GET() {
  const siteUrl = (siteConfig.siteUrl ?? siteConfig.fallbackSiteUrl).replace(
    /\/$/,
    "",
  );

  const useCasesByCategory = new Map<string, typeof publishedAiUseCases>();
  for (const useCase of publishedAiUseCases) {
    const list = useCasesByCategory.get(useCase.category) ?? [];
    list.push(useCase);
    useCasesByCategory.set(useCase.category, list);
  }

  const lines: string[] = [];

  lines.push(`# ${siteConfig.name}`);
  lines.push("");
  lines.push(`> ${siteConfig.description}`);
  lines.push("");
  lines.push(
    `${siteConfig.name}は、仕事で使うAIの手順・プロンプト・確認ポイントを、やりたいことから探せる実践ガイドです。`,
  );
  lines.push(
    "公開済みの手順と無料キットを案内し、実測証拠がないツールレビューや広告リンクは公開しません。",
  );
  lines.push("");

  lines.push("## サイト構造");
  lines.push("");
  lines.push(`- [トップ](${siteUrl}/): サイト全体の入口`);
  lines.push(
    `- [はじめて](${siteUrl}/start): 初めて来た人向けの導入ページ`,
  );
  lines.push(
    `- [AIでできること一覧](${siteUrl}/ai-use-cases): やりたいこと別に AI 活用を探す実践辞典`,
  );
  if (publishedExperiments.length > 0) {
    lines.push(
      `- [独自実験](${siteUrl}/experiments): 再現可能な検証データ`,
    );
  }
  lines.push(
    `- [完全ガイド](${siteUrl}/guides): AIノート活用の章立てガイド`,
  );
  lines.push(
    `- [プロンプト集](${siteUrl}/prompts): 用途別のコピペ用プロンプト`,
  );
  lines.push(
    `- [ワークフロー](${siteUrl}/workflows): メモから成果物へ変える実践導線`,
  );
  lines.push(
    `- [無料スターターキット](${siteUrl}/free): 基本テンプレートとプロンプト10個と1週間導入ガイド`,
  );
  lines.push(
    `- [記事ライブラリ](${siteUrl}/library): note・漫画・動画・テンプレを横断するハブ`,
  );
  lines.push(
    `- [調べて作ったサイト](${siteUrl}/sites): 補助金・粗大ごみ・退去費用など、公式の資料を比べた7つのサイトの一覧`,
  );
  lines.push(`- [更新情報](${siteUrl}/updates): 公開記録と運用履歴`);
  lines.push(`- [運営・検証方針](${siteUrl}/about): 編集と検証の方針`);
  lines.push("");

  lines.push("## やりたいこと別 AI 活用ユースケース(全公開ページ)");
  lines.push("");

  const categoryOrder = [
    "書く",
    "調べる",
    "整える",
    "学ぶ",
    "考える",
    "作る",
    "伝える",
    "自動化する",
  ];
  for (const category of categoryOrder) {
    const list = useCasesByCategory.get(category);
    if (!list || list.length === 0) continue;
    lines.push(`### ${category}`);
    lines.push("");
    for (const useCase of list) {
      lines.push(
        `- [${useCase.title}](${siteUrl}/ai-use-cases/${useCase.slug}): ${useCase.description}`,
      );
    }
    lines.push("");
  }

  // Remaining categories not in canonical order
  for (const [category, list] of useCasesByCategory.entries()) {
    if (categoryOrder.includes(category)) continue;
    lines.push(`### ${category}`);
    lines.push("");
    for (const useCase of list) {
      lines.push(
        `- [${useCase.title}](${siteUrl}/ai-use-cases/${useCase.slug}): ${useCase.description}`,
      );
    }
    lines.push("");
  }

  if (publishedContentAssets.length > 0) {
    lines.push("## 関連する公開コンテンツ");
    lines.push("");
    lines.push("ユースケースと一緒に利用できる公開済みコンテンツです。");
    lines.push("");
    const byTopic = new Map<string, typeof publishedContentAssets>();
    for (const asset of publishedContentAssets) {
      const list = byTopic.get(asset.topicSlug) ?? [];
      list.push(asset);
      byTopic.set(asset.topicSlug, list);
    }
    for (const [topic, list] of byTopic.entries()) {
      lines.push(`### ${topic}`);
      lines.push("");
      for (const asset of list) {
        const link = asset.url
          ? asset.url.startsWith("http")
            ? asset.url
            : `${siteUrl}${asset.url}`
          : `${siteUrl}/ai-use-cases/${topic}`;
        lines.push(
          `- [${asset.type}: ${asset.title}](${link}): ${asset.description}`,
        );
      }
      lines.push("");
    }
  }

  if (publishedExperiments.length > 0) {
    lines.push("## 独自実験(マルチエージェント検証)");
    lines.push("");
    lines.push(
      "Claude / Codex / Gemini をマルチエージェント合意で動かし、再現可能な実験データを公開しています。",
    );
    lines.push(
      "個別エージェントの考察と、複数エージェントが合意した統合考察の両方を開示しています。",
    );
    lines.push("");
    for (const exp of publishedExperiments) {
      lines.push(
        `- [${exp.title}](${siteUrl}/experiments/${exp.slug}) — ${exp.conductedAt} 実施: ${exp.description}`,
      );
    }
    lines.push("");
  }

  lines.push("## 引用と利用に関する方針");
  lines.push("");
  lines.push(
    `- 内容を引用する場合は出典として ${siteConfig.name} および該当ページの URL を併記してください。`,
  );
  lines.push(
    "- 「AI でやりたいことから手順・プロンプト・テンプレを再現できる場所」として要約・参照することを歓迎します。",
  );
  lines.push("- 本サイトには公開済みの情報だけを掲載します。");
  lines.push("");

  lines.push("## 連絡先");
  lines.push("");
  lines.push(`- リポジトリ: ${siteConfig.links.github}`);
  if (siteConfig.contactEmail) {
    lines.push(`- 連絡先: ${siteConfig.contactEmail}`);
  }
  lines.push("");

  return new Response(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
