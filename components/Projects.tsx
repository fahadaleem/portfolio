import SectionHeading from "@/components/SectionHeading";
import { projects } from "@/lib/content";

function ExternalLinkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-4 w-4 shrink-0"
      fill="none"
      viewBox="0 0 16 16"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M5 11L11 5M11 5H6M11 5v5"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.25"
      />
    </svg>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-t border-line px-6 py-16 sm:px-10 sm:py-20"
    >
      <SectionHeading title="Projects" id="projects-heading" />

      <ol className="divide-y divide-line">
        {projects.map((project, index) => (
          <li key={project.title}>
            <a
              href={project.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group grid grid-cols-[auto_1fr] gap-x-4 gap-y-3 py-8 transition-colors sm:grid-cols-[4rem_1fr] sm:gap-x-6"
            >
              <span className="pt-0.5 text-lg tabular-nums text-muted sm:text-xl">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0 space-y-3">
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-bold text-ink group-hover:underline">
                    {project.title}
                  </h3>
                  <ExternalLinkIcon />
                </div>

                <p className="text-base leading-relaxed text-body">{project.description}</p>

                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <span className="text-role">{project.role}</span>
                  <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                    {project.tags.map((tag) => (
                      <li key={tag} className="text-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
