import React from 'react';
import { BookMarked, AlertTriangle, CheckCircle2 } from 'lucide-react';

export default function CourseRiskTable({ courses = [] }) {
  if (!courses || courses.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center py-8">
        <p className="text-xs text-slate-500">No course-level risk aggregations available.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-sky-50 rounded-lg text-sky-600">
            <BookMarked className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Course-Level Risk Analysis</h3>
            <p className="text-xs text-slate-500">Degree program risk concentration and high-risk student density</p>
          </div>
        </div>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 text-slate-400 uppercase font-semibold">
              <th className="pb-3 pl-2">Degree Program</th>
              <th className="pb-3 text-center">Monitored Cohort</th>
              <th className="pb-3 text-center">High Risk Count</th>
              <th className="pb-3 text-center">High Risk %</th>
              <th className="pb-3 text-right pr-2">Avg Risk Score</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {courses.map((item, index) => {
              const highPct = item.high_risk_pct || 0;
              const isHigh = highPct >= 40;
              return (
                <tr key={index} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3.5 pl-2 font-semibold text-slate-900">
                    {item.course}
                  </td>
                  <td className="py-3.5 text-center text-slate-600 font-medium">
                    {item.total}
                  </td>
                  <td className="py-3.5 text-center">
                    <span className={`px-2 py-0.5 rounded font-bold ${item.high_risk_count > 0 ? 'bg-red-100 text-red-700' : 'bg-slate-100 text-slate-600'}`}>
                      {item.high_risk_count}
                    </span>
                  </td>
                  <td className="py-3.5 text-center">
                    <span className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                      isHigh ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}>
                      {highPct.toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-3.5 text-right pr-2 font-bold text-slate-900">
                    {item.avg_risk || Math.round(highPct)} / 100
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
