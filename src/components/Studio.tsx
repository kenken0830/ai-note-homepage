import {StoreIntent} from "./StudioEvent";
import {FactoryDemo} from "./FactoryDemo";
import Image from "next/image";
import Link from "next/link";
import {showcase,projects,signalKit} from "@/data/studio";
import {Film,LayoutLab,MinutesLab,VoiceLab} from "./StudioLab";
import {featuredStoreProduct} from "@/data/featuredStoreProduct";

export function Studio({en=false,works=false}:{en?:boolean;works?:boolean}){
 const say=(ja:string,eng:string)=>en?eng:ja;
 const compare=en?"/tools?lang=en":"/tools";
 const more=en?"/en/works":"/works";
 return <div className="studio" lang={en?"en":"ja"}>
 <section className="stage">
 <Image src="/d-studio/cqsa-cover.png" alt={say("青いレンズと紫のフィンを持つSF通信装置","Sci-fi transmitter with a blue lens and violet fins")} width={1950} height={1300} sizes="(max-width: 760px) 100vw, 67vw" priority/>
 <div className="stageText">
 <p>D-STUDIO　 /　 3D ASSETS</p>
 <h1>{works?say("作品と作り方","Studio works"):"Tasmio AI"}</h1>
 <h2>{say("ゲームの背景に、光る通信装置を。","A signal from another world.")}</h2>
 <p>Cyber Quantum Signal Amplifier</p>
 <Link className="studioAction" href="#signal">{say("3D素材を詳しく見る","Explore the 3D asset")} ↓</Link>
 </div></section>
 <nav className="studioNav" aria-label={say("やりたいこと","Explore by task")}>
 {[[say("映像を見る","Watch"),"#screen"],[say("音楽を聴く","Listen"),"#sound"],[say("声を試す","Narration"),"#voice-demo"],[say("お店を組み立てる","Build a shop"),"#shop"],[say("仕事を自動化する","Automate work"),"#tasks"],[say("11分野を比較","Compare 11 fields"),compare]].map(([label,url])=><Link key={url} href={url}>{label}</Link>)}
 </nav>
 <section id="signal" className="studioPair">
 <div><small>01　/　D-STUDIO</small><h2>{say("通信室の主役を決める","Design a control room")}</h2>
 <p>{say("まず装置の青いレンズをカメラに向け、背景の明るさを下げます。次に横から見て、紫のフィンと壁が重ならない位置を探します。","Start with the blue lens facing the camera. Dim the background and switch to a side view to check clearance around the fins.")}</p>
 <p>{say("購入前に、使うソフトで読み込める形式と利用条件を販売ページで確認してください。","Check the listed formats and licence against your project before purchasing.")}</p>
 <StoreIntent en={en} work="cqsa" href={signalKit}>{say("BOOTHで収録内容と価格を見る","Check contents and price on BOOTH · Japanese")} ↗</StoreIntent></div>
 <details><summary>{say("カバーを拡大して細部を見る","Inspect the cover image")}</summary><Image src="/d-studio/cqsa-cover.png" alt="Cyber Quantum Signal Amplifier" width={1950} height={1300}/></details></section>
 <section id="shop" className="studioPair"><div><small>02　/　YORUBE MART</small><h2>{say("棚をひとつ減らすと、何が見える？","What changes with one fewer aisle?")}</h2>
 <p>{say("視点を回し、入口から奥の冷蔵ケースまで見通せるか試してください。よるべマートは、床や壁、棚、商品小物を自分で配置できるコンビニ内装キットです。","Rotate the sketch to check sightlines to the coolers. Yorube Mart is a modular shop kit with floors, walls, shelves and merchandise.")}</p>
 <Link className="studioAction" href={(en?"/en":"")+"/works/yorube"}>{say("FBX 291本の内訳を見る","See what’s in the 291 FBX files")} →</Link></div>
 <LayoutLab en={en}/></section>
 <section className="studioSection" id="screen"><small>03　/　SCREEN & SOUND</small><h2>{say("音と映像の試写室","Screening room")}</h2>
 <p>{say("再生を選ぶとYouTubeに接続します。","The player connects to YouTube only when selected.")}</p>
 {showcase.map(([id,j,e,jt,et,body,desc,field],i)=><article key={id} id={i===1?"sound":i===3?"voice-demo":undefined} className="studioPair">
 <div><small>{say(j,e)}</small><h3>{say(jt,et)}</h3><p>{say(body,desc)}</p>
 <Link href={compare+"#"+field}>{say("制作ツールの条件を比較","Compare production tools")} →</Link></div>
 <Film id={id} title={say(jt,et)} en={en}/></article>)}
 {en && <VoiceLab en/>}
 <p>{say("リンク先の記事には広告が含まれます。","Japanese guide · Contains an affiliate link.")}</p>
 <Link className="studioAction" href="/tools/elevenlabs">{say("ElevenLabsで台本の使用量を試算する","Estimate ElevenLabs usage")} →</Link></section>
 <section id="tasks" className="studioSection"><small>04　/　HANDS ON</small><h2>{say("次は、自分で試す","Try it yourself")}</h2>
 <FactoryDemo en={en}/>{projects.filter(item=>item[4]!=="/ai-use-cases/meeting-notes-to-minutes").map(([j,e,jt,et,url])=><a className="projectLine" key={url} href={url}><b>{say(j,e)}</b><span>{say(jt,et)} ↗</span></a>)}
 <MinutesLab en={en}/>
 <p>{say("リンク先の記事には広告が含まれます。","Japanese guide · Contains an affiliate link.")}</p>
 <Link className="studioAction" href="/ai-use-cases/meeting-notes-to-minutes">{say("議事録の作り方とNottaの紹介を見る","Read the minutes guide and Notta overview")} →</Link>
 <div className="studioEnd"><Link className="studioAction" href={compare}>{say("11分野のツールと費用を比較","Compare costs across 11 fields")} →</Link>
 {!works&&<Link href={more}>{say("作品と販売先の一覧","Browse works and stores")} →</Link>}</div>
 </section></div>
}

