import { education } from '../data/profile'

export default function Education() {
  return (
    <section id="education" className="section-container border-t border-white/5">
      <div className="text-center">
        <p className="section-subtitle">Học vấn</p>
        <h2 className="section-title mt-1">Quá trình học tập</h2>
      </div>

      <div className="mx-auto mt-12 max-w-2xl">
        <div className="card relative overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-accent to-accent-dark" />
          <div className="pl-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-white">{education.school}</h3>
                <p className="mt-1 text-accent">{education.major}</p>
              </div>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-gray-300">
                {education.period}
              </span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Sinh viên năm 3, đang theo học chuyên ngành Thiết kế đồ họa tại Đại học
              Bình Dương. Bên cạnh chuyên ngành, tự học và phát triển kỹ năng Frontend
              Development với HTML, CSS, JavaScript và ReactJS.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
