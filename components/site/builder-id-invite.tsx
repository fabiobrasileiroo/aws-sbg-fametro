"use client"

/* eslint-disable @next/next/no-img-element -- export estático: QR servido direto de public/ */
import { useState } from "react"
import { ArrowSquareOutIcon, CheckIcon, CopyIcon, DownloadSimpleIcon } from "@phosphor-icons/react"

import { AwsGlyphTile, AwsLockupBar } from "@/components/site/aws-builder-brand"
import { buttonVariants } from "@/components/ui/button"
import { type Locale, dictionaries } from "@/lib/i18n"
import { asset, site } from "@/lib/site"
import { cn } from "@/lib/utils"

export function BuilderIdInvite({ locale }: { locale: Locale }) {
  const [copied, setCopied] = useState(false)
  const t = dictionaries[locale]
  const inviteUrl = site.builderInvite

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(inviteUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2400)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div
      data-scroll-reveal=""
      className="swiss-frame grid border border-line bg-background lg:grid-cols-[1.35fr_0.65fr]"
    >
      <div className="flex min-w-0 flex-col justify-between gap-6 border-b border-line p-4 sm:gap-8 sm:p-8 lg:border-r lg:border-b-0">
        <div className="flex min-w-0 flex-col gap-5 sm:gap-6">
          <AwsLockupBar
            program="Builder ID"
            location={locale === "en" ? "Fametro invite" : "Convite Fametro"}
            locationColor="green"
            className="w-fit"
          />
          <div className="flex flex-col gap-3">
            <h2 id="builder-id-titulo" className="text-2xl leading-tight text-foreground sm:text-4xl">
              {t.builderId.title}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-base">
              {t.builderId.lead}
            </p>
          </div>
          <ol
            data-scroll-stagger=""
            className="grid border-t border-l border-line-subtle sm:grid-cols-3"
          >
            {t.builderId.steps.map((step) => (
              <li
                key={step.n}
                className="builder-card flex min-w-0 flex-col gap-2 border-r border-b border-line-subtle bg-surface p-4"
              >
                <span className="font-heading text-xs text-accent-green-ink tabular-nums">
                  {step.n}
                </span>
                <strong className="font-heading text-sm font-normal text-foreground">
                  {step.t}
                </strong>
                <p className="text-sm leading-relaxed text-ink-secondary">{step.d}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <a
            href={inviteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
          >
            <span>{t.builderId.cta}</span>
            <ArrowSquareOutIcon aria-hidden="true" />
            <span className="sr-only">{t.newTab}</span>
          </a>
          <button
            type="button"
            onClick={handleCopy}
            className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-full cursor-pointer sm:w-auto")}
          >
            {copied ? <CheckIcon aria-hidden="true" /> : <CopyIcon aria-hidden="true" />}
            <span>{copied ? t.builderId.copied : t.builderId.copy}</span>
          </button>
          <a
            href={asset(site.fotos.qrBuilderId)}
            download="qr-aws-builder-id-fametro.png"
            className={cn(buttonVariants({ size: "lg", variant: "secondary" }), "w-full sm:w-auto")}
          >
            <DownloadSimpleIcon aria-hidden="true" />
            <span>{t.builderId.downloadQr}</span>
          </a>
          <span role="status" aria-live="polite" className="sr-only">
            {copied ? t.builderId.copied : ""}
          </span>
        </div>
      </div>

      <div className="relative flex min-w-0 flex-col items-center justify-between gap-6 bg-surface p-4 sm:p-8">
        <div className="flex w-full min-w-0 items-center justify-between border-b border-line-subtle pb-4">
          <span className="truncate font-heading text-xs text-ink-secondary">builder.aws.com</span>
          <AwsGlyphTile glyph="clover" color="green" className="size-8" />
        </div>
        <div className="border border-line bg-white p-3 sm:p-4">
          <img
            loading="lazy"
            decoding="async"
            src={asset(site.fotos.qrBuilderId)}
            alt={t.builderId.qrAlt}
            className="size-44 sm:size-52"
          />
        </div>
        <div className="flex w-full min-w-0 flex-col gap-1 border-t border-line-subtle pt-4">
          <p className="text-xs text-ink-secondary">{t.builderId.qrCaption}</p>
          <p className="break-all font-heading text-xs text-ink-muted sm:truncate sm:break-normal">
            inviteId=eb327b38-4f21-4f4e-ab2c-5bc950a60885
          </p>
        </div>
      </div>
    </div>
  )
}
