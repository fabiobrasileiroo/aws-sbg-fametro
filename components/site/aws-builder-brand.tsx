import { cn } from "@/lib/utils"

export type BuilderAccent = "orange" | "green" | "blue" | "purple" | "pink"

export const BUILDER_COLORS: Record<BuilderAccent, string> = {
  orange: "#FF6200",
  green: "#6EE750",
  blue: "#0578FF",
  purple: "#B052FF",
  pink: "#FF4D8B",
}

// Variantes WCAG 2.2 AAA (>= 7.5:1 sobre texto #000000) para tags e lockups com texto
export const BUILDER_TEXT_BG: Record<BuilderAccent, string> = {
  orange: "#FF7A26",
  green: "#6EE750",
  blue: "#5CB3FF",
  purple: "#C994FF",
  pink: "#FF7AA8",
}

const AWS_LETTERS_PATH =
  "M84.74 65.27C84.74 69.01 85.12 71.98 85.88 74.19 86.64 76.41 87.72 78.8 89.12 81.37 89.58 82.19 89.82 82.94 89.82 83.64 89.82 84.69 89.18 85.68 87.89 86.62L81.59 90.82C80.66 91.4 79.78 91.7 78.97 91.7 77.92 91.7 76.93 91.24 76 90.3 74.6 88.9 73.4 87.35 72.41 85.66 71.42 83.97 70.4 82.02 69.35 79.8 61.53 89.02 51.73 93.63 39.95 93.63 31.55 93.63 24.9 91.24 20 86.45 15.1 81.67 12.65 75.25 12.65 67.2 12.65 58.69 15.68 51.83 21.75 46.64 27.81 41.45 35.98 38.85 46.25 38.85 49.63 38.85 53.16 39.11 56.84 39.64 60.52 40.17 64.34 40.9 68.3 41.83L68.3 34.48C68.3 26.9 66.72 21.56 63.58 18.47 60.43 15.38 55 13.83 47.3 13.83 43.8 13.83 40.21 14.27 36.54 15.14 32.87 16.02 29.28 17.15 25.78 18.55 24.15 19.25 22.98 19.69 22.28 19.86 21.58 20.03 21.06 20.12 20.71 20.12 19.31 20.12 18.61 19.07 18.61 16.97L18.61 12.07C18.61 10.44 18.84 9.27 19.31 8.57 19.77 7.87 20.71 7.17 22.11 6.47 25.61 4.72 29.81 3.21 34.71 1.92 39.61 0.64 44.8-0.01 50.28-0.01 62.18-0.01 70.9 2.7 76.44 8.13 81.98 13.55 84.75 21.75 84.75 32.72L84.75 65.27ZM44.14 80.5C47.41 80.5 50.85 79.89 54.47 78.66 58.09 77.44 61.23 75.31 63.92 72.27 65.55 70.41 66.69 68.27 67.33 65.88 67.97 63.49 68.29 60.6 68.29 57.22L68.29 53.02C65.37 52.32 62.31 51.77 59.1 51.36 55.89 50.95 52.77 50.75 49.74 50.75 43.09 50.75 38.13 52.09 34.86 54.77 31.59 57.46 29.96 61.31 29.96 66.32 29.96 70.99 31.19 74.52 33.63 76.91 36.08 79.3 39.58 80.5 44.13 80.5ZM124.47 91.35C122.72 91.35 121.43 91.03 120.62 90.39 119.8 89.75 119.1 88.44 118.52 86.45L95.07 9.1C94.48 7.12 94.2 5.77 94.2 5.08 94.2 3.45 95.01 2.63 96.65 2.63L106.45 2.63C108.31 2.63 109.63 2.95 110.39 3.59 111.15 4.23 111.82 5.55 112.4 7.53L129.2 73.68 144.77 7.53C145.23 5.55 145.88 4.24 146.7 3.59 147.51 2.95 148.86 2.63 150.72 2.63L158.77 2.63C160.64 2.63 161.98 2.95 162.8 3.59 163.61 4.23 164.26 5.55 164.72 7.53L180.47 74.56 197.79 7.52C198.37 5.54 199.04 4.23 199.8 3.58 200.56 2.94 201.87 2.62 203.74 2.62L213.01 2.62C214.64 2.62 215.46 3.44 215.46 5.07 215.46 5.54 215.4 6.06 215.29 6.64 215.17 7.23 214.94 8.04 214.59 9.09L190.44 86.44C189.85 88.43 189.15 89.74 188.34 90.38 187.52 91.02 186.24 91.34 184.49 91.34L175.91 91.34C174.04 91.34 172.7 90.99 171.88 90.29 171.06 89.59 170.42 88.25 169.96 86.26L154.38 21.86 138.98 86.26C138.51 88.25 137.87 89.59 137.06 90.29 136.24 90.99 134.9 91.34 133.03 91.34L124.45 91.34ZM252.92 93.98C247.67 93.98 242.54 93.4 237.52 92.23 232.5 91.07 228.65 89.72 225.97 88.2 224.34 87.27 223.31 86.34 222.91 85.4 222.5 84.47 222.3 83.54 222.3 82.6L222.3 77.52C222.3 75.42 223.06 74.37 224.58 74.37 225.16 74.37 225.77 74.49 226.42 74.72 227.06 74.96 227.91 75.31 228.96 75.77 232.34 77.29 236.02 78.46 239.98 79.27 243.94 80.09 247.91 80.5 251.88 80.5 258.18 80.5 263.05 79.39 266.49 77.17 269.93 74.96 271.65 71.8 271.65 67.72 271.65 64.92 270.75 62.59 268.94 60.72 267.13 58.85 263.78 57.1 258.88 55.47L244.35 50.92C237 48.59 231.66 45.21 228.34 40.77 225.02 36.34 223.35 31.5 223.35 26.25 223.35 22.05 224.25 18.35 226.06 15.14 227.87 11.93 230.26 9.19 233.23 6.91 236.2 4.64 239.68 2.91 243.64 1.75 247.6 0.59 251.8 0 256.24 0 258.45 0 260.7 0.15 262.98 0.44 265.26 0.73 267.41 1.11 269.45 1.58 271.49 2.05 273.39 2.57 275.14 3.15 276.89 3.74 278.29 4.32 279.34 4.9 280.74 5.72 281.73 6.54 282.32 7.35 282.9 8.17 283.19 9.27 283.19 10.68L283.19 15.4C283.19 17.5 282.43 18.55 280.91 18.55 280.09 18.55 278.81 18.14 277.06 17.32 271.34 14.76 264.92 13.47 257.81 13.47 252.09 13.47 247.66 14.41 244.51 16.27 241.36 18.14 239.79 21.11 239.79 25.2 239.79 28 240.78 30.36 242.76 32.29 244.74 34.21 248.42 36.05 253.79 37.8L267.96 42.35C275.19 44.69 280.36 47.89 283.45 51.98 286.54 56.06 288.09 60.73 288.09 65.98 288.09 70.3 287.22 74.18 285.47 77.62 283.72 81.06 281.3 84.01 278.21 86.46 275.12 88.91 271.41 90.78 267.1 92.06 262.78 93.34 258.06 93.98 252.93 93.98Z"

