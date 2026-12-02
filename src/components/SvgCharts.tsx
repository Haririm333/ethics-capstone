import type { DataPoint, WasteScenarioCost } from '../data/types';

interface IndicatorSvgChartProps {
  title: string;
  unit: string;
  kind: 'series' | 'comparison';
  points: DataPoint[];
  nonAdditiveNote?: string;
}

export function IndicatorSvgChart({
  title,
  unit,
  kind,
  points,
  nonAdditiveNote,
}: IndicatorSvgChartProps) {
  const hasNegative = points.some((p) => p.value < 0);

  if (kind === 'comparison' || hasNegative) {
    const width = 460;
    const rowHeight = 38;
    const topPad = 14;
    const bottomPad = 24;
    const height = topPad + points.length * rowHeight + bottomPad;
    const labelColWidth = 148;
    const valueRightPad = 94;
    const plotWidth = width - labelColWidth - valueRightPad;

    const minVal = Math.min(0, ...points.map((p) => p.value));
    const maxVal = Math.max(0, ...points.map((p) => p.value));
    const span = maxVal - minVal || 1;
    const zeroX = labelColWidth + ((0 - minVal) / span) * plotWidth;

    return (
      <figure style={{ margin: 0 }}>
        <figcaption className="small muted mb-1">
          <strong>{title}</strong> ({unit})
        </figcaption>
        <svg
          viewBox={`0 0 ${width} ${height}`}
          width="100%"
          role="img"
          aria-label={title}
          style={{ display: 'block', overflow: 'visible' }}
        >
          {/* Vertical baseline at 0 */}
          <line
            x1={zeroX}
            y1={topPad - 4}
            x2={zeroX}
            y2={height - bottomPad}
            stroke="#9AA5B1"
            strokeWidth="1"
          />

          {points.map((pt, idx) => {
            const y = topPad + idx * rowHeight;
            const barY = y + 8;
            const barH = 18;
            const targetX = labelColWidth + ((pt.value - minVal) / span) * plotWidth;
            const barX = Math.min(zeroX, targetX);
            const barW = Math.max(2, Math.abs(targetX - zeroX));
            const isDerived = pt.basis === 'Derived';
            const fill = isDerived ? '#7B8794' : '#3F5B73';

            return (
              <g key={pt.label}>
                {/* Thin horizontal guide */}
                <line
                  x1={labelColWidth}
                  y1={y + rowHeight - 2}
                  x2={width - 8}
                  y2={y + rowHeight - 2}
                  stroke="#EAE6DD"
                  strokeWidth="1"
                />
                <text
                  x={labelColWidth - 8}
                  y={barY + 13}
                  textAnchor="end"
                  fontSize="11"
                  fill="#1F2933"
                >
                  {pt.label}
                </text>
                <rect
                  x={barX}
                  y={barY}
                  width={barW}
                  height={barH}
                  fill={pt.value < 0 ? '#FFFFFF' : fill}
                  stroke={fill}
                  strokeWidth={pt.value < 0 ? '1.5' : '0'}
                  strokeDasharray={isDerived ? '3 2' : undefined}
                />
                <text
                  x={Math.max(targetX, zeroX) + 6}
                  y={barY + 13}
                  textAnchor="start"
                  fontSize="11"
                  fontWeight="600"
                  fill="#1F2933"
                  style={{ fontVariantNumeric: 'tabular-nums' }}
                >
                  {pt.displayValue}
                </text>
              </g>
            );
          })}
        </svg>
        {nonAdditiveNote ? (
          <p className="small muted mt-1" style={{ marginBottom: 0 }}>
            {nonAdditiveNote}
          </p>
        ) : null}
      </figure>
    );
  }

  // Series chart (vertical bars + connecting trend line with direct labels)
  const width = 440;
  const height = 190;
  const padLeft = 40;
  const padRight = 24;
  const padTop = 26;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(...points.map((p) => p.value)) * 1.18 || 1;
  const ticks = [0, maxVal * 0.5, maxVal];

  const xPositions = points.map((_, i) =>
    points.length === 1
      ? padLeft + plotW / 2
      : padLeft + (i / (points.length - 1)) * (plotW - 56) + 28
  );

  return (
    <figure style={{ margin: 0 }}>
      <figcaption className="small muted mb-1">
        <strong>{title}</strong> ({unit})
      </figcaption>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label={title}
        style={{ display: 'block' }}
      >
        {ticks.map((t, i) => {
          const y = padTop + plotH - (t / maxVal) * plotH;
          return (
            <g key={i}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={i === 0 ? '#9AA5B1' : '#E5E1D8'}
                strokeWidth="1"
              />
              <text
                x={padLeft - 6}
                y={y + 3}
                textAnchor="end"
                fontSize="10"
                fill="#52606D"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {t === 0 ? '0' : t >= 10 ? Math.round(t) : t.toFixed(1)}
              </text>
            </g>
          );
        })}

        {points.map((pt, i) => {
          const cx = xPositions[i];
          const barW = 36;
          const barH = (pt.value / maxVal) * plotH;
          const barY = padTop + plotH - barH;
          const isDerived = pt.basis === 'Derived';

          return (
            <g key={pt.label}>
              <rect
                x={cx - barW / 2}
                y={barY}
                width={barW}
                height={barH}
                fill={isDerived ? '#EEF2F5' : '#3F5B73'}
                stroke="#3F5B73"
                strokeWidth={isDerived ? '1.5' : '0'}
                strokeDasharray={isDerived ? '4 2' : undefined}
              />
              <text
                x={cx}
                y={barY - 6}
                textAnchor="middle"
                fontSize="11"
                fontWeight="600"
                fill="#1F2933"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {pt.displayValue}
              </text>
              <text
                x={cx}
                y={height - 14}
                textAnchor="middle"
                fontSize="11"
                fill="#4A5562"
              >
                {pt.label}
              </text>
              <text
                x={cx}
                y={height - 2}
                textAnchor="middle"
                fontSize="9"
                fill="#5C6773"
              >
                {pt.basis}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}

interface WasteCostBarChartProps {
  scenarios: WasteScenarioCost[];
}

export function WasteCostBarChart({ scenarios }: WasteCostBarChartProps) {
  const width = 500;
  const rowHeight = 44;
  const topPad = 16;
  const bottomPad = 24;
  const height = topPad + scenarios.length * rowHeight + bottomPad;
  const labelWidth = 145;
  const rightLabelPad = 135;
  const plotWidth = width - labelWidth - rightLabelPad;

  const minVal = -150;
  const maxVal = 700;
  const span = maxVal - minVal;
  const zeroX = labelWidth + ((0 - minVal) / span) * plotWidth;
  const gridTicks = [-100, 0, 200, 400, 600];

  return (
    <figure style={{ margin: 0 }}>
      <figcaption className="small muted mb-1">
        Modelled 2050 annual global net cost of waste (US$ billion, 2020 prices; modelled scenarios, not forecasts)
      </figcaption>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label="2050 annual net cost of waste across three modelled scenarios"
        style={{ display: 'block', maxWidth: '580px' }}
      >
        {gridTicks.map((tick) => {
          const x = labelWidth + ((tick - minVal) / span) * plotWidth;
          return (
            <g key={tick}>
              <line
                x1={x}
                y1={topPad - 4}
                x2={x}
                y2={height - bottomPad}
                stroke={tick === 0 ? '#7B8794' : '#E5E1D8'}
                strokeWidth={tick === 0 ? '1.25' : '1'}
              />
              <text
                x={x}
                y={height - 6}
                textAnchor="middle"
                fontSize="10"
                fill="#52606D"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {tick === 0 ? '0' : tick > 0 ? `$${tick}B` : `-$${Math.abs(tick)}B`}
              </text>
            </g>
          );
        })}

        {scenarios.map((sc, idx) => {
          const y = topPad + idx * rowHeight;
          const barY = y + 10;
          const barH = 20;
          const endX = labelWidth + ((sc.value - minVal) / span) * plotWidth;
          const barX = Math.min(zeroX, endX);
          const barW = Math.abs(endX - zeroX);
          const isNegative = sc.value < 0;
          const fill = sc.isWarning ? '#A66A4F' : isNegative ? '#FFFFFF' : '#3F5B73';
          const stroke = sc.isWarning ? '#A66A4F' : '#3F5B73';

          return (
            <g key={sc.id}>
              <text
                x={labelWidth - 10}
                y={barY + 14}
                textAnchor="end"
                fontSize="12"
                fill="#1F2933"
              >
                {sc.shortLabel}
              </text>
              <rect
                x={barX}
                y={barY}
                width={barW}
                height={barH}
                fill={fill}
                stroke={stroke}
                strokeWidth={isNegative ? '1.5' : '0'}
              />
              <text
                x={(isNegative ? zeroX : endX) + 8}
                y={barY + 14}
                textAnchor="start"
                fontSize="12"
                fontWeight="600"
                fill="#1F2933"
                style={{ fontVariantNumeric: 'tabular-nums' }}
              >
                {sc.displayValue}
              </text>
            </g>
          );
        })}
      </svg>
    </figure>
  );
}
