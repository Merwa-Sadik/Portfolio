import { skills } from "@/data/resume";

const skillGroups = [
  { label: "Frontend", items: skills.frontend },
  { label: "Tools & Version Control", items: skills.tools },
  { label: "Design", items: skills.design },
  { label: "Programming Languages", items: skills.languages },
  { label: "Methodologies & Other", items: skills.other },
  { label: "Languages", items: skills.spoken },
];

export default function Skills() {
  return (
    <section id="skills" className="border-t border-navy/10 py-16 sm:py-20">
      <div className="section-container">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">Technical expertise and tools</p>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div key={group.label}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-navy">
                {group.label}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-navy px-3 py-1.5 text-xs font-medium text-surface sm:text-sm"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
