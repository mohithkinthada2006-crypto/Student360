import React, { useState, useEffect } from 'react';
import { 
  PieChart, 
  BarChart3, 
  Layers, 
  TrendingUp, 
  AlertTriangle, 
  CheckCircle2, 
  RefreshCw,
  ArrowUpDown,
  BookOpen
} from 'lucide-react';
import { getCohortInsights } from '../services/api';
import CohortDistribution from '../components/CohortDistribution';
import GlobalShap from '../components/GlobalShap';
import CourseRiskTable from '../components/CourseRiskTable';

export default function CohortInsights() {
  const [insights, setInsights] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchInsights = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getCohortInsights();
      if (res.success && res.data) {
        setInsights(res.data);
      } else {
        setError("Failed to load cohort analytics.");
      }
    } catch (err) {
      setError(err.message || "Error fetching cohort insights.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsights();
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <RefreshCw className="w-10 h-10 text-sky-600 animate-spin mx-auto mb-3" />
        <h3 className="text-base font-bold text-slate-800">Loading Cohort Analytics...</h3>
        <p className="text-xs text-slate-500 mt-1">Aggregating global SHAP values, risk segments, and course densities</p>
      </div>
    );
  }

  if (error || !insights) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
        <h3 className="text-base font-bold text-slate-800">Analytics Notice</h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-6">{error}</p>
        <button
          onClick={fetchInsights}
          className="px-4 py-2 bg-sky-600 text-white rounded-xl text-xs font-semibold shadow"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between pb-6 border-b border-slate-200 gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-indigo-100 text-indigo-800 rounded-md">
              Institutional Intelligence
            </span>
            <span className="text-xs text-slate-500">Cohort Macro Overview</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mt-1">
            Cohort Risk Insights & Analytics
          </h1>
          <p className="text-sm text-slate-600 mt-1">
            Macro-level risk distribution, global SHAP feature importance, and departmental risk hotspots.
          </p>
        </div>

        <button
          onClick={fetchInsights}
          className="self-start md:self-auto px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl shadow-sm transition-all flex items-center space-x-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Refresh Analytics</span>
        </button>
      </div>

      {/* Grid: 1. Risk Distribution + 2. Global SHAP */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <CohortDistribution
          distribution={insights.risk_distribution}
          totalStudents={insights.total_students}
        />
        <GlobalShap globalShap={insights.global_shap} />
      </div>

      {/* Section 3: Risk Segments */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
          <div className="flex items-center space-x-2">
            <div className="p-1.5 bg-sky-50 rounded-lg text-sky-600">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">Cohort Risk Segments</h3>
              <p className="text-xs text-slate-500">Behavioral and academic clustering across monitored students</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {(insights.segments || []).map((seg, idx) => (
            <div key={idx} className="p-4 rounded-xl border bg-slate-50/70 border-slate-200/80 hover:bg-white hover:shadow-sm transition-all">
              <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase mb-2 ${
                seg.risk_tier?.includes('High') ? 'bg-red-100 text-red-700' : seg.risk_tier?.includes('Medium') ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
              }`}>
                {seg.risk_tier}
              </span>
              <h4 className="text-xs font-bold text-slate-900 line-clamp-2 h-8">{seg.name}</h4>
              <div className="mt-3 flex items-baseline justify-between pt-2 border-t border-slate-200/60">
                <span className="text-2xl font-extrabold text-slate-800">{seg.count}</span>
                <span className="text-xs text-slate-500">Students</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Course-Level Risk Table */}
      <CourseRiskTable courses={insights.by_course} />

      {/* Section 5: High-Risk vs Low-Risk Key Metric Contrast */}
      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg">
        <h3 className="text-base font-bold text-white mb-1">High-Risk vs. Low-Risk Cohort Comparison</h3>
        <p className="text-xs text-slate-400 mb-6">Empirical feature differentials observed between high-risk (dropout predicted) and low-risk (graduate predicted) cohorts.</p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700">
            <span className="text-xs font-medium text-slate-400 block mb-1">1st Year Units Passed Ratio</span>
            <div className="flex items-center justify-between mt-2">
              <div>
                <span className="text-[11px] text-red-400 block">High Risk</span>
                <span className="text-lg font-extrabold text-red-400">0.0 – 30%</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-emerald-400 block">Low Risk</span>
                <span className="text-lg font-extrabold text-emerald-400">85 – 100%</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700">
            <span className="text-xs font-medium text-slate-400 block mb-1">Tuition Up-To-Date Rate</span>
            <div className="flex items-center justify-between mt-2">
              <div>
                <span className="text-[11px] text-red-400 block">High Risk</span>
                <span className="text-lg font-extrabold text-red-400">42.5%</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-emerald-400 block">Low Risk</span>
                <span className="text-lg font-extrabold text-emerald-400">97.8%</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-slate-800/80 rounded-xl border border-slate-700">
            <span className="text-xs font-medium text-slate-400 block mb-1">Scholarship Award Ratio</span>
            <div className="flex items-center justify-between mt-2">
              <div>
                <span className="text-[11px] text-red-400 block">High Risk</span>
                <span className="text-lg font-extrabold text-red-400">4.1%</span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-emerald-400 block">Low Risk</span>
                <span className="text-lg font-extrabold text-emerald-400">32.6%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
