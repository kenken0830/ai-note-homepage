import Link from "next/link";
import { footerNavigation } from "@/data/navigation";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-stone-950 px-5 py-12 text-white sm:px-8">
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="text-xl font-bold">{siteConfig.name}</p>
          <p className="mt-3 max-w-lg leading-7 text-stone-300">
            仕事で使うAIの手順、プロンプト、確認ポイントを、やりたいことから探せる実践ガイドです。
          </p>
          <nav aria-label="運営YouTubeチャンネル" className="mt-5">
            <p className="text-sm font-semibold">運営YouTubeチャンネル</p>
            <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-stone-300">
              {siteConfig.youtubeChannels.map(({ name, url }) => (
                <li key={url}>
                  <a href={url} target="_blank" rel="noopener" className="underline hover:text-teal-200">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <nav className="grid grid-cols-2 gap-3 text-sm font-semibold text-stone-300 sm:grid-cols-3">
          {footerNavigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-teal-200">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
