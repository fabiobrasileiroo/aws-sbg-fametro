"use client"

import { useEffect, useState } from "react"
import { XIcon } from "@phosphor-icons/react"

import { buttonVariants } from "@/components/ui/button"
import { enableAnalytics, getStoredConsent, setStoredConsent } from "@/lib/analytics"
import { type Locale, dictionaries } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export function CookieConsent({ locale }: { locale: Locale }) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(false)
  const t = dictionaries[locale].cookies

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      setMounted(true)
      const consent = getStoredConsent()
      if (!consent) {
        setVisible(true)
      } else if (consent === "accepted") {
        enableAnalytics()
      }
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  if (!mounted || !visible) return null

  const handleAccept = () => {
    setStoredConsent("accepted")
    setVisible(false)
  }

  const handleDecline = () => {
    setStoredConsent("declined")
    setVisible(false)
  }

  return (
    <aside
      role="region"
      aria-label={t.title}
      className="fixed right-4 bottom-4 left-4 z-50 mx-auto max-w-lg"
    >
      <div className="border border-line bg-surface p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <h2 className="font-heading text-sm font-normal text-foreground">{t.title}</h2>
            <p className="text-xs leading-relaxed text-ink-secondary">{t.description}</p>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleAccept}
                className={cn(buttonVariants({ size: "sm" }), "cursor-pointer")}
              >
                {t.accept}
              </button>
              <button
                type="button"
                onClick={handleDecline}
                className={cn(buttonVariants({ variant: "outline", size: "sm" }), "cursor-pointer")}
              >
                {t.decline}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={handleDecline}
            aria-label={t.decline}
            className="cursor-pointer p-1 text-ink-secondary transition-colors duration-150 hover:text-foreground"
          >
            <XIcon className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  )
}
