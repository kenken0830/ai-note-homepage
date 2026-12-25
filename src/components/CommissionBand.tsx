"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const clips = [
  { file: "cm", ja: "お店の15秒CM", en: "Short ads for shops", price: "12,000円", hash: ["cm", "ad"], wide: false },
  { file: "sofa", ja: "商品の3DCG動画", en: "Product videos in 3D", price: "30,000円", hash: ["3d", "3d"], wide: false },
  { file: "mv", ja: "曲に合わせたMV", en: "Visuals for your track", price: "15,000円", hash: ["mv", "music"], wide: true },
] as const;

/** トップに置く「制作のご依頼」の帯。音のない短い見本を、画面に入っている間だけ動かす */
export function CommissionBand({ en = false }: { en?: boolean }) {
  const box = useRef<HTMLDivElement>(null);
  const [still, setStill] = useState(false);
  const page = en ? "/en/commission" : "/commission";

  useEffect(() => {
    const videos = [...(box.current?.querySelectorAll("video") ?? [])];
    const stop = () => videos.forEach((video) => video.pause());
    // 動きを減らす設定の人には、止まった絵だけを見せる
    if (still || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stop();
      return;
    }
    const watcher = new IntersectionObserver(
      (entries) =>
        entries.forEach(({ target, isIntersecting }) => {
          const video = target as HTMLVideoElement;
          if (isIntersecting) void video.play().catch(() => undefined);
          else video.pause();
        }),
      { threshold: 0.25 },
    );
    videos.forEach((video) => watcher.observe(video));
    return () => watcher.disconnect();
  }, [still]);

  return (
    <section className="cb" aria-labelledby="commission-band">
      <div className="tm-shell cb-grid">
        <div>
          <h2 id="commission-band">{en ? "Short videos, made without a shoot." : "撮影なしで、短い映像を作ります。"}</h2>
          <p>
            {en
              ? "For shops, products and music. These samples are our own work."
              : "お店、商品、曲のための15秒から30秒の動画です。見本は、どれも自社で作りました。"}
          </p>
          <p className="cb-links">
            <Link href={en ? page : `${page}?from=site`} className="cb-main">
              {en ? "See samples and ask" : "見本と価格を見る"} <span aria-hidden="true">→</span>
            </Link>
            <button type="button" className="cb-stop" onClick={() => setStill(!still)}>
              {en ? (still ? "Play samples" : "Pause samples") : still ? "見本を動かす" : "見本の動きを止める"}
            </button>
          </p>
        </div>
        <div className="cb-clips" ref={box}>
          {clips.map((clip) => (
            <Link key={clip.file} href={`${page}#${clip.hash[en ? 1 : 0]}`} data-wide={clip.wide || undefined}>
              <video muted loop playsInline preload="none" poster={`/commission/${clip.file}.jpg`} src={`/commission/${clip.file}-loop.mp4`} aria-hidden="true" tabIndex={-1} />
              <b>{en ? clip.en : clip.ja}</b>
              {en ? null : <span>{clip.price}</span>}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
