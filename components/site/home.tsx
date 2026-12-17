/* eslint-disable @next/next/no-img-element -- export estático para o GitHub Pages: imagens servidas direto de public/ */
import { preload } from "react-dom"
import { ArrowSquareOutIcon, CaretDownIcon } from "@phosphor-icons/react/ssr"

import {
  AwsBannerCluster,
  AwsGlyphTile,
  AwsLockupBar,
  AwsScrollRibbon,
  BUILDER_TEXT_BG,
  type BuilderAccent,
} from "@/components/site/aws-builder-brand"
import { BuilderIdInvite } from "@/components/site/builder-id-invite"
import { DeckShowcase } from "@/components/site/deck-showcase"
import { ExternalLink } from "@/components/site/external-link"
import { GoToTop } from "@/components/site/go-to-top"
import { InteractiveGlyphStrip } from "@/components/site/interactive-glyph-strip"
import { ScrollChoreography } from "@/components/site/scroll-choreography"
import { SiteHeader } from "@/components/site/site-header"
import { TeaserVideo } from "@/components/site/teaser-video"
import { WhoIsIt } from "@/components/site/who-is-it"
import { buttonVariants } from "@/components/ui/button"
import { type Locale, dictionaries, homePath, pick } from "@/lib/i18n"
import { SITE_URL } from "@/lib/seo"
import { asset, shortUrl, site } from "@/lib/site"
import { cn } from "@/lib/utils"

const jsonLd = (locale: Locale) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: dictionaries[locale].meta.title,
  url: new URL(homePath[locale].slice(1), SITE_URL).toString(),
  inLanguage: locale === "pt" ? "pt-BR" : "en",
  logo: new URL("icon.png", SITE_URL).toString(),
  image: new URL("og.jpg", SITE_URL).toString(),
  description: dictionaries[locale].meta.description,
  areaServed: { "@type": "City", name: "Manaus" },
  parentOrganization: { "@type": "CollegeOrUniversity", name: "Centro Universitário Fametro" },
  founder: { "@type": "Person", name: site.lider.nome, sameAs: site.lider.links },
  sameAs: [site.meetup],
})

const CERT_TAG_BG = ["#D4D4D8", BUILDER_TEXT_BG.blue, BUILDER_TEXT_BG.green, BUILDER_TEXT_BG.purple]

const ABOUT_GLYPHS: Array<{ glyph: "circle" | "three-dots" | "clover"; color: BuilderAccent }> = [
  { glyph: "circle", color: "orange" },
  { glyph: "three-dots", color: "blue" },
  { glyph: "clover", color: "green" },
]

