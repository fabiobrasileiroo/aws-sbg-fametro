"use client"

import { MoonIcon, SunIcon } from "@phosphor-icons/react"
import { useEffect } from "react"

import { buttonVariants } from "@/components/ui/button"
import { type Locale, dictionaries } from "@/lib/i18n"
import { cn } from "@/lib/utils"

const STORAGE_KEY = "color-scheme"

type StoredScheme = "light" | "dark" | null

function readStored(): StoredScheme {
  try {
    const val = window.localStorage.getItem(STORAGE_KEY)
    return val === "light" || val === "dark" ? val : null
  } catch {
    return null
  }
}

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

function applySchemeToDom(stored: StoredScheme) {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')
  if (meta) {
    meta.content = stored ?? "light dark"
  }
  const resolved = stored ?? getSystemScheme()
  document.documentElement.classList.toggle("dark", resolved === "dark")
}

export function ThemeToggle({
  locale,
  className,
}: {
  locale: Locale
  className?: string
}) {
  const t = dictionaries[locale].header

  useEffect(() => {
    const sync = () => {
      applySchemeToDom(readStored())
    }

    sync()

    const mq = window.matchMedia("(prefers-color-scheme: dark)")
    const onMediaChange = () => {
      // Nunca apaga preferência explicitamente salva; apenas reflete mudança do OS quando em modo sistema
      if (!readStored()) applySchemeToDom(null)
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === STORAGE_KEY) sync()
    }

    mq.addEventListener("change", onMediaChange)
    window.addEventListener("storage", onStorage)
    return () => {
      mq.removeEventListener("change", onMediaChange)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  const toggle = () => {
    const system = getSystemScheme()
    const current = readStored() ?? system
    const target: "light" | "dark" = current === "dark" ? "light" : "dark"

    // Segue Modern Web Guidance: se o destino volta a coincidir com o sistema, remove o override salvo
    const nextStored: StoredScheme = target === system ? null : target
    try {
      if (nextStored) {
        window.localStorage.setItem(STORAGE_KEY, nextStored)
      } else {
        window.localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      // Aplica o tema mesmo se storage estiver bloqueado
    }
    applySchemeToDom(nextStored)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      title={t.toggleTheme}
      className={cn(
        buttonVariants({ variant: "outline", size: "icon-sm" }),
        "cursor-pointer",
        className
      )}
    >
      <span className="theme-show-when-dark items-center justify-center">
        <SunIcon className="size-4" aria-hidden="true" />
        <span className="sr-only">{t.switchToLight}</span>
      </span>
      <span className="theme-show-when-light items-center justify-center">
        <MoonIcon className="size-4" aria-hidden="true" />
        <span className="sr-only">{t.switchToDark}</span>
      </span>
    </button>
  )
}
