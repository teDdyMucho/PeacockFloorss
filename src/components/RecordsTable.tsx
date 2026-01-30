import type { ContactRecord } from '../types/dashboard';
import { Mail, CheckCircle, Send } from 'lucide-react';

interface RecordsTableProps {
  records: ContactRecord[];
  loading: boolean;
}

const formatDateTime = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

export default function RecordsTable({ records, loading }: RecordsTableProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
        <div className="h-6 bg-slate-200 rounded w-48 mb-6 animate-pulse"></div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-12 bg-slate-200 rounded animate-pulse"></div>
          ))}
        </div>
      </div>
    );
  }

  if (!records || records.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
        <h3 className="text-lg font-semibold text-slate-800 mb-6">Recent Activity</h3>
        <div className="text-center py-12 text-slate-500">
          <Mail className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No records found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 border border-slate-200">
      <h3 className="text-lg font-semibold text-slate-800 mb-6">Recent Activity</h3>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Email</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Status</th>
              <th className="text-left py-3 px-4 text-sm font-semibold text-slate-700">Date</th>
            </tr>
          </thead>
          <tbody>
            {records.slice(0, 50).map((record) => (
              <tr key={record.contact_id} className="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-700">{record.email}</span>
                  </div>
                </td>
                <td className="py-3 px-4">
                  <div className="flex items-center gap-2">
                    {record.status === 'responded' ? (
                      <>
                        <CheckCircle className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-700">Responded</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-medium text-emerald-700">Sent</span>
                      </>
                    )}
                  </div>
                </td>
                <td className="py-3 px-4">
                  <span className="text-sm text-slate-600">{formatDateTime(record.date)}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {records.length > 50 && (
        <div className="mt-4 text-center text-sm text-slate-500">
          Showing 50 of {records.length} records
        </div>
      )}
    </div>
  );
}
