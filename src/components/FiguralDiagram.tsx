import React, { useId } from 'react';
import type { FiguralCell, FiguralLayer, FiguralVisual } from '../types/skd';

function getFillValue(fill: FiguralLayer['fill'], patternId: string): string {
  switch (fill) {
    case 'solid':
      return '#0F172A';
    case 'blue':
      return '#1D4ED8';
    case 'striped':
      return `url(#${patternId})`;
    case 'none':
    default:
      return '#FFFFFF';
  }
}

function renderPolygonPoints(sides: number, radius: number, cx = 50, cy = 50, offsetDeg = -90): string {
  const pts: string[] = [];
  for (let i = 0; i < sides; i++) {
    const angle = ((offsetDeg + (360 / sides) * i) * Math.PI) / 180;
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return pts.join(' ');
}

function renderStarPoints(cx = 50, cy = 50, outerR = 34, innerR = 15): string {
  const pts: string[] = [];
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const angle = ((-90 + i * 36) * Math.PI) / 180;
    pts.push(`${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`);
  }
  return pts.join(' ');
}

const FiguralCellSvg: React.FC<{ cell: FiguralCell; size?: number }> = ({ cell, size = 76 }) => {
  const rawId = useId();
  const patternId = `stripe-${rawId.replace(/:/g, '')}`;
  const hasPerimeterDots = cell.layers.some(
    (l) => (l.count ?? 0) > 0 && l.dotPosition !== 'center'
  );

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className="block shrink-0"
      aria-label={cell.label ?? 'Diagram figural'}
    >
      <defs>
        <pattern
          id={patternId}
          width="8"
          height="8"
          patternTransform="rotate(45 0 0)"
          patternUnits="userSpaceOnUse"
        >
          <rect width="8" height="8" fill="#FFFFFF" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="#1D4ED8" strokeWidth="3.5" />
        </pattern>
      </defs>

      {cell.layers.map((layer, idx) => {
        const defaultScale = hasPerimeterDots ? 0.72 : 0.8;
        const scale = layer.scale ?? defaultScale;
        const baseRadius = hasPerimeterDots ? 31 : 35;
        const r = baseRadius * scale;
        const fill = getFillValue(layer.fill, patternId);
        const stroke = '#0F172A';
        const strokeWidth = 3;
        const rot = layer.rotation ?? 0;
        const cx = 50;
        const cy = 50;

        let shapeNode: React.ReactNode = null;

        switch (layer.shape) {
          case 'circle':
            shapeNode = (
              <circle cx={cx} cy={cy} r={r} fill={fill} stroke={stroke} strokeWidth={strokeWidth} />
            );
            break;
          case 'square':
            shapeNode = (
              <rect
                x={cx - r * 0.86}
                y={cy - r * 0.86}
                width={r * 1.72}
                height={r * 1.72}
                rx="2"
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
              />
            );
            break;
          case 'triangle':
            shapeNode = (
              <polygon
                points={renderPolygonPoints(3, r * 1.08, cx, cy, -90)}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
            );
            break;
          case 'diamond':
            shapeNode = (
              <polygon
                points={renderPolygonPoints(4, r * 1.04, cx, cy, -90)}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
            );
            break;
          case 'pentagon':
            shapeNode = (
              <polygon
                points={renderPolygonPoints(5, r, cx, cy, -90)}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
            );
            break;
          case 'hexagon':
            shapeNode = (
              <polygon
                points={renderPolygonPoints(6, r, cx, cy, -90)}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
            );
            break;
          case 'star':
            shapeNode = (
              <polygon
                points={renderStarPoints(cx, cy, r, r * 0.45)}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
            );
            break;
          case 'arrow': {
            const pts = [
              `${cx},${(cy - r * 0.98).toFixed(1)}`,
              `${(cx + r * 0.68).toFixed(1)},${(cy - r * 0.14).toFixed(1)}`,
              `${(cx + r * 0.28).toFixed(1)},${(cy - r * 0.14).toFixed(1)}`,
              `${(cx + r * 0.28).toFixed(1)},${(cy + r * 0.92).toFixed(1)}`,
              `${(cx - r * 0.28).toFixed(1)},${(cy + r * 0.92).toFixed(1)}`,
              `${(cx - r * 0.28).toFixed(1)},${(cy - r * 0.14).toFixed(1)}`,
              `${(cx - r * 0.68).toFixed(1)},${(cy - r * 0.14).toFixed(1)}`,
            ].join(' ');
            shapeNode = (
              <polygon
                points={pts}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
            );
            break;
          }
          case 'cross': {
            const arm = r * 0.92;
            const halfW = r * 0.3;
            const d = [
              `M ${(cx - halfW).toFixed(1)} ${(cy - arm).toFixed(1)}`,
              `H ${(cx + halfW).toFixed(1)}`,
              `V ${(cy - halfW).toFixed(1)}`,
              `H ${(cx + arm).toFixed(1)}`,
              `V ${(cy + halfW).toFixed(1)}`,
              `H ${(cx + halfW).toFixed(1)}`,
              `V ${(cy + arm).toFixed(1)}`,
              `H ${(cx - halfW).toFixed(1)}`,
              `V ${(cy + halfW).toFixed(1)}`,
              `H ${(cx - arm).toFixed(1)}`,
              `V ${(cy - halfW).toFixed(1)}`,
              `H ${(cx - halfW).toFixed(1)}`,
              'Z',
            ].join(' ');
            shapeNode = (
              <path
                d={d}
                fill={fill}
                stroke={stroke}
                strokeWidth={strokeWidth}
                strokeLinejoin="round"
              />
            );
            break;
          }
          case 'empty':
          default:
            shapeNode = null;
        }

        const count = layer.count ?? 0;
        const dotPos = layer.dotPosition ?? 'bottom';
        const spacing = count >= 4 ? 12.5 : 14;
        const offsetStart = 50 - ((count - 1) * spacing) / 2;

        const dots =
          count > 0
            ? Array.from({ length: count }).map((_, dIdx) => {
                const posAlong = offsetStart + dIdx * spacing;
                let dotCx = posAlong;
                let dotCy = 89;

                if (dotPos === 'top') {
                  dotCx = posAlong;
                  dotCy = 11;
                } else if (dotPos === 'left') {
                  dotCx = 11;
                  dotCy = posAlong;
                } else if (dotPos === 'right') {
                  dotCx = 89;
                  dotCy = posAlong;
                } else if (dotPos === 'center') {
                  dotCx = posAlong;
                  dotCy = 50;
                }

                return (
                  <circle
                    key={`dot-${idx}-${dIdx}`}
                    cx={dotCx}
                    cy={dotCy}
                    r="4.2"
                    fill="#1D4ED8"
                    stroke="#FFFFFF"
                    strokeWidth="0.9"
                  />
                );
              })
            : null;

        return (
          <g key={idx}>
            <g transform={rot !== 0 ? `rotate(${rot} ${cx} ${cy})` : undefined}>{shapeNode}</g>
            {dots}
          </g>
        );
      })}
    </svg>
  );
};

