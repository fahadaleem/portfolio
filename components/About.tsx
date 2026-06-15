import SectionHeading from "@/components/SectionHeading";
import { about } from "@/lib/content";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-line px-6 py-16 sm:px-10 sm:py-20"
    >
      <SectionHeading title="About" id="about-heading" />

      <div className="space-y-6">
        {about.paragraphs.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-body">
            {paragraph}
          </p>
        ))}

        <div>
          <h3 className="mb-3 text-base font-bold text-ink">Stack & focus</h3>
          <ul className="flex flex-wrap gap-2">
            {about.skills.map((skill) => (
              <li key={skill} className="text-tag">
                {skill}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
