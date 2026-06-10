import { certifications, education } from "@/data/resume";

export default function Education() {
  return (
    <section id="education" className="border-t border-navy/10 py-16 sm:py-20">
      <div className="section-container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">Academic background and training</p>

        <div className="mt-10 space-y-8">
          {education.map((item) => (
            <article key={item.degree}>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-navy">{item.degree}</h3>
                  <p className="text-sm text-accent">{item.school}</p>
                </div>
                <time className="mt-1 shrink-0 text-sm text-muted sm:mt-0">
                  {item.period}
                </time>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-navy/80">{item.focus}</p>
            </article>
          ))}
        </div>

        <div className="mt-14">
          <h3 className="text-lg font-semibold text-navy">Certifications</h3>
          <ul className="mt-4 space-y-3">
            {certifications.map((cert) => (
              <li
                key={cert}
                className="flex items-center gap-3 text-sm text-navy/80 sm:text-base"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                {cert}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
