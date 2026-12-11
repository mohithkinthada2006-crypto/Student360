import React, { useState } from 'react';
import { Target, TrendingDown, CheckCircle, Sparkles, AlertCircle, RefreshCw } from 'lucide-react';
import { simulateOutcome } from '../services/api';

export default function OutcomePanel({ studentId, currentRisk = 74 }) {
  const [loading, setLoading] = useState(false);
  const [outcome, setOutcome] = useState(null);

  const handleSimulateOutcome = async () => {
    setLoading(true);
    try {
      const res = await simulateOutcome(studentId, { current_risk: currentRisk });
      if (res.success && res.data) {
        setOutcome(res.data);
      }
    } catch (err) {
      console.error("Failed to simulate outcome", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      {/* Header with Mandatory Strict Label */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-purple-50 rounded-lg text-purple-600">
            <Target className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">Simulated Outcome Projection</h3>
            <p className="text-xs font-medium text-purple-700">
              Simulated Post-Intervention Projection (Distinct from Real Historical Trajectory)
            </p>
          </div>
        </div>
        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-purple-100 text-purple-800 border border-purple-200">
          PROJECTION MODEL
        </span>
      </div>

      {!outcome ? (
        <div className="mt-6 text-center py-6">
          <p className="text-xs text-slate-600 max-w-md mx-auto mb-4">
            Simulate the expected risk trajectory reduction if the approved academic and financial interventions are completed.
          </p>
          <button
            onClick={handleSimulateOutcome}
            disabled={loading}
            className="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-xl text-xs font-bold shadow-md shadow-purple-600/20 transition-all inline-flex items-center space-x-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Forecasting...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Calculate Projected Outcome</span>
              </>
            )}
          </button>
        </div>
      ) : (
        <div className="mt-5 space-y-4 animate-fadeIn">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 bg-purple-50/60 rounded-xl border border-purple-100">
              <span className="text-xs font-medium text-purple-800 block mb-1">Projected Dropout Risk</span>
              <span className="text-2xl font-extrabold text-purple-900">
                {outcome.projected_dropout_risk}
                <span className="text-sm font-normal text-purple-600"> / 100</span>
              </span>
              <span className="text-[11px] text-emerald-700 font-bold block mt-1">
                ↓ Risk reduced by {currentRisk - outcome.projected_dropout_risk} pts
              </span>
            </div>

            <div className="p-4 bg-emerald-50/60 rounded-xl border border-emerald-100">
              <span className="text-xs font-medium text-emerald-800 block mb-1">Projected Retention Rate</span>
              <span className="text-2xl font-extrabold text-emerald-900">
                {(outcome.projected_retention_probability * 100).toFixed(0)}%
              </span>
              <span className="text-[11px] text-emerald-700 font-medium block mt-1">
                High likelihood of degree continuity
              </span>
            </div>

            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="text-xs font-medium text-slate-600 block mb-1">Graduation Timeline</span>
              <span className="text-sm font-bold text-slate-800 block mt-1">
                {outcome.projected_graduation_timeline}
              </span>
              <span className="text-[11px] text-slate-500 block mt-1">
                Confidence: <strong className="text-slate-700">{outcome.confidence}</strong>
              </span>
            </div>
          </div>

          <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-xl flex items-center justify-between text-xs text-slate-500">
            <span>Projection Type: <code className="font-mono text-slate-700">{outcome.projection_type}</code></span>
            <button
              onClick={handleSimulateOutcome}
              className="text-xs font-medium text-purple-700 hover:text-purple-900 underline"
            >
              Re-calculate Projection
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
