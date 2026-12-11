import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';
import { PieChart as PieIcon, ShieldAlert } from 'lucide-react';

const COLORS = {
  High: '#ef4444',
  Medium: '#f59e0b',
  Low: '#10b981'
};

export default function CohortDistribution({ distribution = { High: 0, Medium: 0, Low: 0 }, totalStudents = 0 }) {
  const chartData = [
    { name: 'High Risk (≥65%)', value: distribution.High || 0, color: COLORS.High },
    { name: 'Medium Risk (35-64%)', value: distribution.Medium || 0, color: COLORS.Medium },
    { name: 'Low Risk (<35%)', value: distribution.Low || 0, color: COLORS.Low },
  ];

  const total = (distribution.High || 0) + (distribution.Medium || 0) + (distribution.Low || 0) || totalStudents || 1;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-sky-50 rounded-lg text-sky-600">
            <PieIcon className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Cohort Risk Distribution</h3>
            <p className="text-xs text-slate-500">Breakdown of students across model-defined risk tiers</p>
          </div>
        </div>
        <span className="text-xs font-bold text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
          Total: {total} Students
        </span>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 items-center gap-4">
        {/* Pie / Donut Chart */}
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '0.75rem', color: '#fff', fontSize: '12px' }}
                itemStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend / Metrics Cards */}
        <div className="space-y-2.5">
          <div className="p-3 rounded-xl bg-red-50 border border-red-200/80 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-xs font-bold text-red-900">High Risk (≥65%)</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-extrabold text-red-700">{distribution.High || 0}</span>
              <span className="text-xs text-red-600 ml-1">({(((distribution.High || 0) / total) * 100).toFixed(0)}%)</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-xs font-bold text-amber-900">Medium Risk (35-64%)</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-extrabold text-amber-700">{distribution.Medium || 0}</span>
              <span className="text-xs text-amber-600 ml-1">({(((distribution.Medium || 0) / total) * 100).toFixed(0)}%)</span>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200/80 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold text-emerald-900">Low Risk (&lt;35%)</span>
            </div>
            <div className="text-right">
              <span className="text-sm font-extrabold text-emerald-700">{distribution.Low || 0}</span>
              <span className="text-xs text-emerald-600 ml-1">({(((distribution.Low || 0) / total) * 100).toFixed(0)}%)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
