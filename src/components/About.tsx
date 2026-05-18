import { Mail, Code2, Briefcase, Users, Star, Coffee } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import { useCounter } from '../hooks/useCounter'
import profileImg from '../assets/images/profile.jpg'

export function About() {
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
