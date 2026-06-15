import SectionHeading from "@/components/SectionHeading";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="border-t border-line px-6 py-16 sm:px-10 sm:py-20"
    >
      <SectionHeading title="Testimonials" id="testimonials-heading" />

      <div className="grid gap-4 sm:grid-cols-2">
        {testimonials.map((item) => (
          <figure
            key={item.author}
            className="flex flex-col justify-between rounded-xl border border-line p-6"
          >
            <blockquote className="text-base leading-relaxed text-body italic">
              &ldquo;{item.quote}&rdquo;
            </blockquote>

            <figcaption className="mt-8 flex items-center gap-3">
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-100 text-xs font-semibold text-sky-700"
              >
                {item.initials}
              </span>
              <div>
                <p className="text-sm font-bold text-ink">{item.author}</p>
                <p className="text-sm text-muted">{item.role}</p>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
