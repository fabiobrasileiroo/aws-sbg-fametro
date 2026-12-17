/* eslint-disable @next/next/no-img-element -- export estático para o GitHub Pages: imagens servidas direto de public/ */
import { ArrowSquareOutIcon } from "@phosphor-icons/react/ssr"

import { AwsGlyphTile, AwsLockupBar } from "@/components/site/aws-builder-brand"
import { ThemeToggle } from "@/components/site/theme-toggle"
import { type Locale } from "@/lib/i18n"
import { asset, site } from "@/lib/site"

interface LinksViewProps {
  locale: Locale
}

export function LinksView({ locale }: LinksViewProps) {
  const isEn = locale === "en"

  const links: Array<{
    title: string
    subtitle: string
    url: string
    highlight?: boolean
    external: boolean
  }> = [
    {
      title: isEn
        ? "Create AWS Builder ID (Fametro invite)"
        : "Criar AWS Builder ID (convite Fametro)",
      subtitle: isEn
        ? "Free AWS Builder Center account for Skill Builder, labs and Student Rewards"
        : "Conta gratuita no AWS Builder Center para Skill Builder, laboratórios e Student Rewards",
      url: site.builderInvite,
      highlight: true,
      external: true,
    },
    {
      title: isEn
        ? "Online Roundtable: Cloud and AWS Certifications"
        : "Roda de Conversa: Nuvem e Certificações AWS",
      subtitle: isEn
        ? "Dec 12 with Guga na Nuvem and Josilene Silva"
        : "12 de dezembro com Guga na Nuvem e Josilene Silva",
      url:
        "encontroOnline" in site && site.encontroOnline?.meetup_url
          ? site.encontroOnline.meetup_url
          : site.meetup,
      external: true,
    },
    {
      title: isEn ? "Fametro Student Group on WhatsApp" : "Grupo da Fametro no WhatsApp",
      subtitle: isEn
        ? "Meetup links, notices and study Q&A"
        : "Links dos encontros, avisos e dúvidas de estudo",
      url: "https://chat.whatsapp.com/JNJnp9U2JWLJWv4wejFg0U",
      external: true,
    },
    {
      title: isEn ? "AWS User Group Manaus on WhatsApp" : "AWS User Group Manaus no WhatsApp",
      subtitle: isEn
        ? "Regional AWS community, events and networking in Manaus"
        : "Comunidade regional AWS, avisos de eventos e networking em Manaus",
      url: "https://chat.whatsapp.com/L14sMtFXz0s3SCDAOQinQd",
      external: true,
    },
    {
      title: isEn ? "AWS SBG Fametro website" : "Site do AWS SBG Fametro",
      subtitle: isEn
        ? "Interactive slides, certification path and team"
        : "Slides interativos, trilha de certificações e equipe",
      url: asset(isEn ? "/en/" : "/"),
      external: false,
    },
    {
      title: isEn ? "Interactive slides · Dec 12 Roundtable" : "Slides interativos · Roda de Conversa (12/12)",
      subtitle: isEn
        ? "18 slides on cloud, career and AWS certifications"
        : "18 slides sobre nuvem, carreira e certificações AWS",
      url: asset("/slides/apresentacao_encontro_12_dezembro.html"),
      external: false,
    },
    {
      title: isEn ? "Interactive slides · Fametro Auditorium Talk" : "Slides interativos · Auditório da Fametro",
      subtitle: isEn
        ? "24 slides introducing the group, cloud, AI and certifications"
        : "24 slides sobre nuvem, IA, o programa e como participar",
      url: asset("/slides/apresentacao_auditorio_fametro.html"),
      external: false,
    },
    {
      title: isEn ? "Student Verification Guide (AWS Builder Center)" : "Guia de Verificação Estudantil (AWS Builder Center)",
      subtitle: isEn
        ? "8 slides showing how to unlock AWS Student Rewards"
        : "8 slides com o passo a passo para liberar o Student Rewards",
      url: asset("/slides/apresentacao_verificacao_estudantil.html"),
      external: false,
    },
    {
      title: isEn
        ? "Introduction to AWS (PDF, Josilene Silva)"
        : "Introdução à AWS (PDF, Josilene Silva)",
      subtitle: isEn
        ? "Cloud concepts, regions, core services, security and exam prep"
        : "Conceitos de nuvem, regiões, serviços, segurança e preparação para a prova",
      url: asset("/materiais/introducao-a-aws-josilene-silva.pdf"),
      external: true,
    },
    {
      title: "AWS Builder Center Student Rewards",
      subtitle: isEn
        ? "12 months of Skill Builder Premium free for verified students"
        : "12 meses de Skill Builder Premium grátis para estudantes verificados",
      url: "https://builder.aws.com/student-rewards",
      external: true,
    },
    {
      title: "AWS Skill Builder",
      subtitle: isEn
        ? "Courses, labs and certification prep with the same AWS Builder ID"
        : "Cursos, labs e preparatório usando o mesmo AWS Builder ID",
      url: "https://skillbuilder.aws/",
      external: true,
    },
    {
      title: "LinkedIn · Fábio Brasileiro",
      subtitle: isEn
        ? "AWS Student Builder Group Leader at Fametro"
        : "AWS Student Builder Group Leader na Fametro",
      url: "https://www.linkedin.com/in/fabiobrasileiro/",
      external: true,
    },
    {
      title: "Instagram · @fabiobrasileiroo",
      subtitle: isEn
        ? "Updates and student community events"
        : "Bastidores e novidades da comunidade",
      url: "https://www.instagram.com/fabiobrasileiroo/",
      external: true,
    },
    {
      title: isEn ? "CEI Senac Chapada" : "CEI Senac Chapada",
      subtitle: isEn
        ? "Senac Amazonas Specialized Computing Center"
        : "Centro Especializado de Informática do Senac Amazonas",
      url: "https://am.senac.br/curso-unidade/senac-chapada/",
      external: true,
    },
  ]

  return (
    <div className="min-h-screen w-full bg-background bg-builder-grid px-3 py-6 text-foreground sm:px-4 sm:py-16">
      <main className="mx-auto flex max-w-xl min-w-0 flex-col border border-line bg-background">
        {/* Topo arquitetônico */}
        <header className="flex flex-col gap-5 border-b border-line p-4 sm:gap-6 sm:p-8">
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            <AwsLockupBar
              program="Student Builder"
              location="Fametro"
              locationColor="purple"
              className="min-w-0"
            />
            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle locale={locale} />
              <AwsGlyphTile glyph="clover" color="green" className="hidden size-8 sm:block" />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <img
              src={asset("/img/pessoas/fabio-brasileiro.jpg")}
              alt="Fábio Brasileiro"
              className="size-16 shrink-0 border border-line object-cover sm:size-20"
            />
            <div className="flex min-w-0 flex-col gap-1">
              <h1 className="text-2xl text-foreground sm:text-3xl">Fábio Brasileiro</h1>
              <p className="font-heading text-xs text-ink-secondary">
                {isEn
                  ? "AWS Student Builder Group Leader · Software Engineering at Fametro"
                  : "AWS Student Builder Group Leader · Engenharia de Software na Fametro"}
              </p>
            </div>
          </div>

          {/* Bloco compacto de QR code do convite AWS Builder ID */}
          <div className="swiss-frame grid items-center gap-4 border border-line bg-surface p-4 sm:grid-cols-[auto_1fr]">
            <div className="w-fit border border-line bg-white p-2">
              <img
                src={asset(site.fotos.qrBuilderId)}
                alt={
                  isEn
                    ? "QR code to create your AWS Builder ID via Fametro invite"
                    : "QR code para criar seu AWS Builder ID pelo convite da Fametro"
                }
                className="size-24"
              />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <strong className="font-heading text-sm font-normal text-accent-green-ink">
                {isEn ? "AWS Builder ID · Fametro Invite" : "AWS Builder ID · Convite Fametro"}
              </strong>
              <p className="text-xs leading-relaxed text-ink-secondary">
                {isEn
                  ? "Scan the QR code or open the first link below to create your free AWS Builder ID."
                  : "Escaneie o QR code ou abra o primeiro link abaixo para criar seu AWS Builder ID gratuito."}
              </p>
              <a
                href={asset(site.fotos.qrBuilderId)}
                download="qr-aws-builder-id-fametro.png"
                className="inline-flex min-h-7 w-fit items-center font-heading text-xs text-foreground underline underline-offset-4 transition-colors duration-150 hover:text-hover-accent"
              >
                {isEn ? "Download QR image" : "Baixar imagem do QR"}
              </a>
            </div>
          </div>
        </header>

        {/* Lista de links */}
        <nav aria-label={isEn ? "Community links" : "Links da comunidade"}>
          <ul className="divide-y divide-line-subtle">
            {links.map((item) => (
              <li key={item.title}>
                <a
                  href={item.url}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className={
                    item.highlight
                      ? "flex items-center justify-between gap-3 bg-primary px-4 py-3.5 text-primary-foreground transition-colors duration-150 hover:bg-[var(--primary-hover)] sm:gap-4 sm:px-6 sm:py-4"
                      : "flex items-center justify-between gap-3 bg-background px-4 py-3.5 text-foreground transition-colors duration-150 hover:bg-hover-surface hover:text-hover-accent sm:gap-4 sm:px-6 sm:py-4"
                  }
                >
                  <div className="flex min-w-0 flex-col gap-0.5">
                    <span className="font-heading text-sm font-normal">{item.title}</span>
                    <span
                      className={
                        item.highlight
                          ? "text-xs text-primary-foreground/80"
                          : "text-xs text-ink-secondary"
                      }
                    >
                      {item.subtitle}
                    </span>
                  </div>
                  {item.external && (
                    <>
                      <ArrowSquareOutIcon className="size-4 shrink-0" aria-hidden="true" />
                      <span className="sr-only">
                        {isEn ? " (opens in a new tab)" : " (abre em nova aba)"}
                      </span>
                    </>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Rodapé */}
        <footer className="flex flex-col items-start justify-between gap-3 border-t border-line bg-surface px-4 py-4 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-6 sm:py-5">
          <p>AWS Student Builder Group · Centro Universitário Fametro</p>
          <a
            href={asset(isEn ? "/en/" : "/")}
            className="inline-flex min-h-7 items-center font-heading text-foreground underline underline-offset-4 transition-colors duration-150 hover:text-hover-accent"
          >
            {isEn ? "Main website" : "Site principal"}
          </a>
        </footer>
      </main>
    </div>
  )
}
