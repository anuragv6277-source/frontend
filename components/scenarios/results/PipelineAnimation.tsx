import React from 'react'
import { CheckCircle2 } from 'lucide-react'

const PIPELINE_STEPS = [
  { id: 1, label: 'DATA TELEMETRY INGESTION', details: ['AIS satellite telemetry', 'Open-Meteo marine radar', 'Port berth queues'] },
  { id: 2, label: 'DISRUPTION DETECTION', details: ['Weather swell & wind anomaly evaluated'] },
  { id: 3, label: 'MACHINE LEARNING INFERENCE', details: ['XGBoost disruption probability', 'LightGBM ETA schedule slip'] },
  { id: 4, label: 'SUPPLY-CHAIN IMPACT FORECAST', details: ['Downstream SKU stockout risk', 'Factory line exposure computed'] },
  { id: 5, label: 'RECOVERY TRAJECTORY GENERATION', details: ['Alternative berth ports', 'Alternative nautical corridors'] },
  { id: 6, label: 'WHAT-IF MONTE CARLO SIMULATION', details: ['500 stochastic permutations analyzed'] },
  { id: 7, label: 'OR-TOOLS CP-SAT CONSTRAINT SOLVER', details: ['Cost, Delay, Risk, and Stockout trade-off solved'] },
  { id: 8, label: 'FINAL SUPERVISOR RECOMMENDATION', details: ['Approved reroute protocol & Port Notice drafted'] },
]

interface PipelineAnimationProps {
  activeStep: number
}

export default function PipelineAnimation({ activeStep }: PipelineAnimationProps) {
  return (
    <div className="flex flex-col items-center max-w-md mx-auto py-8">
      <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono mb-1">
        INFERENCE PIPELINE ACTIVE
      </span>
      <h1 className="text-xl font-semibold text-[#171717] mb-1 text-center">Running FlowForge Decision Pipeline</h1>
      <p className="text-xs text-[#6B7280] mb-10 text-center">Multi-agent decision engine is evaluating your scenario.</p>

      <div className="w-full space-y-4">
        {PIPELINE_STEPS.map((step, idx) => {
          const isActive = activeStep === idx
          const isComplete = activeStep > idx

          return (
            <div key={step.id} className="relative">
              {idx !== PIPELINE_STEPS.length - 1 && (
                <div className={`absolute left-[11px] top-6 bottom-[-16px] w-[2px] transition-colors duration-500 ${isComplete ? 'bg-[#16A34A]' : 'bg-[#E5E7EB]'}`} />
              )}
              <div className="flex gap-4">
                <div className={`relative z-10 flex size-6 shrink-0 items-center justify-center rounded-full border-2 bg-white transition-colors duration-300 ${
                  isComplete ? 'border-[#16A34A] text-[#16A34A]' : isActive ? 'border-[#1677FF] text-[#1677FF] animate-pulse' : 'border-[#E5E7EB] text-transparent'
                }`}>
                  {isComplete ? <CheckCircle2 className="size-4" /> : <div className={`size-2 rounded-full ${isActive ? 'bg-[#1677FF]' : 'bg-transparent'}`} />}
                </div>
                <div className={`pt-0.5 pb-2 transition-opacity duration-300 ${isComplete || isActive ? 'opacity-100' : 'opacity-40'}`}>
                  <p className={`text-xs font-semibold font-mono tracking-wide ${isActive ? 'text-[#1677FF]' : isComplete ? 'text-[#171717]' : 'text-[#6B7280]'}`}>
                    {step.label}
                  </p>
                  {(isComplete || isActive) && step.details.length > 0 && (
                    <div className="mt-1.5 space-y-1">
                      {step.details.map((detail, dIdx) => (
                        <p key={dIdx} className="flex items-center gap-1.5 text-[11px] text-[#6B7280]">
                          <CheckCircle2 className={`size-3 ${isComplete ? 'text-[#16A34A]' : 'text-[#9CA3AF]'}`} /> {detail}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
