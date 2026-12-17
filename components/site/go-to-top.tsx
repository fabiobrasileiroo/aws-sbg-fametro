"use client"

import { ArrowUpIcon } from "@phosphor-icons/react"
import { useEffect, useState } from "react"

import { buttonVariants } from "@/components/ui/button"
import { type Locale, dictionaries } from "@/lib/i18n"
import { cn } from "@/lib/utils"

export function GoToTop({ locale }: { locale: Locale }) {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const subir = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })
    document.getElementById("inicio-titulo")?.setAttribute("tabindex", "-1")
    document.getElementById("inicio-titulo")?.focus({ preventScroll: true })
  }

  return (
    <button
      type="button"
      onClick={subir}
      aria-label={dictionaries[locale].toTop}
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={cn(
        buttonVariants({ size: "icon-lg" }),
        "fixed right-6 bottom-6 z-40 size-11 cursor-pointer transition-opacity duration-150",
        show ? "opacity-100" : "pointer-events-none opacity-0"
      )}
    >
      <ArrowUpIcon aria-hidden="true" />
    </button>
  )
}
