"use client"

import { useEffect } from "react"

/**
 * Fallback leve para navegadores sem suporte a CSS Scroll-Driven Animations
 * (`animation-timeline: scroll()` / `view()`). Nos navegadores compatíveis,
 * toda a coreografia roda nativamente na thread de composição da GPU (zero JS).
 */
export function ScrollChoreography() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const supportsScroll = CSS.supports("animation-timeline", "scroll()")
    const supportsView = CSS.supports("(animation-timeline: view()) and (animation-range: entry)")

    const cleanups: Array<() => void> = []

    if (!supportsScroll) {
      const progress = document.querySelector<HTMLElement>(".scroll-progress-bar")
      const ribbon = document.querySelector<HTMLElement>(".scroll-ribbon-track")
      let raf = 0

      const updateScroll = () => {
        raf = 0
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
        const ratio = Math.min(1, Math.max(0, window.scrollY / max))
        if (progress) progress.style.transform = `scaleX(${ratio})`
        if (ribbon) ribbon.style.transform = `translate3d(${(-ratio * 24).toFixed(3)}%, 0, 0)`
      }

      const onScroll = () => {
        if (!raf) raf = window.requestAnimationFrame(updateScroll)
      }

      updateScroll()
      window.addEventListener("scroll", onScroll, { passive: true })
      window.addEventListener("resize", onScroll, { passive: true })
      cleanups.push(() => {
        if (raf) window.cancelAnimationFrame(raf)
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("resize", onScroll)
      })
    }

    if (!supportsView) {
      const root = document.documentElement
      root.classList.add("scroll-fallback-armed")

      const targets = [
        ...document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"),
        ...document.querySelectorAll<HTMLElement>("[data-scroll-stagger] > *"),
        ...document.querySelectorAll<HTMLElement>("[data-scroll-badge]"),
      ]

      const io = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.setAttribute("data-in-view", "")
              io.unobserve(entry.target)
            }
          }
        },
        { rootMargin: "0px 0px -10% 0px", threshold: 0.05 }
      )

      targets.forEach((el) => io.observe(el))

      const parallaxEls = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-parallax]"))
      let pRaf = 0
      const updateParallax = () => {
        pRaf = 0
        const vh = window.innerHeight || 1
        for (const el of parallaxEls) {
          const rect = el.getBoundingClientRect()
          if (rect.bottom < 0 || rect.top > vh) continue
          const progress = (vh - rect.top) / (vh + rect.height)
          const shift = (progress - 0.5) * 6
          el.style.transform = `translate3d(0, ${shift.toFixed(2)}%, 0) scale(1.07)`
        }
      }
      const onParallaxScroll = () => {
        if (!pRaf) pRaf = window.requestAnimationFrame(updateParallax)
      }

      if (parallaxEls.length) {
        updateParallax()
        window.addEventListener("scroll", onParallaxScroll, { passive: true })
      }

      cleanups.push(() => {
        root.classList.remove("scroll-fallback-armed")
        io.disconnect()
        if (pRaf) window.cancelAnimationFrame(pRaf)
        window.removeEventListener("scroll", onParallaxScroll)
      })
    }

    return () => {
      cleanups.forEach((fn) => fn())
    }
  }, [])

  return null
}
