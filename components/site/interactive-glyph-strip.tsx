"use client"

import { useState } from "react"
import { AwsGlyphTile, type BuilderAccent, type GlyphKind } from "@/components/site/aws-builder-brand"

const GLYPHS: GlyphKind[] = [
  "arc",
  "half",
  "circle",
  "clover",
  "three-dots",
  "five-dots",
  "bowtie",
  "peanut",
  "double-dumbbell",
  "ring-quad",
  "twin-arc",
]

const INITIAL: Array<{ glyphIdx: number; color: BuilderAccent }> = [
  { glyphIdx: 0, color: "orange" },
  { glyphIdx: 1, color: "pink" },
  { glyphIdx: 2, color: "green" },
]

export function InteractiveGlyphStrip({ label }: { label: string }) {
  const [tiles, setTiles] = useState(INITIAL)

  const cycleTile = (slot: number) => {
    setTiles((prev) =>
      prev.map((item, idx) =>
        idx === slot ? { ...item, glyphIdx: (item.glyphIdx + 1) % GLYPHS.length } : item
      )
    )
  }

  return (
    <div className="hidden shrink-0 items-center sm:flex" role="group" aria-label={label}>
      {tiles.map((tile, slot) => (
        <button
          key={tile.color}
          type="button"
          onClick={() => cycleTile(slot)}
          aria-label={`${label} ${slot + 1}`}
          className="block size-7 cursor-pointer border-0 bg-transparent p-0 transition-transform duration-150 ease-out active:scale-95 focus-visible:z-10"
        >
          <AwsGlyphTile glyph={GLYPHS[tile.glyphIdx]} color={tile.color} className="size-7" />
        </button>
      ))}
    </div>
  )
}
