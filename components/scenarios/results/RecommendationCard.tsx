import React from 'react'
import { CheckCircle2, Zap, Send, ShieldCheck, ArrowRight } from 'lucide-react'
import { AnalysisResult } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface RecommendationCardProps {
  result: AnalysisResult
}

export default function RecommendationCard({ result }: RecommendationCardProps) {
  const rec = result.recommendation
  const lossAvoidedFormatted = (rec.lossAvoided / 100000).toFixed(1)
  const additionalCostFormatted = (rec.additionalCost / 100000).toFixed(1)

  return (
    <section>
      <div className="rounded-2xl bg-[#1D1D1F] text-white p-6 md:p-8 shadow-sm">
        <div>
          <div className="flex items-center justify-between gap-3 mb-2 flex-wrap">
            <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">
              SUPERVISOR ORCHESTRATOR DECISION
            </span>
            <span className="rounded bg-white/10 px-2 py-0.5 text-[10px] font-mono text-white">
              Confidence: {rec.confidence}%
            </span>
          </div>

          <h2 className="text-2xl font-semibold tracking-tight text-white mb-6">
            {rec.routeTitle}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-6 border-b border-white/10 mb-6">
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-mono mb-1">Expected Delay</p>
              <p className="text-xl font-semibold text-white">+{rec.expectedDelay} days</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-mono mb-1">Additional Cost</p>
              <p className="text-xl font-semibold text-white">₹{additionalCostFormatted}L</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-mono mb-1">Corridor Risk</p>
              <p className="text-xl font-semibold text-[#16A34A]">{rec.risk}</p>
            </div>
            <div>
              <p className="text-[10px] text-gray-400 uppercase font-mono mb-1">Loss Avoided</p>
              <p className="text-xl font-semibold text-[#16A34A]">₹{lossAvoidedFormatted}L</p>
            </div>
          </div>

          <div className="max-w-3xl">
            <h3 className="text-xs font-semibold text-gray-300 uppercase tracking-wider font-mono mb-3">
              Decision Rationale:
            </h3>
            <ul className="space-y-2 mb-6 text-xs text-gray-200 leading-relaxed">
              {rec.reason.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <CheckCircle2 className="size-4 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
            <button 
              onClick={() => alert(`Reroute Protocol Activated: ${rec.routeTitle}. Vessel AIS course adjusted and Port Authority EDI dispatched.`)}
              className="px-5 py-2.5 rounded-lg bg-[#1677FF] text-xs font-semibold text-white shadow-sm hover:bg-[#076ecf] transition flex items-center gap-2"
            >
              Execute Autonomous Reroute <CheckCircle2 className="size-3.5" />
            </button>
            <button 
              onClick={() => alert('Dispatched to Supervisor Escalation Queue for manual sign-off.')}
              className="px-5 py-2.5 rounded-lg border border-white/20 text-xs font-semibold text-white hover:bg-white/10 transition"
            >
              Escalate to Port Manager
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
