import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <section id="experience" className="border-t border-navy/10 py-16 sm:py-20">
      <div className="section-container">
        <h2 className="section-title">Experience</h2>
        <p className="section-subtitle">Professional roles and contributions</p>

        <div className="mt-10 space-y-10">
          {experience.map((item) => (
            <article
              key={`${item.company}-${item.role}`}
              className="border-l-2 border-accent pl-5 sm:pl-6"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-navy">{item.role}</h3>
                  <p className="text-sm font-medium text-accent">{item.company}</p>
                </div>
                <time className="mt-1 shrink-0 text-sm text-muted sm:mt-0">
                  {item.period}
                </time>
              </div>
              <ul className="mt-4 space-y-2">
                {item.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex gap-2 text-sm leading-relaxed text-navy/80 sm:text-base"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
