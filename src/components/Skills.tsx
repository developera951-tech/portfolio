import { Code2, Globe, Palette, Smartphone } from 'lucide-react'
import { useInView } from '../hooks/useInView'

export function Skills() {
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
