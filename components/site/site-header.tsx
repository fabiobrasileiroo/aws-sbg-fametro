"use client"

import { useEffect, useState } from "react"
import { ListIcon } from "@phosphor-icons/react"

import { AwsCheckerboard5x5, AwsMarkSquare } from "@/components/site/aws-builder-brand"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { buttonVariants } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { type Locale, dictionaries, homePath, htmlLang, locales } from "@/lib/i18n"
import { asset, nav, site } from "@/lib/site"
import { cn } from "@/lib/utils"

function LanguageSwitch({ locale, className }: { locale: Locale; className?: string }) {
  const t = dictionaries[locale].header
  return (
    <div role="group" aria-label={t.language} className={cn("flex border border-line", className)}>
      {locales.map((l) => (
        <a
          key={l}
          href={asset(homePath[l])}
          hrefLang={htmlLang[l]}
          lang={htmlLang[l]}
          aria-current={l === locale ? "page" : undefined}
          onClick={(e) => {
            if (l === locale) return e.preventDefault()
            if (window.location.hash) e.currentTarget.href += window.location.hash
          }}
          className={cn(
            buttonVariants({ variant: l === locale ? "default" : "ghost", size: "sm" }),
            "min-w-8 px-2 uppercase sm:min-w-10 sm:px-3"
          )}
        >
          <span aria-hidden="true">{l}</span>
          <span className="sr-only">{l === "pt" ? "Português" : "English"}</span>
        </a>
      ))}
    </div>
  )
}

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = dictionaries[locale]
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const sections = nav
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null)
    if (!sections.length) return
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target.id) setActiveId(visible.target.id)
      },
      { rootMargin: "-25% 0px -65% 0px" }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-background">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-4 sm:h-16 sm:gap-3 sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="flex shrink-0 border border-line">
            <AwsMarkSquare className="size-7 sm:size-8" />
            <AwsCheckerboard5x5 className="size-7 sm:size-8" />
          </span>
          <span className="truncate font-heading text-xs font-normal text-foreground sm:text-sm">
            {t.header.brand}
          </span>
        </a>
        <nav aria-label={t.header.sections} className="ml-auto hidden xl:block">
          <ul className="flex items-center gap-0.5">
            {nav.map((id) => {
              const isActive = activeId === id
              return (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "sm" }),
                      isActive && "border-b-2 border-b-aws-orange text-foreground"
                    )}
                  >
                    {t.nav[id]}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 xl:ml-0">
          <ThemeToggle locale={locale} />
          <LanguageSwitch locale={locale} />
        </div>
        <a
          href={site.meetup}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ size: "sm" }), "hidden lg:inline-flex")}
        >
          {t.header.joinMeetup}
          <span className="sr-only">{t.newTab}</span>
        </a>
        <Sheet>
          <SheetTrigger
            className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }), "shrink-0 sm:size-9 xl:hidden")}
            aria-label={t.header.openMenu}
          >
            <ListIcon />
          </SheetTrigger>
          <SheetContent side="right" className="border-line bg-background">
            <SheetHeader className="border-b border-line-subtle pb-4">
              <SheetTitle className="font-heading text-base font-normal text-foreground">
                {t.header.menu}
              </SheetTitle>
            </SheetHeader>
            <nav aria-label={t.header.sections} className="flex flex-col gap-1 px-4 pt-4">
              {nav.map((id) => (
                <a
                  key={id}
                  href={`#${id}`}
                  className={cn(buttonVariants({ variant: "ghost" }), "justify-start")}
                >
                  {t.nav[id]}
                </a>
              ))}
              <a
                href={site.meetup}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants(), "mt-4 justify-center")}
              >
                {t.header.joinMeetup}
                <span className="sr-only">{t.newTab}</span>
              </a>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  )
}
