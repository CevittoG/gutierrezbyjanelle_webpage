"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Reveal } from "@/components/concepts/reveal";
import { usePick } from "@/components/concepts/use-concept";
import { siteConfig } from "@/config/site";
import { useLocale } from "@/lib/locale-context";
import { cn } from "@/utils";
import { CtaBlock, Eyebrow, SiteButton } from "./ui";

const club = siteConfig.mailClub;

function ExternalArrow() {
  return (
    <ArrowUpRight
      className="h-3.5 w-3.5 opacity-70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      aria-hidden="true"
    />
  );
}

/**
 * /mail-club: the monthly stationery subscription. Sign-up, billing and gifting
 * all happen on MailClubly; this page explains the club and links out.
 */
export function SiteMailClub() {
  const p = usePick();
  const { t, locale } = useLocale();
  const joinHref = locale === "es" ? club.links.joinEs : club.links.join;

  return (
    <>
      <header className="px-4 pb-12 pt-12 text-center md:pt-20">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center gap-6">
          <Image
            src={club.badge.src}
            width={club.badge.width}
            height={club.badge.height}
            alt={p(club.badge.alt)}
            priority
            sizes="(min-width: 768px) 320px, 240px"
            className="h-auto w-60 -rotate-3 md:w-80"
          />
          <Eyebrow>{t("mailClub.eyebrow")}</Eyebrow>
          <h1 className="font-squarepeg text-6xl leading-[0.95] text-balance md:text-8xl">{p(club.headline)}</h1>
          <p className="font-anybody-prose max-w-[55ch] text-lg leading-relaxed">
            {p(club.launch)}. <span className="text-muted-foreground">{p(club.tagline)}</span>
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <SiteButton href={joinHref} external variant="seal">
              {t("mailClub.join")}
              <ExternalArrow />
            </SiteButton>
            <SiteButton href={club.links.gift} external variant="outline">
              {t("mailClub.gift")}
              <ExternalArrow />
            </SiteButton>
          </div>
        </Reveal>
      </header>

      <section id="tiers" aria-labelledby="tiers-heading" className="scroll-mt-24 px-4 py-12 md:px-8">
        <h2 id="tiers-heading" className="text-center font-squarepeg text-5xl leading-none md:text-6xl">
          {t("mailClub.tiersHeading")}
        </h2>
        <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
          {club.tiers.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 150} className="flex">
              <article
                className={cn(
                  "site-paper site-stitch relative flex w-full flex-col rounded-[4px] border px-7 pb-8 pt-10",
                  tier.featured ? "border-accent/50" : "border-border"
                )}
              >
                {tier.featured && (
                  <span className="absolute -top-3 left-7 rounded-[2px] bg-accent-soft px-3 py-1 text-[10px] tracking-[0.16em] text-[hsl(var(--accent-deep))]">
                    {t("mailClub.foundersChip")}
                  </span>
                )}
                <h3 className="font-squarepeg text-5xl leading-none">{tier.name}</h3>
                <p className="mt-4 flex items-baseline gap-2">
                  <span className="text-3xl tracking-[0.06em]">{tier.price}</span>
                  <span className="text-[11px] tracking-[0.18em] text-muted-foreground">{t("mailClub.perMonth")}</span>
                </p>
                <p className="font-anybody-prose mt-4 leading-relaxed text-muted-foreground">{p(tier.summary)}</p>
                <ul className="mt-6 space-y-3 border-t border-dashed border-border pt-6">
                  {tier.includes.map((item) => (
                    <li key={item.en} className="flex gap-3 text-[12px] leading-snug tracking-[0.1em]">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      {p(item)}
                    </li>
                  ))}
                </ul>
                {tier.featured && (
                  <p className="font-anybody-prose mt-4 text-sm italic leading-relaxed text-muted-foreground">{p(club.extras)}</p>
                )}
                <div className="mt-auto pt-8">
                  <SiteButton
                    href={joinHref}
                    external
                    variant={tier.featured ? "seal" : "outline"}
                    className="w-full"
                  >
                    {t("mailClub.joinTier")} · {tier.name}
                    <ExternalArrow />
                  </SiteButton>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center font-squarepeg text-4xl leading-tight text-accent">
          {p(club.founders)}
        </p>
      </section>

      <section id="how-it-works" aria-labelledby="how-heading" className="scroll-mt-24 px-4 py-12 md:px-8">
        <Reveal className="site-paper site-stitch mx-auto max-w-4xl rounded-[4px] border border-border px-7 py-12 md:px-14">
          <h2 id="how-heading" className="font-squarepeg text-5xl leading-none md:text-6xl">{t("mailClub.howHeading")}</h2>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2">
            {club.steps.map((step, i) => (
              <li key={step.title.en} className="flex gap-4">
                <span className="site-seal flex h-10 w-10 shrink-0 items-center justify-center font-squarepeg text-3xl leading-none" aria-hidden="true">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-[13px] leading-snug tracking-[0.14em]">{p(step.title)}</h3>
                  <p className="font-anybody-prose mt-2 leading-relaxed text-muted-foreground">{p(step.body)}</p>
                </div>
              </li>
            ))}
          </ol>
          <dl className="mt-10 grid gap-4 border-t border-dashed border-border pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-[11px] tracking-[0.18em] text-ring">{t("mailClub.nextShips")}</dt>
              <dd className="mt-1 font-squarepeg text-4xl leading-none">{p(club.schedule.shipDate)}</dd>
            </div>
            <div>
              <dt className="text-[11px] tracking-[0.18em] text-ring">{t("mailClub.joinBy")}</dt>
              <dd className="mt-1 font-squarepeg text-4xl leading-none">{p(club.schedule.joinBy)}</dd>
            </div>
          </dl>
        </Reveal>
      </section>

      <section className="px-4 py-12 md:px-8">
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <Reveal className="rounded-[4px] border border-border bg-card px-7 py-10">
            <h2 className="font-squarepeg text-5xl leading-none">{t("mailClub.policyHeading")}</h2>
            <ul className="mt-6 space-y-3">
              {club.policy.map((line) => (
                <li key={line.en} className="font-anybody-prose flex gap-3 leading-relaxed text-muted-foreground">
                  <span className="text-accent" aria-hidden="true">✦</span>
                  {p(line)}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[11px] tracking-[0.16em]">
              <a href={club.links.cancellation} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
                {t("mailClub.policyLink")}
              </a>
              <a href={club.links.manage} target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-4 hover:underline">
                {t("mailClub.manage")}
              </a>
            </div>
          </Reveal>
          <Reveal delay={150} className="site-paper site-stitch flex flex-col rounded-[4px] border border-border px-7 py-10">
            <h2 className="font-squarepeg text-5xl leading-none">{t("mailClub.giftHeading")}</h2>
            <p className="font-anybody-prose mt-6 leading-relaxed text-muted-foreground">{p(club.gift)}</p>
            <div className="mt-auto pt-8">
              <SiteButton href={club.links.gift} external variant="outline">
                {t("mailClub.gift")}
                <ExternalArrow />
              </SiteButton>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBlock heading={t("mailClub.ctaHeading")} body={t("mailClub.ctaBody")} />
    </>
  );
}
