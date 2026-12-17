/**
 * Idiomas do site: português em "/" (padrão, endereço dos QR codes) e inglês em "/en/".
 * Textos da interface ficam nos dicionários abaixo; os dados (equipe, parceiros...) vêm de data/site.json,
 * com a versão em inglês nos campos terminados em "En".
 */
export const locales = ["pt", "en"] as const
export type Locale = (typeof locales)[number]

/** Atributo lang do HTML de cada idioma. */
export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" }

/** Caminho da página inicial de cada idioma (sem o basePath). */
export const homePath: Record<Locale, string> = { pt: "/", en: "/en/" }

/** Escolhe o campo em inglês quando existe (ex.: pick("en", p.papel, p.papelEn)). */
export const pick = (locale: Locale, pt: string, en?: string) => (locale === "en" && en ? en : pt)

const pt = {
  meta: {
    title: "AWS Student Builder Group da Fametro",
    description:
      "Comunidade de estudantes do Centro Universitário Fametro, em Manaus, que aprendem nuvem e inteligência artificial construindo. Encontros práticos gratuitos do programa AWS Student Builder Groups.",
    ogAlt: "AWS Student Builder Group da Fametro, Manaus: comunidade de estudantes de nuvem e IA",
    ogLocale: "pt_BR",
  },
  skip: "Pular para o conteúdo",
  newTab: " (abre em nova aba)",
  header: {
    brand: "SBG · Fametro",
    sections: "Seções",
    joinMeetup: "Entrar no Meetup",
    openMenu: "Abrir menu",
    menu: "Menu",
    language: "Idioma",
    toggleTheme: "Alternar tema claro e escuro",
    switchToLight: "Mudar para tema claro",
    switchToDark: "Mudar para tema escuro",
  },
  nav: {
    "builder-id": "Builder ID",
    sobre: "Sobre",
    apresentacoes: "Slides",
    evento: "Eventos",
    certificacoes: "Certificações",
    equipe: "Equipe",
    parceiros: "Parceiros",
  },
  hero: {
    program: "Student Builder Group",
    location: "Fametro · Manaus",
    titleSuffix: "da Fametro",
    lead: "Comunidade gratuita de estudantes da Fametro em Manaus para aprender nuvem e inteligência artificial na prática, junto às comunidades locais.",
    joinMeetup: "Entrar no grupo pelo Meetup",
    createBuilderId: "Criar AWS Builder ID",
    videoLabel: "Teaser em vídeo do AWS Student Builder Group da Fametro",
    caption: "Teaser com trilha original.",
    openTeaser: "Abrir versão animada",
  },
  builderId: {
    title: "Crie seu AWS Builder ID",
    lead: "Use o convite oficial do grupo da Fametro para criar sua conta gratuita no AWS Builder Center e liberar acesso ao Skill Builder, laboratórios práticos e benefícios estudantis.",
    cta: "Criar AWS Builder ID",
    copy: "Copiar link de convite",
    copied: "Link copiado",
    downloadQr: "Baixar QR",
    qrAlt: "QR code oficial de convite para criar o AWS Builder ID pelo grupo da Fametro",
    qrCaption: "Escaneie com a câmera ou use o botão ao lado.",
    steps: [
      { n: "01", t: "Abra o convite oficial", d: "Acesse builder.aws.com pelo link ou QR code do grupo da Fametro." },
      { n: "02", t: "Crie seu AWS Builder ID", d: "Cadastre seu e-mail pessoal ou institucional sem precisar de cartão de crédito." },
      { n: "03", t: "Comece nos laboratórios", d: "Use o mesmo login no AWS Builder Center, Skill Builder e nos encontros do grupo." },
    ],
  },
  about: {
    title: "Aprender construindo em comunidade",
    lead: "O AWS Student Builder Groups é um programa oficial da AWS com mais de 1.000 grupos liderados por estudantes no mundo. Na Fametro, os encontros são gratuitos e contam com apoio de professores e comunidades parceiras de Manaus.",
    cards: [
      { t: "Prática real", d: "Laboratórios no AWS Builder Center e no Skill Builder para construir projetos na nuvem." },
      { t: "Comunidade e mentoria", d: "Contato direto com profissionais das comunidades de Manaus, networking e portfólio." },
      { t: "Rumo à certificação", d: "Grupo de estudos para certificações AWS e oportunidades de vouchers conforme as regras do programa." },
    ],
    photoAlt: "Auditório da Fametro lotado de alunos na primeira apresentação do grupo",
    photoCaption: "Primeira apresentação do grupo no auditório da Fametro.",
  },
  talks: {
    title: "Slides dos eventos",
    iframeTitle: "Apresentação:",
    slidesCount: "slides",
    remoteNote: "Em tela cheia, a barra inferior recolhe sozinha e aparece ao passar o mouse embaixo. Suporte a controle pelo celular via QR code.",
    open: "Abrir slides",
    pdf: "PDF",
    preview: "Ver prévia",
    previewing: "Na prévia",
    teaser: "Abrir teaser animado",
  },
  places: {
    title: "Onde os encontros acontecem",
  },
  event: {
    question: "Qual é o próximo local presencial?",
    answer: (local: string) => local,
    reveal: "Revelar local",
    hide: "Ocultar local",
    sentence: (local: string, descricao: string) =>
      `Próximo encontro presencial no ${local}: ${descricao}.`,
    date: "Data",
  },
  certs: {
    title: "12 certificações AWS em quatro níveis",
    jacketBefore: "Quem mantém todas as certificações ativas ao mesmo tempo pode receber a",
    jacketAfter: ". Confira a lista atualizada em",
  },
  team: {
    title: "Core Team e professores",
  },
  partners: {
    title: "Comunidades e parceiros",
  },
  cta: {
    title: "Participe do próximo encontro",
    lead: "Entre no grupo do Meetup para receber avisos de encontros presenciais, workshops e rodas de conversa.",
    join: "Entrar no grupo pelo Meetup",
    linksHub: "Abrir central de links",
    qrAlt: "QR code que abre a página do grupo no Meetup",
  },
  footer: {
    ledBy: "Liderado por",
    disclaimer: "Comunidade estudantil do programa AWS Student Builder Groups. Este não é um site oficial da Amazon Web Services.",
  },
  toTop: "Voltar ao topo",
  cookies: {
    title: "Privacidade e cookies",
    description: "Usamos cookies analíticos opcionais para medir acessos ao site.",
    accept: "Aceitar cookies",
    decline: "Recusar",
  },
}

