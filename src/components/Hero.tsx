import { useState, useEffect } from 'react'
import { Github, Linkedin, Mail, ChevronDown, Download } from 'lucide-react'
import { Particles } from './Particles'
import heroBgImg from '../assets/images/hero-bg.jpg'

export function Hero() {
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
          if (text.length === 0) {
            setIsDeleting(false)
            setRoleIndex((prev) => (prev + 1) % roles.length)
          } else {
            setText(current.slice(0, text.length - 1))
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
          <a
            href="/Mudasir_Khan_CV.pdf"
            download="Mudasir_Khan_CV.pdf"
            className="group flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-600/30 hover:border-emerald-500/50 transition-all duration-300 hover:scale-105"
          >
            <Download size={18} />
            Download CV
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
