type ExperienceDates = {
  startDate: string;
  endDate?: string | null;
};

function parseYearMonth(date: string) {
  const [year, month] = date.split("-").map(Number);
  return { year, month };
}

function monthSpan(startDate: string, endDate: string) {
  const start = parseYearMonth(startDate);
  const end = parseYearMonth(endDate);
  return (end.year - start.year) * 12 + (end.month - start.month) + 1;
}

function formatDuration(totalMonths: number) {
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;

  if (years === 0) {
    return `${months} month${months === 1 ? "" : "s"}`;
  }

  if (months === 0) {
    return `${years} year${years === 1 ? "" : "s"}`;
  }

  return `${years} year${years === 1 ? "" : "s"} ${months} month${months === 1 ? "" : "s"}`;
}

function getTotalMonths(entries: ExperienceDates[]) {
  const today = new Date();
  const currentEnd = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}`;

  return entries.reduce((sum, entry) => {
    const end = entry.endDate ?? currentEnd;
    return sum + monthSpan(entry.startDate, end);
  }, 0);
}

export function getRoundedExperienceLabel(entries: ExperienceDates[]) {
  const totalMonths = getTotalMonths(entries);
  const years = Math.floor(totalMonths / 12);
  const hasExtraMonths = totalMonths % 12 > 0;

  if (years === 0) {
    return `${totalMonths} month${totalMonths === 1 ? "" : "s"} of experience`;
  }

  if (hasExtraMonths) {
    return `${years}+ years of experience`;
  }

  return `${years} year${years === 1 ? "" : "s"} of experience`;
}

export function getTotalExperienceLabel(entries: ExperienceDates[]) {
  return formatDuration(getTotalMonths(entries));
}
