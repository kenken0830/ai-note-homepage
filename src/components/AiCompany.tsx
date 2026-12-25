import Image from "next/image";

import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { aiCompany } from "@/data/aiCompany";

const linkClass = "font-bold text-teal-700 underline underline-offset-4 hover:text-teal-900";
const headingClass = "text-2xl font-bold leading-snug text-stone-950 sm:text-3xl";

function Out({ href, children }: { href: string; children: React.ReactNode }) {
  const outside = href.startsWith("http");
  return (
    <a href={href} className={linkClass} {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

export function AiCompany({ language }: { language: "ja" | "en" }) {
  const copy = aiCompany[language];
  return (
    <main lang={language}>
      <PageHero eyebrow={copy.eyebrow} title={copy.title} description={copy.lead} />
      <Section>
        <h2 className={headingClass}>{copy.jobsTitle}</h2>
        <ul className="mt-8 border-b border-stone-300">
          {copy.jobs.map((job) => (
            <li key={job.name} className="grid gap-x-10 gap-y-4 border-t border-stone-300 py-7 md:grid-cols-[13rem_1fr]">
              <h3 className="flex items-baseline justify-between gap-4 md:block">
                <span className="text-xl font-bold text-stone-950">{job.name}</span>
                <span className="text-3xl font-bold tabular-nums text-teal-700 md:mt-1 md:block">{job.count}</span>
              </h3>
              <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-stone-600">{copy.labels.seen}</dt>
                  <dd className="mt-1 font-bold leading-7 text-stone-950">{job.seen}</dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-600">{copy.labels.where}</dt>
                  <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-2 leading-7">
                    {job.links.map((link) => <Out key={link.href} href={link.href}>{link.label}</Out>)}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-600">{copy.labels.how}</dt>
                  <dd className="mt-1 leading-7 text-stone-800">{job.how}</dd>
                </div>
                <div>
                  <dt className="text-sm text-stone-600">{copy.labels.next}</dt>
                  <dd className="mt-1 leading-7 text-stone-800">{job.next}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl text-sm leading-7 text-stone-600">{copy.asOf}</p>
      </Section>
      <Section tone="soft">
        <h2 className={headingClass}>{copy.episodesTitle}</h2>
        <p className="mt-3 max-w-3xl leading-8 text-stone-600">{copy.episodesLead}</p>
        <ul className="mt-8 grid gap-x-8 gap-y-10 sm:grid-cols-2">
          {copy.episodes.map((episode) => (
            <li key={episode.image}>
              <Image src={`/ai-company/${episode.image}.webp`} alt="" width={960} height={504} sizes="(min-width: 640px) 50vw, 100vw" className="w-full" />
              <p className="mt-4 text-sm text-stone-600">{episode.part}</p>
              <h3 className="mt-1 text-lg font-bold leading-8 text-stone-950 [word-break:auto-phrase]">{episode.title}</h3>
              <p className="mt-2 leading-7 text-stone-800">{episode.result}</p>
              <p className="mt-2">{episode.href ? <Out href={episode.href}>{copy.read}</Out> : <span className="text-sm text-stone-600">{copy.soon}</span>}</p>
            </li>
          ))}
        </ul>
      </Section>
      <Section>
        <h2 className={headingClass}>{copy.rolesTitle}</h2>
        <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {copy.roles.map(([name, text]) => (
            <div key={name} className="border-t border-stone-900 pt-4">
              <dt className="text-lg font-bold text-stone-950">{name}</dt>
              <dd className="mt-1 leading-8 text-stone-800">{text}</dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section tone="soft">
        <h2 className={headingClass}>{copy.videosTitle}</h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2">
          {copy.videos.map((video) => (
            <li key={video.href}>
              <Image src={`/ai-company/${video.image}.webp`} alt="" width={960} height={540} sizes="(min-width: 640px) 50vw, 100vw" className="w-full" />
              <h3 className="mt-3 font-bold leading-7 text-stone-950">{video.title}</h3>
              <p className="mt-1"><Out href={video.href}>{copy.watch}<span className="sr-only">: {video.title}</span></Out></p>
            </li>
          ))}
        </ul>
      </Section>
    </main>
  );
}
