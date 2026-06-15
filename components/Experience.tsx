import SectionHeading from "@/components/SectionHeading";
import { experience } from "@/lib/content";
import { getTotalExperienceLabel } from "@/lib/experience-utils";

export default function Experience() {
  const totalExperience = getTotalExperienceLabel([...experience]);

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="border-t border-line px-6 py-16 sm:px-10 sm:py-20"
    >
      <SectionHeading
        title="Experience"
        id="experience-heading"
        meta={totalExperience}
      />

      <div className="divide-y divide-line">
        {experience.map((item) => (
          <article
            key={`${item.company}-${item.period}`}
            className="grid gap-3 py-8 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-8"
          >
            <p className="shrink-0 text-sm font-medium text-muted">{item.period}</p>

            <div className="min-w-0 space-y-2">
              <h3 className="text-lg font-bold text-ink">
                {item.role} · {item.company}
              </h3>
              <p className="text-base leading-relaxed text-body">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
