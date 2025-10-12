interface SyringeProps {
  x: number;
  y: number;
  fillMl: number;
  needleInWater: boolean;
  needleInVial: boolean;
  plungerPull: number;
  isAnimating: boolean;
}

export const Syringe = ({ x, y, fillMl, needleInWater, needleInVial, plungerPull, isAnimating }: SyringeProps) => {
  const needleLength = needleInWater || needleInVial ? 80 : 50;
  const plungerPosition = plungerPull * 0.8;
  const fillWidth = (fillMl / 2.0) * 80;

  return (
    <g
      transform={`translate(${x}, ${y})`}
      style={{
        transition: isAnimating ? 'transform 0.6s ease-in-out' : 'none',
      }}
    >
      <g transform="rotate(-90)">
        <line
          x1="0"
          y1="0"
          x2={needleLength}
          y2="0"
          stroke="#94a3b8"
          strokeWidth="2"
          style={{
            transition: isAnimating ? 'all 0.6s ease-in-out' : 'none',
          }}
        />

        <line
          x1={needleLength - 5}
          y1="0"
          x2={needleLength}
          y2="0"
          stroke="#64748b"
          strokeWidth="3"
        />

        <rect
          x={needleLength}
          y="-8"
          width="10"
          height="16"
          fill="#e2e8f0"
          stroke="#94a3b8"
          strokeWidth="1"
          rx="1"
        />

        <rect
          x={needleLength + 10}
          y="-12"
          width="80"
          height="24"
          fill="rgba(255, 255, 255, 0.9)"
          stroke="#64748b"
          strokeWidth="2"
          rx="2"
        />

        {fillMl > 0 && (
          <rect
            x={needleLength + 10}
            y="-10"
            width={fillWidth}
            height="20"
            fill="url(#waterGradient)"
            opacity="0.8"
            rx="1"
            style={{
              transition: isAnimating ? 'width 0.6s ease-in-out' : 'none',
            }}
          />
        )}

        {fillMl > 0 && (
          <text
            x={needleLength + 10 + fillWidth / 2}
            y="25"
            textAnchor="middle"
            fill="#0369a1"
            fontSize="10"
            fontWeight="600"
          >
            {fillMl.toFixed(1)}mL
          </text>
        )}

        {[20, 40, 60].map((mark) => (
          <line
            key={mark}
            x1={needleLength + 10 + mark * 0.8}
            y1="-12"
            x2={needleLength + 10 + mark * 0.8}
            y2="-8"
            stroke="#94a3b8"
            strokeWidth="1"
          />
        ))}

        <rect
          x={needleLength + 90 + plungerPosition}
          y="-10"
          width="15"
          height="20"
          fill="#475569"
          stroke="#1e293b"
          strokeWidth="1"
          rx="1"
          style={{
            transition: isAnimating ? 'transform 0.6s ease-in-out' : 'none',
          }}
        />

        <circle
          cx={needleLength + 112 + plungerPosition}
          cy="0"
          r="8"
          fill="#64748b"
          stroke="#475569"
          strokeWidth="2"
          style={{
            transition: isAnimating ? 'transform 0.6s ease-in-out' : 'none',
          }}
        />
      </g>
    </g>
  );
};
