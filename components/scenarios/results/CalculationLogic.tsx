'use client'

import React, { useState } from 'react'
import { ChevronDown, Code2, Database } from 'lucide-react'
import { AnalysisResult } from '@/lib/types'

interface CalculationLogicProps {
  result: AnalysisResult
}

export default function CalculationLogic({ result }: CalculationLogicProps) {
  const [showLogic, setShowLogic] = useState(false)

  return (
    <section className="space-y-4">
      <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-hidden shadow-sm">
        <button
          onClick={() => setShowLogic(!showLogic)}
          className="w-full flex items-center justify-between p-4 text-left hover:bg-[#F7F7F5] transition"
        >
          <div className="flex items-center gap-2">
            <Code2 className="size-4 text-[#1677FF]" />
            <span className="text-xs font-semibold text-[#171717]">HOW WAS THIS ROUTE CALCULATED? (OR-TOOLS CP-SAT)</span>
          </div>
          <ChevronDown className={`size-4 text-[#6B7280] transition-transform duration-200 ${showLogic ? 'rotate-180' : ''}`} />
        </button>

        {showLogic && (
          <div className="p-5 pt-0 border-t border-[#E5E7EB] bg-[#F7F7F5]">
            <div className="mt-4 max-w-3xl space-y-4 text-xs">
              <p className="text-[#6B7280] leading-relaxed">
                FlowForge evaluates nautical recovery routes using a multi-objective constraint programming formulation executed via <strong>Google OR-Tools CP-SAT</strong>. The solver optimizes for minimal financial loss and schedule slip subject to strict business boundaries.
              </p>

              <div className="bg-white p-4 rounded-lg border border-[#E5E7EB] font-mono text-[11px] text-[#171717] space-y-3">
                <div>
                  <span className="text-[#1677FF] font-semibold">// Objective Function</span>
                  <p className="mt-1 text-[#171717]">Minimize: W_cost · ΔCost + W_delay · ΔETA + W_risk · DisruptionProb + W_stockout · StockoutExposure</p>
                </div>

                <div>
                  <span className="text-[#1677FF] font-semibold">// Subject to Hard Constraints</span>
                  <div className="mt-1 text-[#6B7280] pl-3 space-y-0.5 border-l-2 border-[#1677FF]/30">
                    <p>1. AdditionalCost ≤ MaxBudgetThreshold (₹10.0L)</p>
                    <p>2. ETASlip ≤ MaxAcceptableDelayDays (2.0 days)</p>
                    <p>3. DestinationPortBerthQueue ≤ AvailableHarborCapacity (31h max)</p>
                    <p>4. VesselDraft ≤ TerminalChannelDepth (14.5m)</p>
                    <p>5. FactorySafetyBufferDays ≥ MinimumRequiredLeadTime (3 days)</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-[10px] font-mono text-[#6B7280]">
                <span>Solver: Google OR-Tools v9.8 CP-SAT • Convergence: 64ms • Feasible Solutions Found: 3</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Data Sources Footer */}
      <div className="flex flex-wrap items-center gap-2 text-[10px] text-[#6B7280] uppercase font-mono pt-1">
        <span className="font-semibold text-[#171717]">DATA TELEMETRY SOURCES:</span>
        {result.dataSources.map(source => (
          <span key={source} className="bg-white border border-[#E5E7EB] px-2 py-0.5 rounded text-[#171717]">
            {source}
          </span>
        ))}
      </div>
    </section>
  )
}
