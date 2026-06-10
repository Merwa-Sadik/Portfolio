import { projects } from "@/data/resume";

export default function Projects() {
  return (
    <section id="projects" className="border-t border-navy/10 py-16 sm:py-20">
      <div className="section-container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Selected work and case studies</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {projects.map((project) => (
            <article
              key={project.name}
              className="flex flex-col rounded-lg border border-navy/10 bg-surface p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="text-lg font-semibold text-navy">{project.name}</h3>
                <time className="shrink-0 text-xs text-muted">{project.period}</time>
              </div>
              <p className="mt-1 text-sm font-medium text-accent">{project.org}</p>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-navy/80">
                {project.description}
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-navy/10 px-3 py-1 text-xs text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex text-sm font-medium text-accent hover:underline"
                >
                  View on GitHub →
                </a>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
