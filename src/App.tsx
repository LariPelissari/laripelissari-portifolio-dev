import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import {
  ArrowUpRight, BarChart3, BookOpen, Bot, Check, ChevronDown, Code2, Database,
  Github, Globe, GraduationCap, Home, Linkedin, Mail, Menu, MessageCircle, Paintbrush, ShoppingBag, Swords, Utensils, X, ZoomIn,
  type LucideIcon,
} from 'lucide-react'
import RuneRain from './RuneRain'
import { useDeck, useReveal } from './motion'

/* ============================================================================
   CONFIG — edite aqui links, contatos e imagens
============================================================================ */
const CONFIG = {
  whatsappNumber: '5519982210853', // só números: 55 + DDD + número
  whatsappMessage: 'Olá, Larissa! Vi seu portfólio e quero conversar.',
  email: 'laripelissari@gmail.com',
  linkedin: 'https://www.linkedin.com/in/laripelissari/',
  github: 'https://github.com/LariPelissari',
  photo: '/lari-e-tonari.jpg', // retrato anterior (profissional): /larissa.jpg
  // Runas descendo no fundo. speed: 1 = padrão (2 = o dobro). opacity: 0 desliga, 1 = máximo
  runes: { speed: 1, opacity: 0.34 },

  // Para cada projeto:
  //   image: coloque o arquivo em /public/projetos e use '/projetos/nome.png'
  //   demo:  link do projeto publicado (https://...). Vazio = "Ver Projeto" abre os detalhes
  //   code:  link do repositório (https://...). Vazio = abre o seu perfil no GitHub
  projects: {
    concursos: { image: '', demo: '', code: '' },
    freemind: { image: '/projetos/freemind.webp', demo: '', code: '' },
    rag: { image: '', demo: '', code: '' },
    livraria: { image: '/projetos/livraria.webp', demo: '', code: '' },
    sushi: { image: '/projetos/sushi.webp', demo: '', code: '' },
    lua: { image: '/projetos/lua-pinturinhas.webp', demo: '', code: '' },
    syntaxwear: { image: '/projetos/syntaxwear.webp', demo: 'https://laripelissari.github.io/ecommerce-syntaxwear/', code: 'https://github.com/LariPelissari/ecommerce-syntaxwear' },
    imoveis: { image: '/projetos/imoveis.webp', demo: '', code: '' },
  },
}

