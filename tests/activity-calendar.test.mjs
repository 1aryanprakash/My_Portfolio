import assert from "node:assert/strict";
import test from "node:test";
import {
  activityLevel,
  activityPeriod,
  activityStatistics,
  buildActivityCalendar,
  rollingDates,
} from "../src/lib/activity-calendar.ts";

test("the rolling window includes leap day and uses UTC across New Year", () => {
  const beforeLocalMidnight = new Date("2026-01-01T00:10:00+05:30");
  assert.deepEqual(activityPeriod(beforeLocalMidnight), {
    start: "2025-01-01",
    end: "2025-12-31",
  });
  const then = new Date("2024-03-01T05:00:00Z");
  const calendar = buildActivityCalendar([], then);
  assert.equal(calendar.start, "2023-03-03");
  assert.equal(calendar.end, "2024-03-01");
  assert.equal(calendar.days.length, 365);
  assert(calendar.days.some(({ date }) => date === "2024-02-29"));
  assert.equal(calendar.offset, 5);
  assert.equal(calendar.columns, 53);
});

test("zero activity, missing dates, and provider intensity stay distinct", () => {
  const now = new Date("2026-01-02T12:00:00Z");
  const calendar = buildActivityCalendar(
    [
      { date: "2025-12-31", count: 0 },
      { date: "2026-01-01", count: 1, intensity: 4 },
      { date: "2026-01-03", count: 10 },
    ],
    now,
  );
  assert.deepEqual(calendar.days.slice(-3), [
    { date: "2025-12-31", available: true, count: 0, intensity: 0 },
    { date: "2026-01-01", available: true, count: 1, intensity: 4 },
    { date: "2026-01-02", available: false, count: null, intensity: null },
  ]);
  assert.equal(activityStatistics(calendar.days), null);
  assert.deepEqual(
    [0, 1, 3, 4, 7, 8, 14, 15].map(activityLevel),
    [0, 1, 1, 2, 2, 3, 3, 4],
  );
});

test("totals and streaks count only active days and preserve a run ending yesterday", () => {
  const now = new Date("2026-01-05T22:00:00Z");
  const { start } = activityPeriod(now);
  const counts = new Map([
    ["2025-12-01", 1],
    ["2025-12-02", 2],
    ["2025-12-03", 3],
    ["2026-01-03", 4],
    ["2026-01-04", 5],
  ]);
  const days = rollingDates(start).map((date) => ({
    date,
    count: counts.get(date) ?? 0,
  }));
  const stats = (data) =>
    activityStatistics(buildActivityCalendar(data, now).days);
  assert.deepEqual(stats(days), {
    total: 15,
    activeDays: 5,
    longestStreak: 3,
    currentStreak: 2,
  });
  assert.deepEqual(
    stats(
      days.map((day) =>
        day.date === "2026-01-05" ? { ...day, count: 1 } : day,
      ),
    ),
    { total: 16, activeDays: 6, longestStreak: 3, currentStreak: 3 },
  );
  assert.equal(
    stats(
      days.map((day) =>
        day.date === "2026-01-04" ? { ...day, count: 0 } : day,
      ),
    ).currentStreak,
    0,
  );
  assert.equal(stats(days.filter((day) => day.date !== "2025-12-02")), null);
  assert.equal(stats(days.filter((day) => day.date !== "2026-01-05")), null);
});
