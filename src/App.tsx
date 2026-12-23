import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowDown, ArrowRight, RotateCcw, ShieldAlert, Volume2, VolumeX } from 'lucide-react'

const particles = Array.from({ length: 22 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 61) % 100}%`,
  duration: 8 + (index % 7),
  delay: (index % 5) * 0.7,
}))

const imagePath = (filename: string) => `${import.meta.env.BASE_URL}images/${filename}`

function SubaruPortrait() {
  return (
    <div className="portrait" aria-label="Retrato artístico original de Subaru Natsuki" role="img">
      <div className="portrait-aura aura-purple" />
      <div className="portrait-aura aura-orange" />
      <img className="portrait-photo" src={imagePath('subaru-capa.png')} alt="Subaru Natsuki" />
      <svg viewBox="0 0 520 760" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="jacket" x1="130" y1="430" x2="440" y2="720" gradientUnits="userSpaceOnUse">
            <stop stopColor="#242438" />
            <stop offset="1" stopColor="#09090D" />
          </linearGradient>
          <linearGradient id="hair" x1="180" y1="110" x2="380" y2="430" gradientUnits="userSpaceOnUse">
            <stop stopColor="#1A1A24" />
            <stop offset=".62" stopColor="#08080B" />
            <stop offset="1" stopColor="#351B48" />
          </linearGradient>
          <radialGradient id="skin" cx="0" cy="0" r="1" gradientTransform="translate(278 230) rotate(90) scale(170 125)">
            <stop stopColor="#F1CDB7" />
            <stop offset="1" stopColor="#A96F66" />
          </radialGradient>
          <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
        </defs>

        <ellipse cx="270" cy="692" rx="200" ry="24" fill="#7542D8" opacity=".16" filter="url(#soft)" />
        <path d="M92 750C102 628 152 500 230 456C267 435 340 448 378 483C432 533 448 642 454 750H92Z" fill="url(#jacket)" />
        <path d="M223 428L258 507L322 423L356 460L310 568H238L185 460L223 428Z" fill="#F2F2F2" opacity=".9" />
        <path d="M238 514L260 615L310 514L304 710H246L238 514Z" fill="#111117" />
        <path d="M185 454L238 514L205 589L123 510L185 454Z" fill="#15151F" />
        <path d="M356 460L310 514L353 595L440 519L356 460Z" fill="#15151F" />
        <path d="M205 389C204 444 211 475 258 506C304 476 331 443 322 385L205 389Z" fill="url(#skin)" />
        <path d="M147 229C147 119 208 74 278 76C355 78 394 139 380 242C371 310 335 402 261 407C194 412 151 320 147 229Z" fill="url(#skin)" />

        <path d="M151 220C139 146 178 58 276 49C359 42 419 111 393 221C363 201 351 171 339 124C297 184 225 205 151 220Z" fill="url(#hair)" />
        <path d="M145 232C132 212 127 239 135 276C142 305 154 319 166 316L157 260L145 232Z" fill="#08080B" />
        <path d="M388 221C408 213 407 251 397 287C390 306 380 316 369 312L378 254L388 221Z" fill="#08080B" />
        <path d="M194 114C158 147 146 189 151 226C185 203 219 158 233 91C216 96 204 104 194 114Z" fill="#111119" />
        <path d="M251 86C209 121 201 165 195 205C250 185 294 140 316 82C292 72 270 74 251 86Z" fill="#15151D" />
        <path d="M321 83C296 131 280 173 277 213C322 187 348 136 361 92C348 83 335 80 321 83Z" fill="#0D0D12" />

        <path d="M186 252C202 237 230 237 246 251" stroke="#08080A" strokeWidth="7" strokeLinecap="round" />
        <path d="M294 251C312 238 338 239 352 254" stroke="#08080A" strokeWidth="7" strokeLinecap="round" />
        <ellipse cx="220" cy="267" rx="13" ry="17" fill="#7542D8" />
        <ellipse cx="322" cy="268" rx="13" ry="17" fill="#7542D8" />
        <circle cx="222" cy="263" r="5" fill="#F2F2F2" />
        <circle cx="324" cy="264" r="5" fill="#F2F2F2" />
        <path d="M268 272L251 331L278 336" stroke="#6E4542" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M228 354C250 372 289 373 316 350" stroke="#642F38" strokeWidth="5" strokeLinecap="round" />

        <path d="M112 480C152 510 192 563 205 589" stroke="#7542D8" strokeWidth="3" opacity=".5" />
        <path d="M430 516C393 558 360 594 353 595" stroke="#FF8038" strokeWidth="3" opacity=".5" />
        <path d="M92 750C130 605 178 510 230 456" stroke="#F2F2F2" strokeOpacity=".12" strokeWidth="2" />
        <path d="M454 750C443 605 419 534 378 483" stroke="#F2F2F2" strokeOpacity=".12" strokeWidth="2" />
      </svg>
      <div className="portrait-grain" />
    </div>
  )
}

function MagneticLink({ href, children }: { href: string; children: React.ReactNode }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const handleMove = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const x = event.clientX - rect.left - rect.width / 2
    const y = event.clientY - rect.top - rect.height / 2
    ref.current?.style.setProperty('--mx', `${x * 0.16}px`)
    ref.current?.style.setProperty('--my', `${y * 0.16}px`)
  }
  const handleLeave = () => {
    ref.current?.style.setProperty('--mx', '0px')
    ref.current?.style.setProperty('--my', '0px')
  }
  return (
    <a ref={ref} className="magnetic-button" href={href} onMouseMove={handleMove} onMouseLeave={handleLeave}>
      <span>{children}</span>
      <ArrowRight size={17} aria-hidden="true" />
    </a>
  )
}

function Reveal({ children, delay = 0, className = '' }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.85, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

const timeline = [
  { year: 'Chegada', title: 'Um mundo estranho', text: 'Subaru acorda em Lugnica, longe de casa, sem compreender as regras do novo mundo.', color: '#7542D8' },
  { year: 'Primeiro ciclo', title: 'A primeira perda', text: 'Os encontros iniciais revelam o peso de suas escolhas e apresentam o poder que ele guardará em segredo.', color: '#A068D8', spoiler: true },
  { year: 'Vínculo', title: 'Escolher alguém', text: 'A relação com Emilia deixa de ser apenas gratidão e passa a ser uma promessa feita por vontade própria.', color: '#FF8038' },
  { year: 'Quebra', title: 'Enfrentar o medo', text: 'As crises mais profundas mostram que força não é ausência de dor, mas a decisão de continuar apesar dela.', color: '#C14D58', spoiler: true },
  { year: 'Caminho', title: 'O peso da confiança', text: 'Subaru aprende a ouvir aliados, pedir ajuda e assumir responsabilidade sem carregar tudo sozinho.', color: '#D4A15F' },
]

const relationships = [
  { name: 'Emilia', role: 'A promessa', text: 'Ela é seu ponto de referência e também um vínculo que lhe exige crescer além da idealização.', mark: 'E' },
  { name: 'Rem', role: 'Quem enxergou', text: 'Sua compreensão da dor de Subaru revela a importância de ser visto, mesmo nas horas mais sombrias.', mark: 'R' },
  { name: 'Beatrice', role: 'Uma escolha de tempo', text: 'Entre contratos e memórias, nasce uma relação construída sobre confiança e permanência.', mark: 'B' },
]

function App() {
  const [introVisible, setIntroVisible] = useState(true)
  const [spoilersVisible, setSpoilersVisible] = useState(false)
  const [muted, setMuted] = useState(true)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroVisible(false), 5200)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    const onMove = (event: MouseEvent) => setCursor({ x: event.clientX, y: event.clientY })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const skipIntro = () => setIntroVisible(false)

  return (
    <>
      <AnimatePresence>
        {introVisible && (
          <motion.div className="intro" exit={{ opacity: 0 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}>
            <div className="intro-grain" />
            {particles.map((particle) => (
              <motion.span
                key={particle.id}
                className="intro-particle"
                style={{ left: particle.left, top: particle.top }}
                animate={{ y: [0, -18, 0], opacity: [0.12, 0.5, 0.12] }}
                transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity }}
              />
            ))}
            <motion.p
              initial={{ opacity: 0, y: 12, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 2.2, delay: 0.8 }}
            >
              Mesmo quando tudo parece perdido,<br />ainda existe uma razão para recomeçar.
            </motion.p>
            <button className="skip-button" onClick={skipIntro}>Pular introdução <span>↗</span></button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <button className="sound-toggle" type="button" onClick={() => setMuted((value) => !value)} aria-label={muted ? 'Ativar ambiente sonoro' : 'Silenciar ambiente sonoro'}>
        {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
      <div className="cursor-light" style={{ transform: `translate3d(${cursor.x}px, ${cursor.y}px, 0)` }} />

      <main>
        <section className="hero-section" id="inicio">
          <div className="hero-grid" aria-hidden="true" />
          <motion.div className="hero-ghost ghost-one" animate={{ y: [0, -20, 0], rotate: [0, 2, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} />
          <motion.div className="hero-ghost ghost-two" animate={{ y: [0, 16, 0], x: [0, 12, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />

          <div className="hero-title">
            <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.8 }}>
              Re:Zero / 01
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}>
              <span>SUBARU</span>
              <span>NATSUKI</span>
            </motion.h1>
          </div>

          <motion.div className="hero-portrait-wrap" initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25, duration: 1.5, ease: [0.22, 1, 0.36, 1] }}>
            <SubaruPortrait />
          </motion.div>

          <motion.div className="hero-copy" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.8, duration: 1 }}>
            <p>O garoto que desafia<br />o próprio destino.</p>
            <MagneticLink href="#historia">Conheça sua história</MagneticLink>
          </motion.div>

          <div className="scroll-mark" aria-hidden="true">
            <span />
            <p>Scroll</p>
          </div>
        </section>

        <section className="story-section" id="historia">
          <Reveal className="section-index"><span>01</span><span>Quem é Subaru</span></Reveal>
          <div className="story-layout">
            <motion.figure
              className="story-photo"
              initial={{ clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ clipPath: 'inset(0 0 0 0)' }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <img src={imagePath('subaru-despair.png')} alt="Subaru observando inscrições luminosas em Lugnica" loading="lazy" />
            </motion.figure>
            <Reveal className="story-quote">
              <p>Salvar alguém começa por não abandonar a si mesmo.</p>
            </Reveal>
            <Reveal className="story-body" delay={0.12}>
              <p className="lead">Subaru Natsuki é um jovem levado de seu mundo para Lugnica, um reino onde magia, criaturas e perigos coexistem com seres humanos.</p>
              <p>Inicialmente impulsivo e arrogante, ele esconde insegurança por trás de brincadeiras e atitudes grandiosas. Mesmo sem talento extraordinário, sua determinação, observação e capacidade de aprender com erros tornam sua trajetória incomum.</p>
              <p>Mais do que cumprir uma missão, Subaru luta para pertencer, proteger pessoas e provar que a própria existência pode ter sentido — não apesar de suas falhas, mas por meio delas.</p>
            </Reveal>
          </div>
        </section>

        <section className="return-section" id="retorno">
          <motion.img
            className="return-photo"
            src={imagePath('subaru-ciclos.png')}
            alt="Retrato de Subaru em momento de hesitação"
            loading="lazy"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 0.72, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 1.2 }}
          />
          <div className="return-orbits" aria-hidden="true">
            <motion.div className="orbit orbit-a" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: 'linear' }} />
            <motion.div className="orbit orbit-b" animate={{ rotate: -360 }} transition={{ duration: 18, repeat: Infinity, ease: 'linear' }} />
            <div className="orbit-core"><RotateCcw size={28} /></div>
          </div>
          <div className="return-content">
            <Reveal className="section-index"><span>02</span><span>Retorno pela Morte</span></Reveal>
            <Reveal>
              <h2>O mesmo instante.<br /><em>Outra possibilidade.</em></h2>
            </Reveal>
            <Reveal className="return-grid" delay={0.12}>
              <div>
                <p className="lead">Quando enfrenta um destino fatal, Subaru retorna a um ponto anterior no tempo, preservando suas lembranças e carregando consigo tudo o que viu.</p>
              </div>
              <div className="return-facts">
                <article>
                  <span>01</span>
                  <h3>O ciclo</h3>
                  <p>Erros podem ser revisitados, mas o mundo não avisa qual caminho conduzirá à mudança.</p>
                </article>
                <article>
                  <span>02</span>
                  <h3>O segredo</h3>
                  <p>Ele não possui controle fácil sobre o poder e raramente pode dividir seu fardo com outras pessoas.</p>
                </article>
                <article>
                  <span>03</span>
                  <h3>O custo</h3>
                  <p>Cada repetição ameaça sua estabilidade emocional e a compreensão de si mesmo.</p>
                </article>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="timeline-section" id="jornada">
          <Reveal className="section-index timeline-index"><span>03</span><span>A jornada</span></Reveal>
          <div className="timeline-heading">
            <Reveal><h2>Traços de<br />uma evolução.</h2></Reveal>
            <Reveal delay={0.12}>
              <button className={`spoiler-toggle ${spoilersVisible ? 'active' : ''}`} type="button" aria-pressed={spoilersVisible} onClick={() => setSpoilersVisible((value) => !value)}>
                <ShieldAlert size={16} />
                {spoilersVisible ? 'Ocultar detalhes' : 'Revelar detalhes'}
              </button>
            </Reveal>
          </div>
          <div className="timeline-list">
            {timeline.map((item, index) => (
              <motion.article
                key={item.title}
                className={`timeline-item ${item.spoiler && !spoilersVisible ? 'protected' : ''}`}
                initial={{ opacity: 0, x: index % 2 ? 40 : -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8, delay: index * 0.04 }}
              >
                <div className="timeline-year"><span>{String(index + 1).padStart(2, '0')}</span><p>{item.year}</p></div>
                <div className="timeline-line" style={{ '--item-color': item.color } as React.CSSProperties} />
                <div className="timeline-copy">
                  <h3>{item.title}</h3>
                  {item.spoiler && !spoilersVisible ? <p className="hidden-copy">Detalhe protegido contra spoilers.</p> : <p>{item.text}</p>}
                </div>
                {index === 3 && (
                  <img className="timeline-photo" src={imagePath('subaru-caminho.png')} alt="Subaru caminhando durante sua jornada" loading="lazy" />
                )}
              </motion.article>
            ))}
          </div>
        </section>

        <section className="relationships-section" id="relacoes">
          <Reveal className="section-index"><span>04</span><span>Relacionamentos</span></Reveal>
          <Reveal><h2>Ninguém cresce<br /><em>completamente sozinho.</em></h2></Reveal>
          <div className="relationship-grid">
            {relationships.map((person, index) => (
              <Reveal key={person.name} delay={index * 0.1} className="relationship-card">
                <div className="relationship-mark">{person.mark}</div>
                <p>{person.role}</p>
                <h3>{person.name}</h3>
                <div className="relationship-rule" />
                <span>{person.text}</span>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="beyond-section" id="alem">
          <div className="beyond-sticky">
            <Reveal className="section-index"><span>05</span><span>Além dos poderes</span></Reveal>
            <Reveal><h2>O que permanece<br />quando tudo falha.</h2></Reveal>
            <div className="beyond-words">
              {['Perseverança', 'Sacrifício', 'Medo', 'Solidão', 'Superação', 'Amizade'].map((word, index) => (
                <motion.p key={word} initial={{ opacity: 0.15, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.8 }} transition={{ delay: index * 0.08 }}>
                  {word}<span>0{index + 1}</span>
                </motion.p>
              ))}
            </div>
            <Reveal className="beyond-note">
              <p>A complexidade de Subaru não nasce de vencer sempre. Ela nasce do processo: admitir limites, aceitar ajuda, perder certezas e escolher tentar novamente.</p>
            </Reveal>
          </div>
        </section>

        <section className="tribute-section" id="homenagem">
          <div className="tribute-particles" aria-hidden="true">
            {particles.map((particle) => (
              <motion.span key={particle.id} style={{ left: particle.left, top: particle.top }} animate={{ y: [0, -26, 0], opacity: [0.05, 0.6, 0.05] }} transition={{ duration: particle.duration, delay: particle.delay, repeat: Infinity }} />
            ))}
          </div>
          <motion.div className="tribute-ring" animate={{ rotate: 360, scale: [1, 1.04, 1] }} transition={{ rotate: { duration: 30, repeat: Infinity, ease: 'linear' }, scale: { duration: 8, repeat: Infinity } }} />
          <div className="tribute-copy">
            <motion.div className="friend-avatar" initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.15 }}>
              <img src={imagePath('firemars-avatar.png')} alt="Retrato de Firemars" />
            </motion.div>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1.2 }}>Para Firemars.</motion.p>
            <Reveal>
              <blockquote>Este site foi criado especialmente para você, em homenagem à sua admiração por Subaru Natsuki. Que sua história seja sempre um lembrete de que, mesmo diante das dificuldades, existe coragem em escolher recomeçar.</blockquote>
            </Reveal>
          </div>
          <a className="back-top" href="#inicio" aria-label="Voltar ao início">
            <ArrowDown size={18} />
          </a>
        </section>
      </main>
    </>
  )
}

export default App