export const FiguralOptionPreview: React.FC<{ cell: FiguralCell }> = ({ cell }) => (
  <div
    aria-hidden="true"
    className="h-14 w-14 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
  >
    <FiguralCellSvg cell={cell} size={50} />
  </div>
);

export const FiguralDiagram: React.FC<{ visual: FiguralVisual }> = ({ visual }) => {
  if (visual.kind === 'matrix3x3') {
    const slots: Array<FiguralCell | null> = [
      ...visual.promptCells.slice(0, 8),
      null,
    ];
    return (
      <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/40 p-4">
        <div className="grid grid-cols-3 gap-2 max-w-[260px] mx-auto">
          {slots.map((cell, idx) => (
            <div
              key={idx}
              className={`aspect-square rounded-lg border flex items-center justify-center ${
                cell
                  ? 'bg-white border-slate-200'
                  : 'bg-blue-50 border-blue-400 border-dashed text-blue-700 font-bold text-xl'
              }`}
            >
              {cell ? <FiguralCellSvg cell={cell} size={68} /> : '?'}
            </div>
          ))}
        </div>
        {visual.caption && (
          <p className="mt-3 text-center text-xs text-slate-600">{visual.caption}</p>
        )}
      </div>
    );
  }

  if (visual.kind === 'analogy') {
    const [a, b, c] = visual.promptCells;
    return (
      <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/40 p-4">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {a && (
            <div className="h-20 w-20 rounded-lg border border-slate-200 bg-white flex items-center justify-center">
              <FiguralCellSvg cell={a} size={68} />
            </div>
          )}
          <span className="text-lg font-bold text-blue-700" aria-hidden="true">
            →
          </span>
          {b && (
            <div className="h-20 w-20 rounded-lg border border-slate-200 bg-white flex items-center justify-center">
              <FiguralCellSvg cell={b} size={68} />
            </div>
          )}
          <span className="text-lg font-bold text-slate-400 px-1" aria-hidden="true">
            ::
          </span>
          {c && (
            <div className="h-20 w-20 rounded-lg border border-slate-200 bg-white flex items-center justify-center">
              <FiguralCellSvg cell={c} size={68} />
            </div>
          )}
          <span className="text-lg font-bold text-blue-700" aria-hidden="true">
            →
          </span>
          <div className="h-20 w-20 rounded-lg border border-dashed border-blue-400 bg-blue-50 flex items-center justify-center text-xl font-bold text-blue-700">
            ?
          </div>
        </div>
        {visual.caption && (
          <p className="mt-3 text-center text-xs text-slate-600">{visual.caption}</p>
        )}
      </div>
    );
  }

  // serial
  return (
    <div className="mt-4 rounded-xl border border-blue-100 bg-blue-50/40 p-4">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        {visual.promptCells.map((cell, idx) => (
          <React.Fragment key={idx}>
            <div className="h-20 w-20 rounded-lg border border-slate-200 bg-white flex items-center justify-center">
              <FiguralCellSvg cell={cell} size={68} />
            </div>
            <span className="text-base font-bold text-blue-600" aria-hidden="true">
              →
            </span>
          </React.Fragment>
        ))}
        <div className="h-20 w-20 rounded-lg border border-dashed border-blue-400 bg-blue-50 flex items-center justify-center text-xl font-bold text-blue-700">
          ?
        </div>
      </div>
      {visual.caption && (
        <p className="mt-3 text-center text-xs text-slate-600">{visual.caption}</p>
      )}
    </div>
  );
};
