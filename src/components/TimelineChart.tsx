import type { TimelineDataPoint } from '../types/dashboard';

interface TimelineChartProps {
  timeline: TimelineDataPoint[];
  loading: boolean;
}

const formatDisplayDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export default function TimelineChart({ timeline, loading }: TimelineChartProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
        <div className="h-6 bg-slate-200 rounded w-48 mb-6 animate-pulse"></div>
        <div className="h-64 bg-slate-200 rounded animate-pulse"></div>
      </div>
    );
  }

  if (!timeline || timeline.length === 0) return null;

  const maxValue = Math.max(
    ...timeline.map((d) => Math.max(d.sent, d.responded)),
    1
  );

  const chartHeight = 240;
  const chartWidth = 800;
  const padding = { top: 20, right: 20, bottom: 40, left: 50 };
  const innerWidth = chartWidth - padding.left - padding.right;
  const innerHeight = chartHeight - padding.top - padding.bottom;

  const xStep = innerWidth / (timeline.length - 1 || 1);

  const getY = (value: number) => {
    return innerHeight - (value / maxValue) * innerHeight;
  };

  const sentPath = timeline
    .map((d, i) => {
      const x = i * xStep;
      const y = getY(d.sent);
      return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(' ');

  const respondedPath = timeline
    .map((d, i) => {
      const x = i * xStep;
      const y = getY(d.responded);
      return i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`;
    })
    .join(' ');

  const yAxisTicks = [0, Math.floor(maxValue / 2), maxValue];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-6">Timeline</h3>

      <div className="flex gap-6 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-600"></div>
          <span className="text-sm text-slate-600">Sent</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-600"></div>
          <span className="text-sm text-slate-600">Responded</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <svg
          width={chartWidth}
          height={chartHeight}
          className="w-full"
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          preserveAspectRatio="xMidYMid meet"
        >
          <g transform={`translate(${padding.left}, ${padding.top})`}>
            {yAxisTicks.map((tick) => (
              <g key={tick}>
                <line
                  x1={0}
                  y1={getY(tick)}
                  x2={innerWidth}
                  y2={getY(tick)}
                  stroke="#e2e8f0"
                  strokeWidth={1}
                />
                <text
                  x={-10}
                  y={getY(tick)}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className="text-xs fill-slate-500"
                >
                  {tick}
                </text>
              </g>
            ))}

            <path
              d={sentPath}
              fill="none"
              stroke="#059669"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-500"
            />

            <path
              d={respondedPath}
              fill="none"
              stroke="#2563eb"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-all duration-500"
            />

            {timeline.map((d, i) => {
              const x = i * xStep;
              return (
                <g key={d.date}>
                  <circle cx={x} cy={getY(d.sent)} r={4} fill="#059669" className="transition-all duration-500" />
                  <circle cx={x} cy={getY(d.responded)} r={4} fill="#2563eb" className="transition-all duration-500" />

                  {(i === 0 || i === timeline.length - 1 || timeline.length <= 7) && (
                    <text
                      x={x}
                      y={innerHeight + 20}
                      textAnchor="middle"
                      className="text-xs fill-slate-500"
                    >
                      {formatDisplayDate(d.date)}
                    </text>
                  )}
                </g>
              );
            })}
          </g>
        </svg>
      </div>
    </div>
  );
}