const WHATSAPP_URL = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappMessage)}`
const external = { target: '_blank', rel: 'noopener noreferrer' } as const

/* ============================================================================
   CONTEÚDO
============================================================================ */
const NAV = [
  ['sobre', 'Sobre'],
  ['projetos', 'Projetos'],
  ['solucoes', 'Soluções'],
  ['stack', 'Stack & Formação'],
  ['faq', 'FAQ'],
] as const

type Category = 'IA & Dados' | 'Web & Negócios (Tonari)'
const FILTERS = ['Todos', 'IA & Dados', 'Web & Negócios (Tonari)'] as const

interface Project {
  id: keyof typeof CONFIG.projects
  title: string
  category: Category
  icon: LucideIcon
  challenge: string
  delivery: string
  stack: string[]
}

const PROJECTS: Project[] = [
  {
    id: 'concursos', icon: GraduationCap, category: 'IA & Dados',
    title: 'Questões para Concursos — Plataforma Offline-First & Revisão Espaçada',
    challenge: 'Organizar mais de 1.000 questões reais de provas de TI, cruzar tópicos com o edital e aplicar repetição espaçada sem depender de servidor ou internet.',
    delivery: 'Aplicação web offline-first com persistência via IndexedDB, parser automático de editais, importação em CSV/JSON/imagem, comentários com IA, algoritmo de revisão espaçada (1 a 30 dias) e gerador dinâmico de cronograma semanal.',
    stack: ['JavaScript', 'HTML5/CSS3', 'IndexedDB', 'Algoritmo SRS', 'IA Generativa', 'ETL'],
  },
  {
    id: 'freemind', icon: Swords, category: 'Web & Negócios (Tonari)',
    title: 'FreeMind VTT — Plataforma Web & Motor de Regras',
    challenge: 'Criar um ambiente digital imersivo para mesas virtuais de RPG com regras customizadas sem dados e sincronização em tempo real.',
    delivery: 'Aplicação web interativa full-stack com gerenciamento de estado complexo, fichas automatizadas e banco relacional.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
  },
  {
    id: 'rag', icon: Bot, category: 'IA & Dados',
    title: 'Chatbot de Estudos com RAG',
    challenge: 'Consultar documentos extensos com precisão técnica sem alucinações de modelos genéricos.',
    delivery: 'Assistente baseado em Retrieval-Augmented Generation (RAG) com indexação vetorial e respostas fundamentadas nos materiais enviados.',
    stack: ['Python', 'LangChain', 'FAISS', 'Google Gemini API', 'Streamlit'],
  },
  {
    id: 'livraria', icon: BookOpen, category: 'Web & Negócios (Tonari)',
    title: 'Livraria do Totoro — Curadoria Inteligente',
    challenge: 'Unir recomendação personalizada de leitura com busca automatizada de metadados e capas de livros.',
    delivery: 'Aplicação web full-stack integrando IA generativa para sugestões contextuais e consumo de API externa de catálogo literário.',
    stack: ['Python', 'Flask', 'Google Gemini API', 'Open Library API', 'HTML/CSS'],
  },
  {
    id: 'sushi', icon: Utensils, category: 'Web & Negócios (Tonari)',
    title: 'Totoro Sushi — Landing Page para Restaurante',
    challenge: 'Transformar a identidade visual de um restaurante em uma página rápida e focada em conversão no celular.',
    delivery: 'Landing page responsiva, de carregamento instantâneo, estruturada para guiar o visitante direto ao pedido via WhatsApp.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX Design', 'Conversão'],
  },
  {
    id: 'lua', icon: Paintbrush, category: 'Web & Negócios (Tonari)',
    title: 'Lua.Pinturinhas — Portfólio de Pintura Facial',
    challenge: 'Apresentar os trabalhos de um cliente de forma organizada, transmitindo confiança a quem procura o serviço.',
    delivery: 'Portfólio online responsivo que reúne os trabalhos realizados e facilita o contato direto via WhatsApp.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'UI/UX Design', 'Conversão'],
  },
  {
    id: 'syntaxwear', icon: ShoppingBag, category: 'Web & Negócios (Tonari)',
    title: 'SyntaxWear — Vitrine de E-commerce de Tênis',
    challenge: 'Criar a vitrine de uma loja de tênis com identidade moderna, que apresente o lançamento em destaque e leve o visitante ao catálogo.',
    delivery: 'Front-end responsivo de e-commerce com menu de navegação, produto em destaque (Krypton One), seleção por estilo (Casual, Esporte, Moderno e Futurista), newsletter e rodapé, publicado no GitHub Pages.',
    stack: ['HTML5', 'CSS3', 'Design Responsivo', 'SVG', 'GitHub Pages'],
  },
  {
    id: 'imoveis', icon: Home, category: 'IA & Dados',
    title: 'Sistema de Precificação Imobiliária com IA',
    challenge: 'Estimar valores de imóveis com base em múltiplas variáveis estruturais e de localização.',
    delivery: 'Pipeline completo de pré-processamento, treinamento preditivo e interface web interativa para simulação em tempo real.',
    stack: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning', 'Streamlit'],
  },
]

const PROCESS = [
  ['Diagnóstico & Estratégia', 'Mapeamento real do fluxo de trabalho ou requisito técnico antes da construção.'],
  ['Engenharia & Performance', 'Interfaces rápidas, responsivas e arquiteturas de dados limpas, seguras e escaláveis.'],
  ['Transparência & Entrega Ágil', 'Comunicação direta, sem ruídos, do protótipo à publicação.'],
]

const SERVICES: [LucideIcon, string, string][] = [
  [Globe, 'Sites & Landing Pages de Alta Conversão', 'Páginas estratégicas para empresas, clínicas e profissionais liberais transmitirem autoridade e converterem visitantes.'],
  [Bot, 'Automação, Chatbots & IA Aplicada', 'Assistentes inteligentes, integrações com LLMs/RAG e organização de fluxos de atendimento.'],
  [Database, 'Engenharia de Dados & Desenvolvimento Full Stack', 'Pipelines ETL, SQL, Python, aplicações web em React e bancos de dados estruturados.'],
]

const TIMELINE = ['Conversa inicial e diagnóstico', 'Escopo, arquitetura e protótipo', 'Desenvolvimento ágil e entrega']

const STACK: [LucideIcon, string, string[]][] = [
  [BarChart3, 'Dados & IA', ['Python', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'LangChain', 'FAISS', 'TensorFlow/Keras', 'R']],
  [Code2, 'Desenvolvimento Web', ['React', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Flask', 'Node.js']],
  [Database, 'Cloud, Banco & Ferramentas', ['AWS', 'PostgreSQL', 'Supabase', 'SQLite', 'IndexedDB', 'Docker', 'Git/GitHub']],
]

const EDUCATION = [
  { course: 'Pós-graduação em Engenharia de Dados', school: 'Faculdade Anhanguera', status: 'Conclusão prevista: 06/2027', done: false },
  { course: 'Pós-graduação em Inteligência Artificial e Machine Learning', school: 'Faculdade Anhanguera', status: 'Concluído: 07/2026', done: true },
  { course: 'Tecnólogo em Análise e Desenvolvimento de Sistemas', school: 'Gran Faculdade', status: 'Concluído: 08/2025', done: true },
  { course: 'Formação Full Stack JavaScript', school: 'DevQuest', status: 'Em andamento', done: false },
]

// Revise as respostas para que reflitam suas condições reais
const FAQ = [
  ['Qual o prazo de entrega de um site ou sistema?', 'Depende do escopo. Uma landing page costuma ser bem mais rápida que um sistema com login, banco de dados ou integrações. Depois da conversa inicial, você recebe o escopo com o prazo estimado antes de o desenvolvimento começar.'],
  ['Os projetos funcionam bem no celular?', 'Sim. As interfaces são pensadas primeiro para o celular e depois adaptadas para tablet e computador.'],
  ['Você ajuda com domínio e hospedagem?', 'Sim. Oriento na escolha e no registro do domínio, faço a configuração e publico o projeto. Eventuais custos de domínio e hospedagem são informados com antecedência.'],
  ['Como funciona o orçamento e pagamento?', 'O orçamento é feito sob medida, a partir do que o projeto precisa. Valores, etapas e forma de pagamento são combinados e registrados antes do início.'],
]

/* ============================================================================
   ORNAMENTOS (SVG inline, desenho próprio)
============================================================================ */
function Corners() {
  return (
    <>
      {['left-0 top-0', 'right-0 top-0 rotate-90', 'bottom-0 right-0 rotate-180', 'bottom-0 left-0 -rotate-90'].map((pos) => (
        <svg key={pos} aria-hidden viewBox="0 0 24 24" className={`pointer-events-none absolute z-10 size-5 text-gold ${pos}`} fill="none" stroke="currentColor">
          <path d="M1 23V1h22" />
          <path d="M5 13V5h8" opacity=".55" />
          <path d="M5 2.5 7.500 5 5 7.500 2.500 5Z" fill="currentColor" stroke="none" />
        </svg>
      ))}
    </>
  )
}

function Divider() {
  return (
    <div data-reveal="grow" aria-hidden className="container-page flex items-center gap-3 text-brass">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-brass/50" />
      <svg viewBox="0 0 120 24" className="h-6 w-30" fill="none" stroke="currentColor">
        <path d="M0 12h38M82 12h38" opacity=".6" />
        <circle cx="60" cy="12" r="9" opacity=".7" />
        <path d="M60 1 64 12 60 23 56 12Z" />
        <path d="M47 12 60 9 73 12 60 15Z" />
        <circle cx="42" cy="12" r="1.500" fill="currentColor" />
        <circle cx="78" cy="12" r="1.500" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-brass/50" />
    </div>
  )
}

function Emblem() {
  return (
    <svg aria-hidden viewBox="0 0 40 40" className="size-9 shrink-0 text-gold" fill="none" stroke="currentColor" strokeWidth="1.300">
      <path d="M20 2 38 20 20 38 2 20Z" />
      <circle cx="20" cy="20" r="8" />
      <path d="M20 7v8M20 25v8M7 20h8M25 20h8" />
      <circle cx="20" cy="20" r="2.500" className="fill-accent" stroke="none" />
    </svg>
  )
}

function Astrolabe({ angle }: { angle: number }) {
  return (
    <svg aria-hidden viewBox="0 0 200 200" className="mx-auto size-40 sm:size-48" fill="none">
      <g className="text-brass" stroke="currentColor">
        <circle cx="100" cy="100" r="96" opacity=".7" />
        <circle cx="100" cy="100" r="86" opacity=".35" />
        {Array.from({ length: 48 }, (_, i) => (
          <path key={i} d={i % 4 === 0 ? 'M100 4v12' : 'M100 8v6'} opacity={i % 4 === 0 ? 0.9 : 0.45} transform={`rotate(${i * 7.5} 100 100)`} />
        ))}
        <circle cx="100" cy="100" r="62" strokeDasharray="2 6" />
        <path d="M100 38 162 100 100 162 38 100Z" opacity=".5" />
        <path d="M56 56h88v88H56Z" opacity=".25" />
      </g>
      <g className="transition-transform duration-700 ease-out" style={{ transform: `rotate(${angle}deg)`, transformOrigin: '100px 100px' }}>
        <path d="M100 22 108 100 100 118 92 100Z" className="fill-accent" />
        <circle cx="100" cy="100" r="74" className="stroke-accent" strokeWidth="2" strokeDasharray="70 395" strokeDashoffset="151" />
      </g>
      <circle cx="100" cy="100" r="9" className="fill-bg stroke-gold" strokeWidth="2" />
    </svg>
  )
}

/* ============================================================================
   COMPONENTES
============================================================================ */
const delay = (i: number) => ({ '--d': `${i * 0.18}s` }) as CSSProperties
const spread = (i: number) => ['left', 'up', 'right'][i % 3]

function SectionHeader({ marker, title }: { marker: string; title: string }) {
  return (
    <header data-reveal="up" className="mb-10 max-w-3xl">
      <p className="mb-3 font-mono text-sm text-accent">// {marker}</p>
      <h2 className="font-epic text-3xl font-semibold leading-tight sm:text-4xl">{title}</h2>
    </header>
  )
}

function Section({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <>
      <Divider />
      <section id={id} className="overflow-x-clip py-16 sm:py-20">
        <div className="container-page">{children}</div>
      </section>
    </>
  )
}

function SocialLinks() {
  const items: [string, string, LucideIcon][] = [
    ['GitHub', CONFIG.github, Github],
    ['LinkedIn', CONFIG.linkedin, Linkedin],
  ]
  return (
    <div className="flex items-center">
      {items.map(([label, href, Icon]) => (
        <a key={label} href={href} {...external} aria-label={label} className="grid size-11 place-items-center text-muted transition hover:text-accent">
          <Icon className="size-5" aria-hidden />
        </a>
      ))}
    </div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const cta = <a href={WHATSAPP_URL} {...external} className="btn-primary whitespace-nowrap !px-4">Iniciar Conexão (WhatsApp)</a>
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-brass/30 bg-bg/80 backdrop-blur-md">
      <div className="container-page flex h-18 items-center justify-between gap-3">
        <a href="#inicio" className="flex shrink-0 items-center gap-3">
          <Emblem />
          <span className="flex flex-col leading-tight">
            <span className="font-epic font-semibold text-ink">Larissa Pelissari</span>
            <span className="mt-0.5 font-mono text-[10px] text-gold">Tonari — Sempre ao seu lado</span>
          </span>
        </a>
        <nav aria-label="Principal" className="hidden gap-4 xl:flex">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="whitespace-nowrap text-sm text-muted transition hover:text-accent">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden md:block"><SocialLinks /></div>
          <div className="hidden sm:block">{cta}</div>
          <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? 'Fechar menu' : 'Abrir menu'} className="grid size-11 place-items-center text-ink xl:hidden">
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="fade-up border-t border-brass/30 bg-bg xl:hidden">
          <div className="container-page flex flex-col py-3">
            {NAV.map(([id, label]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="py-3 text-ink">{label}</a>
            ))}
            <div className="mt-2 flex flex-wrap items-center gap-3 border-t border-line pt-3 md:hidden">
              <div className="sm:hidden">{cta}</div>
              <SocialLinks />
            </div>
          </div>
        </nav>
      )}
    </header>
  )
}

const MODULES = [
  { title: 'Módulo 01 — Tonari', subtitle: 'Sempre ao seu lado', angle: -90, items: ['Sites estratégicos', 'MVPs', 'Automação de atendimento para negócios'] },
  { title: 'Módulo 02 — Engenharia & IA', subtitle: 'Dados, IA & Full Stack', angle: 90, items: ['Pipelines em Python', 'RAG com LLMs', 'Sistemas offline-first', 'Aplicações Full Stack'] },
]

function ExplorationPanel() {
  const [active, setActive] = useState(0)
  const mod = MODULES[active]
  return (
    <div className="card p-5 shadow-2xl shadow-black/50 sm:p-6">
      <Corners />
      <div className="flex items-center justify-between font-mono text-xs">
        <span>Painel de Exploração</span>
        <span className="text-online">● 2 módulos ativos</span>
      </div>
      <div className="py-5"><Astrolabe angle={mod.angle} /></div>
      <div role="group" aria-label="Frentes de atuação" className="grid gap-2 sm:grid-cols-2">
        {MODULES.map((m, i) => (
          <button key={m.title} type="button" aria-pressed={active === i} onClick={() => setActive(i)}
            className={`border p-3 text-left transition ${active === i ? 'border-accent bg-accent/10 shadow-[0_0_20px_-6px_var(--color-accent)]' : 'border-brass/30 hover:border-brass'}`}>
            <span className={`block font-display text-sm font-semibold ${active === i ? 'text-accent' : 'text-ink'}`}>{m.title}</span>
            <span className="mt-1 block font-mono text-[11px] text-muted">{m.subtitle}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite" className="mt-4 min-h-32">
        <ul key={active} className="fade-up space-y-2 text-sm text-ink">
          {mod.items.map((item) => (
            <li key={item} className="flex items-center gap-3"><span className="size-1.5 shrink-0 rotate-45 bg-gold" aria-hidden />{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section id="inicio" className="overflow-x-clip pb-16 pt-28 sm:pt-36">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0">
          <p data-reveal="left" className="inline-block border border-brass/40 bg-surface px-3 py-2 font-mono text-xs leading-relaxed text-ink">
            <span className="whitespace-nowrap text-online">[ ● SISTEMA ATIVO ]</span> Disponível para projetos & oportunidades em Tech
          </p>
          <h1 data-reveal="left" style={delay(1)} className="mt-6 font-display text-[2rem] font-bold leading-[1.12] tracking-tight min-[375px]:text-4xl sm:text-5xl">
            Engenharia de Dados, IA e Desenvolvimento Web aplicados a problemas reais.
          </h1>
          <p data-reveal="left" style={delay(2)} className="mt-6 max-w-xl text-lg leading-relaxed">
            Sou Larissa Barbosa Pelissari, AI Builder e desenvolvedora. Uno mais de uma década de experiência em operação e atendimento com tecnologia de ponta para construir aplicações inteligentes, pipelines de dados e sites de alta conversão.
          </p>
          <div data-reveal="up" style={delay(3)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projetos" className="btn-primary">Explorar Projetos <ArrowUpRight className="size-4" aria-hidden /></a>
            <a href="#solucoes" className="btn-gold">Conhecer a Tonari <MessageCircle className="size-4" aria-hidden /></a>
          </div>
          <p data-reveal="up" style={delay(4)} className="mt-6 font-mono text-xs">Soluções sob medida • Dados & IA • Atendimento direto</p>
        </div>
        <div data-reveal="right" style={delay(2)}><ExplorationPanel /></div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="sobre">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_280px] lg:grid-cols-[1fr_320px] lg:gap-16">
        <div>
          <SectionHeader marker="01. SOBRE_MIM" title="Tecnologia com visão prática de operação" />
          <p data-reveal="up" style={delay(1)} className="-mt-4 max-w-2xl leading-relaxed sm:text-lg">
            Antes de escrever uma linha de código, entendo onde a operação perde tempo ou deixa de converter. Com formação em Análise e Desenvolvimento de Sistemas, pós-graduação concluída em Inteligência Artificial & Machine Learning e especialização em andamento em Engenharia de Dados, construo desde aplicações web completas até sistemas inteligentes guiados por dados.
          </p>
        </div>
        <figure data-reveal="right" className="card mx-auto w-full max-w-xs p-3 md:max-w-none">
          <Corners />
          <img src={CONFIG.photo} alt="Larissa Pelissari sorrindo, abraçada à Tonari, sua cachorra de pelagem alaranjada" width={1000} height={1000} loading="lazy" className="aspect-square w-full object-cover" />
          <figcaption className="pt-3 text-center font-mono text-xs">Larissa e Tonari · Limeira, SP</figcaption>
        </figure>
      </div>
      <ol className="mt-12 grid gap-4 md:grid-cols-3">
        {PROCESS.map(([title, text], i) => (
          <li key={title} data-reveal={spread(i)} style={delay(i)} className="card card-hover p-6">
            <Corners />
            <span className="font-epic text-2xl text-gold">0{i + 1}</span>
            <h3 className="mt-3 font-display text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Preview({ project, onZoom }: { project: Project; onZoom: () => void }) {
  const { image } = CONFIG.projects[project.id]
  const Icon = project.icon
  return (
    <div className="preview m-3 mb-0 overflow-hidden border border-brass/30 bg-bg md:mb-3 md:mr-0 md:self-center">
      {image ? (
        <button type="button" onClick={onZoom} aria-label={`Ampliar a prévia de ${project.title}`} className="group relative block w-full cursor-zoom-in">
          <img src={image} alt={`Prévia do projeto ${project.title}`} loading="lazy" className="h-auto w-full" />
          <span aria-hidden className="absolute bottom-2 right-2 flex items-center gap-1.5 border border-brass/50 bg-bg/85 px-2 py-1 font-mono text-[11px] text-ink transition group-hover:border-accent group-hover:text-accent">
            <ZoomIn className="size-3.5" /> Ampliar
          </span>
        </button>
      ) : (
        <div aria-hidden className="relative grid h-28 place-items-center overflow-hidden sm:h-48 md:aspect-[1400/620] md:h-auto">
          <svg viewBox="0 0 200 110" className="absolute inset-0 size-full text-brass opacity-30" fill="none" stroke="currentColor">
            <circle cx="100" cy="55" r="34" /><circle cx="100" cy="55" r="48" strokeDasharray="2 5" />
            <path d="M100 3 152 55 100 107 48 55ZM0 55h48M152 55h48" />
          </svg>
          <Icon className="relative size-10 text-gold" strokeWidth={1.4} />
        </div>
      )}
    </div>
  )
}

function ImageModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const open = (el: HTMLDialogElement | null) => { if (el && !el.open) el.showModal() }
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])
  return (
    <dialog ref={open} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-label={`Prévia ampliada: ${project.title}`} className="m-auto max-h-[94dvh] w-[min(96vw,1400px)] border border-brass/50 bg-surface p-2 backdrop:bg-black/85">
      <button type="button" onClick={onClose} aria-label="Fechar" className="absolute right-3 top-3 grid size-11 place-items-center border border-brass/50 bg-bg/90 text-ink hover:text-accent"><X aria-hidden /></button>
      <img src={CONFIG.projects[project.id].image} alt={`Prévia ampliada do projeto ${project.title}`} className="mx-auto max-h-[calc(94dvh-1rem)] w-auto max-w-full object-contain" />
    </dialog>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const open = (el: HTMLDialogElement | null) => { if (el && !el.open) el.showModal() }
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])
  return (
    <dialog ref={open} onClose={onClose} onClick={(e) => e.target === e.currentTarget && onClose()} aria-labelledby="modal-titulo" className="m-auto max-h-[90dvh] w-[min(92vw,640px)] border border-brass/50 bg-surface p-0 text-muted backdrop:bg-black/75">
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 id="modal-titulo" className="font-display text-xl font-bold">{project.title}</h3>
          <button type="button" onClick={onClose} aria-label="Fechar" className="grid size-11 shrink-0 place-items-center hover:text-accent"><X aria-hidden /></button>
        </div>
        <h4 className="mt-5 font-mono text-xs !text-gold">Desafio</h4>
        <p className="mt-1 leading-relaxed">{project.challenge}</p>
        <h4 className="mt-5 font-mono text-xs !text-accent">Entrega</h4>
        <p className="mt-1 leading-relaxed">{project.delivery}</p>
        <ul className="mt-5 flex flex-wrap gap-2">{project.stack.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
        <a href={WHATSAPP_URL} {...external} className="btn-primary mt-6">Conversar sobre este projeto</a>
      </div>
    </dialog>
  )
}

function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>('Todos')
  const [selected, setSelected] = useState<Project | null>(null)
  const [zoomed, setZoomed] = useState<Project | null>(null)
  const visible = PROJECTS.filter((p) => filter === 'Todos' || p.category === filter)
  const deck = useDeck(filter)

  return (
    <Section id="projetos">
      <SectionHeader marker="02. PROJETOS" title="Trabalhos recentes & Sistemas construídos" />
      <div role="group" aria-label="Filtrar projetos" className="mb-8 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}
            className={`flex min-h-11 items-center gap-2.5 border px-4 font-mono text-xs transition sm:text-sm ${filter === f ? 'border-accent bg-accent/10 text-accent shadow-[0_0_18px_-6px_var(--color-accent)]' : 'border-brass/30 hover:border-brass hover:text-ink'}`}>
            <span aria-hidden className={`size-2 rotate-45 border border-current ${filter === f ? 'bg-current' : ''}`} />
            {f}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} projetos exibidos</p>
      <ol key={filter} ref={deck} className="deck mx-auto max-w-6xl">
        {visible.map((p) => {
          const { demo, code } = CONFIG.projects[p.id]
          const view = <>Ver Projeto <ArrowUpRight className="size-4" aria-hidden /></>
          return (
            <li key={p.id}>
            <article className="card grid origin-top shadow-[0_-12px_30px_-14px_rgba(0,0,0,0.8)] !transition-[border-color] hover:border-accent/60 md:grid-cols-[1.6fr_1fr]">
              <Corners />
              <Preview project={p} onZoom={() => setZoomed(p)} />
              <div className="flex flex-col p-5 md:px-6 md:py-5">
                <span className={`self-start border px-2.5 py-1 font-mono text-[11px] ${p.category === 'IA & Dados' ? 'border-accent/40 text-accent' : 'border-gold/50 text-gold'}`}>{p.category}</span>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug md:text-xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed md:text-[13px] md:leading-[1.55]"><strong className="font-semibold text-ink">Desafio: </strong>{p.challenge}</p>
                <p className="mt-2 text-sm leading-relaxed md:text-[13px] md:leading-[1.55]"><strong className="font-semibold text-ink">Entrega: </strong>{p.delivery}</p>
                <div className="mt-auto pt-4">
                  <ul className="flex flex-wrap gap-1.5">{p.stack.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {demo
                      ? <a href={demo} {...external} className="btn-primary flex-1 whitespace-nowrap !px-3">{view}</a>
                      : <button type="button" onClick={() => setSelected(p)} className="btn-primary flex-1 whitespace-nowrap !px-3">{view}</button>}
                    <a href={code || CONFIG.github} {...external} className="btn-gold flex-1 whitespace-nowrap !px-3">Código / Detalhes</a>
                  </div>
                </div>
              </div>
            </article>
            </li>
          )
        })}
      </ol>
      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      {zoomed && <ImageModal project={zoomed} onClose={() => setZoomed(null)} />}
    </Section>
  )
}

function Comparison() {
  const columns = [
    {
      title: 'Sem estrutura digital', Icon: X, box: 'border-terracotta/50', heading: '!text-terracotta', color: 'text-terracotta',
      items: ['Site desatualizado ou inexistente que não passa credibilidade.', 'Atendimento manual repetitivo no WhatsApp que consome horas da equipe.', 'Dados espalhados em planilhas soltas sem visão clara dos resultados.'],
    },
    {
      title: 'Com a Tonari ao seu lado', Icon: Check, box: 'border-accent/60 shadow-[0_0_40px_-18px_var(--color-accent)]', heading: '!text-accent', color: 'text-accent',
      items: ['Presença digital profissional que gera autoridade e capta clientes.', 'Fluxos otimizados e automações inteligentes para agilizar o atendimento.', 'Sistemas sob medida e painéis organizados para decisões rápidas.'],
    },
  ]
  return (
    <Section>
      <SectionHeader marker="03. DIAGNÓSTICO" title="O que trava a operação hoje?" />
      <div className="grid gap-5 md:grid-cols-2">
        {columns.map(({ title, Icon, box, color, heading, items }, i) => (
          <div key={title} data-reveal={i ? 'right' : 'left'} style={delay(i * 2)} className={`border bg-surface p-6 sm:p-8 ${box}`}>
            <h3 className={`font-display text-lg font-semibold ${heading}`}>{title}</h3>
            <ul className="mt-5 space-y-4">
              {items.map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed text-ink/85"><Icon className={`mt-1 size-4 shrink-0 ${color}`} aria-hidden />{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}

function Solutions() {
  return (
    <Section id="solucoes">
      <SectionHeader marker="04. SOLUÇÕES & JORNADA" title="Como posso ajudar" />
      <div className="grid gap-5 md:grid-cols-3">
        {SERVICES.map(([Icon, title, text], i) => (
          <div key={title} data-reveal={spread(i)} style={delay(i)} className="card card-hover p-6">
            <Corners />
            <Icon className="size-8 text-gold" strokeWidth={1.4} aria-hidden />
            <h3 className="mt-4 font-display text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
      <h3 data-reveal="up" className="mb-8 mt-16 font-epic text-xl font-semibold">Do primeiro contato à entrega</h3>
      <ol className="grid gap-6 md:grid-cols-3">
        {TIMELINE.map((step, i) => (
          <li key={step} data-reveal="left" style={delay(i * 2)} className="relative flex items-center gap-5 md:block">
            {i < TIMELINE.length - 1 && <span className="absolute left-14 top-5 hidden w-[calc(100%-2.5rem)] border-t border-dashed border-brass/60 md:block" aria-hidden />}
            <span className="relative grid size-10 shrink-0 place-items-center">
              <span aria-hidden className="absolute inset-1 rotate-45 border border-gold bg-bg" />
              <span className="relative font-mono text-xs text-gold">0{i + 1}</span>
            </span>
            <p className="text-ink md:mt-4">{step}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Stack() {
  return (
    <Section id="stack">
      <SectionHeader marker="05. ARSENAL TÉCNICO & FORMAÇÃO" title="Ferramentas e trajetória" />
      <div className="grid gap-5 md:grid-cols-3">
        {STACK.map(([Icon, title, items], i) => (
          <div key={title} data-reveal={spread(i)} style={delay(i)} className="card card-hover p-6">
            <Corners />
            <h3 className="flex items-center gap-2 font-display font-semibold"><Icon className="size-5 shrink-0 text-gold" aria-hidden />{title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">{items.map((s) => <li key={s} className="tag">{s}</li>)}</ul>
          </div>
        ))}
      </div>
      <h3 data-reveal="up" className="mb-8 mt-16 font-epic text-xl font-semibold">Formação Acadêmica</h3>
      <ol className="ml-1.5 border-l border-brass/40">
        {EDUCATION.map((e) => (
          <li key={e.course} data-reveal="left" className="relative pb-8 pl-7 last:pb-0">
            <span className={`absolute -left-[6px] top-1.5 size-[11px] rotate-45 border ${e.done ? 'border-gold bg-gold' : 'border-accent bg-bg'}`} aria-hidden />
            <h4 className="font-display font-semibold">{e.course}</h4>
            <p className="mt-1 text-sm">{e.school}</p>
            <p className={`mt-1 font-mono text-xs ${e.done ? 'text-gold' : 'text-accent'}`}>{e.status}</p>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Faq() {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <Section id="faq">
      <SectionHeader marker="06. FAQ" title="Perguntas frequentes" />
      <div className="max-w-3xl space-y-3">
        {FAQ.map(([question, answer], i) => {
          const isOpen = open === i
          return (
            <div key={question} data-reveal="up" style={delay(i)} className={`border bg-surface transition ${isOpen ? 'border-accent/60' : 'border-brass/30'}`}>
              <h3>
                <button type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium text-ink">
                  {question}
                  <ChevronDown className={`size-5 shrink-0 text-accent transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
                </button>
              </h3>
              <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} inert={!isOpen} className={`grid transition-all duration-300 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                <div className="overflow-hidden"><p className="px-5 pb-5 leading-relaxed">{answer}</p></div>
              </div>
            </div>
          )
        })}
      </div>

      <div id="contato" data-reveal="zoom" className="card mt-20 px-5 py-12 text-center sm:px-10">
        <Corners />
        <h2 className="mx-auto max-w-2xl font-epic text-2xl font-semibold leading-snug sm:text-3xl">Vamos tirar seu projeto do papel ou conversar sobre tecnologia?</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-relaxed">Seja para criar a presença digital do seu negócio com a Tonari ou para oportunidades em Engenharia de Dados, IA e Desenvolvimento.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
          <a href={WHATSAPP_URL} {...external} className="btn-primary"><MessageCircle className="size-4" aria-hidden /> WhatsApp</a>
          <a href={CONFIG.linkedin} {...external} className="btn-gold"><Linkedin className="size-4" aria-hidden /> LinkedIn</a>
          <a href={CONFIG.github} {...external} className="btn-gold"><Github className="size-4" aria-hidden /> GitHub</a>
          <a href={`mailto:${CONFIG.email}`} className="btn-gold"><Mail className="size-4" aria-hidden /> E-mail</a>
        </div>
      </div>
    </Section>
  )
}

export default function App() {
  useReveal()
  return (
    <>
      <a href="#conteudo" className="btn-primary sr-only focus:not-sr-only focus:!fixed focus:left-3 focus:top-3 focus:z-50">Pular para o conteúdo</a>
      <RuneRain {...CONFIG.runes} />
      <Navbar />
      <main id="conteudo">
        <Hero />
        <About />
        <Projects />
        <Comparison />
        <Solutions />
        <Stack />
        <Faq />
      </main>
      <footer className="border-t border-brass/30 py-8">
        <p className="container-page text-center font-mono text-xs leading-relaxed">© 2026 Larissa Barbosa Pelissari • Tonari — Sempre ao seu lado. Limeira, SP.</p>
      </footer>
    </>
  )
}
