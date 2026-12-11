import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import PriorityQueue from './pages/PriorityQueue';
import Student360 from './pages/Student360';
import CohortInsights from './pages/CohortInsights';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Navbar />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<PriorityQueue />} />
          <Route path="/students/:id" element={<Student360 />} />
          <Route path="/cohort" element={<CohortInsights />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="bg-white border-t border-slate-200 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>Student360 Early Warning & Academic Retention Platform</span>
          <span className="font-mono text-[11px] text-slate-400">
            Engine: XGBoost v2 (UCI Benchmark Schema)
          </span>
        </div>
      </footer>
    </div>
  );
}
