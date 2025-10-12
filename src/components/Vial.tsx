interface VialProps {
  x: number;
  y: number;
  fillMl: number;
  peptideMg: number;
  label: string;
}

export const Vial = ({ x, y, fillMl, peptideMg, label }: VialProps) => {
  const vialHeight = 120;
  const vialWidth = 50;
  const maxMl = 3.0;
  const fillHeight = (fillMl / maxMl) * (vialHeight - 30);

  return (
    <g transform={`translate(${x}, ${y})`}>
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
        y={20 + vialHeight - 10}
        width={vialWidth - 4}
        height="8"
        fill="#e0e7ff"
        opacity="0.9"
        rx="2"
      />
      <text
        x="0"
        y={20 + vialHeight - 3}
        textAnchor="middle"
        fill="#4338ca"
        fontSize="8"
        fontWeight="600"
      >
        {peptideMg}mg
      </text>

      {fillMl > 0 && (
        <>
          <rect
            x={-vialWidth / 2 + 2}
            y={20 + vialHeight - fillHeight - 5}
            width={vialWidth - 4}
            height={fillHeight}
            fill="url(#peptideGradient)"
            opacity="0.7"
            rx="6"
            style={{
              transition: 'all 0.6s ease-in-out',
            }}
          />
          <ellipse
            cx="0"
            cy={20 + vialHeight - fillHeight - 5}
            rx={vialWidth / 2 - 2}
            ry="4"
            fill="#a5b4fc"
            opacity="0.8"
          />
          <text
            x="0"
            y={20 + vialHeight - fillHeight - 12}
            textAnchor="middle"
            fill="#4338ca"
            fontSize="10"
            fontWeight="600"
          >
            {fillMl.toFixed(1)}mL
          </text>
        </>
      )}

      <rect
        x={-vialWidth / 2 + 8}
        y="0"
        width={vialWidth - 16}
        height="25"
        fill="#f87171"
        stroke="#dc2626"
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
        {label}
      </text>
    </g>
  );
};
