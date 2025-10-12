interface BacteriostaticWaterProps {
  y: number;
  fillMl: number;
  totalMl: number;
}

export const BacteriostaticWater = ({ y, fillMl, totalMl }: BacteriostaticWaterProps) => {
  const vialHeight = 120;
  const vialWidth = 50;
  const fillHeight = (fillMl / totalMl) * (vialHeight - 25);

  return (
    <g transform={`translate(150, ${y})`}>
      <rect
        x={-vialWidth / 2}
        y="20"
        width={vialWidth}
        height={vialHeight}
        fill="rgba(255, 255, 255, 0.4)"
        stroke="#64748b"
        strokeWidth="2"
        rx="8"
      />

      <ellipse
        cx="0"
        cy="20"
        rx={vialWidth / 2}
        ry="8"
        fill="rgba(255, 255, 255, 0.6)"
        stroke="#64748b"
        strokeWidth="2"
      />

      <rect
        x={-vialWidth / 2 + 2}
        y={20 + vialHeight - fillHeight}
        width={vialWidth - 4}
        height={fillHeight}
        fill="url(#waterGradient)"
        opacity="0.6"
        rx="6"
        style={{
          transition: 'all 0.6s ease-in-out',
        }}
      />

      <ellipse
        cx="0"
        cy={20 + vialHeight - fillHeight}
        rx={vialWidth / 2 - 2}
        ry="4"
        fill="#7dd3fc"
        opacity="0.8"
      />

      {fillMl > 0 && (
        <text
          x="0"
          y={20 + vialHeight - fillHeight - 10}
          textAnchor="middle"
          fill="#0369a1"
          fontSize="10"
          fontWeight="600"
        >
          {fillMl.toFixed(1)}mL
        </text>
      )}

      <rect
        x={-vialWidth / 2 + 8}
        y="0"
        width={vialWidth - 16}
        height="25"
        fill="#60a5fa"
        stroke="#3b82f6"
        strokeWidth="1.5"
        rx="2"
      />

      <text
        x="0"
        y={vialHeight + 50}
        textAnchor="middle"
        fill="#1e293b"
        fontSize="14"
        fontWeight="600"
      >
        Bacteriostatic
      </text>
      <text
        x="0"
        y={vialHeight + 65}
        textAnchor="middle"
        fill="#1e293b"
        fontSize="14"
        fontWeight="600"
      >
        Water
      </text>
    </g>
  );
};
