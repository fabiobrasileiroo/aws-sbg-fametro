"use client"

/* eslint-disable @next/next/no-img-element -- export estático: imagem servida direto de public/ */
import { useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import { type Locale, dictionaries } from "@/lib/i18n"

export function WhoIsIt({
  locale,
  logo,
  local,
  descricao,
  data,
}: {
  locale: Locale
  logo: string
  local: string
  descricao: string
  data: string
}) {
  const [revelado, setRevelado] = useState(false)
  const t = dictionaries[locale].event

  return (
    <div
      data-scroll-reveal=""
      className="who-card border border-line bg-surface p-4 sm:p-8"
      data-revealed={revelado || undefined}
    >
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex min-w-0 flex-col gap-3">
          <h3 className="text-xl text-foreground sm:text-3xl">
            {revelado ? t.answer(local) : t.question}
          </h3>
          <div aria-live="polite" className="flex flex-col gap-1">
            <p className={revelado ? "max-w-xl text-base text-ink-secondary" : "sr-only"}>
              {t.sentence(local, descricao)}
            </p>
            <p className="font-heading text-sm text-accent-orange-ink">
              {t.date}: {data}
            </p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => setRevelado((v) => !v)}
              aria-pressed={revelado}
              className={buttonVariants({ variant: "outline", size: "sm" })}
            >
              {revelado ? t.hide : t.reveal}
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setRevelado((v) => !v)}
          aria-pressed={revelado}
          className="who-stage shrink-0"
          aria-label={revelado ? t.hide : t.reveal}
        >
          <img src={logo} alt="" className="who-logo" />
        </button>
      </div>
    </div>
  )
}
