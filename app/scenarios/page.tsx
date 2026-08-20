'use client'

import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronLeft, Plus } from 'lucide-react'
import { AnalysisResult, getScenarioHistory } from '@/lib/scenarioData'
import HistoryCard from '@/components/scenarios/history/HistoryCard'

export default function ScenarioHistoryPage() {
  const router = useRouter()
  const [history, setHistory] = useState<AnalysisResult[]>([])

  useEffect(() => {
    setHistory(getScenarioHistory())
  }, [])

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#171717] pb-20">
      {/* Top Header */}
      <header className="fixed inset-x-0 top-0 z-50 h-14 bg-white/90 border-b border-[#E5E7EB] backdrop-blur-md flex items-center px-4 md:px-8">
        <button
          onClick={() => router.push('/dashboard')}
          className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] hover:text-[#171717] transition"
        >
          <ChevronLeft className="size-4" /> FLOWFORGE / DASHBOARD
        </button>
      </header>

      <div className="mx-auto max-w-[960px] pt-20 px-4 md:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-6 gap-4">
          <div>
            <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">
              AUDIT & HISTORICAL EVALUATIONS
            </span>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
              Scenario Evaluation History
            </h1>
            <p className="mt-1 text-xs text-[#6B7280]">
              Review past multi-agent evaluations, loss mitigation decisions, and solver recommendations.
            </p>
          </div>
          
          <button
            onClick={() => router.push('/scenarios/new')}
            className="flex items-center justify-center gap-1.5 rounded-lg bg-[#1D1D1F] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-black transition self-start sm:self-auto"
          >
            <Plus className="size-3.5" /> New Scenario
          </button>
        </div>

        {history.length === 0 ? (
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-12 text-center shadow-sm">
            <p className="text-xs text-[#6B7280]">No past scenarios logged in this session.</p>
          </div>
        ) : (
          <div className="grid gap-3">
            {history.map(scenario => (
              <HistoryCard key={scenario.id} scenario={scenario} />
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
