'use client'

import React from 'react'
import { useRouter } from 'next/navigation'
import { Calendar, AlertTriangle, ShieldCheck, ArrowRight } from 'lucide-react'
import { AnalysisResult } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface HistoryCardProps {
  scenario: AnalysisResult
}

export default function HistoryCard({ scenario }: HistoryCardProps) {
  const router = useRouter()

  const date = new Date(scenario.createdAt).toLocaleDateString(undefined, {
    year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit',
  })

  const lossAvoidedFormatted = (scenario.recommendation.lossAvoided / 100000).toFixed(1)

  return (
    <div
      onClick={() => router.push(`/scenarios/${scenario.id}?skipAnimation=true`)}
      className="w-full text-left rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm hover:border-[#1677FF] transition cursor-pointer group"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex-1">
          <div className="flex items-center gap-2.5 mb-2">
            <span className="flex items-center gap-1 text-[10px] font-mono text-[#6B7280]">
              <Calendar className="size-3" /> {date}
            </span>
            <span className="font-mono text-[10px] text-[#6B7280] bg-gray-100 px-1.5 py-0.5 rounded">
              {scenario.id}
            </span>
            <StatusBadge label="RESOLVED" variant="success" size="sm" />
          </div>

          <div className="flex items-start gap-3">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#EF4444] border border-red-200 mt-0.5">
              <AlertTriangle className="size-4" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-[#171717]">{scenario.disruption.type}</h3>
              <p className="text-xs text-[#6B7280]">
                {scenario.disruption.affectedArea} • <span className="font-semibold text-[#EF4444]">{scenario.disruption.probability}% Probability</span>
              </p>
            </div>
          </div>
        </div>

        <div className="hidden md:block w-px h-10 bg-[#E5E7EB]" />

        <div className="flex-1">
          <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono block mb-1">
            RECOMMENDED REROUTE
          </span>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="size-3.5 text-[#16A34A]" />
            <span className="text-xs font-semibold text-[#171717]">{scenario.recommendation.routeTitle}</span>
          </div>
          <p className="text-xs text-[#16A34A] font-medium mt-0.5">
            Loss avoided: ₹{lossAvoidedFormatted}L
          </p>
        </div>

        <div className="flex items-center justify-end text-[#1677FF] md:pl-2">
          <span className="text-xs font-semibold mr-1.5 opacity-0 group-hover:opacity-100 transition-opacity">View Results</span>
          <div className="flex size-7 items-center justify-center rounded-lg bg-gray-50 group-hover:bg-[#1677FF] group-hover:text-white transition-colors border border-[#E5E7EB]">
            <ArrowRight className="size-3.5" />
          </div>
        </div>
      </div>
    </div>
  )
}