const AWS_SMILE_PATH =
  "M267.05 134.91C230.14 150.57 190.02 158.14 153.53 158.14 99.43 158.14 47.06 143.3 4.71 118.65 1 116.49-1.74 120.3 1.34 123.08 40.6 158.53 92.47 179.82 150.08 179.82 191.18 179.82 238.92 166.9 271.84 142.6 277.29 138.57 272.62 132.55 267.05 134.91ZM276.87 164.5C275.67 167.5 278.25 168.71 280.97 166.44 298.63 151.66 303.2 120.7 299.58 116.23 295.99 111.8 265.11 107.98 246.26 121.21 243.36 123.24 243.86 126.05 247.08 125.67 257.7 124.4 281.32 121.56 285.53 126.95 289.75 132.35 280.85 154.57 276.87 164.49Z"

export function AwsMarkSquare({
  inverted = false,
  className,
}: {
  inverted?: boolean
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={cn("block shrink-0", className)}
    >
      <rect width="100" height="100" fill={inverted ? "#FFFFFF" : "#000000"} />
      <g transform="translate(16 30) scale(0.226)">
        <path d={AWS_LETTERS_PATH} fill={inverted ? "#000000" : "#FFFFFF"} />
        <path d={AWS_SMILE_PATH} fill="#FF6200" />
      </g>
    </svg>
  )
}

const CHECKER_COLUMNS: Array<[string, string]> = [
  ["#A6360D", "#FF6200"],
  ["#6EE750", "#3B4400"],
  ["#013357", "#0578FF"],
  ["#B052FF", "#580E98"],
  ["#8F0A3E", "#FF4D8B"],
]

