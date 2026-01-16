import React from 'react';

interface RadarChartProps {
  data: number[]; // Array of values 0-100
  labels?: string[];
  size?: number;
}

export const RadarChart: React.FC<RadarChartProps> = ({
  data,
  labels = ['能力', '学历', '经验', '稳定性', '潜质'],
  size = 200,
}) => {
  const center = size / 2;
  const radius = (size / 2) * 0.7; // Leave some padding for labels
  const numPoints = data.length;
  const angleStep = (Math.PI * 2) / numPoints;

  // Helper to calculate point coordinates
  const getCoordinates = (value: number, index: number, max: number = 100) => {
    const angle = index * angleStep - Math.PI / 2; // Start from top
    const r = (value / max) * radius;
    const x = center + r * Math.cos(angle);
    const y = center + r * Math.sin(angle);
    return { x, y };
  };

  // Generate polygon points string
  const getPolygonPoints = (values: number[]) => {
    return values
      .map((v, i) => {
        const { x, y } = getCoordinates(v, i);
        return `${x},${y}`;
      })
      .join(' ');
  };

  // Background Webs (e.g. at 20%, 40%, 60%, 80%, 100%)
  const webs = [20, 40, 60, 80, 100].map((level) => (
    <polygon
      key={level}
      points={getPolygonPoints(Array(numPoints).fill(level))}
      fill="none"
      stroke="#333"
      strokeWidth="1"
    />
  ));

  // Axis Lines
  const axes = Array.from({ length: numPoints }).map((_, i) => {
    const { x, y } = getCoordinates(100, i);
    return (
      <line
        key={i}
        x1={center}
        y1={center}
        x2={x}
        y2={y}
        stroke="#333"
        strokeWidth="1"
      />
    );
  });

  // Data Polygon
  const dataPoints = getPolygonPoints(data);

  // Labels
  const labelElements = labels.map((label, i) => {
    const { x, y } = getCoordinates(120, i); // Push labels out a bit
    return (
      <text
        key={i}
        x={x}
        y={y}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#9ca3af" // text-gray-400
        fontSize="12"
      >
        {label}
      </text>
    );
  });

  return (
    <div className="flex justify-center items-center py-4">
      <svg width={size} height={size} className="overflow-visible">
        {/* Background Webs */}
        {webs}
        
        {/* Axis Lines */}
        {axes}
        
        {/* Data Shape */}
        <polygon
          points={dataPoints}
          fill="rgba(220, 177, 120, 0.2)" // Gold with opacity
          stroke="#dcb178"
          strokeWidth="2"
        />

        {/* Data Points (Dots) */}
        {data.map((v, i) => {
          const { x, y } = getCoordinates(v, i);
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="3"
              fill="#dcb178"
            />
          );
        })}

        {/* Labels */}
        {labelElements}
      </svg>
    </div>
  );
};
