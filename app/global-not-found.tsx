import type { Metadata } from "next"

import { AwsLockupBar } from "@/components/site/aws-builder-brand"
import { RootLayout } from "@/components/site/root-layout"
import { buttonVariants } from "@/components/ui/button"
import { asset } from "@/lib/site"

export const metadata: Metadata = {
  title: "404 | AWS Student Builder Group da Fametro",
  robots: { index: false },
}

export default function GlobalNotFound() {
  return (
    <RootLayout locale="pt">
      <main className="flex min-h-svh flex-col items-center justify-center gap-6 bg-background bg-builder-grid px-6 text-center text-foreground">
        <AwsLockupBar
          program="Student Builder Group"
          location="Erro 404"
          locationColor="pink"
        />
        <h1 className="text-3xl text-foreground md:text-5xl">Página não encontrada</h1>
        <p lang="en" className="text-base text-ink-secondary">
          Page not found
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          <a href={asset("/")} className={buttonVariants({ size: "lg" })}>
            Voltar ao início
          </a>
          <a
            href={asset("/en/")}
            lang="en"
            className={buttonVariants({ size: "lg", variant: "outline" })}
          >
            Back to home
          </a>
        </div>
      </main>
    </RootLayout>
  )
}
