import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchLogs, deleteLog } from '../../store/hydrationSlice';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';

const History = () => {
  const dispatch = useDispatch();
  const { logs } = useSelector(state => state.hydration);

  useEffect(() => {
    dispatch(fetchLogs());
  }, [dispatch]);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this log?')) {
        dispatch(deleteLog(id));
    }
  };

  // Aggregate data for chart (Last 7 days)
  const last7Days = [...Array(7)].map((_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - i);
    const dateStr = d.toISOString().split('T')[0];
    const total = logs
        .filter(l => l.date.substring(0, 10) === dateStr)
        .reduce((sum, l) => sum + l.amount, 0);
    return {
        date: d.toLocaleDateString('en-US', { weekday: 'short' }),
        amount: total
    };
  }).reverse();

  return (
    <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
      <h2 className="text-2xl font-bold text-slate-800">History</h2>

      {/* Weekly Chart */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-700 mb-4">Weekly Intake</h3>
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={last7Days}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} dy={10} />
                    <Tooltip 
                        cursor={{fill: '#f0f9ff'}}
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    />
                    <Bar dataKey="amount" fill="url(#colorBlue)" radius={[4, 4, 0, 0]} barSize={20} />
                    <defs>
                        <linearGradient id="colorBlue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#007BFF" stopOpacity={1}/>
                            <stop offset="95%" stopColor="#004080" stopOpacity={0.8}/>
                        </linearGradient>
                    </defs>
                </BarChart>
            </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Logs List */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <h3 className="text-lg font-semibold text-slate-700 mb-4">Recent Logs</h3>
        <div className="space-y-3">
            {logs.slice(0, 10).map((log) => (
                <div key={log._id} className="flex justify-between items-center p-3 bg-slate-50 hover:bg-slate-100 rounded-xl transition-colors group">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-aqua-500"></div>
                        <span className="font-medium text-slate-700">{new Date(log.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        <span className="text-sm text-slate-400">{log.beverageType}</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <span className="font-bold text-aqua-600">{log.amount} ml</span>
                        <button 
                            onClick={() => handleDelete(log._id)}
                            className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-full opacity-0 group-hover:opacity-100 transition-all"
                            title="Delete Log"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                </div>
            ))}
            {logs.length === 0 && <p className="text-slate-400 text-center py-4">No logs found.</p>}
        </div>
      </div>
    </motion.div>
  );
};

export default History;
