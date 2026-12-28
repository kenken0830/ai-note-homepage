"use client";

import { useEffect, useRef } from "react";

/**
 * public/tool-frames の道具を、本文の幅いっぱいに置く。
 * 道具の側は通信を止める指定（CSPの connect-src 'none'）を持つので、選んだ画像は外へ出ない。
 * 中の高さに合わせて枠を伸ばし、枠の中だけのスクロールを作らない。
 */
export function ToolFrame({ src, title }: { src: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const element = frame.current;
    if (!element) return;
    let observer: ResizeObserver | undefined;

    const connect = () => {
      const main = element.contentDocument?.querySelector("main");
      if (!main) return;
      observer?.disconnect();
      const fit = () => {
        element.style.height = `${Math.ceil(main.getBoundingClientRect().height)}px`;
      };
      observer = new ResizeObserver(fit);
      observer.observe(main);
      fit();
    };
    // 枠の外に写真を落としたとき、ブラウザがその写真を開いてページが消えるのを防ぐ
    const keepPage = (event: DragEvent) => event.preventDefault();

    element.addEventListener("load", connect);
    connect();
    window.addEventListener("dragover", keepPage);
    window.addEventListener("drop", keepPage);
    return () => {
      observer?.disconnect();
      element.removeEventListener("load", connect);
      window.removeEventListener("dragover", keepPage);
      window.removeEventListener("drop", keepPage);
    };
  }, []);

  return (
    <iframe
      ref={frame}
      src={src}
      title={title}
      className="-mx-1 block h-[1500px] w-[calc(100%+0.5rem)] max-w-none border-0 lg:h-[1100px] [@media(scripting:none)]:hidden"
    />
  );
}
