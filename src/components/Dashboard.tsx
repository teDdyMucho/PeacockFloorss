import { useEffect, useState, useRef } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import type { DashboardResponse } from '../types/dashboard';
import { fetchDashboardData } from '../services/api';
import KPICards from './KPICards';
import ComparisonChart from './ComparisonChart';
import TimelineChart from './TimelineChart';
import RecordsTable from './RecordsTable';

export default function Dashboard() {
  const [data, setData] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const pollIntervalRef = useRef<number | null>(null);

  const fetchData = async () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    try {
      const result = await fetchDashboardData(abortControllerRef.current.signal);
      setData(result);
      setError(null);
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return;
      }
      setError(err instanceof Error ? err.message : 'Failed to fetch data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchData();

    if (pollIntervalRef.current) {
      clearInterval(pollIntervalRef.current);
    }

    pollIntervalRef.current = window.setInterval(() => {
      fetchData();
    }, 300000); // 5 minutes

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, []);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    fetchData();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-peacock-50">
      <header className="bg-gradient-to-r from-peacock-700 to-peacock-600 text-white shadow-xl">
        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold tracking-tight flex items-center gap-3">
                <span className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                  <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                  </svg>
                </span>
                PEACOCK FLOORS
              </h1>
              <p className="text-peacock-100 mt-3 text-lg">Executive Outreach Analytics Dashboard</p>
            </div>
            <div className="text-right">
              <div className="text-sm text-peacock-200">Real-time Analytics</div>
              <div className="text-xs text-peacock-300 mt-1">Powered by AI Insights</div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-medium text-red-800">Failed to load data</p>
              <p className="text-sm text-red-700 mt-1">{error}</p>
            </div>
            <button
              onClick={handleRetry}
              className="flex items-center gap-2 px-3 py-1.5 bg-red-100 hover:bg-red-200 text-red-800 rounded-md text-sm font-medium transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Retry
            </button>
          </div>
        )}

        <div className="space-y-6">
          <KPICards metrics={data?.metrics || null} loading={loading} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ComparisonChart metrics={data?.metrics || null} loading={loading} />
            <TimelineChart timeline={data?.timeline || []} loading={loading} />
          </div>

          <RecordsTable records={data?.records || []} loading={loading} />
        </div>

        {data?.last_updated && (
          <div className="mt-6 text-center text-sm text-slate-500">
            Last updated: {new Date(data.last_updated).toLocaleString()}
          </div>
        )}
      </main>
    </div>
  );
}
