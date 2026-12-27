function anniversary(start: Date, months: number) {
  const date = new Date(start);
  const day = date.getUTCDate();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + months);
  const end = new Date(date);
  end.setUTCMonth(end.getUTCMonth() + 1, 0);
  date.setUTCDate(Math.min(day, end.getUTCDate()));
  return date;
}

export function relationshipDuration(value: string, now: Date) {
  if (!value) return null;
  const start = new Date(value);
  if (!Number.isFinite(start.getTime()) || start > now) return null;
  let fullMonths = 12 * (now.getUTCFullYear() - start.getUTCFullYear()) + now.getUTCMonth() - start.getUTCMonth();
  if (anniversary(start, fullMonths) > now) fullMonths--;
  const seconds = Math.floor((now.getTime() - anniversary(start, fullMonths).getTime()) / 1000);
  return {
    years: Math.floor(fullMonths / 12), months: fullMonths % 12,
    days: Math.floor(seconds / 86400), hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60, seconds: seconds % 60,
  };
}
