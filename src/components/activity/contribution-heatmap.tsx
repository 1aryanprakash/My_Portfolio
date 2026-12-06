"use client";

import {
  memo,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import type {
  ActivityDay,
  buildActivityCalendar,
} from "@/lib/activity-calendar";

type Calendar = ReturnType<typeof buildActivityCalendar>;
type Unit = "contribution" | "submission";
type Tooltip = { index: number; center: number; top: number };

const shortDate = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});
const exactDate = new Intl.DateTimeFormat("en", {
  dateStyle: "full",
  timeZone: "UTC",
});
const monthName = new Intl.DateTimeFormat("en", {
  month: "short",
  timeZone: "UTC",
});
const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const levels = [0, 1, 2, 3, 4] as const;

function describeCount(day: ActivityDay, unit: Unit) {
  if (!day.available) return "Data unavailable";
  const count = day.count;
  return `${count} ${unit}${count === 1 ? "" : "s"} · ${count ? "Active" : "No activity"}`;
}

function calendarMonths({ days, offset }: Calendar) {
  const labels = new Map<number, string>();
  days.forEach(({ date }, index) => {
    if (index === 0 || date.endsWith("-01")) {
      labels.set(
        Math.floor((offset + index) / 7),
        monthName.format(new Date(date)),
      );
    }
  });
  const months = Array.from(labels);
  return months.filter(
    ([column], index) => index !== 0 || !months[1] || months[1][0] - column > 1,
  );
}

const CalendarCells = memo(function CalendarCells({
  days,
  offset,
  tabIndex,
  platform,
  unit,
}: {
  days: ActivityDay[];
  offset: number;
  tabIndex: number;
  platform: string;
  unit: Unit;
}) {
  return days.map((day, index) => {
    const slot = offset + index;
    return (
      <button
        key={day.date}
        type="button"
        className="activity-day"
        data-index={index}
        data-date={day.date}
        data-level={day.available ? day.intensity : "unavailable"}
        tabIndex={index === tabIndex ? 0 : -1}
        aria-label={`${platform}, ${exactDate.format(new Date(day.date))}. ${describeCount(day, unit)}.`}
        style={{
          gridColumn: Math.floor(slot / 7) + 2,
          gridRow: (slot % 7) + 2,
        }}
      />
    );
  });
});

function targetCell(target: EventTarget | null) {
  return target instanceof HTMLElement
    ? target.closest<HTMLButtonElement>("button[data-index]")
    : null;
}

