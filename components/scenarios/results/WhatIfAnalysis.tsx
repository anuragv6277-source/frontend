import React from 'react'
import { ShieldCheck, ArrowRight } from 'lucide-react'
import { AnalysisResult } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface WhatIfAnalysisProps {
  result: AnalysisResult
}

export default function WhatIfAnalysis({ result }: WhatIfAnalysisProps) {
  const altA = result.currentRoute
  const altB = result.alternativeRoutes[0]
  const altC = result.alternativeRoutes[1]

  return (
    <section className="space-y-4">
      <div>
        <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">WHAT-IF STOCHASTIC ENGINE</span>
        <h2 className="text-lg font-semibold text-[#171717]">Comparative Strategy Trade-Offs</h2>
        <p className="mt-0.5 text-xs text-[#6B7280]">
          Compare expected operational outcomes across 3 distinct recovery approaches.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Option A */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">OPTION A</span>
              <StatusBadge label="HIGH RISK" variant="danger" size="sm" />
            </div>
            <h4 className="text-sm font-semibold text-[#171717]">Continue Current Route</h4>
            <p className="text-[11px] text-[#6B7280] mt-1">Direct transit through active cyclone corridor.</p>
          </div>

          <div className="space-y-2 text-xs mt-4 pt-3 border-t border-[#F3F4F6]">
            <p className="flex justify-between"><span className="text-[#6B7280]">Expected Delay</span> <strong className="text-[#EF4444]">+{altA.delay} days</strong></p>
            <p className="flex justify-between"><span className="text-[#6B7280]">Demurrage Cost</span> <strong className="font-mono text-[#171717]">₹{(altA.cost / 100000).toFixed(1)}L</strong></p>
            <p className="flex justify-between"><span className="text-[#6B7280]">Stockout Exposure</span> <strong className="text-[#EF4444]">{altA.stockout}</strong></p>
          </div>
        </div>

        {/* Option B — Recommended */}
        <div className="rounded-xl border-2 border-[#1677FF] bg-blue-50/20 p-5 shadow-sm flex flex-col justify-between relative">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">OPTION B</span>
              <StatusBadge label="OPTIMAL" variant="info" size="sm" />
            </div>
            <h4 className="text-sm font-semibold text-[#171717]">Divert to Port of Kobe</h4>
            <p className="text-[11px] text-[#6B7280] mt-1">Southern bypass with available berth capacity.</p>
          </div>

          <div className="space-y-2 text-xs mt-4 pt-3 border-t border-blue-100">
            <p className="flex justify-between"><span className="text-[#6B7280]">Expected Delay</span> <strong className="text-[#F59E0B]">+{altB.delay} days</strong></p>
            <p className="flex justify-between"><span className="text-[#6B7280]">Reroute Cost</span> <strong className="font-mono text-[#171717]">₹{(altB.cost / 100000).toFixed(1)}L</strong></p>
            <p className="flex justify-between"><span className="text-[#6B7280]">Stockout Exposure</span> <strong className="text-[#16A34A] font-semibold">ELIMINATED</strong></p>
          </div>
        </div>

        {/* Option C */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">OPTION C</span>
              <StatusBadge label="MODERATE" variant="warning" size="sm" />
            </div>
            <h4 className="text-sm font-semibold text-[#171717]">Wait at Anchor</h4>
            <p className="text-[11px] text-[#6B7280] mt-1">Hold in safe anchorage until storm clears.</p>
          </div>

          <div className="space-y-2 text-xs mt-4 pt-3 border-t border-[#F3F4F6]">
            <p className="flex justify-between"><span className="text-[#6B7280]">Expected Delay</span> <strong className="text-[#F59E0B]">+{altC.delay} days</strong></p>
            <p className="flex justify-between"><span className="text-[#6B7280]">Anchorage Cost</span> <strong className="font-mono text-[#171717]">₹{(altC.cost / 100000).toFixed(1)}L</strong></p>
            <p className="flex justify-between"><span className="text-[#6B7280]">Stockout Exposure</span> <strong className="text-[#F59E0B]">POSSIBLE</strong></p>
          </div>
        </div>
      </div>
    </section>
  )
}
