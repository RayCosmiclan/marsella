import { useEffect, useRef, useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  MapPin, Mail, Instagram, Linkedin, Globe, ArrowUpRight,
  Sparkles, ChevronRight, Play, Pause, Volume2, VolumeX,
  Calendar, Award, TrendingUp,
  Megaphone, BookOpen, Zap, Rocket
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ═══════════════════════════════════════════
   CUSTOM CURSOR + MOUSE GLOW
   ═══════════════════════════════════════════ */
function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const trailsRef = useRef<HTMLDivElement[]>([])
  const mousePos = useRef({ x: 0, y: 0 })
  const trailPos = useRef<{ x: number; y: number; alpha: number }[]>([])

  useEffect(() => {
    const isMobile = window.innerWidth < 768
    if (isMobile) return

    const onMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY }
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX + 'px'
        cursorRef.current.style.top = e.clientY + 'px'
      }
      if (glowRef.current) {
        glowRef.current.style.left = e.clientX + 'px'
        glowRef.current.style.top = e.clientY + 'px'
      }
    }
    const onDown = () => cursorRef.current?.classList.add('click')
    const onUp = () => cursorRef.current?.classList.remove('click')
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [data-cursor-hover]')) cursorRef.current?.classList.add('hover')
    }
    const onOut = () => cursorRef.current?.classList.remove('hover')

    window.addEventListener('mousemove', onMove)
    window.addEventListener('mousedown', onDown)
    window.addEventListener('mouseup', onUp)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    let animId: number
    const animateTrail = () => {
      trailPos.current.push({ x: mousePos.current.x, y: mousePos.current.y, alpha: 1 })
      if (trailPos.current.length > 12) trailPos.current.shift()
      trailPos.current.forEach((pos, i) => {
        pos.alpha -= 0.08
        const el = trailsRef.current[i]
        if (el) {
          el.style.left = pos.x + 'px'
          el.style.top = pos.y + 'px'
          el.style.opacity = Math.max(0, pos.alpha) + ''
          el.style.transform = `translate(-50%, -50%) scale(${pos.alpha})`
        }
      })
      animId = requestAnimationFrame(animateTrail)
    }
    animateTrail()

    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', onDown)
      window.removeEventListener('mouseup', onUp)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
      cancelAnimationFrame(animId)
    }
  }, [])

  return (
    <>
      <div ref={cursorRef} className="custom-cursor hidden md:block" />
      <div ref={glowRef} className="mouse-glow hidden md:block" />
      {Array.from({ length: 12 }).map((_, i) => (
        <div key={i} ref={(el) => { if (el) trailsRef.current[i] = el }} className="cursor-trail hidden md:block" style={{ opacity: 0 }} />
      ))}
    </>
  )
}

/* ═══════════════════════════════════════════
   PARTICLE CANVAS
   ═══════════════════════════════════════════ */
function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    let w = window.innerWidth, h = window.innerHeight
    canvas.width = w; canvas.height = h

    const particles: { x: number; y: number; vx: number; vy: number; size: number; alpha: number }[] = []
    for (let i = 0; i < 70; i++) {
      particles.push({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3, size: Math.random() * 2 + 0.5, alpha: Math.random() * 0.5 + 0.1 })
    }

    let animId: number
    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, w, h)
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = w; if (p.x > w) p.x = 0
        if (p.y < 0) p.y = h; if (p.y > h) p.y = 0
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(139, 26, 43, ${p.alpha})`; ctx.fill()
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x, dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 150) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(139, 26, 43, ${0.08 * (1 - dist / 150)})`; ctx.lineWidth = 0.5; ctx.stroke()
          }
        }
      }
      animId = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => { w = window.innerWidth; h = window.innerHeight; canvas.width = w; canvas.height = h }
    window.addEventListener('resize', onResize)
    return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', onResize) }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0" style={{ opacity: 0.6 }} />
}

/* ═══════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════ */
function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['About', 'Experience', 'Gallery', 'Skills', 'Events', 'Cosmiclan', 'Contact']

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/70 backdrop-blur-2xl border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <a href="#" className="text-lg font-bold tracking-tight">
          <span className="text-white">M</span><span className="text-[#C0395A]">G</span><span className="text-white">S</span>
        </a>
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="px-3 lg:px-4 py-2 text-xs font-medium text-white/50 hover:text-[#C0395A] uppercase tracking-widest transition-colors">{l}</a>
          ))}
        </div>
        <button className="md:hidden text-white/70 p-2" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg> : <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>}
        </button>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/5 px-6 pb-6">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="block py-3 text-sm text-white/60 hover:text-[#C0395A] uppercase tracking-widest" onClick={() => setMenuOpen(false)}>{l}</a>
          ))}
        </div>
      )}
    </nav>
  )
}

/* ═══════════════════════════════════════════
   HERO — Letter-by-letter 3D (FIXED MARIA visibility)
   ═══════════════════════════════════════════ */
