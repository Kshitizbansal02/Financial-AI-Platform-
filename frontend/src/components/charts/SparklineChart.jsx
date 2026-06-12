import { LineChart, Line, ResponsiveContainer } from 'recharts';

export default function SparklineChart({ data, color, width = 100, height = 32 }) {
  const chartData = data.map((value, index) => ({ index, value }));
  const isPositive = data[data.length - 1] >= data[0];
  const lineColor = color || (isPositive ? '#10B981' : '#EF4444');

  return (
    <ResponsiveContainer width={width} height={height}>
      <LineChart data={chartData}>
        <Line
          type="monotone"
          dataKey="value"
          stroke={lineColor}
          strokeWidth={1.5}
          dot={false}
          isAnimationActive={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
