'use client'

import React from 'react'
import { FileText, Download } from 'lucide-react'

export default function ReportsView() {
  const reports = [
    { id: 'REP-001', title: 'Q4 Global Disruption & Demurrage Audit', category: 'Financial Loss Engine', date: 'Nov 18, 2026', size: '2.4 MB', status: 'Generated', impact: '₹42.8L Risk Saved' },
    { id: 'REP-002', title: 'Port Congestion & Dwell Benchmark Report', category: 'Terminal Operations', date: 'Nov 15, 2026', size: '4.1 MB', status: 'Generated', impact: 'Yokohama 74% load' },
    { id: 'REP-003', title: 'OR-Tools CP-SAT Solver Recovery Synthesis', category: 'Mathematical Solver', date: 'Nov 12, 2026', size: '1.8 MB', status: 'Generated', impact: '3 Route Options Evaluated' },
    { id: 'REP-004', title: 'SKU Stockout Predictive Horizon (30 Days)', category: 'Inventory Intelligence', date: 'Nov 08, 2026', size: '3.2 MB', status: 'Generated', impact: '6 Critical Items Monitored' },
  ]

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">AUDIT & EXPORTS</span>
          <h2 className="mt-1 text-xl font-semibold text-[#171717]">Reports & Decision Logs</h2>
          <p className="text-xs text-[#6B7280]">Executive decision summaries, financial mitigation logs, and ML performance reports.</p>
        </div>

        <button 
          onClick={() => alert('Generating Executive Disruption Summary PDF...')}
          className="flex items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-black transition self-start sm:self-auto"
        >
          <Download className="size-3.5" /> Export All Reports (PDF)
        </button>
      </div>

      {/* Reports Summary KPI */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">FINANCIAL LOSS MITIGATED</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#16A34A]">₹3.24 Cr</p>
          <p className="mt-1 text-xs text-[#6B7280]">Through OR-Tools automated rerouting</p>
        </div>
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">MODEL PREDICTION ACCURACY</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#1677FF]">94.6%</p>
          <p className="mt-1 text-xs text-[#6B7280]">Across XGBoost & LightGBM inference</p>
        </div>
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">AVG RECOVERY TIME</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#171717]">14.2 Mins</p>
          <p className="mt-1 text-xs text-[#16A34A] font-medium">Reduced from 6.8h manual handling</p>
        </div>
      </div>

      {/* Reports List */}
      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#171717]">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F7F5] text-[10px] font-semibold uppercase tracking-wider text-[#6B7280] font-mono">
              <tr>
                <th className="px-5 py-3">Report Title</th>
                <th className="px-5 py-3">Intelligence Domain</th>
                <th className="px-5 py-3">Key Mitigation / Metric</th>
                <th className="px-5 py-3">Date Generated</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50/70 transition">
                  <td className="px-5 py-3.5">
                    <div className="flex items-center gap-3">
                      <div className="flex size-8 items-center justify-center rounded-lg bg-gray-50 border border-[#E5E7EB] text-[#1677FF]">
                        <FileText className="size-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#171717]">{report.title}</p>
                        <p className="text-[10px] font-mono text-[#6B7280]">{report.id} • {report.size}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3.5 text-[#6B7280]">{report.category}</td>
                  <td className="px-5 py-3.5 font-semibold text-[#1677FF]">{report.impact}</td>
                  <td className="px-5 py-3.5 text-[#6B7280]">{report.date}</td>
                  <td className="px-5 py-3.5 text-right">
                    <button 
                      onClick={() => alert(`Downloading ${report.title} (${report.size})...`)}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717] hover:bg-[#F7F7F5] transition"
                    >
                      <Download className="size-3" /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
