import React from 'react';
import { DiagramSpec } from '../types/exam';

interface TrigonometryDiagramProps {
  spec: DiagramSpec;
}

export const TrigonometryDiagram: React.FC<TrigonometryDiagramProps> = ({ spec }) => {
  if (spec.kind === 'right-triangle') {
    const [topV, rightAngleV, rightV] = spec.vertexLabels;
    return (
      <figure
        className="my-4 rounded-xl border border-[#d6ddd3] bg-[#fafbf8] px-4 py-4 flex flex-col items-center"
        aria-label={`Diagram segitiga siku-siku ${topV}${rightAngleV}${rightV}`}
      >
        <svg
          viewBox="0 0 360 210"
          className="w-full max-w-[340px] h-auto"
          role="img"
          aria-hidden="true"
        >
          {/* Triangle fill */}
          <polygon
            points="78,36 78,164 282,164"
            fill="#eef3e6"
            stroke="#243c32"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          {/* Right angle square at bottom-left */}
          <polyline
            points="78,144 98,144 98,164"
            fill="none"
            stroke="#243c32"
            strokeWidth="2"
          />
          {/* Angle arc at bottom-right if present */}
          {spec.angleLabel && (
            <>
              <path
                d="M 244,164 A 38,38 0 0 1 250,144"
                fill="none"
                stroke="#b45309"
                strokeWidth="2.2"
              />
              <text
                x="228"
                y="153"
                fill="#92400e"
                fontSize="15"
                fontWeight="700"
                fontStyle="italic"
                fontFamily="Georgia, serif"
              >
                {spec.angleLabel}
              </text>
            </>
          )}
          {/* Vertices */}
          <text x="64" y="30" fill="#17211c" fontSize="14" fontWeight="700">
            {topV}
          </text>
          <text x="58" y="176" fill="#17211c" fontSize="14" fontWeight="700">
            {rightAngleV}
          </text>
          <text x="290" y="176" fill="#17211c" fontSize="14" fontWeight="700">
            {rightV}
          </text>

          {/* Side labels */}
          <text
            x="66"
            y="105"
            textAnchor="end"
            fill="#1f3a2e"
            fontSize="13.5"
            fontWeight="600"
          >
            {spec.sideVertical}
          </text>
          <text
            x="180"
            y="188"
            textAnchor="middle"
            fill="#1f3a2e"
            fontSize="13.5"
            fontWeight="600"
          >
            {spec.sideHorizontal}
          </text>
          <text
            x="196"
            y="88"
            textAnchor="start"
            fill="#92400e"
            fontSize="13.5"
            fontWeight="700"
          >
            {spec.sideHypotenuse}
          </text>
        </svg>
      </figure>
    );
  }

  // Building / tower / flagpole elevation diagram
  const hasEyeHeight = Boolean(spec.eyeHeightLabel);
  const eyeY = hasEyeHeight ? 144 : 170;
  const targetX = spec.structureKind === 'flagpole' ? 316 : 298;
  const topY = 34;

  return (
    <figure
      className="my-3 rounded-xl border border-[#d6ddd3] bg-[#fafbf8] px-4 py-3 flex flex-col items-center"
      aria-label={`Diagram sudut elevasi pengamat ke puncak ${spec.structureName}`}
    >
      <svg
        viewBox="0 0 420 206"
        className="w-full max-w-[380px] h-auto"
        role="img"
        aria-hidden="true"
      >
        {/* Ground line */}
        <line x1="24" y1="170" x2="396" y2="170" stroke="#4b5e54" strokeWidth="2" />

        {/* Structure silhouette matching structureKind */}
        {spec.structureKind === 'flagpole' && (
          <g>
            {/* Flagpole base pedestal */}
            <rect x="304" y="160" width="24" height="10" rx="2" fill="#8b9c91" stroke="#243c32" strokeWidth="1.5" />
            {/* Mast */}
            <line x1="316" y1={topY} x2="316" y2="160" stroke="#243c32" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="316" cy={topY} r="3.5" fill="#b45309" />
            {/* Merah Putih Flag */}
            <path d="M 318,38 Q 338,34 358,40 L 358,53 Q 338,47 318,51 Z" fill="#dc2626" stroke="#991b1b" strokeWidth="0.8" />
            <path d="M 318,51 Q 338,47 358,53 L 358,66 Q 338,60 318,64 Z" fill="#ffffff" stroke="#94a3b8" strokeWidth="0.8" />
          </g>
        )}

        {spec.structureKind === 'tower' && (
          <g>
            {/* Tapered lattice tower */}
            <polygon
              points="318,34 326,34 344,170 300,170"
              fill="#e4ebe0"
              stroke="#243c32"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <line x1="311" y1="76" x2="333" y2="76" stroke="#243c32" strokeWidth="1.6" />
            <line x1="307" y1="116" x2="337" y2="116" stroke="#243c32" strokeWidth="1.6" />
            <line x1="311" y1="76" x2="337" y2="116" stroke="#60766a" strokeWidth="1.2" />
            <line x1="333" y1="76" x2="307" y2="116" stroke="#60766a" strokeWidth="1.2" />
            <line x1="307" y1="116" x2="342" y2="168" stroke="#60766a" strokeWidth="1.2" />
            <line x1="337" y1="116" x2="302" y2="168" stroke="#60766a" strokeWidth="1.2" />
            <circle cx="322" cy="30" r="4" fill="#b45309" />
          </g>
        )}

        {spec.structureKind === 'building' && (
          <g>
            <rect
              x="298"
              y={topY}
              width="62"
              height="136"
              rx="3"
              fill="#d9e2d5"
              stroke="#243c32"
              strokeWidth="2.2"
            />
            {[48, 74, 100, 126].map((wy) => (
              <g key={wy}>
                <rect x="310" y={wy} width="13" height="14" rx="1.5" fill="#fafbf8" stroke="#6c8075" strokeWidth="1" />
                <rect x="335" y={wy} width="13" height="14" rx="1.5" fill="#fafbf8" stroke="#6c8075" strokeWidth="1" />
              </g>
            ))}
          </g>
        )}

        {/* Observer */}
        {hasEyeHeight ? (
          <g>
            <circle cx="80" cy="142" r="5" fill="#243c32" />
            <line x1="80" y1="147" x2="80" y2="170" stroke="#243c32" strokeWidth="2.5" />
            <text x="64" y="161" textAnchor="end" fill="#475569" fontSize="11.5" fontWeight="600">
              {spec.eyeHeightLabel}
            </text>
          </g>
        ) : (
          <circle cx="80" cy="170" r="4" fill="#243c32" />
        )}

        {/* Horizontal eye-level dashed line */}
        <line
          x1="80"
          y1={eyeY}
          x2={targetX}
          y2={eyeY}
          stroke="#476656"
          strokeWidth="1.8"
          strokeDasharray="5 4"
        />

        {/* Line of sight to top */}
        <line
          x1="80"
          y1={eyeY}
          x2={targetX}
          y2={topY}
          stroke="#b45309"
          strokeWidth="2.4"
        />

        {/* Elevation angle arc */}
        <path
          d={`M 122,${eyeY} A 42,42 0 0 0 117,${eyeY - 21}`}
          fill="none"
          stroke="#b45309"
          strokeWidth="2"
        />
        <text x="128" y={eyeY - 9} fill="#92400e" fontSize="12.5" fontWeight="700">
          {spec.angleLabel}
        </text>

        {/* Distance label */}
        <text x={(80 + targetX) / 2} y="192" textAnchor="middle" fill="#1f3a2e" fontSize="13" fontWeight="600">
          Jarak = {spec.distanceLabel}
        </text>

        {/* Height label */}
        <text x={spec.structureKind === 'flagpole' ? 326 : 328} y="22" textAnchor="middle" fill="#1f3a2e" fontSize="12.5" fontWeight="700">
          {spec.structureName} ({spec.heightLabel})
        </text>
      </svg>
    </figure>
  );
};
