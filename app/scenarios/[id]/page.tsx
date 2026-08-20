'use client'

import React, { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ChevronLeft, CheckCircle2, AlertTriangle } from 'lucide-react'
import { use } from 'react'
import { AnalysisResult, getScenarioById } from '@/lib/scenarioData'
import StatusBadge from '@/components/ui/StatusBadge'

import PipelineAnimation from '@/components/scenarios/results/PipelineAnimation'
import DisruptionSummary from '@/components/scenarios/results/DisruptionSummary'
import RouteComparison from '@/components/scenarios/results/RouteComparison'
import WhatIfAnalysis from '@/components/scenarios/results/WhatIfAnalysis'
import DecisionEvidence from '@/components/scenarios/results/DecisionEvidence'
import FactorsAndConstraints from '@/components/scenarios/results/FactorsAndConstraints'
import RecommendationCard from '@/components/scenarios/results/RecommendationCard'
import CalculationLogic from '@/components/scenarios/results/CalculationLogic'

const TOTAL_PIPELINE_STEPS = 8

export default function ScenarioResultsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { id } = use(params)
  const skipAnimation = searchParams.get('skipAnimation') === 'true'

  const [activeStep, setActiveStep] = useState(skipAnimation ? TOTAL_PIPELINE_STEPS : 0)
  const [analysisComplete, setAnalysisComplete] = useState(skipAnimation)
  const [result, setResult] = useState<AnalysisResult | null>(null)

  // Load result from simulated store
  useEffect(() => {
    const stored = getScenarioById(id)
    setResult(stored)
  }, [id])

  // Animate pipeline steps
  useEffect(() => {
    if (skipAnimation) return
    if (activeStep < TOTAL_PIPELINE_STEPS) {
      const timer = setTimeout(() => setActiveStep(prev => prev + 1), 600)
      return () => clearTimeout(timer)
    } else {
      setTimeout(() => setAnalysisComplete(true), 400)
    }
  }, [activeStep, skipAnimation])

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F7F7F5]">
        <div className="text-center bg-white p-8 rounded-2xl border border-[#E5E7EB] shadow-sm max-w-sm">
          <AlertTriangle className="size-8 text-[#EF4444] mx-auto mb-3" />
          <h2 className="text-base font-semibold text-[#171717]">Scenario Record Not Found</h2>
          <p className="text-xs text-[#6B7280] mt-1">The requested scenario ID does not exist in local session history.</p>
          <button 
            onClick={() => router.push('/scenarios')} 
            className="mt-4 px-4 py-2 rounded-lg bg-[#1D1D1F] text-xs font-semibold text-white hover:bg-black transition"
          >
            Return to Scenario History
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#171717] pb-20">
      {/* Fixed Header */}
      <header className="fixed inset-x-0 top-0 z-50 h-14 bg-white/90 border-b border-[#E5E7EB] backdrop-blur-md flex items-center justify-between px-4 md:px-8">
        <button
          onClick={() => router.push('/scenarios')}
          className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] hover:text-[#171717] transition"
        >
          <ChevronLeft className="size-4" /> SCENARIO HISTORY
        </button>

        {analysisComplete && (
          <StatusBadge label="ANALYSIS COMPLETE" variant="success" size="sm" />
        )}
      </header>

      <div className="mx-auto max-w-[960px] pt-20 px-4 md:px-8">
        {!analysisComplete ? (
          <PipelineAnimation activeStep={activeStep} />
        ) : (
          <div className="space-y-6 animate-in fade-in duration-500">
            <DisruptionSummary result={result} />
            <RouteComparison result={result} />
            <WhatIfAnalysis result={result} />
            <DecisionEvidence result={result} />
            <FactorsAndConstraints result={result} />
            <RecommendationCard result={result} />
            <CalculationLogic result={result} />
          </div>
        )}
      </div>
    </main>
  )
}
