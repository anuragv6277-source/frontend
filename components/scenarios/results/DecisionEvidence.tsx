import React from 'react'
import { AnalysisResult } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'
import { CheckCircle2, ShieldCheck, ArrowRight, Activity, Terminal } from 'lucide-react'

interface DecisionEvidenceProps {
  result: AnalysisResult
}

export default function DecisionEvidence({ result }: DecisionEvidenceProps) {
  // Use structured agent analysis if available, otherwise default to full 8-step chain
  const chain = result.agentAnalysis && result.agentAnalysis.length > 0
    ? result.agentAnalysis
    : [
        {
          agentId: 'AGT-01',
          agentName: 'Risk Detection Agent',
          input: 'Satellite AIS telemetry + Open-Meteo Marine Radar swell model',
          result: 'Category 3 cyclone anomaly detected along Yokohama corridor (Wave 4.8m, Wind 52 km/h).',
          impact: 'Current planned corridor classified as HIGH RISK zone.',
          confidence: 96
        },
        {
          agentId: 'AGT-02',
          agentName: 'Shipment Disruption Predictor',
          input: 'Corridor vector + Vessel speed (18.2 kn) + Swell severity',
          result: '82% Disruption Probability computed on planned route.',
          impact: 'Exceeded 60% threshold; triggered autonomous recovery solver.',
          confidence: 91
        },
        {
          agentId: 'AGT-03',
          agentName: 'ETA Delay Predictor',
          input: 'Weather impact curves + historic vessel resistance matrix',
          result: 'Current route: +6.1 days delay | Kobe diversion: +1.8 days delay.',
          impact: 'Identified 4.3-day schedule advantage via Kobe.',
          confidence: 89
        },
        {
          agentId: 'AGT-04',
          agentName: 'Port Congestion Agent',
          input: 'Berth dwell velocity & crane queues at Yokohama vs Kobe',
          result: 'Yokohama dwell 31h (74% capacity) | Kobe dwell 8h (38% capacity).',
          impact: 'Confirmed Kobe has immediate berth availability.',
          confidence: 93
        },
        {
          agentId: 'AGT-05',
          agentName: 'Inventory Impact Agent',
          input: 'SKU-001 (Automotive ECU) buffer stock (245 units) vs daily factory demand',
          result: 'Current route causes complete stockout on Day 4. Kobe diversion arrives safely on Day 2.',
          impact: 'Eliminated ₹21.3L automotive line shutdown risk.',
          confidence: 95
        },
        {
          agentId: 'AGT-06',
          agentName: 'Cost & Financial Exposure Engine',
          input: 'Bunker fuel differential + Demurrage penalties + Emergency transport',
          result: 'Kobe route adds ₹5.4L fuel/port cost, remaining well within ₹10.0L budget limit.',
          impact: 'Validated economic feasibility and net ₹21.3L savings.',
          confidence: 98
        },
        {
          agentId: 'AGT-07',
          agentName: 'Route Optimization Agent (OR-Tools)',
          input: 'Multi-objective trade-off: min(Cost, Delay, Risk, Stockout) with hard constraints',
          result: 'Optimal Pareto solution: DIVERT TO KOBE (Score 0.92 vs 0.68 Anchor vs 0.31 Current).',
          impact: 'Selected Kobe route as best overall trade-off.',
          confidence: 94
        },
        {
          agentId: 'AGT-08',
          agentName: 'Final Supervisor Recommendation',
          input: 'Consolidated agent outputs + HITL validation rules',
          result: 'DIVERT TO KOBE auto-approved. Port Notice drafted for Harbor Master.',
          impact: 'Execution-ready protocol generated.',
          confidence: 97
        }
      ]

  return (
    <section className="rounded-xl border border-[#E5E7EB] bg-white p-5 md:p-6 shadow-sm">
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3 border-b border-[#F3F4F6] pb-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">
            DECISION REASONING CHAIN
          </span>
          <h2 className="mt-1 text-lg font-semibold text-[#171717]">
            Why did FlowForge choose this route?
          </h2>
          <p className="mt-0.5 text-xs text-[#6B7280]">
            Step-by-step evidence chain from real-time risk detection through mathematical constraint optimization.
          </p>
        </div>
        <StatusBadge label="8-STEP AUDIT TRAIL" variant="info" size="sm" />
      </div>

      <div className="space-y-4">
        {chain.map((step, idx) => (
          <div key={step.agentId || idx} className="flex gap-3.5">
            {/* Step indicator column */}
            <div className="flex flex-col items-center">
              <div className="flex size-6 shrink-0 items-center justify-center rounded-md bg-[#1D1D1F] text-[10px] font-mono font-bold text-white shadow-sm">
                0{idx + 1}
              </div>
              {idx !== chain.length - 1 && <div className="w-px flex-1 bg-[#E5E7EB] my-1" />}
            </div>

            {/* Content box */}
            <div className="flex-1 pb-4">
              <div className="rounded-lg border border-[#E5E7EB] bg-[#F7F7F5] p-3.5 hover:border-[#D1D5DB] transition">
                <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[10px] font-semibold text-[#1677FF]">{step.agentId}</span>
                    <h4 className="text-xs font-semibold text-[#171717]">{step.agentName}</h4>
                  </div>
                  {step.confidence && (
                    <span className="text-[10px] font-mono text-[#16A34A] font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                      {step.confidence}% confidence
                    </span>
                  )}
                </div>

                <div className="space-y-1.5 text-xs">
                  <div>
                    <span className="text-[10px] font-semibold text-[#6B7280] uppercase font-mono">Input Factor:</span>
                    <p className="text-[#6B7280] mt-0.5">{step.input}</p>
                  </div>

                  <div className="pt-1">
                    <span className="text-[10px] font-semibold text-[#6B7280] uppercase font-mono">Inference Result:</span>
                    <p className="font-medium text-[#171717] mt-0.5">{step.result}</p>
                  </div>

                  <div className="pt-1.5 border-t border-[#E5E7EB] flex items-start gap-1.5 text-[#1677FF]">
                    <ArrowRight className="size-3 shrink-0 mt-0.5" />
                    <span className="text-xs font-medium"><strong>Decision Impact:</strong> {step.impact}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
