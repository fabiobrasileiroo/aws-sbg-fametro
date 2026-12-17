import { cn } from "@/lib/utils"

export function ExternalLink({
  href,
  className,
  children,
  newTab = " (abre em nova aba)",
}: {
  href: string
  className?: string
  children: React.ReactNode
  newTab?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "relative text-foreground underline underline-offset-4 transition-colors duration-150 hover:text-hover-accent",
        className
      )}
    >
      {children}
      <span className="sr-only">{newTab}</span>
    </a>
  )
}
