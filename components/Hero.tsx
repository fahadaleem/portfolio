import { experience, site } from "@/lib/content";
import { getRoundedExperienceLabel } from "@/lib/experience-utils";

export default function Hero() {
  const totalExperience = getRoundedExperienceLabel([...experience]);
  const eyebrow = [site.tagline, totalExperience, ...site.scanLine].join(" · ");

  return (
    <section
      aria-labelledby="hero-heading"
      className="px-6 py-16 sm:px-10 sm:py-20 lg:py-24"
    >
      <div className="flex flex-col gap-6 sm:gap-8">
        <p className="max-w-2xl text-sm font-medium leading-relaxed text-muted sm:text-base">
          <span
            aria-hidden="true"
            className="mr-2 inline-block h-2.5 w-2.5 translate-y-[-1px] rounded-full bg-accent"
          />
          {eyebrow}
        </p>

        <h1
          id="hero-heading"
          className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem] lg:leading-[1.15]"
        >
          {site.title}
        </h1>

        <p className="max-w-xl text-lg leading-relaxed text-body sm:text-xl">
          {site.summary}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#experience"
            className="inline-flex items-center rounded-lg bg-ink px-5 py-2.5 text-sm font-medium text-card transition-opacity hover:opacity-90"
          >
            View experience
          </a>
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center rounded-lg border border-line px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-zinc-50"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
