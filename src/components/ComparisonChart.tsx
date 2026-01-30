import type { DashboardMetrics } from '../types/dashboard';

interface ComparisonChartProps {
  metrics: DashboardMetrics | null;
  loading: boolean;
}

export default function ComparisonChart({ metrics, loading }: ComparisonChartProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
        <div className="h-6 bg-slate-200 rounded w-48 mb-6 animate-pulse"></div>
        <div className="space-y-6">
          <div className="h-12 bg-slate-200 rounded animate-pulse"></div>
          <div className="h-12 bg-slate-200 rounded animate-pulse"></div>
        </div>
      </div>
    );
  }

  if (!metrics) return null;

  const maxValue = Math.max(metrics.total_sent, metrics.total_responded);
  const sentPercentage = maxValue > 0 ? (metrics.total_sent / maxValue) * 100 : 0;
  const respondedPercentage = maxValue > 0 ? (metrics.total_responded / maxValue) * 100 : 0;

  const bars = [
    {
      label: 'Emails Sent',
      value: metrics.total_sent,
      percentage: sentPercentage,
      color: 'bg-emerald-600',
    },
    {
      label: 'Emails Responded',
      value: metrics.total_responded,
      percentage: respondedPercentage,
      color: 'bg-blue-600',
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-6">Sent vs Responded</h3>
      <div className="space-y-6">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-slate-700">{bar.label}</span>
              <span className="text-sm font-bold text-slate-800">{bar.value.toLocaleString()}</span>
            </div>
            <div className="relative h-8 bg-slate-100 rounded-lg overflow-hidden">
              <div
                className={`h-full ${bar.color} transition-all duration-700 ease-out rounded-lg`}
                style={{ width: `${bar.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