function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const line1Ref = useRef<HTMLDivElement>(null)
  const line2Ref = useRef<HTMLDivElement>(null)
  const tagRef = useRef<HTMLDivElement>(null)
  const descRef = useRef<HTMLParagraphElement>(null)
  const ctaRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })
      const line1Chars = line1Ref.current?.querySelectorAll('.hero-char')
      if (line1Chars) {
        tl.fromTo(line1Chars, { y: 200, opacity: 0, rotateX: -90, scale: 0.5 },
          { y: 0, opacity: 1, rotateX: 0, scale: 1, duration: 0.8, stagger: 0.05, ease: 'back.out(1.7)' }, 0)
      }
      const line2Chars = line2Ref.current?.querySelectorAll('.hero-char')
      if (line2Chars) {
        tl.fromTo(line2Chars, { scale: 0, opacity: 0, rotateY: 180 },
          { scale: 1, opacity: 1, rotateY: 0, duration: 0.7, stagger: 0.06, ease: 'elastic.out(1, 0.5)' }, 0.4)
      }
      tl.fromTo(tagRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, 1)
      tl.fromTo(descRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' }, 1.2)
      tl.fromTo(ctaRef.current?.children || [], { y: 30, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' }, 1.5)
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const renderLetters = (text: string, lineRef: React.RefObject<HTMLDivElement | null>, style?: React.CSSProperties) => (
    <div ref={lineRef} className="flex justify-center flex-wrap" style={{ perspective: '1000px' }}>
      {text.split('').map((char, i) => (
        <span key={i} className="hero-char inline-block" style={{ transformStyle: 'preserve-3d', ...style }}>
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  )

  return (
    <section ref={sectionRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 px-4">
      <div className="absolute top-1/3 left-1/3 w-[500px] h-[500px] bg-[#8B1A2B]/8 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-1/3 right-1/3 w-[400px] h-[400px] bg-[#C0395A]/5 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }} />

      {[
        { src: '/photos/image_24.jpg', className: 'float-1 w-24 h-32 sm:w-36 sm:h-48 -left-2 sm:left-12 top-[12%] rotate-[-6deg]' },
        { src: '/photos/image_20.jpg', className: 'float-2 w-20 h-28 sm:w-32 sm:h-44 right-2 sm:right-16 top-[8%] rotate-[5deg]' },
        { src: '/photos/image_17.jpg', className: 'float-3 w-20 h-28 sm:w-28 sm:h-40 left-[2%] sm:left-[12%] bottom-[18%] rotate-[7deg]' },
        { src: '/photos/image_14.jpg', className: 'float-4 w-20 h-28 sm:w-32 sm:h-44 right-[2%] sm:right-[8%] bottom-[12%] rotate-[-5deg]' },
      ].map((p, i) => (
        <div key={i} className={`absolute ${p.className} rounded-2xl overflow-hidden shadow-2xl shadow-black/50 border border-white/8 hidden sm:block z-[1]`}>
          <img src={p.src} alt="" className="w-full h-full object-cover opacity-75 hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
        </div>
      ))}

      <div className="relative z-10 text-center px-2 max-w-6xl mx-auto">
        <div className="mb-6 sm:mb-8" style={{ perspective: '1200px' }}>
          {/* MARSELLA — solid white, bold and visible */}
          <div className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.9] text-white mb-2">
            {renderLetters('MARSELLA', line1Ref)}
          </div>
          {/* MARIA — burgundy-to-white gradient, clearly visible */}
          <div className="text-5xl sm:text-7xl md:text-8xl lg:text-[10rem] font-black tracking-tighter leading-[0.9] mb-6 sm:mb-8">
            {renderLetters('MARIA', line2Ref, {
              background: 'linear-gradient(135deg, #ffffff 30%, #C0395A 60%, #8B1A2B 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 0 30px rgba(192,57,90,0.4))',
            })}
          </div>
        </div>

        <div ref={tagRef} className="mb-6 sm:mb-8 flex justify-center">
          <div className="inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-[#8B1A2B]/30 bg-[#8B1A2B]/5">
            <Zap size={13} className="text-[#C0395A]" />
            <span className="text-[#C0395A]/80 text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-[0.2em] uppercase">Brand Activation &middot; Events &middot; PR &middot; Sales</span>
            <Zap size={13} className="text-[#C0395A]" />
          </div>
        </div>

        <p ref={descRef} className="text-sm sm:text-base md:text-lg text-white/40 font-light max-w-lg mx-auto mb-8 sm:mb-10 leading-relaxed px-4" style={{ fontFamily: "'Playfair Display', serif" }}>
          Turning visions into unforgettable brand experiences across Indonesia.<br className="hidden sm:block" /> Currently based in Jakarta.
        </p>

        <div ref={ctaRef} className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4 px-4">
          <a href="#about" className="group inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 bg-[#8B1A2B] text-white text-sm font-bold rounded-2xl hover:bg-[#A52A3C] transition-all hover:shadow-lg hover:shadow-[#8B1A2B]/25 hover:-translate-y-0.5">
            Explore My World <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
          <a href="#contact" className="inline-flex items-center justify-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 glass text-white text-sm font-medium rounded-2xl hover:bg-white/5 transition-all hover:-translate-y-0.5">
            Get In Touch
          </a>
        </div>

        <div className="flex justify-center gap-3 sm:gap-4 mt-10 sm:mt-12">
          {[
            { icon: Instagram, href: 'https://www.instagram.com/fireselaa/', color: 'hover:text-pink-400 hover:border-pink-400/30' },
            { icon: Linkedin, href: 'https://www.linkedin.com/in/marsella-maria-2731621b9/', color: 'hover:text-blue-400 hover:border-blue-400/30' },
            { icon: Globe, href: 'https://cosmiclan.com', color: 'hover:text-[#C0395A] hover:border-[#8B1A2B]/30' },
            { icon: Mail, href: 'mailto:Fireselaa@gmail.com', color: 'hover:text-green-400 hover:border-green-400/30' },
          ].map((link, i) => (
            <a key={i} href={link.href} target="_blank" rel="noreferrer" className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl glass text-white/50 transition-all ${link.color} hover:-translate-y-1`}>
              <link.icon size={16} className="sm:w-[18px] sm:h-[18px]" />
            </a>
          ))}
        </div>
      </div>

      <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[9px] sm:text-[10px] text-white/20 uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-8 sm:h-10 bg-white/10 relative overflow-hidden">
          <div className="w-full h-3 bg-[#8B1A2B]/60 absolute animate-[scrollPulse_2s_ease-in-out_infinite]" />
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   ABOUT
   ═══════════════════════════════════════════ */
function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(textRef.current, { x: -80, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }})
      gsap.fromTo(imageRef.current, { x: 80, opacity: 0, scale: 0.9 }, { x: 0, opacity: 1, scale: 1, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }})
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div ref={textRef}>
            <span className="text-[#C0395A] text-xs font-bold tracking-[0.3em] uppercase mb-6 block">About Me</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 sm:mb-8 leading-tight">The Girl Who<br /><span className="gradient-text">Makes It Happen</span></h2>
            <div className="space-y-4 sm:space-y-5 text-white/50 leading-relaxed text-sm sm:text-base">
              <p>I am <strong className="text-white/80">Marsella Maria Goretti Sebayang</strong> — a communication and business student at <strong className="text-white/80">LSPR Institute</strong> with a fire for bringing brands to life. From orchestrating international marathons to activating brands at <strong className="text-white/80">Astra International</strong>, I thrive where creativity meets execution.</p>
              <p>Currently an <strong className="text-white/80">Event Organizer at Revlon</strong>, <strong className="text-white/80">PR Manager at Nextage Power</strong>, Beauty Advisor at Sociolla, and Lighting Crew Chief at TRANS TV — all while running independent operations through <strong className="text-[#C0395A]">Cosmiclan</strong>.</p>
              <p className="text-white/40 italic border-l-2 border-[#8B1A2B]/40 pl-4" style={{ fontFamily: "'Playfair Display', serif" }}>"Every small step we take today builds the foundation for great dreams tomorrow."</p>
            </div>
            <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-10">
              {[{ value: '8+', label: 'Active Roles' }, { value: '3+', label: 'Years Exp' }, { value: '31K', label: 'Marathon' }].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div className="text-xl sm:text-2xl lg:text-3xl font-black" style={{ background: 'linear-gradient(135deg, #fff, #C0395A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{stat.value}</div>
                  <div className="text-[10px] sm:text-[11px] text-white/40 uppercase tracking-wider mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
          <div ref={imageRef} className="relative">
            <div className="absolute -inset-4 sm:-inset-6 bg-[#8B1A2B]/10 rounded-[2rem] sm:rounded-[2.5rem] blur-2xl" />
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-[3/4] border border-white/10 hover:border-[#8B1A2B]/40 transition-colors"><img src="/photos/image_23.jpg" alt="At Google" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" /></div>
                <div className="rounded-2xl overflow-hidden aspect-square border border-white/10 hover:border-[#8B1A2B]/40 transition-colors"><img src="/photos/image_5.jpg" alt="Pink dress" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" /></div>
              </div>
              <div className="space-y-3 sm:space-y-4 pt-6 sm:pt-8">
                <div className="rounded-2xl overflow-hidden aspect-square border border-white/10 hover:border-[#8B1A2B]/40 transition-colors"><img src="/photos/image_22.jpg" alt="LSPR" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" /></div>
                <div className="rounded-2xl overflow-hidden aspect-[3/4] border border-white/10 hover:border-[#8B1A2B]/40 transition-colors"><img src="/photos/image_13.jpg" alt="Blue top" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   EXPERIENCE — Visual Timeline with LOGOS
   ═══════════════════════════════════════════ */
function Experience() {
  const sectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = timelineRef.current?.querySelectorAll('.timeline-item')
      if (!items) return
      items.forEach((item, i) => {
        gsap.fromTo(item, { x: i % 2 === 0 ? -40 : 40, opacity: 0 }, {
          x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 85%', toggleActions: 'play none none reverse' }
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const experiences = [
    { logo: '/logos/revlon.png', title: 'Event Organizer', company: 'Revlon', type: 'Freelance', period: 'Aug 2024 – Present', color: 'from-pink-600/15 to-transparent', desc: 'Creating immersive brand experiences for Revlon across Indonesia.' },
    { logo: '/logos/nextage.png', title: 'PR Manager', company: 'Nextage Power', type: 'Full-time', period: 'Jun 2023 – Present', color: 'from-blue-600/15 to-transparent', desc: 'Managing public relations strategies and brand communications.' },
    { logo: '/logos/sociolla.png', title: 'Beauty Advisor', company: 'Sociolla', type: 'Part-time', period: 'Feb 2024 – Present', color: 'from-purple-600/15 to-transparent', desc: 'Advising customers and representing beauty brands in-store.' },
    { logo: '/logos/transtv.png', title: 'Lighting Crew Chief', company: 'TRANS TV', type: 'Part-time', period: 'May 2022 – Present', color: 'from-red-600/15 to-transparent', desc: 'Leading lighting production for television broadcasts and live events.' },
    { logo: '/logos/bbw.png', title: 'Usher', company: 'BIG BAD WOLF BOOKS', type: 'Part-time', period: 'Feb 2024 – Present', color: 'from-cyan-600/15 to-transparent', desc: 'Managing crowds at Indonesia\'s biggest book sale events.' },
    { logo: null, title: 'ESL Teacher', company: 'BPK PENABUR', type: 'Part-time', period: 'Sep 2023 – Present', color: 'from-green-600/15 to-transparent', desc: 'Teaching English as a second language to young learners.' },
    { logo: null, title: 'Usher', company: 'BEM LSPR', type: 'Full-time', period: 'Mar 2023 – Present', color: 'from-[#8B1A2B]/15 to-transparent', desc: 'Coordinating events and managing student body activities at LSPR.' },
    { logo: null, title: 'Sales Marketing', company: 'PT Richeese', type: 'Internship', period: 'May 2022 – Present', color: 'from-orange-600/15 to-transparent', desc: 'Driving sales strategies and marketing campaigns for food products.' },
  ]

  return (
    <section id="experience" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16 sm:mb-20">
          <span className="text-[#C0395A] text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Career</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">Where I've <span className="gradient-text">Made Impact</span></h2>
          <p className="text-white/40 max-w-xl mx-auto text-sm sm:text-base px-4">From internships to managing 31,000-participant events — every role shapes the story.</p>
        </div>

        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-px bg-white/10" />

          {experiences.map((exp, i) => (
            <div key={exp.title + exp.company} className={`timeline-item relative flex items-start gap-4 sm:gap-8 mb-8 sm:mb-12 ${i % 2 === 0 ? 'sm:flex-row' : 'sm:flex-row-reverse'}`}>
              <div className="absolute left-4 sm:left-1/2 -translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-[#8B1A2B] border-4 border-neutral-950 z-10 mt-5 sm:mt-6 timeline-dot" />
              <div className={`ml-10 sm:ml-0 sm:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'sm:pr-4 md:pr-8' : 'sm:pl-4 md:pl-8'}`}>
                <div className={`p-4 sm:p-6 glass rounded-2xl border border-white/5 hover:border-[#8B1A2B]/30 transition-all hover:-translate-y-1 bg-gradient-to-br ${exp.color}`}>
                  <div className="flex items-start gap-3 sm:gap-4">
                    {/* COMPANY LOGO instead of icon */}
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden border border-white/10">
                      {exp.logo ? (
                        <img src={exp.logo} alt={exp.company} className="w-full h-full object-contain p-1 sm:p-1.5" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#8B1A2B]/10 rounded-xl">
                          <span className="text-[#C0395A] font-bold text-xs">{exp.company.split(' ').map(w => w[0]).join('').slice(0, 3)}</span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-white text-sm sm:text-base mb-0.5">{exp.title}</h3>
                      <p className="text-[#C0395A]/80 text-xs sm:text-sm font-medium mb-1 sm:mb-2">{exp.company}</p>
                      <p className="text-white/40 text-xs sm:text-sm mb-2 sm:mb-3">{exp.desc}</p>
                      <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                        <span className="text-[10px] sm:text-[11px] text-white/30 flex items-center gap-1"><Calendar size={10} /> {exp.period}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white/5 text-[10px] text-white/40 font-medium">{exp.type}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 sm:mt-16">
          <h3 className="text-xs text-white/30 uppercase tracking-[0.3em] mb-6 sm:mb-8 text-center">Previous Experience</h3>
          <div className="grid sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto">
            {[
              { logo: '/logos/astra.png', title: 'Brand Activation', company: 'PT Astra International', period: 'Mar–Apr 2025' },
              { logo: '/logos/femaledaily.png', title: 'Customer Service', company: 'Female Daily Network', period: 'Jun 2023–Jun 2024' },
              { logo: null, title: 'Event Coordinator', company: 'Hima Business LSPR', period: 'Apr 2022–Apr 2024' },
            ].map((role) => (
              <div key={role.title} className="p-3 sm:p-5 glass rounded-xl border border-white/5 text-center hover:border-[#8B1A2B]/20 transition-colors">
                {role.logo && <img src={role.logo} alt={role.company} className="w-8 h-8 sm:w-10 sm:h-10 object-contain mx-auto mb-2" />}
                <h4 className="font-semibold text-white text-xs sm:text-sm">{role.title}</h4>
                <p className="text-white/40 text-[10px] sm:text-xs mt-0.5">{role.company}</p>
                <p className="text-white/25 text-[10px] sm:text-xs mt-0.5">{role.period}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   3D PHOTO GALLERY — Mobile-responsive
   ═══════════════════════════════════════════ */
function useViewportRadius() {
  const [radius, setRadius] = useState(400)
  const [cardClass, setCardClass] = useState('gallery-card')

  useEffect(() => {
    const compute = () => {
      const w = window.innerWidth
      if (w < 640) { setRadius(160); setCardClass('gallery-card'); }
      else if (w < 768) { setRadius(250); setCardClass('gallery-card'); }
      else { setRadius(400); setCardClass('gallery-card'); }
    }
    compute()
    window.addEventListener('resize', compute)
    return () => window.removeEventListener('resize', compute)
  }, [])

  return { radius, cardClass }
}

function PhotoGallery3D() {
  const sectionRef = useRef<HTMLElement>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const { radius } = useViewportRadius()

  const photos = ['/photos/image_24.jpg', '/photos/image_12.jpg', '/photos/image_19.jpg', '/photos/image_8.jpg', '/photos/image_6.jpg', '/photos/image_18.jpg', '/photos/image_9.jpg', '/photos/image_15.jpg']

  return (
    <section id="gallery" ref={sectionRef} className="relative py-16 sm:py-24 lg:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10 sm:mb-16 lg:mb-20">
          <span className="text-[#C0395A] text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Moments</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">Life in <span className="gradient-text">Motion</span></h2>
          <p className="text-white/40 text-sm sm:text-base">Hover over a photo to get a closer look</p>
        </div>
      </div>

      {/* 3D Carousel */}
      <div className="gallery-3d-container relative h-[280px] sm:h-[380px] md:h-[500px] flex items-center justify-center overflow-hidden">
        <div
          className="relative w-[150px] h-[200px] sm:w-[200px] sm:h-[280px] md:w-[280px] md:h-[380px]"
          style={{ transformStyle: 'preserve-3d', animation: 'carousel-rotate 25s linear infinite' }}
        >
          {photos.map((photo, i) => {
            const angle = (360 / photos.length) * i
            return (
              <div
                key={i}
                className="gallery-card"
                style={{ transform: `rotateY(${angle}deg) translateZ(${radius}px) scale(${hoveredIndex === i ? 1.15 : 1})` }}
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <img src={photo} alt={`Moment ${i + 1}`} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            )
          })}
        </div>
      </div>

      {/* Photo Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mt-10 sm:mt-16 lg:mt-20">
        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
          {['/photos/image_1.jpg', '/photos/image_3.jpg', '/photos/image_4.jpg', '/photos/image_7.jpg', '/photos/image_25.jpg', '/photos/image_21.jpg', '/photos/image_2.jpg', '/photos/image_5.jpg', '/photos/image_9.jpg', '/photos/image_20.jpg', '/photos/image_15.jpg', '/photos/image_6.jpg'].map((photo, i) => (
            <div key={i} className="photo-grid-item relative aspect-square rounded-lg sm:rounded-xl overflow-hidden border border-white/5 group">
              <img src={photo} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   VIDEO SECTION
   ═══════════════════════════════════════════ */
function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)

  const togglePlay = () => { if (!videoRef.current) return; isPlaying ? videoRef.current.pause() : videoRef.current.play(); setIsPlaying(!isPlaying) }
  const toggleMute = () => { if (!videoRef.current) return; videoRef.current.muted = !isMuted; setIsMuted(!isMuted) }

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(sectionRef.current, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }})
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-[#C0395A] text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Showreel</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">Behind the <span className="gradient-text">Scenes</span></h2>
        </div>
        <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10 aspect-video">
          <video ref={videoRef} src="/videos/lighthouse.mp4" className="w-full h-full object-cover" loop playsInline muted />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <button onClick={togglePlay} className="absolute inset-0 flex items-center justify-center group">
            <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-full glass-strong flex items-center justify-center group-hover:scale-110 transition-transform">
              {isPlaying ? <Pause size={22} className="sm:w-7 sm:h-7" /> : <Play size={22} className="sm:w-7 sm:h-7 ml-1" />}
            </div>
          </button>
          <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6">
            <button onClick={toggleMute} className="w-8 h-8 sm:w-10 sm:h-10 rounded-full glass flex items-center justify-center hover:bg-white/10 transition-colors">
              {isMuted ? <VolumeX size={14} className="sm:w-4 sm:h-4" /> : <Volume2 size={14} className="sm:w-4 sm:h-4" />}
            </button>
          </div>
          <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6">
            <div className="text-[10px] sm:text-xs text-[#C0395A] uppercase tracking-[0.2em] mb-0.5 sm:mb-1">Featured</div>
            <div className="text-sm sm:text-lg font-bold">BTN Jakarta Marathon 2025</div>
            <div className="text-[10px] sm:text-xs text-white/50">31,000 participants &middot; Monas to GBK</div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   SKILLS — Grid View Only
   ═══════════════════════════════════════════ */
function Skills() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-animate', { y: 40, opacity: 0 }, {
        y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' }
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const categories = [
    { name: 'Brand Activation', icon: Sparkles, items: ['Product Launches', 'Pop-up Events', 'Experiential Marketing', 'Sponsorships'] },
    { name: 'Event Organization', icon: Calendar, items: ['Conferences', 'Marathons', 'Festivals', 'Corporate Events'] },
    { name: 'Public Relations', icon: Megaphone, items: ['Media Relations', 'Crisis Management', 'Press Releases', 'Brand Strategy'] },
    { name: 'Sales & Marketing', icon: TrendingUp, items: ['Campaign Strategy', 'Lead Generation', 'Market Analysis', 'Brand Partnerships'] },
  ]

  return (
    <section id="skills" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-[#C0395A] text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Expertise</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">What I <span className="gradient-text">Bring</span></h2>
          <p className="text-white/40 max-w-lg mx-auto text-sm sm:text-base">A comprehensive toolkit built across 8 active roles</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {categories.map((cat) => (
            <div key={cat.name} className="skill-animate p-4 sm:p-6 glass rounded-2xl border border-white/5 hover:border-[#8B1A2B]/30 transition-all group card-hover-burgundy">
              <cat.icon size={22} className="sm:w-6 sm:h-6 text-[#C0395A] mb-3 sm:mb-4 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold text-white text-sm sm:text-base mb-2 sm:mb-3">{cat.name}</h3>
              <div className="space-y-1.5 sm:space-y-2">
                {cat.items.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-[#8B1A2B]" />
                    <span className="text-white/50 text-xs sm:text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   EVENTS
   ═══════════════════════════════════════════ */
function EventsHighlight() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.event-card', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' }})
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="events" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-20">
          <span className="text-[#C0395A] text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Featured Projects</span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4">Events & <span className="gradient-text">Activations</span></h2>
        </div>

        {/* LokaLoka Festival — Active Final Year Project */}
        <div className="space-y-6 sm:space-y-8">
          <div className="event-card group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10">
            <div className="grid lg:grid-cols-2">
              <div className="relative h-52 sm:h-72 lg:h-auto">
                <img src="/lokaloka-cover.jpg" alt="LokaLoka Festival" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/80 lg:block hidden" />
              </div>
              <div className="p-5 sm:p-8 lg:p-12 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3 sm:mb-4">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-xl flex items-center justify-center overflow-hidden shrink-0">
                    <img src="/logos/lokaloka.png" alt="LokaLoka" className="w-full h-full object-contain p-0.5" />
                  </div>
                  <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#8B1A2B]/20 text-[#C0395A] text-[10px] sm:text-xs font-bold rounded-full uppercase tracking-wider">
                    Final Year Project
                  </span>
                </div>
                <div className="text-[10px] sm:text-xs text-white/30 mb-1 sm:mb-2 flex items-center gap-1">
                  <Calendar size={10} /> 12-13 June 2026 &middot; Chillax Sudirman, Jakarta
                </div>
                <h3 className="text-lg sm:text-2xl lg:text-3xl font-bold text-white mb-2 sm:mb-3">LokaLoka Festival</h3>
                <p className="text-white/50 leading-relaxed text-xs sm:text-sm mb-3 sm:mb-4">
                  A sustainability-focused festival celebrating local Indonesian brands. Organizing tenant recruitment for
                  local brands in Fashion & Lifestyle, F&B, and Creative Goods. Promoting responsible production and
                  positive environmental impact through a curated marketplace experience at Chillax Sudirman.
                </p>
                <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
                  {['Local Brands', 'Sustainability', 'Fashion & Lifestyle', 'F&B'].map((t) => (
                    <span key={t} className="px-2.5 sm:px-3 py-1 glass rounded-lg text-[10px] sm:text-xs text-white/60">{t}</span>
                  ))}
                </div>
                <a href="https://www.instagram.com/lokalokafestival/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#C0395A] text-xs sm:text-sm font-medium hover:underline">
                  @lokalokafestival <ChevronRight size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-4 sm:gap-8">
            {/* Cosmiclan with cover image */}
            <div className="event-card group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10">
              <div className="relative h-40 sm:h-48">
                <img src="/cosmiclan-cover.jpg" alt="Cosmiclan Events" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-5 sm:p-8">
                <div className="flex items-center gap-3 mb-2 sm:mb-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-black rounded-lg flex items-center justify-center overflow-hidden shrink-0 border border-white/10">
                    <img src="/logos/cosmiclan-real.png" alt="Cosmiclan" className="w-full h-full object-contain p-0.5" />
                  </div>
                  <span className="text-[#C0395A] text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">Cosmiclan</span>
                </div>
                <h3 className="text-base sm:text-xl font-bold text-white mb-2 sm:mb-3">Independent Operator</h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">
                  Running independent event marketing and sales operations through Cosmiclan, a creative agency
                  shipping apps, films, design, growth, and operations.
                </p>
                <a href="https://cosmiclan.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-[#C0395A] text-xs sm:text-sm font-medium hover:underline">
                  Visit cosmiclan.com <ChevronRight size={14} />
                </a>
              </div>
            </div>

            {/* Marathon */}
            <div className="event-card group relative rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10">
              <div className="relative h-40 sm:h-48">
                <img src="/event-marathon.jpg" alt="Marathon" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
              <div className="p-5 sm:p-8">
                <span className="text-[#C0395A] text-[10px] sm:text-xs font-bold uppercase tracking-[0.2em]">BTN Jakarta Marathon</span>
                <h3 className="text-base sm:text-xl font-bold text-white mt-1 sm:mt-2 mb-2 sm:mb-3">31,000-Participant International Marathon</h3>
                <p className="text-white/50 text-xs sm:text-sm leading-relaxed">
                  Part of the Event Organizer team for an internationally recognized running event from Monas to GBK.
                  Supported by Jakarta City Government and PASI Indonesia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   COSMICLAN SECTION
   ═══════════════════════════════════════════ */
function CosmiclanSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(contentRef.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }})
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="cosmiclan" ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-black z-0" />
      <div ref={contentRef} className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#8B1A2B]/10 border border-[#8B1A2B]/20 mb-6">
              <Rocket size={14} className="text-[#C0395A]" />
              <span className="text-[#C0395A] text-[10px] sm:text-xs font-semibold tracking-widest uppercase">Independent Operator</span>
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6">Powered by<br /><span className="gradient-text">Cosmiclan</span></h2>
            <p className="text-white/50 leading-relaxed mb-6 sm:mb-8 text-sm sm:text-base">Cosmiclan is a creative agency shipping apps, films, design, growth, and operations with specialized AI agents. Through Cosmiclan, I bring world-class event marketing and sales solutions to brands across Indonesia and beyond.</p>
            <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
              {[{ label: 'Apps', desc: 'Digital products' }, { label: 'Films', desc: 'Video production' }, { label: 'Design', desc: 'Brand identity' }, { label: 'Growth', desc: 'Marketing strategy' }].map((item) => (
                <div key={item.label} className="p-3 sm:p-4 glass rounded-xl border border-white/5 hover:border-[#8B1A2B]/20 transition-colors">
                  <div className="text-white font-semibold text-xs sm:text-sm">{item.label}</div>
                  <div className="text-white/40 text-[10px] sm:text-xs mt-0.5">{item.desc}</div>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <a href="https://cosmiclan.com" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 bg-[#8B1A2B] text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-[#A52A3C] transition-colors">
                Visit Cosmiclan <ArrowUpRight size={14} />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 glass text-white text-xs sm:text-sm font-medium rounded-xl hover:bg-white/5 transition-colors">Work With Me</a>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 sm:-inset-8 bg-[#8B1A2B]/5 rounded-[2rem] sm:rounded-[3rem] blur-2xl" />
            <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
              <div className="space-y-3 sm:space-y-4">
                <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#8B1A2B]/10"><img src="/photo-event-pro.jpg" alt="Event Professional" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" /></div>
                <div className="rounded-2xl overflow-hidden aspect-[4/5] border border-[#8B1A2B]/10"><img src="/photos/image_19.jpg" alt="International" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" /></div>
              </div>
              <div className="space-y-3 sm:space-y-4 pt-6 sm:pt-8">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] border border-[#8B1A2B]/10"><img src="/photo-speaking.jpg" alt="Public Speaking" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" /></div>
                <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-[#8B1A2B]/10"><img src="/photos/image_8.jpg" alt="Restaurant" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" /></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   EDUCATION — WITH SCHOOL LOGOS
   ═══════════════════════════════════════════ */
function Education() {
  const sectionRef = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo('.edu-card', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' }})
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="education" ref={sectionRef} className="relative py-24 sm:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12 sm:mb-16">
          <span className="text-[#C0395A] text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Education</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">Building the <span className="gradient-text">Foundation</span></h2>
        </div>
        <div className="grid md:grid-cols-2 gap-4 sm:gap-6 max-w-4xl mx-auto">
          {/* LSPR — with actual logo */}
          <div className="edu-card glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-white/5">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white flex items-center justify-center shrink-0 overflow-hidden border border-white/10">
                <img src="/logos/lspr.png" alt="LSPR" className="w-full h-full object-contain p-1" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm sm:text-lg">LSPR Institute</h3>
                <p className="text-white/50 text-xs sm:text-sm mt-1">Communication & Business</p>
                <p className="text-white/30 text-[10px] sm:text-xs mt-1">Jul 2022 – Present</p>
                <div className="flex flex-wrap gap-2 mt-3 sm:mt-4">
                  {['PR', 'Advertising', 'Entertainment', 'Event Mgmt'].map((s) => (
                    <span key={s} className="px-2 py-0.5 sm:px-2.5 sm:py-1 bg-white/5 rounded-lg text-[10px] sm:text-xs text-white/50">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
          {/* SMA Mardi Waluya */}
          <div className="edu-card glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-white/5">
            <div className="flex items-start gap-3 sm:gap-4">
              <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-white/5 flex items-center justify-center shrink-0">
                <BookOpen size={20} className="sm:w-6 sm:h-6 text-white/50" />
              </div>
              <div>
                <h3 className="font-bold text-white text-sm sm:text-lg">SMA Mardi Waluya</h3>
                <p className="text-white/50 text-xs sm:text-sm mt-1">Social Sciences (IPS)</p>
                <p className="text-white/30 text-[10px] sm:text-xs mt-1">2019 – 2021</p>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-2 sm:gap-3 mt-8 sm:mt-10">
          {['HIMA LSPR 2023', 'Company Visit: DANA', 'Certificate HIMA LSPR', 'BEM LSPR', 'Google Office Visit'].map((cert) => (
            <span key={cert} className="edu-card inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-5 py-2 sm:py-2.5 glass rounded-full text-xs sm:text-sm text-[#C0395A]/80">
              <Award size={13} className="sm:w-4 sm:h-4" /> {cert}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   CONTACT
   ═══════════════════════════════════════════ */
function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] sm:w-[600px] sm:h-[600px] bg-[#8B1A2B]/5 rounded-full blur-[100px] sm:blur-[150px]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <span className="text-[#C0395A] text-xs font-bold tracking-[0.3em] uppercase mb-4 block">Let's Connect</span>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">Ready to Create<br /><span className="gradient-text">Something Epic?</span></h2>
            <p className="text-white/40 leading-relaxed mb-6 sm:mb-8 max-w-md text-sm sm:text-base">Whether you need a brand activation, event organization, PR support, or marketing strategy — I am always open to new opportunities.</p>
            <div className="space-y-3 sm:space-y-4">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl glass flex items-center justify-center"><MapPin size={16} className="sm:w-5 sm:h-5 text-[#C0395A]" /></div>
                <div><div className="text-xs sm:text-sm text-white/30">Location</div><div className="text-xs sm:text-sm text-white">Gambir, Jakarta, Indonesia</div></div>
              </div>

            </div>
          </div>
          <div className="glass rounded-2xl sm:rounded-3xl p-5 sm:p-8 border border-white/5">
            <h3 className="text-base sm:text-lg font-bold text-white mb-4 sm:mb-6">Find Me Online</h3>
            <div className="space-y-2 sm:space-y-3">
              {[
                { icon: Linkedin, label: 'LinkedIn', sub: '2,267+ followers · 500+ connections', href: 'https://www.linkedin.com/in/marsella-maria-2731621b9/', color: 'text-blue-400' },
                { icon: Instagram, label: 'Instagram', sub: '@fireselaa', href: 'https://www.instagram.com/fireselaa/', color: 'text-pink-400' },
                { icon: Globe, label: 'Cosmiclan', sub: 'Independent Operator', href: 'https://cosmiclan.com', color: 'text-[#C0395A]' },
                { icon: Mail, label: 'Email', sub: 'Fireselaa@gmail.com', href: 'mailto:Fireselaa@gmail.com', color: 'text-green-400' },
              ].map((link) => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] transition-colors group">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <link.icon size={16} className={`sm:w-5 sm:h-5 ${link.color}`} />
                    <div>
                      <div className="font-medium text-xs sm:text-sm text-white">{link.label}</div>
                      <div className="text-[10px] sm:text-xs text-white/40">{link.sub}</div>
                    </div>
                  </div>
                  <ChevronRight size={14} className="text-white/20 group-hover:text-[#C0395A] group-hover:translate-x-1 transition-all" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-16 sm:mt-24 pt-6 sm:pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-[10px] sm:text-xs text-white/20">&copy; 2025 Marsella Maria Goretti Sebayang</p>
          <div className="flex items-center gap-2 sm:gap-3 text-[10px] sm:text-xs text-white/20">
            <span>Crafted with passion</span>
            <span className="w-1 h-1 rounded-full bg-[#8B1A2B]/50" />
            <span>Jakarta, Indonesia</span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═══════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════ */
export default function App() {
  useEffect(() => { ScrollTrigger.refresh() }, [])

  return (
    <div className="relative min-h-screen bg-neutral-950 noise-overlay">
      <CustomCursor />
      <ParticleCanvas />
      <Navigation />
      <main className="relative z-10">
        <Hero />
        <About />
        <Experience />
        <PhotoGallery3D />
        <VideoSection />
        <Skills />
        <EventsHighlight />
        <CosmiclanSection />
        <Education />
        <Contact />
      </main>
    </div>
  )
}
