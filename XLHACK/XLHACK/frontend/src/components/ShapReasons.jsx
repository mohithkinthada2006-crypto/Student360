import React from 'react';
import { ArrowUpRight, ArrowDownRight, Sparkles, HelpCircle } from 'lucide-react';

export default function ShapReasons({ reasons = [] }) {
  if (!reasons || reasons.length === 0) {
    return (
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center py-8">
        <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
        <h4 className="text-sm font-semibold text-slate-700">SHAP Explanations Unavailable</h4>
        <p className="text-xs text-slate-500 mt-1">No feature impact factors provided for this student record.</p>
      </div>
    );
  }

  const getImpactBadge = (impact) => {
    switch (impact?.toLowerCase()) {
      case 'high':
        return 'bg-purple-100 text-purple-700 border-purple-200';
      case 'medium':
        return 'bg-blue-100 text-blue-700 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-indigo-50 rounded-lg text-indigo-600">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Why? — Key Risk Drivers (SHAP)</h3>
            <p className="text-xs text-slate-500">Model feature attribution explaining this student's risk profile</p>
          </div>
        </div>
        <span className="text-xs text-slate-400 font-mono">Local SHAP Values</span>
      </div>

      <div className="mt-4 space-y-3">
        {reasons.map((item, index) => {
          const isIncrease = item.direction === 'increases_risk';
          return (
            <div
              key={index}
              className={`p-3.5 rounded-xl border transition-all flex items-center justify-between ${
                isIncrease
                  ? 'bg-red-50/40 border-red-100 hover:border-red-200'
                  : 'bg-emerald-50/40 border-emerald-100 hover:border-emerald-200'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div
                  className={`mt-0.5 p-1.5 rounded-lg flex items-center justify-center ${
                    isIncrease ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-600'
                  }`}
                >
                  {isIncrease ? (
                    <ArrowUpRight className="w-4 h-4" />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" />
                  )}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900">{item.feature}</h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Observed Value: <span className="font-medium text-slate-700">{item.value}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <span className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${getImpactBadge(item.impact)}`}>
                  {item.impact?.toUpperCase()} IMPACT
                </span>
                <span
                  className={`text-xs font-bold px-2 py-0.5 rounded ${
                    isIncrease ? 'text-red-700 bg-red-100/60' : 'text-emerald-700 bg-emerald-100/60'
                  }`}
                >
                  {isIncrease ? '+ Increases Risk' : '- Decreases Risk'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
