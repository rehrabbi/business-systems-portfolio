import { type Department, headingOver } from './data'
import { thousands, whole } from './format'

const W = 368
const H = 214
const L = 4
const R = 300
const T = 26
const B = 186
/** Today sits halfway through June, the tenth month of the school year. */
const NOW = 9.5
const MONTHS = ['Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']
const TERMS: { from: number; to: number; name: string }[] = [
  { from: 0, to: 3.6, name: 'Term 1' },
  { from: 4.2, to: 7.0, name: 'Term 2' },
  { from: 7.4, to: 10.55, name: 'Term 3' },
]

/** Spent so far by month against the budget line, with a dashed forecast to 31 August. */
export function YearChart({ d }: { d: Department }) {
  const top = d.budget * 1.25
  const x = (m: number) => L + (m / 12) * (R - L)
  const y = (v: number) => B - (v / top) * (B - T)
  const points: [number, number][] = [
    [0, 0],
    ...d.monthly.map((v, k): [number, number] => [k === d.monthly.length - 1 ? NOW : k + 1, v]),
  ]
  const close = Math.abs(y(d.forecast) - y(d.budget)) < 18
  const forecastDy = close ? (headingOver(d) ? -8 : 18) : 5

  return (
    <svg
      className="pu-chart"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${d.name} spending by month: ${whole(d.spent)} so far, forecast ${whole(d.forecast)} against the ${whole(d.budget)} budget`}
    >
      {TERMS.map((t) => (
        <g key={t.name}>
          <rect
            x={x(t.from)}
            y={T}
            width={x(t.to) - x(t.from)}
            height={B - T}
            className="pu-term"
          />
          <text x={x(t.from) + 6} y={T + 18}>
            {t.name}
          </text>
        </g>
      ))}
      <line x1={L} x2={R} y1={B} y2={B} className="pu-base" />
      {MONTHS.map((m, k) => (
        <text key={m} x={x(k + 0.5)} y={B + 20} textAnchor="middle">
          {m.charAt(0)}
        </text>
      ))}
      <line className="lineb" x1={L} x2={R} y1={y(d.budget)} y2={y(d.budget)} />
      <text className="lbl-b" x={R + 8} y={y(d.budget) + 5}>
        {thousands(d.budget)}
      </text>
      <line x1={x(NOW)} x2={x(NOW)} y1={T - 6} y2={B} className="pu-today" />
      <text x={x(NOW)} y={T - 10} textAnchor="middle" className="lbl-t">
        Today
      </text>
      <polyline
        key={`act-${d.name}`}
        className="act"
        pathLength={1}
        points={points.map(([m, v]) => `${x(m)},${y(v)}`).join(' ')}
      />
      <polyline
        key={`fx-${d.name}`}
        className="fx"
        points={`${x(NOW)},${y(d.spent)} ${x(12)},${y(d.forecast)}`}
      />
      <circle key={`dot-${d.name}`} className="pu-dot" cx={x(12)} cy={y(d.forecast)} r={5} />
      <text className="lbl-f" x={R + 8} y={y(d.forecast) + forecastDy}>
        {thousands(d.forecast)}
      </text>
    </svg>
  )
}
