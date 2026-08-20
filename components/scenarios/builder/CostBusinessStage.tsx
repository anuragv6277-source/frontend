import React from 'react'

export interface CostBusinessParameters {
  fuelCost: number
  fuelConsumption: number
  delayPenalty: number
  portHandlingCost: number
  alternativePortCost: number
  maxAdditionalBudget: number
  emergencyTransportCost: number
  estimatedBusinessLoss: number
}

interface CostBusinessStageProps {
  costs: CostBusinessParameters
  setCosts: (costs: CostBusinessParameters) => void
}

export default function CostBusinessStage({ costs, setCosts }: CostBusinessStageProps) {
  return (
    <div className="space-y-5">
      <div>
        <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">STEP 03 / 06</span>
        <h2 className="text-xl font-semibold text-[#171717]">Cost & Business Parameters</h2>
        <p className="mt-0.5 text-xs text-[#6B7280]">Configure enterprise demurrage rates, bunker fuel consumption, and financial exposure limits.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Fuel Rate (INR/ton)</label>
          <input 
            type="number" 
            value={costs.fuelCost}
            onChange={(e) => setCosts({...costs, fuelCost: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Fuel Consumption (tons/day)</label>
          <input 
            type="number" 
            value={costs.fuelConsumption}
            onChange={(e) => setCosts({...costs, fuelConsumption: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Delay Penalty (INR/day)</label>
          <input 
            type="number" 
            value={costs.delayPenalty}
            onChange={(e) => setCosts({...costs, delayPenalty: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Port Berth Handling (INR)</label>
          <input 
            type="number" 
            value={costs.portHandlingCost}
            onChange={(e) => setCosts({...costs, portHandlingCost: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Alternative Port Handling (INR)</label>
          <input 
            type="number" 
            value={costs.alternativePortCost}
            onChange={(e) => setCosts({...costs, alternativePortCost: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Maximum Additional Budget (INR)</label>
          <input 
            type="number" 
            value={costs.maxAdditionalBudget}
            onChange={(e) => setCosts({...costs, maxAdditionalBudget: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Emergency Secondary Transport (INR)</label>
          <input 
            type="number" 
            value={costs.emergencyTransportCost}
            onChange={(e) => setCosts({...costs, emergencyTransportCost: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Stockout Factory Loss (INR)</label>
          <input 
            type="number" 
            value={costs.estimatedBusinessLoss}
            onChange={(e) => setCosts({...costs, estimatedBusinessLoss: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
      </div>
    </div>
  )
}
