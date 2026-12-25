import { siteConfig } from "@/config/site";
import type { Platform } from "@/types/content";

export const platforms: Platform[] = [
  {
    id: "note",
    name: "note",
    role: "日本語の実践マガジン",
    url: siteConfig.links.note,
    description:
      "AIニュース、ChatGPT活用、仕事効率化を、日々の行動に落とし込める記事として届けます。",
    cadence: "週2-4本",
    contentTypes: ["解説記事", "活用ログ", "買い切り有料記事"],
    primaryCta: "noteを読む",
    homepagePath: "/library",
  },
  {
    id: "zenn",
    name: "Zenn",
    role: "技術者向けの実装知",
    url: siteConfig.links.zenn,
    description:
      "AIワークフロー、プロンプト設計、GitHub連携など、開発者が再現できる形で整理します。",
    cadence: "月2本",
    contentTypes: ["技術記事", "Zenn本", "コード付き解説"],
    primaryCta: "Zenn記事を見る",
    homepagePath: "/library",
  },
  {
    id: "medium",
    name: "Medium",
    role: "英語圏への入口",
    url: siteConfig.links.medium,
    description:
      "英語で仕事の進め方やAIの活用事例を紹介します。",
    cadence: "月1-2本",
    contentTypes: ["English essays", "Case studies", "Workflow notes"],
    primaryCta: "Mediumを開く",
    homepagePath: "/en",
  },
  {
    id: "booth",
    name: "BOOTH",
    role: "3D素材の販売",
    url: siteConfig.links.booth,
    description:
      "コンビニの内装やゲーム用のパーツを販売しています。",
    cadence: "商品追加ごと",
    contentTypes: ["3D素材", "ゲーム用パーツ"],
    primaryCta: "商品を見る",
    homepagePath: "/products",
  },
  {
    id: "github",
    name: "GitHub",
    role: "公開キットと実装サンプル",
    url: siteConfig.links.github,
    description:
      "技術者向けスターター、記事連動のサンプル、サイト改善履歴を公開する置き場です。",
    cadence: "更新時",
    contentTypes: ["サンプルコード", "テンプレート", "ドキュメント"],
    primaryCta: "GitHubを見る",
    homepagePath: "/products",
  },
  {
    id: "x",
    name: "X",
    role: "発見と速報",
    url: siteConfig.links.x,
    description:
      "短い気づき、ニュース速報、記事の入口を流し、詳しい解説は本店へ戻します。",
    cadence: "随時",
    contentTypes: ["短文メモ", "記事告知", "ニュース反応"],
    primaryCta: "Xをフォロー",
    homepagePath: "/start",
  },
  {
    id: "youtube",
    name: siteConfig.youtubeChannels[0].name,
    role: "YouTube",
    url: siteConfig.youtubeChannels[0].url,
    description: "「もしも」を先に計算し、その数字に合わせた3Dの映像で見せます。",
    cadence: "随時",
    contentTypes: ["長い動画", "ショート動画"],
    primaryCta: "YouTubeを見る",
    homepagePath: "/works",
  },
  {
    id: "youtube-anime",
    name: siteConfig.youtubeChannels[1].name,
    role: "YouTube",
    url: siteConfig.youtubeChannels[1].url,
    description: "5分ほどの物語のアニメです。声は日本語です。",
    cadence: "随時",
    contentTypes: ["短編アニメ"],
    primaryCta: "YouTubeを見る",
    homepagePath: "/works",
  },
  {
    id: "newsletter",
    name: "Newsletter",
    role: "無料DL後の学習導線",
    url: siteConfig.links.newsletter,
    description:
      "無料キットの使い方から、有料note、買い切りテンプレートまで段階的に案内します。",
    cadence: "ステップ配信",
    contentTypes: ["無料キット", "導入メール", "商品案内"],
    primaryCta: "メルマガ登録",
    homepagePath: "/newsletter",
  },
];

export const primaryPlatforms = platforms.filter((platform) =>
  ["note", "zenn", "medium", "booth", "github", "x", "youtube", "newsletter"].includes(
    platform.id,
  ),
);
