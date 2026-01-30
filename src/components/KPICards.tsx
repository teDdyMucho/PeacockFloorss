import { TrendingUp, Send, Reply, Calendar, CalendarCheck } from 'lucide-react';
import type { DashboardMetrics } from '../types/dashboard';

interface KPICardsProps {
  metrics: DashboardMetrics | null;
  loading: boolean;
}

export default function KPICards({ metrics, loading }: KPICardsProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm p-6 animate-pulse">
            <div className="h-4 bg-slate-200 rounded w-24 mb-4"></div>
            <div className="h-8 bg-slate-200 rounded w-32 mb-2"></div>
            <div className="h-3 bg-slate-200 rounded w-20"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!metrics) return null;

  const cards = [
    {
      label: 'Emails Sent',
      value: metrics.total_sent.toLocaleString(),
      subtext: 'total sent',
      icon: Send,
      color: 'text-peacock-600',
      bgColor: 'bg-peacock-50',
      borderColor: 'border-peacock-200',
    },
    {
      label: 'Emails Responded',
      value: metrics.total_responded.toLocaleString(),
      subtext: 'total responded',
      icon: Reply,
      color: 'text-brand-secondary',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
    {
      label: 'Response Rate',
      value: `${metrics.response_rate.toFixed(1)}%`,
      subtext: 'overall conversion',
      icon: TrendingUp,
      color: 'text-brand-accent',
      bgColor: 'bg-slate-100',
      borderColor: 'border-slate-300',
    },
    {
      label: 'Sent Today',
      value: metrics.sent_today.toLocaleString(),
      subtext: 'sent in last 24h',
      icon: Calendar,
      color: 'text-peacock-600',
      bgColor: 'bg-peacock-50',
      borderColor: 'border-peacock-200',
    },
    {
      label: 'Responded Today',
      value: metrics.responded_today.toLocaleString(),
      subtext: 'responded in last 24h',
      icon: CalendarCheck,
      color: 'text-brand-secondary',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
      {cards.map((card) => (
        <div key={card.label} className={`bg-white rounded-xl shadow-md p-6 border ${card.borderColor} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm font-semibold text-slate-700 uppercase tracking-wide">{card.label}</span>
            <div className={`p-3 rounded-xl ${card.bgColor} shadow-sm`}>
              <card.icon className={`w-6 h-6 ${card.color}`} />
            </div>
          </div>
          <div className={`text-3xl font-bold ${card.color} mb-2`}>{card.value}</div>
          <div className="text-xs text-slate-500 font-medium">{card.subtext}</div>
        </div>
      ))}
    </div>
  );
}
