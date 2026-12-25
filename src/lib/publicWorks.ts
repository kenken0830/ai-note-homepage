import { leadWorks, olderWorks, workGroups, type WorkGroup } from "@/data/studio";

/** 確かめ直す間隔（秒）。ページの revalidate と合わせる */
const recheckSeconds = 3600;

type Reach = "open" | "closed" | "unknown";

/** 外の人がYouTubeで開けるかを、公式の埋め込み情報（oEmbed）で見る */
async function reach(id: string): Promise<Reach> {
  const watch = encodeURIComponent(`https://www.youtube.com/watch?v=${id}`);
  try {
    const response = await fetch(`https://www.youtube.com/oembed?format=json&url=${watch}`, {
      next: { revalidate: recheckSeconds },
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return "open";
    return [400, 401, 403, 404].includes(response.status) ? "closed" : "unknown";
  } catch {
    return "unknown";
  }
}

/**
 * いま見られる動画だけを返す。
 * 予約中の作品は、公開の時刻を過ぎて、開けると確かめられた時だけ載せる。
 * 公開済みの作品は、非公開や削除がはっきりした時だけ外す。
 */
export async function publicWorks(now = new Date()) {
  const due = workGroups.map((group) => ({
    ...group,
    items: group.items.filter((item) => !item.publishAt || new Date(item.publishAt) <= now),
  }));
  const ids = [...due.flatMap((group) => group.items.map((item) => item.id)), ...olderWorks.map(([id]) => id)];
  const states = new Map(await Promise.all(ids.map(async (id) => [id, await reach(id)] as const)));

  const groups: WorkGroup[] = due
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => {
        const state = states.get(item.id);
        return item.publishAt ? state === "open" : state !== "closed";
      }),
    }))
    .filter((group) => group.items.length > 0);

  // 作品ページの最初の大きな絵。見られる作品だけから、この順で1つ選ぶ
  const open = groups.flatMap((group) => group.items);
  const lead = leadWorks.map((id) => open.find((item) => item.id === id)).find(Boolean) ?? open[0];

  return { groups, lead, older: olderWorks.filter(([id]) => states.get(id) !== "closed") };
}
