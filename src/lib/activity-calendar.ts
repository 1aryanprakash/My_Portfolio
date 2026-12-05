const dayMilliseconds = 86_400_000;

export type ActivityLevel = 0 | 1 | 2 | 3 | 4;

export type RecordedDay = {
  date: string;
  count: number;
  intensity?: ActivityLevel;
};

export type ActivityDay =
  | { date: string; available: true; count: number; intensity: ActivityLevel }
  | { date: string; available: false; count: null; intensity: null };

export type ActivitySnapshot<T> = { data: T; fetchedAt: string };

export function utcDate(date: Date) {
  return date.toISOString().slice(0, 10);
}

export function activityPeriod(now: Date) {
  const end = utcDate(now);
  const start = utcDate(new Date(Date.parse(end) - 364 * dayMilliseconds));
  return { start, end };
}

export function activityLevel(count: number): ActivityLevel {
  if (count === 0) return 0;
  if (count < 4) return 1;
  if (count < 8) return 2;
  if (count < 15) return 3;
  return 4;
}

export function rollingDates(start: string) {
  const first = Date.parse(start);
  return Array.from({ length: 365 }, (_, index) =>
    utcDate(new Date(first + index * dayMilliseconds)),
  );
}

export function buildActivityCalendar(recorded: RecordedDay[], now: Date) {
  const { start, end } = activityPeriod(now);
  const offset = new Date(start).getUTCDay();
  const byDate = new Map(recorded.map((day) => [day.date, day]));
  const days: ActivityDay[] = rollingDates(start).map((date) => {
    const day = byDate.get(date);
    return day
      ? {
          date,
          available: true,
          count: day.count,
          intensity: day.intensity ?? activityLevel(day.count),
        }
      : { date, available: false, count: null, intensity: null };
  });

  return {
    start,
    end,
    offset,
    columns: Math.ceil((offset + days.length) / 7),
    days,
  };
}

export function activityStatistics(days: ActivityDay[]) {
  if (!days.length || days.some((day) => !day.available)) return null;

  let total = 0;
  let activeDays = 0;
  let run = 0;
  let longestStreak = 0;
  for (const day of days) {
    if (!day.count) {
      run = 0;
      continue;
    }
    total += day.count;
    activeDays++;
    run++;
    longestStreak = Math.max(longestStreak, run);
  }

  let currentStreak = 0;
  const endpoint = days.at(-1)?.count ? days.length - 1 : days.length - 2;
  for (let index = endpoint; index >= 0 && days[index].count; index--) {
    currentStreak++;
  }
  return { total, activeDays, currentStreak, longestStreak };
}
