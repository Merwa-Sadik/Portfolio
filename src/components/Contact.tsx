import { profile } from "@/data/resume";

const contactItems = [
  {
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
  },
  {
    label: "Phone",
    value: profile.phone,
    href: `tel:${profile.phone.replace(/\s/g, "")}`,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/merwa-sadik",
    href: profile.linkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/MerwaSadik",
    href: profile.github,
    external: true,
  },
  {
    label: "Location",
    value: profile.location,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="border-t border-navy/10 py-16 sm:py-20">
      <div className="section-container">
        <h2 className="section-title">Contact</h2>
        <p className="section-subtitle">
          Open to frontend and UI/UX opportunities
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {contactItems.map((item) => (
            <div
              key={item.label}
              className="rounded-lg border border-navy/10 p-5"
            >
              <p className="text-xs font-medium uppercase tracking-wide text-muted">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="mt-2 block text-sm font-medium text-navy transition-colors hover:text-accent sm:text-base"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-2 text-sm font-medium text-navy sm:text-base">
                  {item.value}
                </p>
              )}
            </div>
          ))}
        </div>

        <a
          href={`mailto:${profile.email}`}
          className="mt-8 inline-flex items-center justify-center rounded-md bg-accent px-8 py-3 text-sm font-medium text-surface transition-opacity hover:opacity-90"
        >
          Send an email
        </a>
      </div>
    </section>
  );
}
