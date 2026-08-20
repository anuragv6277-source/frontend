import React from 'react'
import { AlertTriangle, ShieldCheck, Clock, DollarSign } from 'lucide-react'
import { AnalysisResult } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface DisruptionSummaryProps {
  result: AnalysisResult
}

export default function DisruptionSummary({ result }: DisruptionSummaryProps) {
  const lossAvoidedFormatted = (result.recommendation.lossAvoided / 100000).toFixed(1)

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">DISRUPTION EVALUATION RESULT</span>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">
            Automated Scenario Evaluation
          </h1>
          <p className="mt-1 text-xs text-[#6B7280]">
            Multi-agent pipeline evaluated maritime disruption along {result.disruption.affectedArea}.
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-md bg-white border border-[#E5E7EB] text-[11px] font-mono text-[#6B7280]">
          ID: {result.id}
        </span>
      </div>

      {/* Disruption Risk Card */}
      <div className="rounded-xl border border-red-200/80 bg-red-50/40 p-5 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <StatusBadge label="DISRUPTION DETECTED" variant="danger" pulse size="sm" />
              <span className="text-xs font-semibold text-[#171717]">{result.disruption.type}</span>
            </div>

            <p className="text-[11px] font-mono text-[#6B7280] uppercase">
              AFFECTED CORRIDOR: <strong className="text-[#171717]">{result.disruption.affectedArea}</strong>
            </p>

            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-4xl font-semibold tracking-tight text-[#EF4444]">
                {result.disruption.probability}%
              </span>
              <div className="text-xs text-[#6B7280]">
                <p className="font-semibold text-[#EF4444]">CRITICAL DISRUPTION PROBABILITY</p>
                <p className="text-[11px]">XGBoost ML Classifier confidence: {result.disruption.confidence ?? 91}%</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 self-stretch md:self-auto border-t md:border-t-0 md:border-l border-red-200/60 pt-3 md:pt-0 md:pl-6 text-xs">
            <div className="rounded-lg bg-white/80 border border-red-100 p-3">
              <span className="text-[10px] font-semibold text-[#6B7280] uppercase font-mono block">UNMITIGATED DELAY</span>
              <p className="mt-1 text-lg font-semibold text-[#EF4444]">+{result.predictions.etaSlip} Days</p>
              <p className="text-[10px] text-[#6B7280]">Direct route schedule slip</p>
            </div>
            <div className="rounded-lg bg-white/80 border border-red-100 p-3">
              <span className="text-[10px] font-semibold text-[#6B7280] uppercase font-mono block">EXPOSURE SAVED</span>
              <p className="mt-1 text-lg font-semibold text-[#16A34A]">₹{lossAvoidedFormatted}L</p>
              <p className="text-[10px] text-[#6B7280]">Under optimal diversion</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
