import { useState, useEffect } from 'react'
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react'

export function Footer() {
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
