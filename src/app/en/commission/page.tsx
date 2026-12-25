import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { MailAsk } from "@/components/MailAsk";
import { commissionMail } from "@/data/commission";
import "../../commission/commission.css";

const title = "Commission a short video";
const description =
  "We make short videos from photos, music or an idea, using AI tools and 3D software. Send three lines by email. No sign-up.";
const canonical = "/en/commission";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical, languages: { ja: "/commission", en: canonical } },
  openGraph: {
    title,
    description,
    url: canonical,
    locale: "en_US",
    type: "website",
    images: [{ url: "/commission/mv.jpg", width: 1280, height: 720 }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/commission/mv.jpg"] },
};

const samples = [
  {
    id: "3d",
    title: "Product videos in 3D",
    text: "Send photos and dimensions. We rebuild the product in 3D and choose the angle, light and room. Nothing needs to be shipped.",
    caption: "Our own sample: an imaginary sofa. The room is 3D too.",
    poster: "/commission/sofa.jpg",
    alt: "White sofa made in 3D",
    video: "/commission/sofa.mp4",
    tall: true,
  },
  {
    id: "ad",
    title: "Short ads for shops",
    text: "A vertical 15-second ad built around one thing you want people to notice. We propose the structure and on-screen words first.",
    caption: "Our own sample: an imaginary café, made with generative AI.",
    poster: "/commission/cm.jpg",
    alt: "Japanese sweets and a cup of matcha",
    video: "/commission/cm.mp4",
    tall: true,
  },
  {
    id: "music",
    title: "Visuals for your track",
    text: "Thirty seconds of crystals, light, fog or architecture, cut to the beat. No people, and only for music you have the rights to.",
    caption: "Our own sample: 31 seconds. The music is ours and the visuals are generative AI.",
    poster: "/commission/mv.jpg",
    alt: "Stone sphere with glowing lava cracks",
    video: "/commission/mv.mp4",
    tall: false,
  },
] as const;

const questions = [
  "What do you want to show?",
  "Where will you use it, and how long should it be?",
  "When do you need it?",
] as const;

const body = ["Hello,", "", ...questions.flatMap((question, index) => [`${index + 1}. ${question}`, "", ""])].join("\n");

export default function EnglishCommissionPage() {
  return (
    <main className="cq" lang="en">
      <section className="cq-hero">
        <div className="editorial-shell">
          <h1>Ask us for a short video.</h1>
          <p className="cq-lead">
            We are a one-person studio in Japan working with AI tools and 3D software. No sign-up, and three lines are
            enough to start.
          </p>
          <div className="cq-frames">
            {samples.map((sample) => (
              <a
                key={sample.id}
                href={`#${sample.id}`}
                className={sample.tall ? undefined : "cq-w"}
                style={{ "--r": sample.tall ? 0.5625 : 1.7778 } as React.CSSProperties}
              >
                <div className="cq-pic">
                  <Image
                    src={sample.poster}
                    alt={sample.alt}
                    width={sample.tall ? 720 : 1280}
                    height={sample.tall ? 1280 : 720}
                    sizes="(max-width: 620px) 100vw, 640px"
                    priority
                  />
                </div>
                <b>{sample.title}</b>
              </a>
            ))}
          </div>
        </div>
      </section>

      {samples.map((sample, index) => (
        <section key={sample.id} id={sample.id} className="cq-job">
          <div className={`editorial-shell cq-split${index % 2 === 1 ? " cq-flip" : ""}`}>
            <figure className={`cq-media${sample.tall ? " cq-tall" : ""}`}>
              <video
                className={sample.tall ? undefined : "cq-wide"}
                controls
                playsInline
                preload="none"
                poster={sample.poster}
                src={sample.video}
                aria-label={`Sample: ${sample.title}`}
              />
              <figcaption>{sample.caption}</figcaption>
            </figure>
            <div>
              <h2>{sample.title}</h2>
              <p className="cq-intro">{sample.text}</p>
              <a className="cq-btn" href="#ask">
                Ask about this
              </a>
            </div>
          </div>
        </section>
      ))}

      <section className="cq-ask cq-not" id="ask">
        <div className="editorial-shell cq-split">
          <div>
            <h2>Three questions</h2>
            <p className="cq-intro">
              We reply in English with a plan and a price. You decide after that. Please leave out anything confidential,
              such as unreleased products or music.
            </p>
          </div>
          <div>
            <ol className="cq-three">
              {questions.map((question) => (
                <li key={question}>{question}</li>
              ))}
            </ol>
            <MailAsk
              to={commissionMail.to}
              subject="Video request"
              body={body}
              label="Write an email"
              purpose="en"
              language="en"
            />
            <p className="cq-aside">
              Outside Japan, payment will be through Fiverr. Our listing is not open yet, so for now we only take
              questions. Businesses in Japan can pay by invoice in advance; see the{" "}
              <Link href="/commission" hrefLang="ja">
                Japanese page with prices
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
