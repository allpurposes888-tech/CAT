import React from 'react';
import type { ExamHistoryEntry } from '../types/skd';

interface ScoreTrendChartProps {
  history: ExamHistoryEntry[];
}

export const ScoreTrendChart: React.FC<ScoreTrendChartProps> = ({ history }) => {
  const catSessions = [...history]
    .filter((entry) => entry.mode === 'CAT_FULL')
    .sort((a, b) => a.completedAt - b.completedAt)
    .slice(-8);

  const sessions =
    catSessions.length > 0
      ? catSessions
      : [...history].sort((a, b) => a.completedAt - b.completedAt).slice(-8);

  if (sessions.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center">
        <p className="text-sm font-medium text-slate-700">Belum ada data grafik perkembangan skor</p>
        <p className="text-xs text-slate-500 mt-1">
          Selesaikan minimal satu simulasi CAT atau sesi drilling untuk melihat tren nilaimu.
        </p>
      </div>
    );
  }

  const width = 620;
  const height = 210;
  const padLeft = 40;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 34;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxY = catSessions.length > 0 ? 550 : Math.max(100, ...sessions.map((s) => s.result.totalMaxScore));
  const passingY = catSessions.length > 0 ? 311 : null;

  const points = sessions.map((s, idx) => {
    const x =
      sessions.length === 1
        ? padLeft + plotW / 2
        : padLeft + (idx / (sessions.length - 1)) * plotW;
    const scoreRatio = Math.min(1, s.result.totalScore / maxY);
    const y = padTop + plotH * (1 - scoreRatio);
    return { x, y, entry: s };
  });

  const polylinePoints = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPoints = `${points[0].x.toFixed(1)},${(padTop + plotH).toFixed(1)} ${polylinePoints} ${points[
    points.length - 1
  ].x.toFixed(1)},${(padTop + plotH).toFixed(1)}`;

  const passingLineY =
    passingY !== null ? padTop + plotH * (1 - passingY / maxY) : null;

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full min-w-[320px] h-auto"
        role="img"
        aria-label="Grafik perkembangan skor SKD"
      >
        {/* Horizontal grid lines */}
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padTop + plotH * (1 - t);
          const labelVal = Math.round(maxY * t);
          return (
            <g key={t}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[10px]"
                style={{ fontFamily: 'var(--font-mono)' }}
              >
                {labelVal}
              </text>
            </g>
          );
        })}

        {/* Passing grade threshold line */}
        {passingLineY !== null && (
          <g>
            <line
              x1={padLeft}
              y1={passingLineY}
              x2={width - padRight}
              y2={passingLineY}
              stroke="#059669"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <text
              x={width - padRight}
              y={passingLineY - 5}
              textAnchor="end"
              className="fill-emerald-700 text-[10px] font-semibold"
            >
              Ambang Batas 311
            </text>
          </g>
        )}

        {/* Area & Line */}
        {points.length > 1 && (
          <>
            <polygon points={areaPoints} fill="#DBEAFE" fillOpacity="0.55" />
            <polyline
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={polylinePoints}
            />
          </>
        )}

        {/* Data points */}
        {points.map((p, idx) => (
          <g key={p.entry.id}>
            <circle
              cx={p.x}
              cy={p.y}
              r="5"
              fill={p.entry.result.passedOverall ? '#1D4ED8' : '#FFFFFF'}
              stroke="#1D4ED8"
              strokeWidth="2.5"
            />
            <text
              x={p.x}
              y={p.y - 10}
              textAnchor="middle"
              className="fill-slate-800 text-[11px] font-bold"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {p.entry.result.totalScore}
            </text>
            <text
              x={p.x}
              y={height - 10}
              textAnchor="middle"
              className="fill-slate-500 text-[10px]"
            >
              #{idx + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};
