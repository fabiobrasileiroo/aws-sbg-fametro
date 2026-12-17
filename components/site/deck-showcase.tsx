"use client"

import { useState } from "react"
import { ArrowSquareOutIcon, DownloadSimpleIcon, PlayIcon } from "@phosphor-icons/react"

import { LazyIframe } from "@/components/site/lazy-iframe"
import { buttonVariants } from "@/components/ui/button"
import { type Locale, dictionaries, pick } from "@/lib/i18n"
import { asset, site } from "@/lib/site"
import { cn } from "@/lib/utils"

export function DeckShowcase({ locale }: { locale: Locale }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const t = dictionaries[locale]
  const decks = site.apresentacoes
  const active = decks[activeIdx]

  return (
    <div className="flex flex-col gap-6">
      {/* Acesso em 1 clique para todos os slides públicos de eventos */}
      <ul
        data-scroll-stagger=""
        className="grid border-t border-l border-line lg:grid-cols-3"
      >
        {decks.map((deck, idx) => {
          const isSelected = idx === activeIdx
          const title = pick(locale, deck.titulo, deck.tituloEn)
          const desc = pick(locale, deck.descricao, deck.descricaoEn)
          return (
            <li
              key={deck.arquivo}
              className={cn(
                "builder-card flex min-w-0 flex-col justify-between gap-5 border-r border-b border-line p-5 sm:p-6",
                isSelected ? "bg-hover-surface" : "bg-surface"
              )}
            >
              <div className="flex flex-col gap-2.5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg leading-snug text-foreground">{title}</h3>
                  <span className="shrink-0 font-heading text-xs text-ink-muted tabular-nums">
                    {deck.slides} {t.talks.slidesCount}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary">{desc}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2 border-t border-line-subtle pt-4">
                <a href={asset(deck.arquivo)} className={buttonVariants({ size: "sm" })}>
                  <span>{t.talks.open}</span>
                  <span className="sr-only">: {title}</span>
                  <ArrowSquareOutIcon aria-hidden="true" />
                </a>
                {"pdf" in deck && deck.pdf && (
                  <a
                    href={asset(deck.pdf)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ size: "sm", variant: "outline" })}
                  >
                    <DownloadSimpleIcon aria-hidden="true" />
                    <span>{t.talks.pdf}</span>
                    <span className="sr-only">
                      : {title}
                      {t.newTab}
                    </span>
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-pressed={isSelected}
                  className={cn(
                    buttonVariants({ size: "sm", variant: isSelected ? "secondary" : "ghost" }),
                    "cursor-pointer"
                  )}
                >
                  <PlayIcon aria-hidden="true" />
                  <span>{isSelected ? t.talks.previewing : t.talks.preview}</span>
                  <span className="sr-only">: {title}</span>
                </button>
              </div>
            </li>
          )
        })}
      </ul>

      {/* Prévia interativa do slide selecionado */}
      <div
        data-scroll-reveal=""
        className="swiss-frame border border-line bg-surface"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-baseline gap-3">
            <span className="font-heading text-sm text-foreground">
              {pick(locale, active.titulo, active.tituloEn)}
            </span>
            <span className="shrink-0 font-heading text-xs text-ink-muted tabular-nums">
              {active.slides} {t.talks.slidesCount}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <a href={asset(active.arquivo)} className={buttonVariants({ size: "sm" })}>
              <span>{t.talks.open}</span>
              <ArrowSquareOutIcon aria-hidden="true" />
            </a>
            {active.arquivo.includes("auditorio") && (
              <a
                href={asset("/teaser/")}
                className={buttonVariants({ size: "sm", variant: "outline" })}
              >
                {t.talks.teaser}
              </a>
            )}
          </div>
        </div>
        <div className="aspect-video w-full border-b border-line bg-black">
          <LazyIframe
            key={active.arquivo}
            src={`${asset(active.arquivo)}?autoplay=6`}
            title={`${t.talks.iframeTitle} ${pick(locale, active.titulo, active.tituloEn)}`}
            className="size-full"
          />
        </div>
        <div className="px-4 py-3.5 sm:px-6 sm:py-4">
          <p className="font-heading text-xs text-ink-muted">{t.talks.remoteNote}</p>
        </div>
      </div>
    </div>
  )
}