export function AwsCheckerboard5x5({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 5 5"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={cn("block shrink-0", className)}
    >
      {Array.from({ length: 5 }).map((_, y) =>
        CHECKER_COLUMNS.map(([even, odd], x) => (
          <rect
            key={`${x}-${y}`}
            x={x}
            y={y}
            width={1}
            height={1}
            fill={y % 2 === 0 ? even : odd}
          />
        ))
      )}
    </svg>
  )
}

export type GlyphKind =
  | "circle"
  | "half"
  | "arc"
  | "twin-arc"
  | "clover"
  | "five-dots"
  | "three-dots"
  | "bowtie"
  | "peanut"
  | "double-dumbbell"
  | "ring-quad"

export function AwsGlyphTile({
  glyph,
  color,
  className,
}: {
  glyph: GlyphKind
  color: BuilderAccent
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      className={cn("block shrink-0", className)}
    >
      <rect width="100" height="100" fill={BUILDER_COLORS[color]} />
      {glyph === "circle" && <circle cx="50" cy="50" r="24" fill="#000" />}
      {glyph === "half" && <path d="M58 20 A30 30 0 0 0 58 80 Z" fill="#000" />}
      {glyph === "arc" && (
        <path
          d="M30 78 A48 48 0 0 1 78 30"
          fill="none"
          stroke="#000"
          strokeWidth="18"
          strokeLinecap="butt"
        />
      )}
      {glyph === "twin-arc" && (
        <>
          <path
            d="M22 44 A24 24 0 0 0 46 20"
            fill="none"
            stroke="#000"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <path
            d="M78 56 A24 24 0 0 0 54 80"
            fill="none"
            stroke="#000"
            strokeWidth="14"
            strokeLinecap="round"
          />
        </>
      )}
      {glyph === "clover" && (
        <>
          <path d="M50 18 C50 36 64 50 82 50 C64 50 50 64 50 82 C50 64 36 50 18 50 C36 50 50 36 50 18 Z" fill="#000" />
          <circle cx="24" cy="24" r="10" fill="#000" />
          <circle cx="76" cy="24" r="10" fill="#000" />
          <circle cx="24" cy="76" r="10" fill="#000" />
          <circle cx="76" cy="76" r="10" fill="#000" />
        </>
      )}
      {glyph === "five-dots" && (
        <>
          <circle cx="50" cy="50" r="18" fill="#000" />
          <circle cx="24" cy="24" r="10" fill="#000" />
          <circle cx="76" cy="24" r="10" fill="#000" />
          <circle cx="24" cy="76" r="10" fill="#000" />
          <circle cx="76" cy="76" r="10" fill="#000" />
        </>
      )}
      {glyph === "three-dots" && (
        <>
          <circle cx="50" cy="30" r="15" fill="#000" />
          <circle cx="31" cy="66" r="15" fill="#000" />
          <circle cx="69" cy="66" r="15" fill="#000" />
        </>
      )}
      {glyph === "bowtie" && (
        <>
          <path d="M20 22 A28 28 0 0 1 20 78 Z" fill="#000" />
          <path d="M80 22 A28 28 0 0 0 80 78 Z" fill="#000" />
        </>
      )}
      {glyph === "peanut" && (
        <>
          <circle cx="33" cy="33" r="15" fill="#000" />
          <circle cx="67" cy="67" r="15" fill="#000" />
          <line
            x1="33"
            y1="33"
            x2="67"
            y2="67"
            stroke="#000"
            strokeWidth="16"
            strokeLinecap="round"
          />
        </>
      )}
      {glyph === "double-dumbbell" && (
        <>
          <circle cx="32" cy="34" r="13" fill="#000" />
          <circle cx="68" cy="34" r="13" fill="#000" />
          <rect x="32" y="25" width="36" height="18" fill="#000" />
          <circle cx="32" cy="66" r="13" fill="#000" />
          <circle cx="68" cy="66" r="13" fill="#000" />
          <rect x="32" y="57" width="36" height="18" fill="#000" />
        </>
      )}
      {glyph === "ring-quad" && (
        <>
          <path d="M32 22 A32 32 0 0 1 68 22" fill="none" stroke="#000" strokeWidth="14" strokeLinecap="round" />
          <path d="M78 32 A32 32 0 0 1 78 68" fill="none" stroke="#000" strokeWidth="14" strokeLinecap="round" />
          <path d="M68 78 A32 32 0 0 1 32 78" fill="none" stroke="#000" strokeWidth="14" strokeLinecap="round" />
          <path d="M22 68 A32 32 0 0 1 22 32" fill="none" stroke="#000" strokeWidth="14" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}

export function AwsLockupBar({
  program,
  location,
  locationColor = "purple",
  className,
}: {
  program: string
  location: string
  locationColor?: Exclude<BuilderAccent, "orange">
  className?: string
}) {
  return (
    <div
      className={cn(
        "inline-flex max-w-full flex-wrap items-stretch border border-line bg-background font-heading text-[11px] sm:flex-nowrap sm:text-xs",
        className
      )}
    >
      <div className="flex shrink-0 items-stretch">
        <AwsMarkSquare className="size-7 sm:size-9" />
        <AwsCheckerboard5x5 className="size-7 sm:size-9" />
      </div>
      <span className="flex flex-1 min-w-0 items-center whitespace-nowrap bg-primary px-2.5 py-1 text-primary-foreground sm:flex-none sm:px-3 sm:py-1.5">
        {program}
      </span>
      <span
        className="flex flex-1 min-w-0 items-center whitespace-nowrap px-2.5 py-1 text-black sm:flex-none sm:px-3 sm:py-1.5"
        style={{ backgroundColor: BUILDER_TEXT_BG[locationColor] }}
      >
        {location}
      </span>
    </div>
  )
}

export function AwsBannerCluster({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      data-mosaic-wrapper=""
      className={cn("grid grid-cols-4 grid-rows-3 w-48 sm:w-56", className)}
    >
      <div
        data-mosaic-tile=""
        style={{ "--mosaic-from": "26px", "--mosaic-to": "-22px" } as React.CSSProperties}
        className="col-start-4 row-start-1"
      >
        <AwsGlyphTile glyph="clover" color="green" className="size-12 sm:size-14" />
      </div>
      <div
        data-mosaic-tile=""
        style={{ "--mosaic-from": "-16px", "--mosaic-to": "20px" } as React.CSSProperties}
        className="col-start-1 row-start-2"
      >
        <AwsGlyphTile glyph="double-dumbbell" color="purple" className="size-12 sm:size-14" />
      </div>
      <div
        data-mosaic-tile=""
        style={{ "--mosaic-from": "18px", "--mosaic-to": "-16px" } as React.CSSProperties}
        className="col-start-3 row-start-2"
      >
        <AwsGlyphTile glyph="peanut" color="orange" className="size-12 sm:size-14" />
      </div>
      <div
        data-mosaic-tile=""
        style={{ "--mosaic-from": "-22px", "--mosaic-to": "18px" } as React.CSSProperties}
        className="col-start-2 row-start-3"
      >
        <AwsGlyphTile glyph="half" color="pink" className="size-12 sm:size-14" />
      </div>
      <div
        data-mosaic-tile=""
        style={{ "--mosaic-from": "30px", "--mosaic-to": "-24px" } as React.CSSProperties}
        className="col-start-4 row-start-3"
      >
        <AwsGlyphTile glyph="bowtie" color="blue" className="size-12 sm:size-14" />
      </div>
    </div>
  )
}

const RIBBON_ITEMS: Array<{ glyph: GlyphKind; color: BuilderAccent; label: string }> = [
  { glyph: "clover", color: "green", label: "AWS BUILDER ID" },
  { glyph: "peanut", color: "orange", label: "FAMETRO · MANAUS" },
  { glyph: "double-dumbbell", color: "purple", label: "CLOUD & AI" },
  { glyph: "bowtie", color: "blue", label: "SKILL BUILDER" },
  { glyph: "half", color: "pink", label: "STUDENT REWARDS" },
  { glyph: "ring-quad", color: "orange", label: "12 CERTIFICAÇÕES" },
  { glyph: "three-dots", color: "green", label: "HANDS-ON LABS" },
  { glyph: "arc", color: "blue", label: "COMUNIDADE NORTE" },
]

export function AwsScrollRibbon() {
  const repeated = [...RIBBON_ITEMS, ...RIBBON_ITEMS]
  return (
    <div aria-hidden="true" className="scroll-ribbon-viewport select-none">
      <div className="scroll-ribbon-track items-center">
        {repeated.map((item, idx) => (
          <div
            key={`${item.label}-${idx}`}
            className="flex shrink-0 items-center gap-3 border-r border-line-subtle px-5 py-2.5"
          >
            <AwsGlyphTile glyph={item.glyph} color={item.color} className="size-6 shrink-0" />
            <span className="font-heading text-xs tracking-[0.06em] text-ink-secondary whitespace-nowrap">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
