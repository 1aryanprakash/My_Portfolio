import type { Architecture as ArchitectureData } from "@/types/portfolio";

function Node({
  x,
  y,
  width,
  label,
}: {
  x: number;
  y: number;
  width: number;
  label: string;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={46}
        rx={9}
        className="diagram-box"
      />
      <text
        x={x + width / 2}
        y={y + 24}
        textAnchor="middle"
        dominantBaseline="middle"
        className="diagram-label"
      >
        {label}
      </text>
    </g>
  );
}

export function Architecture({ design }: { design: ArchitectureData }) {
  const storeHeight = design.stores.length * 60;
  const center = Math.max(34, storeHeight / 2);
  const startY = center - 23;
  return (
    <figure>
      <svg
        className="diagram diagram-wide"
        viewBox={`0 0 810 ${center * 2}`}
        aria-hidden="true"
      >
        <Node x={2} y={startY} width={220} label={design.entry} />
        <Node x={292} y={startY} width={226} label={design.service} />
        <path className="diagram-line" d={`M222 ${center}h70m-7 -5 6 5-6 5`} />
        {design.stores.map((store, index) => {
          const y = (center * 2 - storeHeight) / 2 + index * 60 + 7;
          const mid = y + 23;
          return (
            <g key={store}>
              <path
                className="diagram-line"
                d={`M518 ${center}h32V${mid}h35m-7 -5 6 5-6 5`}
              />
              <Node x={586} y={y} width={222} label={store} />
            </g>
          );
        })}
      </svg>
      <svg
        className="diagram diagram-narrow"
        viewBox={`0 0 280 ${145 + storeHeight}`}
        aria-hidden="true"
      >
        <Node x={16} y={2} width={248} label={design.entry} />
        <Node x={16} y={76} width={248} label={design.service} />
        <path
          className="diagram-line"
          d="M140 48v28m-5-7 5 6 5-6M140 122v15H5"
        />
        {design.stores.map((store, index) => {
          const y = 153 + index * 60;
          return (
            <g key={store}>
              <path
                className="diagram-line"
                d={`M5 137v${y + 23 - 137}h22m-7 -5 6 5-6 5`}
              />
              <Node x={28} y={y} width={236} label={store} />
            </g>
          );
        })}
      </svg>
      <figcaption className="timestamp">
        {design.entry} communicates with {design.service}, which uses{" "}
        {design.stores.join(" and ")}.
      </figcaption>
    </figure>
  );
}
