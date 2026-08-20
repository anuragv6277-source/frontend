import React from 'react'
import { Route, Waves, CircleDot, ArrowRight } from 'lucide-react'
import { AnalysisResult } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface RouteComparisonProps {
  result: AnalysisResult
}

export default function RouteComparison({ result }: RouteComparisonProps) {
  const alt = result.alternativeRoutes[0]
  const current = result.currentRoute

  return (
    <section className="space-y-4">
      <div>
        <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">ROUTE OPTIMIZATION ANALYSIS</span>
        <h2 className="text-lg font-semibold text-[#171717]">Comparative Route Evaluation</h2>
        <p className="mt-0.5 text-xs text-[#6B7280]">
          Compare the primary route against solver-generated recovery corridors based on delay, cost, and stockout risk.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
        
        {/* Synthetic Nautical Route Graphic */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white overflow-hidden shadow-sm flex flex-col justify-between h-[360px]">
          <div className="p-3 border-b border-[#F3F4F6] flex items-center justify-between">
            <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">Nautical Corridor Trajectories</span>
            <StatusBadge label="OR-TOOLS SOLVED" variant="info" size="sm" />
          </div>

          <div className="flex-1 bg-[#EEF2F6] relative flex items-center justify-center p-6">
            <div className="w-full max-w-[280px] aspect-square relative">
              <div className="absolute top-1/4 left-6 flex flex-col items-center">
                <CircleDot className="size-3.5 text-[#171717] fill-white" />
                <span className="text-[10px] font-semibold text-[#171717] mt-1 font-mono">Mumbai (BOM)</span>
              </div>
              <div className="absolute bottom-1/4 right-6 flex flex-col items-center">
                <CircleDot className="size-3.5 text-[#171717] fill-white" />
                <span className="text-[10px] font-semibold text-[#171717] mt-1 font-mono">Yokohama (YOK)</span>
              </div>
              <div className="absolute bottom-1/3 right-1/4 flex flex-col items-center">
                <CircleDot className="size-3.5 text-[#1677FF] fill-white" />
                <span className="text-[10px] font-semibold text-[#1677FF] mt-1 font-mono">Kobe (UKB)</span>
              </div>
              <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 20 25 Q 60 40 85 75" fill="none" stroke="#EF4444" strokeWidth="2" strokeDasharray="4 4" />
                <path d="M 20 25 Q 50 70 70 65 L 85 75" fill="none" stroke="#1677FF" strokeWidth="2.5" />
              </svg>
              <div className="absolute top-[38%] right-[28%] text-[#EF4444]/30 animate-pulse">
                <Waves className="size-14" />
              </div>
            </div>
          </div>

          <div className="bg-white p-3 border-t border-[#E5E7EB] flex items-center justify-center gap-6 text-[10px] font-semibold text-[#6B7280] font-mono uppercase">
            <span className="flex items-center gap-1.5"><span className="w-3 border-b-2 border-[#EF4444] border-dashed" /> Current Route</span>
            <span className="flex items-center gap-1.5"><span className="w-3 border-b-2 border-[#1677FF]" /> Recommended Alternative</span>
            <span className="flex items-center gap-1.5"><Waves className="size-3 text-[#EF4444]" /> Cyclone Zone</span>
          </div>
        </div>

        {/* Route Details Cards */}
        <div className="space-y-3">
          
          {/* Primary Route */}
          <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-[#F3F4F6]">
              <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">CURRENT TRAJECTORY</span>
              <StatusBadge label="HIGH RISK" variant="danger" size="sm" />
            </div>

            <div className="flex items-center gap-2 mb-3">
              <span className="font-semibold text-xs text-[#171717]">Mumbai Port</span>
              <ArrowRight className="size-3 text-[#6B7280]" />
              <span className="font-semibold text-xs text-[#171717]">Yokohama</span>
            </div>

            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
              <div>
                <span className="text-[10px] text-[#6B7280] block font-mono">Distance</span>
                <p className="font-medium text-[#171717]">{current.distance} nm</p>
              </div>
              <div>
                <span className="text-[10px] text-[#6B7280] block font-mono">Expected Delay</span>
                <p className="font-semibold text-[#EF4444]">+{current.delay} days</p>
              </div>
              <div>
                <span className="text-[10px] text-[#6B7280] block font-mono">Stockout Exposure</span>
                <p className="font-semibold text-[#EF4444]">CRITICAL RISK</p>
              </div>
              <div>
                <span className="text-[10px] text-[#6B7280] block font-mono">Disruption Penalty</span>
                <p className="font-medium text-[#171717]">₹{(current.cost / 100000).toFixed(1)}L</p>
              </div>
            </div>
          </div>

          {/* Recommended Alternative */}
          <div className="rounded-xl border-2 border-[#1677FF] bg-blue-50/20 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-blue-100">
              <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">RECOMMENDED RECOVERY ROUTE</span>
              <StatusBadge label="RECOMMENDED" variant="info" size="sm" />
            </div>

            <div className="flex items-center gap-2 mb-3 flex-wrap">
              <span className="font-semibold text-xs text-[#171717]">Mumbai</span>
              <ArrowRight className="size-3 text-[#1677FF]" />
              <span className="font-semibold text-xs text-[#1677FF]">Port of Kobe</span>
              <ArrowRight className="size-3 text-[#1677FF]" />
              <span className="font-semibold text-xs text-[#171717]">Yokohama</span>
            </div>

            <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-xs">
              <div>
                <span className="text-[10px] text-[#6B7280] block font-mono">Distance</span>
                <p className="font-medium text-[#171717]">{alt.distance} nm</p>
              </div>
              <div>
                <span className="text-[10px] text-[#6B7280] block font-mono">Expected Delay</span>
                <p className="font-semibold text-[#F59E0B]">+{alt.delay} days</p>
              </div>
              <div>
                <span className="text-[10px] text-[#6B7280] block font-mono">Stockout Exposure</span>
                <p className="font-semibold text-[#16A34A]">ELIMINATED</p>
              </div>
              <div>
                <span className="text-[10px] text-[#6B7280] block font-mono">Additional Reroute Cost</span>
                <p className="font-medium text-[#171717]">₹{(alt.cost / 100000).toFixed(1)}L</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
