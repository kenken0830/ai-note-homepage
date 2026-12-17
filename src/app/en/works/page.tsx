import { Studio } from "@/components/Studio";

export const metadata = {
  title: "Works and stores",
  alternates: { canonical: "/en/works", languages: { ja: "/works", en: "/en/works" } },
};

export default function Page() {
  return (
    <main>
      <Studio works en />
      <div className="studio" lang="en">
        <section className="studioSection">
          <small>D-Studio / Stores</small>
          <h2>3D asset stores</h2>
          <p>D-Studio assets are sold on BOOTH, Fab and the Unity Asset Store. The label page lists the product lines and where to buy.</p>
          <div className="studioEnd">
            <a href="/d-studio">Browse D-Studio asset stores →</a>
          </div>
        </section>
      </div>
    </main>
  );
}