export type Dictionary = typeof pt

const en: Dictionary = {
  meta: {
    title: "AWS Student Builder Group at Fametro",
    description:
      "A student community at Centro Universitário Fametro, in Manaus, Brazil, learning cloud and artificial intelligence by building. Free hands-on meetups of the AWS Student Builder Groups program.",
    ogAlt: "AWS Student Builder Group at Fametro, Manaus: a student community for cloud and AI",
    ogLocale: "en_US",
  },
  skip: "Skip to content",
  newTab: " (opens in a new tab)",
  header: {
    brand: "SBG · Fametro",
    sections: "Sections",
    joinMeetup: "Join on Meetup",
    openMenu: "Open menu",
    menu: "Menu",
    language: "Language",
    toggleTheme: "Toggle light and dark theme",
    switchToLight: "Switch to light theme",
    switchToDark: "Switch to dark theme",
  },
  nav: {
    "builder-id": "Builder ID",
    sobre: "About",
    apresentacoes: "Slides",
    evento: "Events",
    certificacoes: "Certifications",
    equipe: "Team",
    parceiros: "Partners",
  },
  hero: {
    program: "Student Builder Group",
    location: "Fametro · Manaus",
    titleSuffix: "at Fametro",
    lead: "Free student community at Fametro in Manaus learning cloud and AI by building alongside local tech communities.",
    joinMeetup: "Join on Meetup",
    createBuilderId: "Create AWS Builder ID",
    videoLabel: "Video teaser of the AWS Student Builder Group at Fametro",
    caption: "Teaser with original soundtrack.",
    openTeaser: "Open animated version",
  },
  builderId: {
    title: "Create your AWS Builder ID",
    lead: "Use Fametro's official group invite to create your free AWS Builder Center account and access AWS Skill Builder, hands-on labs, and Student Rewards.",
    cta: "Create AWS Builder ID",
    copy: "Copy invite link",
    copied: "Link copied",
    downloadQr: "Download QR",
    qrAlt: "Official AWS Builder ID invite QR code for the Fametro Student Builder Group",
    qrCaption: "Scan with your phone camera or use the button.",
    steps: [
      { n: "01", t: "Open the invite", d: "Go to builder.aws.com using Fametro's group invite link or QR code." },
      { n: "02", t: "Create your Builder ID", d: "Sign up with your email with no credit card required." },
      { n: "03", t: "Start building", d: "Use the same login across AWS Builder Center, Skill Builder, and group workshops." },
    ],
  },
  about: {
    title: "Learning by building together",
    lead: "AWS Student Builder Groups is an official AWS program with over 1,000 student-led groups worldwide. At Fametro, meetups are free and supported by faculty and partner communities in Manaus.",
    cards: [
      { t: "Hands-on practice", d: "Labs on AWS Builder Center and Skill Builder to build real projects in the cloud." },
      { t: "Community and mentoring", d: "Direct access to professionals from Manaus tech communities, networking, and portfolio building." },
      { t: "Certification path", d: "Study group for AWS certifications and voucher opportunities under program guidelines." },
    ],
    photoAlt: "Fametro auditorium packed with students at the group's first talk",
    photoCaption: "First presentation of the group in the Fametro auditorium.",
  },
  talks: {
    title: "Event slides",
    iframeTitle: "Presentation:",
    slidesCount: "slides",
    remoteNote: "In fullscreen, the bottom bar auto-hides and appears on hover. Includes phone remote control via QR code.",
    open: "Open slides",
    pdf: "PDF",
    preview: "Preview",
    previewing: "Previewing",
    teaser: "Open animated teaser",
  },
  places: {
    title: "Where meetups happen",
  },
  event: {
    question: "Where is the next in-person meetup?",
    answer: (local: string) => local,
    reveal: "Reveal venue",
    hide: "Hide venue",
    sentence: (local: string, descricao: string) =>
      `Next in-person meetup at ${local}: ${descricao}.`,
    date: "Date",
  },
  certs: {
    title: "12 AWS certifications across four levels",
    jacketBefore: "Anyone holding every active certification at the same time can receive the",
    jacketAfter: ". Check the current list at",
  },
  team: {
    title: "Core Team and faculty",
  },
  partners: {
    title: "Communities and partners",
  },
  cta: {
    title: "Join the next meetup",
    lead: "Join our Meetup group to get notified about in-person sessions, workshops, and roundtables.",
    join: "Join on Meetup",
    linksHub: "Open links hub",
    qrAlt: "QR code that opens the group's Meetup page",
  },
  footer: {
    ledBy: "Led by",
    disclaimer: "Student community of the AWS Student Builder Groups program. This is not an official Amazon Web Services website.",
  },
  toTop: "Back to top",
  cookies: {
    title: "Privacy and cookies",
    description: "We use optional analytics cookies to measure site visits.",
    accept: "Accept cookies",
    decline: "Decline",
  },
}

export const dictionaries: Record<Locale, Dictionary> = { pt, en }
