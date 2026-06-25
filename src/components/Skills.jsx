import { skills } from '../data/profile'

export default function Skills() {
  const groups = [
    { title: 'Ngôn ngữ & Framework', items: skills.technical, icon: '⚡' },
    { title: 'Kiến thức hệ thống', items: skills.knowledge, icon: '🌐' },
    { title: 'Kỹ năng mềm', items: skills.soft, icon: '🤝' },
    { title: 'Ngoại ngữ', items: skills.languages, icon: '🗣️' },
  ]

  return (
    <section id="skills" className="section-container border-t border-white/5">
      <div className="text-center">
        <p className="section-subtitle">Kỹ năng chuyên môn</p>
        <h2 className="section-title mt-1">Năng lực</h2>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {groups.map((group) => (
          <div key={group.title} className="card">
            <div className="mb-4 flex items-center gap-3">
              <span className="text-2xl">{group.icon}</span>
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
