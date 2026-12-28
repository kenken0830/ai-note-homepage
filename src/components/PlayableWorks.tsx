import Image from "next/image";
import { CtaButton } from "@/components/CtaButton";

// 公開中のゲームと3Dの小物。出してある物だけを載せる。
const items = [
  {
    id: "cats",
    image: "/ai-company/cat-tower.webp",
    url: "https://www.roblox.com/games/134349100658775",
    ja: ["ねこをつんで月まで！", "落ちてくるねこを重ねて、月まで届くタワーを作るゲームです。", "Robloxで遊ぶ", "丘の前に積み上がったねこ"],
    en: ["Stack Cats to the Moon!", "Stack the falling cats and see if your tower can reach the moon.", "Play on Roblox", "A tower of cats in front of green hills"],
  },
  {
    id: "mochi",
    image: "/ai-company/mochi.webp",
    url: "https://www.roblox.com/games/115711727795040",
    ja: ["もちもち牧場", "牧場のまんなかで、みんなでひとつのモチを育てるゲームです。", "Robloxで遊ぶ", "青空の下でこちらを見ているピンクのモチ"],
    en: ["Giant Mochi Meadow", "Grow one giant mochi together in a sunny meadow.", "Play on Roblox", "A round pink mochi under a blue sky"],
  },
  {
    id: "season",
    image: "/works/season.webp",
    url: "https://d-studio.booth.pm/items/9494259",
    ja: ["モチの季節の小物", "雪だるまや桜の枝など、VRChat（PC版）向けの3Dの小物10点です。動きはUnityで確かめました。VRChatの中ではまだ試していません。", "BOOTHで見る", "雪だるまやチョコの箱など、季節の小物10点"],
    en: ["Mochi’s Seasonal Props", "Ten seasonal 3D props for VRChat on PC, from a snowman to a cherry blossom branch. Checked in Unity, not yet inside VRChat. The store page is in Japanese.", "View on BOOTH", "Ten seasonal props including a snowman and a box of chocolates"],
  },
] as const;

export function PlayableWorks({ en = false }: { en?: boolean }) {
  return (
    <div className="mt-8 grid gap-8 md:grid-cols-3">
      {items.map((item) => {
        const [title, text, cta, alt] = en ? item.en : item.ja;
        return (
          <article key={item.id} className="flex flex-col">
            <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-stone-100">
              <Image src={item.image} alt={alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-stone-950">{title}</h3>
            <p className="mt-1 text-sm leading-7 text-stone-600">{text}</p>
            <CtaButton href={item.url} variant="secondary" purpose="store" trackingId={`works_play_${item.id}`} className="mt-4 self-start">
              {cta}
            </CtaButton>
          </article>
        );
      })}
    </div>
  );
}
