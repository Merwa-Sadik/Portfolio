import { profile } from "@/data/resume";

export default function About() {
  return (
    <section id="about" className="border-t border-navy/10 py-16 sm:py-20">
      <div className="section-container">
        <h2 className="section-title">About</h2>
        <p className="section-subtitle">Professional summary</p>
        <p className="mt-8 max-w-3xl text-base leading-relaxed text-navy/80 sm:text-lg">
          {profile.summary}
        </p>
      </div>
    </section>
  );
}
