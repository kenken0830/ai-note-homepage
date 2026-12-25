import Image from "next/image";
import Link from "next/link";

import { FactoryDemo } from "./FactoryDemo";
import { StoreIntent } from "./StudioEvent";
import { LayoutLab, MinutesLab, VoiceLab } from "./StudioLab";
import { WorksShowcase } from "./WorksShowcase";
import { featuredStoreProduct } from "@/data/featuredStoreProduct";
import { publicWorks } from "@/lib/publicWorks";
import { projects, signalKit, studioLabels, yorubeFacts, yorubeSteps } from "@/data/studio";

const minutesGuideHref = "/ai-use-cases/meeting-notes-to-minutes";

export async function Studio({ en = false, works = false }: { en?: boolean; works?: boolean }) {
  const say = (ja: string, eng: string) => (en ? eng : ja);
  const label = (key: keyof typeof studioLabels) => studioLabels[key][en ? 1 : 0];
  const compare = en ? "/tools?lang=en" : "/tools";
  const more = en ? "/en/works" : "/works";
  const { lead } = await publicWorks();
  const navigation = [
    [say("映像を見る", "Watch"), "#screen"],
    [say("映像を相談する", "Commission a video"), en ? "/en/commission" : "/commission"],
    [say("3D素材を見る", "3D assets"), "#signal"],
    [say("お店を組み立てる", "Build a shop"), "#shop"],
    [say("仕事を自動化する", "Automate work"), "#tasks"],
    [say("11分野を比較", "Compare 11 fields"), compare],
  ];
  const otherProjects = projects.filter((item) => item[4] !== minutesGuideHref);

  return (
    <div className="studio" lang={en ? "en" : "ja"}>
      <section className="stage">
        {lead ? <Image src={lead.poster} alt={lead.alt[en ? 1 : 0]} width={1280} height={720} sizes="(max-width: 760px) 100vw, 67vw" priority /> : null}
        <div className="stageText">
          <p>{label("stage")}</p>
          <h1>{works ? say("作品と販売先", "Studio works") : "Tasmio AI"}</h1>
          <h2>{say("アニメ、曲の映像、3Dの街。", "Animation, music visuals and 3D places.")}</h2>
          {lead ? <p>{say("絵は「", "Shown: “") + lead.title[en ? 1 : 0] + say("」から", "”")}</p> : null}
          <div className="stageActions">
            <Link className="studioAction" href="#screen">
              {say("公開中の映像を見る", "Watch our films")} ↓
            </Link>
            <Link className="stageLink" href={en ? "/en/commission" : "/commission?from=site"}>
              {say("制作のご依頼　見本と価格", "Commission a video")} →
            </Link>
          </div>
        </div>
      </section>

      <nav className="studioNav" aria-label={say("やりたいこと", "Explore by task")}>
        {navigation.map(([text, url]) => (
          <Link key={url} href={url}>
            {text}
          </Link>
        ))}
      </nav>

      <section className="studioSection" id="screen">
        <small>{label("screen")}</small>
        <h2>{say("公開中の映像", "Watch our films")}</h2>
        <p>{say("再生を選ぶとYouTubeに接続します。", "The player connects to YouTube only when selected.")}</p>
        <WorksShowcase en={en} />
      </section>

      <section id="signal" className="studioPair">
        <div>
          <small>{label("signal")}</small>
          <h2>{say("SF通信装置の3D素材", "A sci-fi transmitter, ready to place")}</h2>
          <p>
            {say(
              "まず装置の青いレンズをカメラに向け、背景の明るさを下げます。次に横から見て、紫のフィンと壁が重ならない位置を探します。",
              "Start with the blue lens facing the camera. Dim the background and switch to a side view to check clearance around the fins.",
            )}
          </p>
          <p>
            {say(
              "購入前に、使うソフトで読み込める形式と利用条件を販売ページで確認してください。",
              "Check the listed formats and licence against your project before purchasing.",
            )}
          </p>
          <StoreIntent en={en} work="cqsa" href={signalKit}>
            {say("BOOTHで収録内容と価格を見る", "Check contents and price on BOOTH · Japanese")} ↗
          </StoreIntent>
        </div>
        <Image
          src="/d-studio/cqsa-cover.png"
          alt={say("青いレンズと紫のフィンを持つSF通信装置", "Sci-fi transmitter with a blue lens and violet fins")}
          width={1950}
          height={1300}
          sizes="(max-width: 760px) 100vw, 40rem"
        />
      </section>

      <section id="shop" className="studioPair">
        <div>
          <small>{label("shop")}</small>
          <h2>{say("棚をひとつ減らすと、何が見える？", "What changes with one fewer aisle?")}</h2>
          <p>
            {say(
              "視点を回し、入口から奥の冷蔵ケースまで見通せるか試してください。よるべマートは、床や壁、棚、商品小物を自分で配置できるコンビニ内装キットです。",
              "Rotate the sketch to check sightlines to the coolers. Yorube Mart is a modular shop kit with floors, walls, shelves and merchandise.",
            )}
          </p>
          <Link className="studioAction" href={(en ? "/en" : "") + "/works/yorube"}>
            {say("FBX 291本の内訳を見る", "See what’s in the 291 FBX files")} →
          </Link>
        </div>
        <LayoutLab en={en} />
      </section>

      <section id="tasks" className="studioSection">
        <small>{label("tasks")}</small>
        <h2>{say("次は、自分で試す", "Try it yourself")}</h2>
        <div className="studioLabs">
          <div>
            <FactoryDemo en={en} headingLevel="h3" />
          </div>
          <div>
            <MinutesLab en={en} headingLevel="h3" />
            <p>{say("リンク先の記事には広告が含まれます。", "Japanese guide · Contains an affiliate link.")}</p>
            <Link className="studioAction" href={minutesGuideHref}>
              {say("議事録の作り方とNottaの紹介を見る", "Read the minutes guide and Notta overview")} →
            </Link>
          </div>
        </div>
        {en && <VoiceLab en headingLevel="h3" />}
        <p>{say("リンク先の記事には広告が含まれます。", "Japanese guide · Contains an affiliate link.")}</p>
        <Link className="studioAction" href="/tools/elevenlabs">
          {say("ElevenLabsで台本の使用量を試算する", "Estimate ElevenLabs usage")} →
        </Link>
        <h3 className="studioListTitle">{say("ほかの作例と道具", "More to read and try")}</h3>
        <ul className="tm-index">
          {otherProjects.map(([j, e, jt, et, url]) => (
            <li key={url}>
              <a className="tm-index-row" href={url}>
                <span className="tm-index-meta">{say(j, e)}</span>
                <span className="tm-index-title">{say(jt, et)}</span>
                <span className="tm-index-arrow" aria-hidden="true">
                  {url.startsWith("/") ? "→" : "↗"}
                </span>
              </a>
            </li>
          ))}
        </ul>
        <div className="studioEnd">
          <Link className="studioAction" href={compare}>
            {say("11分野のツールと費用を比較", "Compare costs across 11 fields")} →
          </Link>
          {!works && <Link href={more}>{say("作品と販売先の一覧", "Browse works and stores")} →</Link>}
        </div>
      </section>
    </div>
  );
}

