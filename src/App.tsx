import { useState, useEffect, useRef, useCallback } from 'react'
import './App.css'
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  ChevronDown,
  Menu,
  X,
  Code2,
  Palette,
  Smartphone,
  Globe,
  Send,
  MapPin,
  Phone,
  ArrowUp,
  Star,
  Users,
  Briefcase,
  Coffee,
} from 'lucide-react'

import profileImg from './assets/images/profile.jpg'
import project1Img from './assets/images/project1.jpg'
import project2Img from './assets/images/project2.jpg'
import project3Img from './assets/images/project3.jpg'
import project4Img from './assets/images/project4.jpg'
import project5Img from './assets/images/project5.jpg'
import project6Img from './assets/images/project6.jpg'
import heroBgImg from './assets/images/hero-bg.jpg'

/* ─── Intersection Observer Hook ─── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          obs.unobserve(el)
        }
      },
      { threshold }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [threshold])

  return { ref, inView }
}

/* ─── Animated Counter Hook ─── */
function useCounter(end: number, inView: boolean, duration = 2000) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = end / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= end) {
        setCount(end)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [end, inView, duration])
  return count
}

/* ─── Particle Background ─── */
function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    let animId: number
    function animate() {
      if (!ctx || !canvas) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particles.forEach((p, i) => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(99, 102, 241, ${p.opacity})`
        ctx.fill()

        particles.slice(i + 1).forEach((p2) => {
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.15 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      animId = requestAnimationFrame(animate)
    }
    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="absolute inset-0 z-0" />
}

/* ─── Navbar ─── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact']
    const onScroll = () => {
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) {
          setActive(id)
          break
        }
      }
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass shadow-lg shadow-indigo-500/5 py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <a
          href="#home"
          className="text-2xl font-bold text-gradient hover:opacity-80 transition-opacity"
        >
          MK
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              className={`relative text-sm font-medium transition-colors duration-300 ${
                active === l.id ? 'text-indigo-400' : 'text-gray-400 hover:text-white'
              }`}
            >
              {l.label}
              {active === l.id && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-indigo-500 rounded-full" />
              )}
            </a>
          ))}
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-gray-300 hover:text-white transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="glass mx-4 mt-2 rounded-xl p-4 flex flex-col gap-3">
          {links.map((l) => (
            <a
              key={l.id}
              href={`#${l.id}`}
              onClick={() => setMobileOpen(false)}
              className={`text-sm font-medium py-2 px-4 rounded-lg transition-all ${
                active === l.id
                  ? 'bg-indigo-500/20 text-indigo-400'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {l.label}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}

/* ─── Hero Section ─── */
function Hero() {
  const roles = ['Full Stack Developer', 'Flutter Expert', 'MERN Stack Developer', 'Cloud Architect']
  const [roleIndex, setRoleIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1))
          if (text.length + 1 === current.length) {
            setTimeout(() => setIsDeleting(true), 1500)
          }
        } else {
          setText(current.slice(0, text.length - 1))
          if (text.length === 0) {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
          }
        }
      },
      isDeleting ? 50 : 100
    )
    return () => clearTimeout(timeout)
  }, [text, isDeleting, roleIndex, roles])

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgImg}
          alt="Digital technology background"
          className="w-full h-full object-cover opacity-20"
          onError={(e) => {
            ;(e.target as HTMLImageElement).src = 'https://placehold.co/1920x1080/0a0a0a/6366f1/png?text=Portfolio'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-950/80 to-gray-950" />
      </div>

      <Particles />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <div className="animate-fade-down stagger-1 mb-4">
          <span className="inline-block px-4 py-1.5 rounded-full glass text-indigo-400 text-sm font-medium">
            Welcome to my Portfolio
          </span>
        </div>

        <h1 className="animate-fade-up stagger-2 text-4xl sm:text-5xl md:text-7xl font-bold leading-tight mb-6">
          Hi, I&apos;m{' '}
          <span className="text-gradient">Mudasir Khan</span>
        </h1>

        <div className="animate-fade-up stagger-3 text-xl sm:text-2xl md:text-3xl text-gray-400 mb-4 h-10 flex items-center justify-center">
          <span className="text-indigo-400 font-medium">{text}</span>
          <span className="w-0.5 h-8 bg-indigo-400 ml-1 animate-pulse" />
        </div>

        <p className="animate-fade-up stagger-4 text-gray-500 text-base sm:text-lg max-w-2xl mx-auto mb-10">
          Results-driven Software Engineer with 4+ years of expertise building
          enterprise-grade applications serving 50,000+ users across mobile and web platforms.
        </p>

        <div className="animate-fade-up stagger-5 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#projects"
            className="group relative px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full font-semibold text-white overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/30 hover:scale-105"
          >
            <span className="relative z-10">View My Work</span>
          </a>
          <a
            href="#contact"
            className="px-8 py-3.5 rounded-full font-semibold border border-gray-700 text-gray-300 hover:border-indigo-500 hover:text-indigo-400 transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </a>
        </div>

        {/* Social links */}
        <div className="animate-fade-up stagger-6 flex gap-5 justify-center mt-12">
          {[
            { icon: <Github size={20} />, href: 'https://github.com/mdsrkhnafd', label: 'GitHub' },
            { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/mdsrkhnafd', label: 'LinkedIn' },
            { icon: <Mail size={20} />, href: 'mailto:afridi4mudasir@gmail.com', label: 'Email' },
          ].map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="w-11 h-11 rounded-full glass flex items-center justify-center text-gray-400 hover:text-indigo-400 hover:border-indigo-500/50 transition-all duration-300 hover:scale-110"
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  )
}

/* ─── About Section ─── */
function About() {
  const { ref, inView } = useInView()
  const projects = useCounter(6, inView)
  const users = useCounter(50, inView)
  const experience = useCounter(4, inView)
  const apis = useCounter(20, inView)

  const stats = [
    { icon: <Briefcase size={22} />, value: projects, suffix: '+', label: 'Production Apps' },
    { icon: <Users size={22} />, value: users, suffix: 'K+', label: 'Active Users' },
    { icon: <Star size={22} />, value: experience, suffix: '+', label: 'Years Exp.' },
    { icon: <Coffee size={22} />, value: apis, suffix: '+', label: 'APIs Built' },
  ]

  return (
    <section id="about" className="py-24 lg:py-32" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <div className={`text-center mb-16 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-indigo-400 font-semibold text-sm uppercase tracking-widest">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Know Me <span className="text-gradient">Better</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image side */}
          <div className={`relative ${inView ? 'animate-slide-left stagger-2' : 'opacity-0'}`}>
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 mx-auto">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 rotate-6 opacity-50 blur-sm" />
              <img
                src={profileImg}
                alt="Professional portrait"
                className="relative w-full h-full object-cover rounded-2xl shadow-2xl"
                onError={(e) => {
                  ;(e.target as HTMLImageElement).src = 'https://placehold.co/400x400/1a1a2e/6366f1/png?text=Photo'
                }}
              />
              <div className="absolute -bottom-4 -right-4 glass rounded-xl p-3 animate-float">
                <div className="flex items-center gap-2 text-indigo-400 font-bold text-lg">
                  <Code2 size={20} />
                  <span>4+ Years</span>
                </div>
              </div>
            </div>
          </div>

          {/* Text side */}
          <div className={`${inView ? 'animate-slide-right stagger-3' : 'opacity-0'}`}>
            <h3 className="text-2xl sm:text-3xl font-bold mb-6">
                A passionate engineer building
                <span className="text-gradient"> enterprise-grade solutions</span>
            </h3>
            <p className="text-gray-400 leading-relaxed mb-4">
                I&apos;m a results-driven Software Engineer with 4+ years of proven expertise
                developing and deploying enterprise-grade applications serving 50,000+ users.
                Expert in full-stack development across mobile (Flutter) and web (MERN Stack)
                platforms with a passion for scalable architecture.
            </p>
            <p className="text-gray-400 leading-relaxed mb-8">
                Currently a Senior Software Engineer at Riphah International University,
                I specialize in designing scalable microservices, implementing secure APIs, and
                optimizing application performance. I&apos;ve mentored 4+ junior developers
                and maintain 95% code coverage across projects.
            </p>

            <div className="flex flex-wrap gap-3 mb-8">
              {['Flutter', 'React', 'Node.js', 'TypeScript', 'MongoDB', 'PostgreSQL', 'Firebase', 'AWS'].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 rounded-full glass text-indigo-400 text-sm font-medium hover:bg-indigo-500/10 transition-colors cursor-default"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full font-semibold text-white hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 hover:scale-105"
            >
              <Mail size={18} />
              Let&apos;s Talk
            </a>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-16 sm:mt-20">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`glass rounded-2xl p-6 text-center hover:border-indigo-500/30 transition-all duration-300 hover:scale-105 ${
                inView ? `animate-scale-in stagger-${i + 4}` : 'opacity-0'
              }`}
            >
              <div className="w-12 h-12 mx-auto mb-3 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                {s.icon}
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-white">
                {s.value}
                {s.suffix}
              </div>
              <div className="text-gray-500 text-sm mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Skills Section ─── */
function Skills() {
  const { ref, inView } = useInView()

  const skillCategories = [
    {
      icon: <Smartphone size={24} />,
      title: 'Mobile Development',
      color: 'from-emerald-500 to-teal-500',
      skills: [
        { name: 'Flutter / Dart', pct: 95 },
        { name: 'Riverpod / BLoC / Provider', pct: 92 },
        { name: 'Clean Architecture / MVVM', pct: 90 },
        { name: 'Android / Java', pct: 75 },
      ],
    },
    {
      icon: <Code2 size={24} />,
      title: 'Frontend Web',
      color: 'from-indigo-500 to-blue-500',
      skills: [
        { name: 'React.js / Next.js', pct: 92 },
        { name: 'TypeScript / JavaScript', pct: 90 },
        { name: 'Tailwind CSS / HTML5', pct: 95 },
        { name: 'Redux / Context / Zustand', pct: 88 },
      ],
    },
    {
      icon: <Globe size={24} />,
      title: 'Backend & Databases',
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Node.js / Express.js', pct: 92 },
        { name: 'MongoDB / Firestore', pct: 90 },
        { name: 'PostgreSQL / SQLite', pct: 85 },
        { name: 'REST / GraphQL APIs', pct: 92 },
      ],
    },
    {
      icon: <Palette size={24} />,
      title: 'Cloud & DevOps',
      color: 'from-orange-500 to-red-500',
      skills: [
        { name: 'Firebase / GCP', pct: 92 },
        { name: 'AWS (EC2, S3, Lambda)', pct: 80 },
        { name: 'Docker / CI/CD / GitHub Actions', pct: 82 },
        { name: 'Git / GitHub / Postman', pct: 95 },
      ],
    },
  ]

  return (
    <section id="skills" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        <div className={`text-center mb-16 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-indigo-400 font-semibold text-sm uppercase tracking-widest">
            My Skills
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            What I&apos;m <span className="text-gradient">Good At</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((cat, ci) => (
            <div
              key={cat.title}
              className={`glass rounded-2xl p-6 sm:p-8 hover:border-indigo-500/20 transition-all duration-500 group hover:scale-[1.02] ${
                inView ? `animate-fade-up stagger-${ci + 2}` : 'opacity-0'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-lg`}
                >
                  {cat.icon}
                </div>
                <h3 className="text-xl font-bold text-white">{cat.title}</h3>
              </div>

              <div className="space-y-5">
                {cat.skills.map((s) => (
                  <div key={s.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-gray-300 font-medium">{s.name}</span>
                      <span className="text-sm text-indigo-400 font-semibold">{s.pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-gray-800 overflow-hidden">
                      <div
                        className={`h-full rounded-full bg-gradient-to-r ${cat.color} ${
                          inView ? 'skill-bar' : ''
                        }`}
                        style={{ width: `${s.pct}%` }}
                      />
                    </div>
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

/* ─── Projects Section ─── */
function Projects() {
  const { ref, inView } = useInView()
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Web', 'Mobile', 'Design']

  const projects = [
    {
      title: 'MaxVcare – Healthcare Marketplace',
      desc: 'Full-stack healthcare platform connecting patients and providers, enabling 10,000+ monthly appointments with Stripe payments and real-time provider matching.',
      img: project1Img,
      tags: ['Flutter', 'React', 'Node.js', 'MongoDB', 'Stripe'],
      category: 'Web',
      link: '#',
      github: '#',
    },
    {
      title: 'Apex Doctor AI – AI Healthcare Assistant',
      desc: 'AI-powered healthcare advisor with real-time medical guidance, OpenAI GPT integration, and WebSocket-based cross-platform sync supporting 5,000+ concurrent users.',
      img: project2Img,
      tags: ['MERN Stack', 'Flutter', 'OpenAI GPT', 'WebSockets'],
      category: 'Web',
      link: '#',
      github: '#',
    },
    {
      title: 'Riphah DIMS – Degree Information System',
      desc: 'Enterprise platform managing degree applications and verification for 15,000+ students with multi-level approval workflows and digital signatures.',
      img: project3Img,
      tags: ['Flutter', 'React', 'Node.js', 'PostgreSQL'],
      category: 'Design',
      link: '#',
      github: '#',
    },
    {
      title: 'CMS-RIC – College Management System',
      desc: 'End-to-end student lifecycle management covering enrollment, academics, attendance, and administration for 8,000+ students with real-time parent notifications.',
      img: project4Img,
      tags: ['Flutter', 'React', 'Node.js', 'MongoDB', 'Firebase'],
      category: 'Mobile',
      link: '#',
      github: '#',
    },
    {
      title: 'Patient & Provider Mobile App',
      desc: 'Cross-platform Flutter app with biometric authentication, real-time chat via WebSockets, push notifications, and offline-first architecture using local SQLite sync.',
      img: project5Img,
      tags: ['Flutter', 'Dart', 'SQLite', 'WebSockets', 'Firebase'],
      category: 'Mobile',
      link: '#',
      github: '#',
    },
    {
      title: 'Real-Time Attendance Tracker',
      desc: 'Mobile attendance system with biometric integration, automated parent SMS notifications, batch report generation, and role-based dashboards for teachers and admins.',
      img: project6Img,
      tags: ['Flutter', 'Node.js', 'Firebase', 'Riverpod'],
      category: 'Mobile',
      link: '#',
      github: '#',
    },
  ]

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <section id="projects" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className={`text-center mb-16 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-indigo-400 font-semibold text-sm uppercase tracking-widest">
            Portfolio
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Featured <span className="text-gradient">Projects</span>
          </h2>
        </div>

        {/* Filter buttons */}
        <div
          className={`flex flex-wrap justify-center gap-3 mb-12 ${
            inView ? 'animate-fade-up stagger-2' : 'opacity-0'
          }`}
        >
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === c
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                  : 'glass text-gray-400 hover:text-white hover:border-indigo-500/30'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {/* Project cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
          {filtered.map((p, i) => (
            <div
              key={p.title}
              className={`group glass rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all duration-500 sm:hover:scale-[1.02] hover:shadow-xl hover:shadow-indigo-500/10 ${
                inView ? `animate-scale-in stagger-${Math.min(i + 3, 8)}` : 'opacity-0'
              }`}
            >
              {/* Image */}
              <div className="relative overflow-hidden h-44 sm:h-52 md:h-60">
                <img
                  src={p.img}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  onError={(e) => {
                    ;(e.target as HTMLImageElement).src = `https://placehold.co/800x500/1a1a2e/6366f1/png?text=${encodeURIComponent(p.title)}`
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                {/* Overlay links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <a
                    href={p.link}
                    className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white hover:bg-indigo-700 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500"
                    aria-label="View project"
                  >
                    <ExternalLink size={18} />
                  </a>
                  <a
                    href={p.github}
                    className="w-12 h-12 rounded-full bg-gray-800 flex items-center justify-center text-white hover:bg-gray-700 transition-colors transform translate-y-4 group-hover:translate-y-0 duration-500 delay-100"
                    aria-label="View source code"
                  >
                    <Github size={18} />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">
                  {p.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-4">{p.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─── Contact Section ─── */
function Contact() {
  const { ref, inView } = useInView()
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    },
    []
  )

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const contactInfo = [
    { icon: <Mail size={20} />, label: 'Email', value: 'afridi4mudasir@gmail.com', href: 'mailto:afridi4mudasir@gmail.com' },
    { icon: <Phone size={20} />, label: 'Phone', value: '+92 336 041 5787', href: 'tel:+923360415787' },
    { icon: <MapPin size={20} />, label: 'Location', value: 'Lahore, Pakistan', href: '#' },
  ]

  return (
    <section id="contact" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-indigo-950/10 to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative" ref={ref}>
        <div className={`text-center mb-16 ${inView ? 'animate-fade-up' : 'opacity-0'}`}>
          <span className="text-indigo-400 font-semibold text-sm uppercase tracking-widest">
            Contact
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-3">
            Get In <span className="text-gradient">Touch</span>
          </h2>
          <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
            Have a project in mind? Let&apos;s build something amazing together!
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div
            className={`lg:col-span-2 space-y-6 ${
              inView ? 'animate-slide-left stagger-2' : 'opacity-0'
            }`}
          >
            {contactInfo.map((c) => (
              <a
                key={c.label}
                href={c.href}
                className="flex items-center gap-4 glass rounded-xl p-5 hover:border-indigo-500/30 transition-all duration-300 group hover:scale-105"
              >
                <div className="w-12 h-12 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500/20 transition-colors">
                  {c.icon}
                </div>
                <div>
                  <p className="text-sm text-gray-500">{c.label}</p>
                  <p className="text-white font-medium">{c.value}</p>
                </div>
              </a>
            ))}

            {/* Social */}
            <div className="flex gap-4 pt-4">
              {[
                { icon: <Github size={20} />, href: 'https://github.com/mdsrkhnafd', label: 'GitHub' },
                { icon: <Linkedin size={20} />, href: 'https://linkedin.com/in/mdsrkhnafd', label: 'LinkedIn' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-12 h-12 rounded-xl glass flex items-center justify-center text-gray-400 hover:text-indigo-400 hover:border-indigo-500/30 transition-all duration-300 hover:scale-110"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className={`lg:col-span-3 glass rounded-2xl p-6 sm:p-8 space-y-5 ${
              inView ? 'animate-slide-right stagger-3' : 'opacity-0'
            }`}
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Your Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-800 text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all duration-300"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-400 mb-1.5">Your Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-800 text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all duration-300"
                  placeholder="john@example.com"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-800 text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all duration-300"
                placeholder="Project Inquiry"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-1.5">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={5}
                className="w-full px-4 py-3 rounded-xl bg-gray-900/50 border border-gray-800 text-white placeholder-gray-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all duration-300 resize-none"
                placeholder="Tell me about your project..."
              />
            </div>
            <button
              type="submit"
              className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-semibold text-white flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-indigo-500/30 transition-all duration-300 hover:scale-105 disabled:opacity-50"
              disabled={submitted}
            >
              {submitted ? (
                'Message Sent!'
              ) : (
                <>
                  <Send size={18} />
                  Send Message
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

/* ─── Footer ─── */
function Footer() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <footer className="relative border-t border-gray-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <a href="#home" className="text-2xl font-bold text-gradient">
              Mudasir Khan
            </a>
            <p className="text-gray-500 text-sm mt-2">
              Building enterprise-grade solutions with passion.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm text-gray-500 hover:text-indigo-400 transition-colors"
              >
                {l}
              </a>
            ))}
          </div>

          <div className="flex gap-4">
            {[
              { icon: <Github size={18} />, href: 'https://github.com/mdsrkhnafd', label: 'GitHub' },
              { icon: <Linkedin size={18} />, href: 'https://linkedin.com/in/mdsrkhnafd', label: 'LinkedIn' },
              { icon: <Mail size={18} />, href: 'mailto:afridi4mudasir@gmail.com', label: 'Email' },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="w-10 h-10 rounded-full glass flex items-center justify-center text-gray-500 hover:text-indigo-400 hover:border-indigo-500/30 transition-all duration-300"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800/50 text-center">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Mudasir Khan. Built with React &amp; Tailwind CSS. All rights reserved.
          </p>
        </div>
      </div>

      {/* Back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 transition-all duration-300 hover:scale-110 z-50 ${
          showTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Back to top"
      >
        <ArrowUp size={20} />
      </button>
    </footer>
  )
}

/* ─── Main App ─── */
function App() {
  return (
    <div className="min-h-screen bg-gray-950 text-gray-200">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
