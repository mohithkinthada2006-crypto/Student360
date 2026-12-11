import React, { useState } from 'react';
import { Sliders, RefreshCw, ArrowRight, Check, AlertCircle, ArrowDown } from 'lucide-react';
import { simulateStudent } from '../services/api';

export default function WhatIfPanel({ studentId, originalRisk = 74, studentData, onSimulationComplete }) {
  // Baseline real UCI features
  const baseline = {
    "Tuition fees up to date": studentData?.tuition_fees_up_to_date ?? 1,
    "Debtor": studentData?.debtor ?? 0,
    "Scholarship holder": studentData?.scholarship_holder ?? 0,
    "Curricular units 2nd sem (enrolled)": studentData?.trajectory?.sem2?.enrolled ?? 6,
    "Curricular units 2nd sem (approved)": studentData?.trajectory?.sem2?.approved ?? 0,
    "Curricular units 2nd sem (grade)": Number(studentData?.trajectory?.sem2?.grade ?? 0),
  };

  const [simulatedFeatures, setSimulatedFeatures] = useState({ ...baseline });
  const [simulationResult, setSimulationResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleToggle = (field) => {
    setSimulatedFeatures(prev => ({
      ...prev,
      [field]: prev[field] === 1 ? 0 : 1
    }));
  };

  const handleNumberChange = (field, value) => {
    setSimulatedFeatures(prev => ({
      ...prev,
      [field]: Number(value)
    }));
  };

  const handleReset = () => {
    setSimulatedFeatures({ ...baseline });
    setSimulationResult(null);
    setError(null);
  };

  const handleRunSimulation = async () => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        student_id: studentId,
        original_risk: originalRisk,
        baseline_features: baseline,
        features: simulatedFeatures
      };
      const res = await simulateStudent(payload);
      if (res.success && res.data) {
        setSimulationResult(res.data);
        if (onSimulationComplete) {
          onSimulationComplete(res.data);
        }
      } else {
        setError("Simulation could not be calculated.");
      }
    } catch (err) {
      setError(err.message || "Failed to simulate outcome.");
    } finally {
      setLoading(false);
    }
  };

  const riskDiff = simulationResult ? simulationResult.simulated_risk - simulationResult.original_risk : 0;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
      <div className="flex items-center justify-between pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 bg-sky-50 rounded-lg text-sky-600">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">What-If Simulation (Counterfactual)</h3>
            <p className="text-xs text-slate-500">Test hypothetical academic and financial scenarios on real UCI features</p>
          </div>
        </div>
        <button
          onClick={handleReset}
          className="text-xs font-medium text-slate-500 hover:text-slate-800 flex items-center space-x-1"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Feature Adjustment Form — Real UCI Features ONLY */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Toggle 1: Tuition fees up to date */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-slate-900 block">Tuition fees up to date</span>
            <span className="text-xs text-slate-500">Is all tuition paid without holds?</span>
          </div>
          <button
            type="button"
            onClick={() => handleToggle("Tuition fees up to date")}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              simulatedFeatures["Tuition fees up to date"] === 1 ? 'bg-sky-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                simulatedFeatures["Tuition fees up to date"] === 1 ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Toggle 2: Debtor */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-slate-900 block">Debtor Status</span>
            <span className="text-xs text-slate-500">Outstanding university debt</span>
          </div>
          <button
            type="button"
            onClick={() => handleToggle("Debtor")}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              simulatedFeatures["Debtor"] === 1 ? 'bg-red-500' : 'bg-slate-300'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                simulatedFeatures["Debtor"] === 1 ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Toggle 3: Scholarship holder */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60 flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-slate-900 block">Scholarship Holder</span>
            <span className="text-xs text-slate-500">Awarded institutional merit grant</span>
          </div>
          <button
            type="button"
            onClick={() => handleToggle("Scholarship holder")}
            className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              simulatedFeatures["Scholarship holder"] === 1 ? 'bg-emerald-600' : 'bg-slate-300'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                simulatedFeatures["Scholarship holder"] === 1 ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        {/* Slider 1: Sem 2 Approved Units */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-slate-900">Sem 2 Approved Units</span>
            <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded">
              {simulatedFeatures["Curricular units 2nd sem (approved)"]} units
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="1"
            value={simulatedFeatures["Curricular units 2nd sem (approved)"]}
            onChange={(e) => handleNumberChange("Curricular units 2nd sem (approved)", e.target.value)}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
          />
        </div>

        {/* Slider 2: Sem 2 Grade */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-slate-900">Sem 2 Grade (/20 Scale)</span>
            <span className="text-xs font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded">
              {Number(simulatedFeatures["Curricular units 2nd sem (grade)"]).toFixed(1)} / 20
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            step="0.5"
            value={simulatedFeatures["Curricular units 2nd sem (grade)"]}
            onChange={(e) => handleNumberChange("Curricular units 2nd sem (grade)", e.target.value)}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
          />
        </div>

        {/* Slider 3: Sem 2 Enrolled Units */}
        <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200/60">
          <div className="flex justify-between items-center mb-1">
            <span className="text-sm font-semibold text-slate-900">Sem 2 Enrolled Units</span>
            <span className="text-xs font-bold text-slate-700 bg-slate-200 px-2 py-0.5 rounded">
              {simulatedFeatures["Curricular units 2nd sem (enrolled)"]} units
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="12"
            step="1"
            value={simulatedFeatures["Curricular units 2nd sem (enrolled)"]}
            onChange={(e) => handleNumberChange("Curricular units 2nd sem (enrolled)", e.target.value)}
            className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-sky-600"
          />
        </div>
      </div>

      {/* Run Simulation Action Button */}
      <div className="mt-5 flex items-center justify-between">
        <span className="text-xs text-slate-400">Model: student360_xgb_v2_real_features</span>
        <button
          onClick={handleRunSimulation}
          disabled={loading}
          className="px-5 py-2.5 bg-sky-600 hover:bg-sky-700 text-white rounded-xl text-sm font-semibold shadow-md shadow-sky-500/20 transition-all flex items-center space-x-2 disabled:opacity-50"
        >
          {loading ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Simulating...</span>
            </>
          ) : (
            <>
              <span>Run Counterfactual Simulation</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>

      {/* Simulation Result Comparison Box */}
      {simulationResult && (
        <div className="mt-5 p-4 rounded-xl bg-gradient-to-r from-sky-50 to-indigo-50 border border-sky-200 animate-fadeIn">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-4">
              <div>
                <span className="text-xs font-medium text-slate-500 block">Baseline Risk</span>
                <span className="text-2xl font-bold text-slate-700">{simulationResult.original_risk}</span>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400" />
              <div>
                <span className="text-xs font-medium text-slate-500 block">Simulated Risk</span>
                <span className={`text-2xl font-extrabold ${simulationResult.simulated_risk < 35 ? 'text-emerald-600' : simulationResult.simulated_risk < 65 ? 'text-amber-600' : 'text-red-600'}`}>
                  {simulationResult.simulated_risk}
                </span>
              </div>
              <div className="pl-4 border-l border-sky-200">
                <span className="text-xs font-medium text-slate-500 block">Risk Reduction</span>
                <span className={`text-sm font-bold flex items-center ${riskDiff <= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
                  {riskDiff <= 0 ? <ArrowDown className="w-4 h-4 mr-0.5" /> : '+'}{riskDiff} pts
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="inline-block px-2.5 py-1 bg-white/90 text-indigo-700 text-xs font-semibold rounded-lg border border-indigo-200 shadow-sm">
                {simulationResult.simulation_type || 'model_based_counterfactual'}
              </span>
            </div>
          </div>
        </div>
      )}

      {error && (
        <div className="mt-4 p-3 bg-red-50 text-red-700 border border-red-200 rounded-xl text-xs flex items-center space-x-2">
          <AlertCircle className="w-4 h-4 text-red-500" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
