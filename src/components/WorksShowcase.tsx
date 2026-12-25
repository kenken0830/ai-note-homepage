import Link from "next/link";

import { Film } from "./StudioLab";
import { publicWorks } from "@/lib/publicWorks";

const asks = {
  places: ["宿・お店・街の3Dを相談する", "Ask about a 3D place"],
  anime: ["アニメを相談する", "Ask about an animated story"],
  music: ["曲に合わせた30秒のMVを見る", "Ask about a visual for your track"],
  explain: ["短い映像を相談する", "Ask about a short video"],
} as const;

/** 公開中の作品の一覧。short では、まとまりごとに1本だけを並べる */
export async function WorksShowcase({ en = false, short = false }: { en?: boolean; short?: boolean }) {
  const { groups, older } = await publicWorks();
  const pick = en ? 1 : 0;
  const commission = en ? "/en/commission" : "/commission?from=site";

  if (short) {
    return (
      <div className="workGrid workGridShort">
        {groups
          .filter((group) => group.id !== "explain")
          .map((group) => ({ group, item: group.items[0] }))
          .map(({ group, item }) => (
            <article key={item.id}>
              <Film id={item.id} title={item.title[pick]} en={en} poster={item.poster} alt={item.alt[pick]} />
              <h3>{item.title[pick]}</h3>
              <p>{item.body[pick]}</p>
              {group.id === "places" ? <p className="workNote">{group.note[pick]}</p> : null}
            </article>
          ))}
      </div>
    );
  }

  return (
    <>
      {groups.map((group) => (
        <section className="workGroup" key={group.id} id={`works-${group.id}`} aria-labelledby={`works-${group.id}-title`}>
          <div className="workHead">
            <h3 id={`works-${group.id}-title`}>{group.title[pick]}</h3>
            {group.note[pick] ? <p>{group.note[pick]}</p> : null}
          </div>
          <div className="workGrid" data-count={group.items.length}>
            {group.items.map((item) => (
              <article key={item.id}>
                <Film id={item.id} title={item.title[pick]} en={en} poster={item.poster} alt={item.alt[pick]} />
                <h4>{item.title[pick]}</h4>
                <p>{item.body[pick]}</p>
              </article>
            ))}
          </div>
          <p className="workAsk">
            <Link href={!en && group.id === "music" ? "/commission#mv" : commission}>{asks[group.id][pick]} →</Link>
          </p>
        </section>
      ))}
      {older.length > 0 ? (
        <section className="workGroup" aria-labelledby="works-older-title">
          <h3 id="works-older-title">{en ? "Earlier work" : "前からある作品"}</h3>
          <ul className="tm-index">
            {older.map(([id, ja, eng, jaTitle, enTitle]) => (
              <li key={id}>
                <a className="tm-index-row" href={`https://www.youtube.com/watch?v=${id}`} target="_blank" rel="noopener noreferrer">
                  <span className="tm-index-meta">{en ? eng : ja}</span>
                  <span className="tm-index-title">{en ? enTitle : jaTitle}</span>
                  <span className="tm-index-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
