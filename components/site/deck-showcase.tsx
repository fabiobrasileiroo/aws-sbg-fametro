"use client"

import { useState } from "react"
import { ArrowSquareOutIcon } from "@phosphor-icons/react"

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

  const onTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      setActiveIdx((idx + 1) % decks.length)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      setActiveIdx((idx - 1 + decks.length) % decks.length)
    } else if (e.key === "Home") {
      e.preventDefault()
      setActiveIdx(0)
    } else if (e.key === "End") {
      e.preventDefault()
      setActiveIdx(decks.length - 1)
    }
  }

  return (
    <div
      data-scroll-reveal=""
      className="swiss-frame border border-line bg-surface"
    >
      {/* Barra de abas arquitetônica (substitui dois iframes gigantes empilhados) */}
      <div
        role="tablist"
        aria-label={t.talks.title}
        className="grid border-b border-line sm:grid-cols-2"
      >
        {decks.map((deck, idx) => {
          const isSelected = idx === activeIdx
          return (
            <button
              key={deck.arquivo}
              id={`deck-tab-${idx}`}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls="deck-panel"
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIdx(idx)}
              onKeyDown={(e) => onTabKeyDown(e, idx)}
              className={cn(
                "flex min-h-14 cursor-pointer items-center justify-between gap-4 border-b border-line-subtle px-6 py-4 text-left transition-colors duration-150 ease-out sm:border-b-0 sm:not-last:border-r",
                isSelected
                  ? "bg-primary text-primary-foreground"
                  : "bg-background text-ink-secondary hover:bg-hover-surface hover:text-foreground"
              )}
            >
              <span className="font-heading text-sm font-normal">
                {pick(locale, deck.titulo, deck.tituloEn)}
              </span>
              <span
                className={cn(
                  "shrink-0 font-heading text-xs tabular-nums",
                  isSelected ? "text-primary-foreground" : "text-ink-muted"
                )}
              >
                {deck.slides} {t.talks.slidesCount}
              </span>
            </button>
          )
        })}
      </div>

      {/* Painel do deck selecionado */}
      <div
        id="deck-panel"
        role="tabpanel"
        aria-labelledby={`deck-tab-${activeIdx}`}
        className="flex flex-col"
      >
        <div className="aspect-video w-full border-b border-line bg-black">
          <LazyIframe
            key={active.arquivo}
            src={`${asset(active.arquivo)}?autoplay=6`}
            title={`${t.talks.iframeTitle} ${pick(locale, active.titulo, active.tituloEn)}`}
            className="size-full"
          />
        </div>
        <div className="flex flex-col gap-3 p-6">
          <p className="max-w-3xl text-sm leading-relaxed text-ink-secondary">
            {pick(locale, active.descricao, active.descricaoEn)}
          </p>
          <p className="font-heading text-xs text-ink-muted">{t.talks.remoteNote}</p>
        </div>
        <div className="flex flex-wrap gap-3 border-t border-line-subtle px-6 py-4">
          <a href={asset(active.arquivo)} className={buttonVariants({ size: "default" })}>
            <span>{t.talks.open}</span>
            <ArrowSquareOutIcon aria-hidden="true" />
          </a>
          {active.arquivo.includes("auditorio") ? (
            <a
              href={asset("/teaser/")}
              className={buttonVariants({ size: "default", variant: "outline" })}
            >
              {t.talks.teaser}
            </a>
          ) : (
            <a
              href={site.meetup}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonVariants({ size: "default", variant: "outline" })}
            >
              <span>{t.hero.joinMeetup}</span>
              <ArrowSquareOutIcon aria-hidden="true" />
              <span className="sr-only">{t.newTab}</span>
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