function Secao({
  id,
  titulo,
  children,
  className,
}: {
  id: string
  titulo: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-titulo`}
      className={cn("scroll-mt-14 border-b border-line py-12 sm:scroll-mt-16 sm:py-16 md:py-20", className)}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:gap-8 sm:px-6">
        <h2
          id={`${id}-titulo`}
          data-scroll-reveal=""
          className="text-2xl leading-tight text-foreground sm:text-3xl md:text-4xl"
        >
          {titulo}
        </h2>
        {children}
      </div>
    </section>
  )
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = dictionaries[locale]
  preload(asset(site.fotos.poster), { as: "image", fetchPriority: "high" })

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-primary focus:px-4 focus:py-3 focus:font-heading focus:text-sm focus:text-primary-foreground"
      >
        {t.skip}
      </a>
      <div aria-hidden="true" className="scroll-progress-bar" />
      <ScrollChoreography />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(locale)) }}
      />
      <SiteHeader locale={locale} />

      <main id="conteudo" className="bg-background text-foreground">
        {/* Hero arquitetônico no novo AWS Builder Design System */}
        <section
          id="inicio"
          aria-labelledby="inicio-titulo"
          className="border-b border-line bg-builder-grid"
        >
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-10 sm:gap-12 sm:px-6 sm:py-16 md:grid-cols-[1.1fr_0.9fr] md:py-24">
            <div className="hero-arrive flex min-w-0 flex-col gap-5 sm:gap-6">
              <AwsLockupBar
                program={t.hero.program}
                location={t.hero.location}
                locationColor="purple"
                className="w-fit"
              />
              <h1
                id="inicio-titulo"
                className="text-3xl leading-[1.08] text-foreground sm:text-5xl lg:text-6xl"
              >
                AWS Student Builder Group {t.hero.titleSuffix}
              </h1>
              <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-lg">
                {t.hero.lead}
              </p>
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-3 sm:pt-2">
                <a
                  href={site.builderInvite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
                >
                  <span>{t.hero.createBuilderId}</span>
                  <ArrowSquareOutIcon aria-hidden="true" />
                  <span className="sr-only">{t.newTab}</span>
                </a>
                <a
                  href={site.meetup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-full sm:w-auto")}
                >
                  <span>{t.hero.joinMeetup}</span>
                  <ArrowSquareOutIcon aria-hidden="true" />
                  <span className="sr-only">{t.newTab}</span>
                </a>
              </div>
            </div>

            <div className="hero-arrive-media flex min-w-0 flex-col border border-line bg-background">
              <TeaserVideo
                src={asset("/video/teaser_aws_sbg_fametro.mp4")}
                poster={asset(site.fotos.poster)}
                label={t.hero.videoLabel}
              />
              <div className="flex items-center justify-between gap-3 border-t border-line px-3.5 py-3 text-xs text-ink-secondary sm:gap-4 sm:px-4">
                <span>
                  {t.hero.caption}{" "}
                  <a
                    href={asset("/teaser/")}
                    className="inline-flex min-h-7 items-center font-heading text-foreground underline underline-offset-4 transition-colors duration-150 hover:text-hover-accent"
                  >
                    {t.hero.openTeaser}
                  </a>
                </span>
                <InteractiveGlyphStrip
                  label={locale === "en" ? "Cycle geometric glyph" : "Trocar glifo geométrico"}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Faixa cinética horizontal vinculada 1:1 à rolagem */}
        <AwsScrollRibbon />

        {/* AWS Builder ID — convite oficial do grupo da Fametro */}
        <section
          id="builder-id"
          aria-labelledby="builder-id-titulo"
          className="scroll-mt-14 border-b border-line bg-builder-dots py-12 sm:scroll-mt-16 sm:py-16 md:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <BuilderIdInvite locale={locale} />
          </div>
        </section>

        {/* Sobre */}
        <Secao id="sobre" titulo={t.about.title}>
          <p
            data-scroll-reveal=""
            className="max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg"
          >
            {t.about.lead}
          </p>
          <div
            data-scroll-stagger=""
            className="grid border-t border-l border-line md:grid-cols-3"
          >
            {t.about.cards.map((card, i) => (
              <article
                key={card.t}
                className="builder-card flex min-w-0 flex-col gap-4 border-r border-b border-line bg-surface p-5 sm:p-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-lg text-foreground">{card.t}</h3>
                  <AwsGlyphTile
                    glyph={ABOUT_GLYPHS[i].glyph}
                    color={ABOUT_GLYPHS[i].color}
                    className="size-8"
                  />
                </div>
                <p className="text-sm leading-relaxed text-ink-secondary">{card.d}</p>
              </article>
            ))}
          </div>
          <figure
            data-scroll-reveal=""
            className="flex flex-col border border-line bg-surface"
          >
            <div className="parallax-frame aspect-[16/9] w-full">
              <img
                loading="lazy"
                decoding="async"
                src={asset(site.fotos.auditorio)}
                alt={t.about.photoAlt}
                data-scroll-parallax=""
                className="size-full object-cover object-center"
              />
            </div>
            <figcaption className="border-t border-line-subtle px-4 py-3 font-heading text-xs text-ink-secondary">
              {t.about.photoCaption}
            </figcaption>
          </figure>
          <div
            data-scroll-stagger=""
            className="grid border-t border-l border-line md:grid-cols-3"
          >
            {site.fotos.galeriaFametro.map((foto) => (
              <figure
                key={foto.src}
                className="builder-card flex min-w-0 flex-col border-r border-b border-line bg-surface"
              >
                <div className="parallax-frame aspect-[4/3] w-full">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={asset(foto.src)}
                    alt={pick(locale, foto.alt, foto.altEn)}
                    data-scroll-parallax=""
                    className="size-full object-cover object-center"
                  />
                </div>
                <figcaption className="border-t border-line-subtle px-4 py-3 font-heading text-xs text-ink-secondary">
                  {pick(locale, foto.legenda, foto.legendaEn)}
                </figcaption>
              </figure>
            ))}
          </div>
        </Secao>

        {/* Apresentações com seletor de abas arquitetônico */}
        <Secao id="apresentacoes" titulo={t.talks.title}>
          <DeckShowcase locale={locale} />
        </Secao>

        {/* Instituições parceiras e eventos */}
        <Secao id="instituicoes" titulo={t.places.title}>
          <ul
            data-scroll-stagger=""
            className="grid border-t border-l border-line md:grid-cols-2"
          >
            {site.instituicoes.map((inst) => (
              <li
                key={inst.nome}
                className="builder-card flex min-w-0 flex-col justify-between gap-5 border-r border-b border-line bg-surface p-5 sm:gap-6 sm:p-6"
              >
                <div className="flex items-center gap-4">
                  {inst.logo && (
                    <img
                      loading="lazy"
                      decoding="async"
                      src={asset(inst.logo)}
                      alt=""
                      className={cn(
                        "h-10 w-auto max-w-40 object-contain",
                        inst.logo.includes("branco") && "logo-invert-light"
                      )}
                    />
                  )}
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-lg text-foreground">{inst.nome}</h3>
                    <p className="text-sm text-ink-secondary">
                      {pick(locale, inst.tipo, inst.tipoEn)}
                    </p>
                  </div>
                </div>
                <div className="border-t border-line-subtle pt-3 text-xs">
                  <ExternalLink
                    newTab={t.newTab}
                    href={inst.url}
                    className="inline-flex min-h-7 max-w-full items-center truncate font-heading"
                  >
                    {shortUrl(inst.url)}
                  </ExternalLink>
                </div>
              </li>
            ))}
          </ul>

          <div id="evento" className="scroll-mt-20 flex flex-col gap-8">
            {"encontroOnline" in site && site.encontroOnline && (
              <article
                data-scroll-reveal=""
                className="border border-line bg-surface"
              >
                <div className="flex flex-col gap-4 border-b border-line p-6 sm:p-8">
                  <dl className="flex flex-wrap gap-x-6 gap-y-2 font-heading text-xs text-ink-secondary">
                    <div>
                      <dt className="sr-only">{locale === "en" ? "Date" : "Data"}</dt>
                      <dd className="text-foreground">
                        {pick(locale, site.encontroOnline.data, site.encontroOnline.data_en)}
                      </dd>
                    </div>
                    <div>
                      <dt className="sr-only">{locale === "en" ? "Format" : "Formato"}</dt>
                      <dd>
                        {pick(locale, site.encontroOnline.formato, site.encontroOnline.formato_en)}
                      </dd>
                    </div>
                  </dl>
                  <h3 className="text-2xl text-foreground sm:text-3xl">
                    {pick(locale, site.encontroOnline.titulo, site.encontroOnline.titulo_en)}
                  </h3>
                  <p className="max-w-3xl text-base leading-relaxed text-ink-secondary">
                    {pick(locale, site.encontroOnline.descricao, site.encontroOnline.descricao_en)}
                  </p>
                </div>

                {site.encontroOnline.convidados && site.encontroOnline.convidados.length > 0 && (
                  <div className="border-b border-line p-6 sm:p-8">
                    <h4 className="mb-6 font-heading text-lg font-normal text-foreground">
                      {locale === "en" ? "Speakers" : "Palestrantes"}
                    </h4>
                    <div
                      data-scroll-stagger=""
                      className="grid border-t border-l border-line-subtle lg:grid-cols-2"
                    >
                      {site.encontroOnline.convidados.map((c) => (
                        <div
                          key={c.nome}
                          className="flex min-w-0 flex-col justify-between gap-6 border-r border-b border-line-subtle bg-background p-4 sm:p-6"
                        >
                          <div className="flex flex-col gap-4">
                            <div className="flex items-start gap-4">
                              <div className="size-20 shrink-0 border border-line bg-surface-elevated">
                                {c.foto ? (
                                  <img
                                    loading="lazy"
                                    decoding="async"
                                    src={asset(c.foto)}
                                    alt={c.nome}
                                    className="size-full object-cover"
                                  />
                                ) : (
                                  <div className="flex size-full items-center justify-center font-heading text-xl text-foreground">
                                    {c.nome.charAt(0)}
                                  </div>
                                )}
                              </div>
                              <div className="flex min-w-0 flex-1 flex-col gap-1">
                                <strong className="font-heading text-lg font-normal text-foreground">
                                  {c.nome}
                                </strong>
                                <span className="font-heading text-xs text-ink-muted">
                                  {pick(locale, c.origem, c.origemEn)}
                                </span>
                                <span className="text-sm text-ink-secondary">
                                  {pick(locale, c.papel, c.papelEn)}
                                </span>
                                {c.link && (
                                  <ExternalLink
                                    newTab={t.newTab}
                                    href={c.link}
                                    className="mt-1 inline-flex min-h-7 w-fit items-center gap-1 font-heading text-xs text-accent-purple-ink"
                                  >
                                    <span>LinkedIn</span>
                                    <ArrowSquareOutIcon className="size-3.5" aria-hidden="true" />
                                  </ExternalLink>
                                )}
                              </div>
                            </div>

                            {"bio" in c && c.bio && (
                              <details className="group/bio text-sm">
                                <summary className="inline-flex cursor-pointer list-none items-center gap-2 border border-line px-3 py-1.5 font-heading text-xs text-foreground transition-colors duration-150 hover:border-hover-accent hover:text-hover-accent [&::-webkit-details-marker]:hidden">
                                  <span>{locale === "en" ? "Read bio" : "Ler biografia"}</span>
                                  <CaretDownIcon
                                    className="size-3.5 transition-transform duration-150 group-open/bio:rotate-180"
                                    aria-hidden="true"
                                  />
                                </summary>
                                <p className="mt-3 border border-line-subtle bg-surface p-4 text-sm leading-relaxed text-ink-secondary">
                                  {pick(locale, c.bio, c.bioEn)}
                                </p>
                              </details>
                            )}
                          </div>

                          {"palestra" in c && c.palestra && (
                            <div className="border-t border-line-subtle pt-4">
                              <p className="font-heading text-xs text-ink-muted">
                                {locale === "en" ? "Talk (1h)" : "Palestra (1h)"}
                              </p>
                              <p className="mt-1 font-heading text-sm text-foreground">
                                {pick(locale, c.palestra, c.palestraEn)}
                              </p>
                              {"palestraDescricao" in c && c.palestraDescricao && (
                                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                                  {pick(locale, c.palestraDescricao, c.palestraDescricaoEn)}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {"cronograma" in site.encontroOnline &&
                  site.encontroOnline.cronograma &&
                  site.encontroOnline.cronograma.length > 0 && (
                    <div className="border-b border-line p-6 sm:p-8">
                      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-heading text-lg font-normal text-foreground">
                          {locale === "en"
                            ? "Schedule (14:00 to 17:00 AMT)"
                            : "Programação (14h às 17h AMT)"}
                        </h4>
                        <span className="font-heading text-xs text-ink-muted">
                          {locale === "en" ? "15:00 to 18:00 BRT" : "15h às 18h Brasília (BRT)"}
                        </span>
                      </div>
                      <ol className="divide-y divide-line-subtle border-y border-line-subtle">
                        {site.encontroOnline.cronograma.map((item, idx) => (
                          <li
                            key={idx}
                            className="grid gap-3 py-4 sm:grid-cols-[120px_1fr] sm:gap-6"
                          >
                            <div className="flex items-baseline gap-3 sm:flex-col sm:gap-1">
                              <span className="font-heading text-sm text-foreground tabular-nums">
                                {item.hora}
                              </span>
                              <span className="font-heading text-xs text-ink-muted tabular-nums">
                                {item.duracao}
                              </span>
                            </div>
                            <div className="flex flex-col gap-1">
                              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                                <strong className="font-heading text-sm font-normal text-foreground">
                                  {pick(locale, item.titulo, item.tituloEn)}
                                </strong>
                                {"palestrante" in item && item.palestrante && (
                                  <span className="font-heading text-xs text-accent-purple-ink">
                                    {item.palestrante}
                                  </span>
                                )}
                              </div>
                              {"tema" in item && item.tema && (
                                <p className="text-sm text-foreground">
                                  {pick(locale, item.tema, item.temaEn)}
                                </p>
                              )}
                              <p className="text-sm leading-relaxed text-ink-secondary">
                                {pick(locale, item.descricao, item.descricaoEn)}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>
                    </div>
                  )}

                <div className="flex flex-wrap items-center justify-between gap-4 p-6 sm:px-8">
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={site.encontroOnline.meetup_url ?? site.meetup}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ size: "lg" })}
                    >
                      <span>
                        {locale === "en" ? "RSVP on Meetup" : "Inscrever-se no Meetup"}
                      </span>
                      <ArrowSquareOutIcon aria-hidden="true" />
                      <span className="sr-only">{t.newTab}</span>
                    </a>
                    <a
                      href="#apresentacoes"
                      className={buttonVariants({ size: "lg", variant: "outline" })}
                    >
                      {locale === "en" ? "Open slides section" : "Ver slides do encontro"}
                    </a>
                  </div>
                  <p className="font-heading text-xs text-ink-muted">
                    {locale === "en"
                      ? "Manaus AMT (UTC-4) / 15:00 to 18:00 BRT"
                      : "Manaus AMT (UTC-4) / 15h às 18h Brasília"}
                  </p>
                </div>
              </article>
            )}

            {site.proximoEvento && (
              <WhoIsIt
                locale={locale}
                logo={asset(site.proximoEvento.logo)}
                local={site.proximoEvento.local}
                descricao={pick(locale, site.proximoEvento.descricao, site.proximoEvento.descricaoEn)}
                data={pick(locale, site.proximoEvento.data, site.proximoEvento.dataEn)}
              />
            )}
          </div>
        </Secao>

        {/* Certificações */}
        <Secao id="certificacoes" titulo={t.certs.title}>
          <div
            data-scroll-stagger=""
            className="grid border-t border-l border-line md:grid-cols-2 lg:grid-cols-4"
          >
            {site.certificacoes.map((n, i) => (
              <article
                key={n.nivel}
                className="builder-card flex min-w-0 flex-col gap-6 border-r border-b border-line bg-surface p-5 sm:p-6"
              >
                <div className="flex flex-col gap-3">
                  <span
                    className="w-fit px-2.5 py-1 font-heading text-xs text-black"
                    style={{ backgroundColor: CERT_TAG_BG[i] }}
                  >
                    {locale === "en" ? n.en : n.nivel}
                  </span>
                  <p className="text-xs text-ink-secondary">
                    {locale === "pt" && (
                      <>
                        <span lang="en" className="font-heading text-ink-muted">
                          {n.en}
                        </span>
                        {" · "}
                      </>
                    )}
                    {pick(locale, n.nota, n.notaEn)}
                  </p>
                </div>
                <ul className="flex flex-col gap-3">
                  {n.itens.map((c) => (
                    <li key={c.nome + n.nivel} className="flex items-center gap-3">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={asset(c.selo)}
                        alt=""
                        data-scroll-badge=""
                        className="size-11 shrink-0 object-contain"
                      />
                      <span lang="en" className="text-sm text-foreground">
                        {c.nome}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="text-sm text-ink-secondary">
            {t.certs.jacketBefore}{" "}
            <strong className="font-medium text-foreground">Golden Jacket</strong>
            {t.certs.jacketAfter}{" "}
            <ExternalLink newTab={t.newTab} href="https://aws.amazon.com/certification/">
              aws.amazon.com/certification
            </ExternalLink>
            .
          </p>
        </Secao>

        {/* Equipe */}
        <Secao id="equipe" titulo={t.team.title}>
          <ul
            data-scroll-stagger=""
            className="grid border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3"
          >
            {[...site.equipe, ...site.professores].map((p) => (
              <li
                key={p.nome}
                className="builder-card flex min-w-0 flex-col justify-between gap-4 border-r border-b border-line bg-surface p-5 sm:p-6"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={asset(p.foto)}
                    alt={p.nome}
                    className="size-14 shrink-0 border border-line object-cover sm:size-16"
                  />
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-base text-foreground">{p.nome}</h3>
                    <p className="text-xs text-ink-secondary">{pick(locale, p.papel, p.papelEn)}</p>
                  </div>
                </div>
                {p.links.length > 0 && (
                  <div className="flex min-w-0 flex-col gap-1 border-t border-line-subtle pt-3 text-xs">
                    {p.links.map((l) => (
                      <ExternalLink
                        newTab={t.newTab}
                        key={l}
                        href={l}
                        className="inline-flex min-h-7 w-full max-w-full items-center font-heading text-ink-secondary"
                      >
                        <span className="truncate">{shortUrl(l)}</span>
                      </ExternalLink>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ul>
        </Secao>

        {/* Parceiros */}
        <Secao id="parceiros" titulo={t.partners.title}>
          <ul
            data-scroll-stagger=""
            className="grid grid-cols-2 border-t border-l border-line md:grid-cols-3 lg:grid-cols-6"
          >
            {site.parceiros.map((p) => (
              <li
                key={p.nome}
                className="builder-card flex min-w-0 flex-col justify-between gap-4 border-r border-b border-line bg-surface p-4 sm:p-5"
              >
                <div className="flex min-w-0 flex-col gap-3">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={asset(p.logo)}
                    alt=""
                    className="size-12 border border-line-subtle bg-white object-contain p-1 sm:size-14"
                  />
                  <div className="min-w-0">
                    <h3 className="text-sm text-foreground">{p.nome}</h3>
                    <p className="mt-1 text-xs text-ink-muted">
                      {pick(locale, p.tipo, p.tipoEn)}
                    </p>
                  </div>
                </div>
                <ExternalLink
                  newTab={t.newTab}
                  href={p.url}
                  className="inline-flex min-h-7 w-full max-w-full items-center font-heading text-xs text-ink-secondary"
                >
                  <span className="truncate">{shortUrl(p.url)}</span>
                </ExternalLink>
              </li>
            ))}
          </ul>
        </Secao>

        {/* Chamada final */}
        <section aria-labelledby="cta-titulo" className="bg-builder-grid py-12 sm:py-16 md:py-20">
          <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:gap-10 sm:px-6 md:grid-cols-[1fr_auto]">
            <div data-scroll-reveal="" className="flex min-w-0 flex-col gap-5">
              <h2 id="cta-titulo" className="text-2xl text-foreground sm:text-3xl md:text-5xl">
                {t.cta.title}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-lg">
                {t.cta.lead}
              </p>
              <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:flex-wrap sm:gap-3 sm:pt-2">
                <a
                  href={site.meetup}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(buttonVariants({ size: "lg" }), "w-full sm:w-auto")}
                >
                  <span>{t.cta.join}</span>
                  <ArrowSquareOutIcon aria-hidden="true" />
                  <span className="sr-only">{t.newTab}</span>
                </a>
                <a
                  href={asset(locale === "en" ? "/en/links/" : "/links/")}
                  className={cn(buttonVariants({ size: "lg", variant: "outline" }), "w-full sm:w-auto")}
                >
                  {t.cta.linksHub}
                </a>
              </div>
            </div>
            <div className="flex items-end justify-center gap-6 sm:justify-start">
              <AwsBannerCluster className="hidden lg:grid" />
              <div className="border border-line bg-white p-3 sm:p-4">
                <img
                  loading="lazy"
                  decoding="async"
                  src={asset(site.fotos.qrMeetup)}
                  alt={t.cta.qrAlt}
                  className="size-40 sm:size-44"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line bg-background py-10 sm:py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 text-sm text-ink-secondary sm:px-6">
          <AwsLockupBar
            program={t.hero.program}
            location={t.hero.location}
            locationColor="blue"
            className="w-fit"
          />
          <div className="flex flex-col gap-2 border-t border-line-subtle pt-6">
            <p>
              {t.footer.ledBy} {site.lider.nome} ·{" "}
              {site.lider.links.map((l, i) => (
                <span key={l}>
                  {i > 0 && " · "}
                  <ExternalLink newTab={t.newTab} href={l} className="font-heading text-xs">
                    {shortUrl(l)}
                  </ExternalLink>
                </span>
              ))}
            </p>
            <p className="text-xs text-ink-muted">{t.footer.disclaimer}</p>
          </div>
        </div>
      </footer>

      <GoToTop locale={locale} />
    </>
  )
}