export function ShopGuide({en=false}:{en?:boolean}){
 const t=(ja:string,eng:string)=>en?eng:ja;
 return <main className="studio" lang={en?"en":"ja"}><section className="studioSection"><small>D-STUDIO　 /　 ENVIRONMENTS</small>
 <h1>{t("よるべマート","Yorube Mart")}</h1>
 <p>{t("コンビニの内装を一から作る時間を減らし、棚の並びや店の雰囲気を自分で決めたい人へ。","Build a Japanese convenience store from modular parts and set your own layout.")}</p>
 <div className="studioPair"><LayoutLab en={en}/><div><h2>{t("店内を組み立てる手順","Build your first aisle")}</h2>
 <ol>{(en?["Import one floor and a wall into your editor. Check scale before duplication.","Place the cooler opposite the entrance and keep a clear path to the register.","Duplicate the shelf. Switch clean and worn pieces to change the mood."]:["床と壁を1点ずつ読み込み、人物と大きさを合わせる。","入口の向かいに冷蔵ケースを置き、レジまで通路を残す。","棚を複製し、きれいな版と古びた版を入れ替えて雰囲気を変える。"]).map(s=><li key={s}>{s}</li>)}</ol>
 <p>{t("棚を増やしすぎると、入口から目的の場所が見えません。配置図で列を減らして確認できます。","Too many shelves can obscure the back wall. Try removing a row in the sketch.")}</p></div></div>
 <h2>{t("購入前に確認すること","Before buying")}</h2>
 <p>{t("FBX 291本。基本部品122種の通常版と古びた版、分離扉6本、商品小物41本です。完成シーン、Unityプレハブ、当たり判定は含みません。このFBX版をUnity・Unreal Engineに取り込めるかは未確認です。すぐ遊べる完成ステージを探している方には向きません。","291 FBX files. Two finishes for 122 base pieces, six separate doors and 41 props. No assembled scene, Unity prefabs or colliders. Import into Unity and Unreal Engine has not been verified for this FBX edition. Skip this kit if you need a playable level out of the box.")}</p>
 <p>{t("確認時の価格は2,980円。最新の価格と利用規約はBOOTHで確認してください。","Listed at JPY 2,980 when checked. Verify current pricing and licensing at BOOTH.")}</p>
 <div className="studioEnd">{featuredStoreProduct&&<StoreIntent en={en} work="yorube" href={featuredStoreProduct.href}>{t("BOOTHでFBX版の販売条件を見る","View the FBX edition on BOOTH · Japanese")} ↗</StoreIntent>}
 <Link href={(en?"/tools?lang=en":"/tools")+"#3d"}>{t("自作する場合の3Dツール比較","Compare tools to model your own")} →</Link></div></section></main>
}
