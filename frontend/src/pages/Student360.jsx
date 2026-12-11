import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  User, 
  GraduationCap, 
  Calendar, 
  CreditCard, 
  Award, 
  Home, 
  RefreshCw,
  AlertTriangle,
  FileCheck
} from 'lucide-react';
import { getStudent } from '../services/api';
import RiskCard from '../components/RiskCard';
import RiskTrajectory from '../components/RiskTrajectory';
import ShapReasons from '../components/ShapReasons';
import WhatIfPanel from '../components/WhatIfPanel';
import InterventionPanel from '../components/InterventionPanel';
import OutcomePanel from '../components/OutcomePanel';

export default function Student360() {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchStudentData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getStudent(id);
      if (res.success && res.data) {
        setStudent(res.data);
      } else {
        setError(`Student profile ${id} could not be retrieved.`);
      }
    } catch (err) {
      setError(err.message || `Error fetching student ${id}`);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudentData();
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <RefreshCw className="w-10 h-10 text-sky-600 animate-spin mx-auto mb-3" />
        <h3 className="text-base font-bold text-slate-800">Loading Student 360 Profile...</h3>
        <p className="text-xs text-slate-500 mt-1">Retrieving trajectory, model risk scores, and SHAP drivers</p>
      </div>
    );
  }

  if (error || !student) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <AlertTriangle className="w-12 h-12 text-amber-500 mx-auto mb-3" />
        <h3 className="text-base font-bold text-slate-800">Student Profile Error</h3>
        <p className="text-xs text-slate-500 max-w-md mx-auto mt-1 mb-6">{error || 'Student not found.'}</p>
        <Link
          to="/"
          className="inline-flex items-center space-x-2 px-4 py-2 bg-slate-900 text-white text-xs font-semibold rounded-xl shadow"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Return to Priority Queue</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Navigation Breadcrumb & Student Header */}
      <div>
        <Link
          to="/"
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-500 hover:text-sky-600 transition-colors mb-3"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Priority Queue</span>
        </Link>

        {/* Section A: Student Header Profile Banner */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-slate-800 to-slate-900 flex items-center justify-center text-white font-extrabold text-xl shadow-md">
                {student.student_id.substring(0, 3)}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
                    {student.student_id}
                  </h1>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 border border-sky-200">
                    Active Student Record
                  </span>
                </div>
                <p className="text-sm font-medium text-slate-600 mt-0.5">
                  {student.course_name || 'Higher Education Degree Program'}
                </p>
              </div>
            </div>

            {/* Student Metadata Badges (Real UCI Demographics) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-slate-400 block text-[11px]">Age at Matriculation</span>
                <span className="font-bold text-slate-800">{student.age_at_enrollment ?? 20} Years</span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-slate-400 block text-[11px]">Tuition Status</span>
                <span className={`font-bold ${student.tuition_fees_up_to_date === 1 ? 'text-emerald-700' : 'text-red-700'}`}>
                  {student.tuition_fees_up_to_date === 1 ? 'Up to date' : 'Overdue Hold'}
                </span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-slate-400 block text-[11px]">Debtor Status</span>
                <span className={`font-bold ${student.debtor === 1 ? 'text-red-700' : 'text-slate-800'}`}>
                  {student.debtor === 1 ? 'Active Debt' : 'Clear'}
                </span>
              </div>
              <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200/60">
                <span className="text-slate-400 block text-[11px]">Scholarship</span>
                <span className="font-bold text-slate-800">
                  {student.scholarship_holder === 1 ? 'Scholarship Holder' : 'Self-Funded'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section B: Risk Score + Risk Level + Trend */}
      <RiskCard
        riskScore={student.risk_score}
        riskLevel={student.risk_level}
        dropoutProbability={student.dropout_probability}
        trend={student.trend}
        modelVersion={student.model_version || 'student360_xgb_v2_real_features'}
      />

      {/* Section C: Real Sem 1 -> Sem 2 Trajectory */}
      <RiskTrajectory trajectory={student.trajectory} />

      {/* Section D: Why? — SHAP Explanations */}
      <ShapReasons reasons={student.top_reasons} />

      {/* Section E: What-If Simulation */}
      <WhatIfPanel
        studentId={student.student_id}
        originalRisk={student.risk_score}
        studentData={student}
      />

      {/* Section F & G: Recommended Intervention + Human Approval */}
      <InterventionPanel
        studentId={student.student_id}
        recommendedIntervention={student.recommended_intervention}
      />

      {/* Section H: Simulated Post-Intervention Outcome */}
      <OutcomePanel
        studentId={student.student_id}
        currentRisk={student.risk_score}
      />
    </div>
  );
}
