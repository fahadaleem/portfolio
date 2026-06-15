import type { ReactNode } from "react";

type SectionHeadingProps = {
  title: string;
  meta?: string;
  id?: string;
  trailing?: ReactNode;
};

export default function SectionHeading({
  title,
  meta,
  id,
  trailing,
}: SectionHeadingProps) {
  return (
    <div className="mb-8">
      <div className="flex items-baseline justify-between gap-4">
        <h2
          id={id}
          className="text-xl font-bold tracking-tight text-ink sm:text-2xl"
        >
          {title}
        </h2>
        <div className="flex shrink-0 items-center gap-3">
          {meta ? (
            <span className="text-sm font-medium text-muted">{meta}</span>
          ) : null}
          {trailing}
        </div>
      </div>
      <div className="mt-4 border-t border-line" />
    </div>
  );
}
