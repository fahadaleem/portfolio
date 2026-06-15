import SectionHeading from "@/components/SectionHeading";
import { education } from "@/lib/content";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="border-t border-line px-6 py-16 sm:px-10 sm:py-20"
    >
      <SectionHeading title="Education" id="education-heading" />

      <div className="divide-y divide-line">
        {education.map((item) => (
          <article
            key={`${item.degree}-${item.period}`}
            className="grid gap-3 py-8 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:gap-8"
          >
            <p className="shrink-0 text-sm font-medium text-muted">{item.period}</p>

            <div className="min-w-0 space-y-2">
              <h3 className="text-lg font-bold text-ink">
                {item.degree} · {item.institution}
              </h3>
              <p className="text-base font-bold text-ink">{item.highlight}</p>
              <p className="text-body">{item.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
