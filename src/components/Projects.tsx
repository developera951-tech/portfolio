import { useState } from 'react'
import { Github, ExternalLink } from 'lucide-react'
import { useInView } from '../hooks/useInView'
import project1Img from '../assets/images/project1.jpg'
import project2Img from '../assets/images/project2.jpg'
import project3Img from '../assets/images/project3.jpg'
import project4Img from '../assets/images/project4.jpg'
import project5Img from '../assets/images/project5.jpg'
import project6Img from '../assets/images/project6.jpg'
import project7Img from '../assets/images/project7.jpg'

export function Projects() {
  const { ref, inView } = useInView()
  const [filter, setFilter] = useState('All')

  const categories = ['All', 'Web', 'Mobile']

  const projects = [
    {
      title: 'MaxVcare App \u2013 Healthcare Marketplace',
      desc: 'Full-stack healthcare platform connecting patients and medical providers enabling 10,000+ monthly appointments with Stripe payments, real-time geolocation-based provider matching, and 99.8% transaction success rate.',
      img: project1Img,
      tags: ['Flutter', 'React', 'Node.js', 'MongoDB', 'Stripe'],
      categories: ['Mobile', 'Web'],
      link: '#',
      github: '#',
    },
    {
      title: 'Apex Doctor AI \u2013 AI Healthcare Assistant',
      desc: 'AI-powered healthcare advisor with OpenAI GPT integration, streaming responses, WebSocket-based real-time sync across Flutter mobile and React web apps, supporting 5,000+ concurrent users.',
      img: project2Img,
      tags: ['Flutter', 'MERN Stack', 'OpenAI GPT', 'WebSockets', 'Firestore'],
      categories: ['Mobile', 'Web'],
      link: '#',
      github: '#',
    },
    {
      title: 'Riphah DIMS \u2013 Degree Information System',
      desc: 'Enterprise platform managing degree applications and verification for 15,000+ students and 500+ faculty with multi-level approval workflows, digital signatures, and real-time analytics dashboard.',
      img: project3Img,
      tags: ['Flutter', 'React', 'Node.js', 'PostgreSQL', 'Firebase Auth'],
      categories: ['Mobile', 'Web'],
      link: '#',
      github: '#',
    },
    {
      title: 'CMS-RIC \u2013 College Management System',
      desc: 'End-to-end student lifecycle management for 8,000+ students with Flutter apps for students & parents, React admin dashboard, biometric attendance, real-time grade tracking, and automated parent notifications.',
      img: project4Img,
      tags: ['Flutter', 'React', 'Node.js', 'MongoDB', 'Firebase'],
      categories: ['Mobile', 'Web'],
      link: '#',
      github: '#',
    },
    {
      title: 'RHS-HIMS \u2013 Hospital Information Management',
      desc: 'Hospital information management system for Riphah Health Services streamlining patient records, doctor scheduling, billing, and inventory management across multiple hospital branches.',
      img: project5Img,
      tags: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
      categories: ['Mobile'],
      link: 'https://play.google.com/store/apps/developer?id=Muhammad+Siddiq+Ur+Rehman&hl=en',
      github: '#',
    },
    {
      title: 'RHS-HIMS Revamp \u2013 Next-Gen Hospital System',
      desc: 'Complete revamp of the RHS-HIMS platform with modern UI/UX, enhanced performance, new modules for lab management and pharmacy, and improved real-time data synchronization.',
      img: project6Img,
      tags: ['Flutter', 'Dart', 'Firebase', 'Node.js', 'MVVM'],
      categories: ['Mobile'],
      link: 'https://play.google.com/store/apps/developer?id=Muhammad+Siddiq+Ur+Rehman&hl=en',
      github: '#',
    },
    {
      title: 'HIMS Support \u2013 Employee & Office Management',
      desc: 'Internal office management app for employee attendance tracking, leave approval workflows, version release management, and team coordination across departments.',
      img: project7Img,
      tags: ['Flutter', 'Dart', 'Firebase', 'REST APIs'],
      categories: ['Mobile'],
      link: 'https://play.google.com/store/apps/details?id=com.himssupport.itocean.pk&hl=en',
      github: '#',
    },
  ]

  const filtered = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))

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