export function ContributionHeatmap({
  calendar,
  platform,
  unit,
}: {
  calendar: Calendar;
  platform: string;
  unit: Unit;
}) {
  const helpId = useId();
  const surface = useRef<HTMLDivElement>(null);
  const scrollArea = useRef<HTMLDivElement>(null);
  const [tabIndex, setTabIndex] = useState(calendar.days.length - 1);
  const [tooltip, setTooltip] = useState<Tooltip | null>(null);

  function show(cell: HTMLButtonElement) {
    const bounds = surface.current?.getBoundingClientRect();
    const viewport = scrollArea.current?.getBoundingClientRect();
    if (!bounds || !viewport) return;
    const position = cell.getBoundingClientRect();
    if (position.right <= viewport.left || position.left >= viewport.right) {
      setTooltip(null);
      return;
    }
    setTooltip({
      index: Number(cell.dataset.index),
      center: position.left + position.width / 2 - bounds.left,
      top: position.bottom - bounds.top + 8,
    });
  }

  function move(event: KeyboardEvent<HTMLDivElement>) {
    const cell = targetCell(event.target);
    if (!cell) return;
    const index = Number(cell.dataset.index);
    const weekday = (index + calendar.offset) % 7;
    let target = index;

    switch (event.key) {
      case "ArrowLeft":
        target -= 7;
        break;
      case "ArrowRight":
        target += 7;
        break;
      case "ArrowUp":
        target -= Number(weekday > 0);
        break;
      case "ArrowDown":
        target += Number(weekday < 6);
        break;
      case "Home":
        target = 0;
        break;
      case "End":
        target = calendar.days.length - 1;
        break;
      case "Escape":
        setTooltip(null);
        return;
      default:
        return;
    }

    event.preventDefault();
    if (target < 0 || target >= calendar.days.length || target === index)
      return;
    event.currentTarget
      .querySelector<HTMLButtonElement>(`button[data-index="${target}"]`)
      ?.focus();
  }

  const selected = tooltip ? calendar.days[tooltip.index] : null;
  return (
    <figure className="activity-figure">
      <figcaption className="activity-period">
        <span>Last 365 days</span>
        <span>
          {shortDate.format(new Date(calendar.start))} –{" "}
          {shortDate.format(new Date(calendar.end))} · UTC
        </span>
      </figcaption>
      <p id={helpId} className="sr-only">
        Use arrow keys to explore days, Home or End to jump, and Escape to
        dismiss the tooltip.
      </p>
      <div className="activity-heatmap" ref={surface}>
        <div
          className="activity-heatmap-scroll"
          data-lenis-prevent-horizontal
          ref={scrollArea}
          onScroll={() => {
            const focused = targetCell(document.activeElement);
            if (focused && scrollArea.current?.contains(focused)) show(focused);
            else setTooltip(null);
          }}
        >
          <div
            className="activity-heatmap-grid"
            role="group"
            aria-label={`${platform} activity calendar`}
            aria-describedby={helpId}
            style={{ "--activity-weeks": calendar.columns } as CSSProperties}
            onKeyDown={move}
            onPointerOver={(event) => {
              const cell = targetCell(event.target);
              if (cell && event.pointerType !== "touch") show(cell);
            }}
            onPointerLeave={(event) => {
              const cell = targetCell(document.activeElement);
              if (
                cell?.matches(":focus-visible") &&
                event.currentTarget.contains(cell)
              )
                show(cell);
              else setTooltip(null);
            }}
            onFocus={(event) => {
              const cell = targetCell(event.target);
              if (cell) {
                setTabIndex(Number(cell.dataset.index));
                show(cell);
              }
            }}
            onBlur={(event) => {
              if (!targetCell(event.relatedTarget)) setTooltip(null);
            }}
            onClick={(event) => {
              const cell = targetCell(event.target);
              if (cell) show(cell);
            }}
          >
            {calendarMonths(calendar).map(([column, label]) => (
              <span
                className="activity-month"
                key={column}
                aria-hidden="true"
                style={{ gridColumn: column + 2, gridRow: 1 }}
              >
                {label}
              </span>
            ))}
            {weekdays.map((day, index) => (
              <span
                className="activity-weekday"
                key={day}
                aria-hidden="true"
                style={{ gridColumn: 1, gridRow: index + 2 }}
              >
                {day}
              </span>
            ))}
            <CalendarCells
              days={calendar.days}
              offset={calendar.offset}
              tabIndex={tabIndex}
              platform={platform}
              unit={unit}
            />
          </div>
        </div>
        {tooltip && selected && (
          <div
            className="activity-tooltip"
            role="tooltip"
            style={
              {
                "--activity-tooltip-center": `${tooltip.center}px`,
                top: tooltip.top,
              } as CSSProperties
            }
          >
            <strong>
              {platform} · {exactDate.format(new Date(selected.date))}
            </strong>
            <span>{describeCount(selected, unit)}</span>
          </div>
        )}
      </div>
      <div className="activity-legend">
        <span>Less</span>
        <span className="activity-legend-scale" aria-hidden="true">
          {levels.map((level) => (
            <i key={level} data-level={level} />
          ))}
        </span>
        <span>More</span>
        <span className="activity-legend-unavailable">
          <i data-level="unavailable" aria-hidden="true" /> Unavailable
        </span>
      </div>
      {calendar.days.some((day) => !day.available) && (
        <p className="activity-note">
          Some days are unavailable. Period totals and streaks require a
          complete calendar.
        </p>
      )}
    </figure>
  );
}
