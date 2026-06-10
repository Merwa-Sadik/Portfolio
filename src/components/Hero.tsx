import { profile } from "@/data/resume";

export default function Hero() {
  return (
    <section className="section-container py-16 sm:py-24">
      <p className="mb-4 text-sm font-medium uppercase tracking-widest text-accent">
        Portfolio
      </p>
      <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight text-navy sm:text-5xl lg:text-6xl">
        {profile.name}
      </h1>
      <p className="mt-4 max-w-xl text-lg text-muted sm:text-xl">
        {profile.title}
      </p>
      <p className="mt-2 text-sm text-muted">{profile.location}</p>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <a
          href="#contact"
          className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-sm font-medium text-surface transition-opacity hover:opacity-90"
        >
          Get in touch
        </a>
        <a
          href="#projects"
          className="inline-flex items-center justify-center rounded-md border border-navy/20 px-6 py-3 text-sm font-medium text-navy transition-colors hover:border-accent hover:text-accent"
        >
          View projects
        </a>
      </div>

      <div className="mt-10 flex flex-wrap gap-4 text-sm">
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted underline-offset-4 hover:text-accent hover:underline"
        >
          GitHub
        </a>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted underline-offset-4 hover:text-accent hover:underline"
        >
          LinkedIn
        </a>
        <a
          href={`mailto:${profile.email}`}
          className="text-muted underline-offset-4 hover:text-accent hover:underline"
        >
          Email
        </a>
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted underline-offset-4 hover:text-accent hover:underline"
        >
          Resume
        </a>
      </div>
    </section>
  );
}
