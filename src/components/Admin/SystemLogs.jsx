import { useEffect, useState } from 'react';
import supabase from '../../utils/supabase';

export default function SystemLogs() {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterAction, setFilterAction] = useState('all');
  const [selectedLog, setSelectedLog] = useState(null);

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('system_logs')
        .select('*, users(fullname)')
        .order('created_at', { ascending: false })
        .limit(100);

      if (error) throw error;
      setLogs(data || []);
    } catch (error) {
      console.error('Error fetching logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const uniqueActions = [...new Set(logs.map((log) => log.action))];

  const filteredLogs = logs.filter((log) =>
    filterAction === 'all' ? true : log.action === filterAction
  );

  const getActionBadgeColor = (action) => {
    if (action.includes('create')) return 'bg-green-100 text-green-900 border border-green-300';
    if (action.includes('delete')) return 'bg-red-100 text-red-900 border border-red-300';
    if (action.includes('update')) return 'bg-blue-100 text-blue-900 border border-blue-300';
    return 'bg-slate-100 text-slate-900 border border-slate-300';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-linear-to-br from-slate-50 to-slate-100">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-red-900 border-t-red-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-8 bg-linear-to-br from-slate-50 to-slate-100 min-h-screen rounded-lg">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-slate-800">📋 System Logs</h1>
        <p className="text-slate-600 mt-2">
          Monitor system activity and user actions
        </p>
      </div>

      {/* Filter */}
      <div className="flex flex-col md:flex-row gap-4">
        <select
          value={filterAction}
          onChange={(e) => setFilterAction(e.target.value)}
          className="flex-1 px-4 py-3 border-2 border-slate-300 rounded-lg focus:outline-none focus:border-red-900 transition-colors duration-200 font-medium"
        >
          <option value="all">All Actions</option>
          {uniqueActions.map((action) => (
            <option key={action} value={action}>
              {action}
            </option>
          ))}
        </select>
        <button
          onClick={fetchLogs}
          className="bg-linear-to-r from-red-900 to-red-700 hover:shadow-lg text-white px-6 py-3 rounded-lg font-semibold transition-all duration-200"
        >
          🔄 Refresh
        </button>
      </div>

      {/* Logs List */}
      <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-200">
        <div className="space-y-1">
          {filteredLogs.length > 0 ? (
            filteredLogs.map((log, index) => (
              <div
                key={log.id}
                onClick={() => setSelectedLog(selectedLog?.id === log.id ? null : log)}
                className={`border-b border-slate-200 hover:bg-red-50 transition-colors duration-200 cursor-pointer ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 flex-wrap">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getActionBadgeColor(
                            log.action
                          )}`}
                        >
                          {log.action}
                        </span>
                        <span className="text-slate-800 font-semibold">
                          👤 {log.users?.fullname || 'Unknown User'}
                        </span>
                      </div>
                      <p className="text-slate-700 text-sm mt-2 font-medium">{log.action}</p>
                      <p className="text-slate-500 text-xs mt-1">
                        📅 {new Date(log.created_at).toLocaleString()}
                      </p>
                    </div>
                    <span className="text-slate-400 text-xl ml-4">
                      {selectedLog?.id === log.id ? '▼' : '▶'}
                    </span>
                  </div>

                  {/* Expandable Details */}
                  {selectedLog?.id === log.id && (
                    <div className="mt-4 pt-4 border-t-2 border-slate-200 bg-slate-50 p-4 rounded-lg">
                      <h4 className="font-semibold text-slate-800 mb-3 flex items-center gap-2">
                        <span>ℹ️</span> Details
                      </h4>
                      <p className="text-slate-700 whitespace-pre-wrap font-medium">
                        {log.description || 'No additional details'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-slate-500">
              <span className="text-4xl">📝</span>
              <p className="mt-2 font-medium">No logs found</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
