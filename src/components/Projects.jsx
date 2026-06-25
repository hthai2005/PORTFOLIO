import { projects } from '../data/profile'

export default function Projects() {
  return (
    <section id="projects" className="section-container border-t border-white/5">
      <div className="text-center">
        <p className="section-subtitle">Dự án</p>
        <h2 className="section-title mt-1">Sản phẩm đã xây dựng</h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">
          Các dự án cá nhân và nhóm, tập trung vào giao diện người dùng và tích hợp API.
        </p>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {projects.map((project, index) => (
          <article
            key={project.id}
            className="card group flex flex-col"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-2xl">
                  {project.icon}
                </span>
                <div>
                  <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500">{project.subtitle}</p>
                </div>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 text-gray-400 transition-all hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
                aria-label={`GitHub — ${project.title}`}
              >
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.395-.135-.345-.72-1.395-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
            </div>

            <p className="flex-1 text-sm leading-relaxed text-gray-400">
              {project.description}
            </p>

            <ul className="mt-4 space-y-2">
              {project.features.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-sm text-gray-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  {feature}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="tag">
                  {tech}
                </span>
              ))}
            </div>

            <p className="mt-4 border-t border-white/5 pt-4 text-xs text-gray-500">
              <span className="font-medium text-gray-400">Vai trò:</span> {project.role}
            </p>

            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-light"
            >
              Xem trên GitHub
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}