export function ShopGuide({ en = false }: { en?: boolean }) {
  const t = (ja: string, eng: string) => (en ? eng : ja);
  const pick = en ? 1 : 0;
  return (
    <main className="studio" lang={en ? "en" : "ja"}>
      <section className="studioSection">
        <small>{studioLabels.kit[pick]}</small>
        <h1>{t("よるべマート", "Yorube Mart")}</h1>
        <p>
          {t(
            "コンビニの内装を一から作る時間を減らし、棚の並びや店の雰囲気を自分で決めたい人へ。",
            "Build a Japanese convenience store from modular parts and set your own layout.",
          )}
        </p>
        <div className="studioPair">
          <LayoutLab en={en} />
          <div>
            <h2>{t("店内を組み立てる手順", "Build your first aisle")}</h2>
            <ol>
              {yorubeSteps.map((step) => (
                <li key={step[0]}>{step[pick]}</li>
              ))}
            </ol>
            <p>
              {t(
                "棚を増やしすぎると、入口から目的の場所が見えません。配置図で列を減らして確認できます。",
                "Too many shelves can obscure the back wall. Try removing a row in the sketch.",
              )}
            </p>
          </div>
        </div>
        <h2>{t("購入前に確認すること", "Before buying")}</h2>
        <dl className="tm-facts studioFacts">
          {yorubeFacts.map(([ja, eng, jaText, enText]) => (
            <div key={ja}>
              <dt>{t(ja, eng)}</dt>
              <dd>{t(jaText, enText)}</dd>
            </div>
          ))}
        </dl>
        <div className="studioEnd">
          {featuredStoreProduct && (
            <StoreIntent en={en} work="yorube" href={featuredStoreProduct.href}>
              {t("BOOTHでFBX版の販売条件を見る", "View the FBX edition on BOOTH · Japanese")} ↗
            </StoreIntent>
          )}
          <Link href={(en ? "/tools?lang=en" : "/tools") + "#3d"}>
            {t("自作する場合の3Dツール比較", "Compare tools to model your own")} →
          </Link>
        </div>
      </section>
    </main>
  );
}
