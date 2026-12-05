type DifficultyCounts = { easy: number; medium: number; hard: number };

const number = new Intl.NumberFormat("en");

export function DifficultyBreakdown({ counts }: { counts: DifficultyCounts }) {
  const parts = [
    { label: "Easy", value: counts.easy, color: "easy" },
    { label: "Medium", value: counts.medium, color: "medium" },
    { label: "Hard", value: counts.hard, color: "hard" },
  ];
  const total = counts.easy + counts.medium + counts.hard;
  return (
    <div className="activity-difficulty">
      {total > 0 && (
        <div className="difficulty" aria-hidden="true">
          {parts
            .filter(({ value }) => value > 0)
            .map(({ color, value }) => (
              <span key={color} className={color} style={{ flex: value }} />
            ))}
        </div>
      )}
      <ul
        className="difficulty-labels"
        aria-label="Unique problems solved by difficulty"
      >
        {parts.map(({ label, value, color }) => (
          <li key={label}>
            <i className={color} aria-hidden="true" />
            {label} <strong>{number.format(value)}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
