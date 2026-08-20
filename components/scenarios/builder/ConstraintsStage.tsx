import React from 'react'

export interface DecisionConstraints {
  maxAcceptableDelay: number
  maxAdditionalCost: number
  riskTolerance: string
  primaryObjective: string
  secondaryObjective: string
  portRestrictions: string
  vesselRestrictions: string
}

interface ConstraintsStageProps {
  constraints: DecisionConstraints
  setConstraints: (constraints: DecisionConstraints) => void
}

export default function ConstraintsStage({ constraints, setConstraints }: ConstraintsStageProps) {
  return (
    <div className="space-y-5">
      <div>
        <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">STEP 04 / 06</span>
        <h2 className="text-xl font-semibold text-[#171717]">Decision Constraints</h2>
        <p className="mt-0.5 text-xs text-[#6B7280]">Define hard limits that the OR-Tools CP-SAT solver must satisfy when selecting a recovery route.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Max Acceptable Delay (Days)</label>
          <input
            type="number"
            value={constraints.maxAcceptableDelay}
            onChange={(e) => setConstraints({...constraints, maxAcceptableDelay: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono"
          />
          <p className="text-[10px] text-[#6B7280] mt-1">CP-SAT constraint: ETA slip must not exceed this value</p>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Max Additional Budget (INR)</label>
          <input
            type="number"
            value={constraints.maxAdditionalCost}
            onChange={(e) => setConstraints({...constraints, maxAdditionalCost: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono"
          />
          <p className="text-[10px] text-[#6B7280] mt-1">Any route exceeding this is infeasible</p>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Enterprise Risk Tolerance</label>
          <select
            value={constraints.riskTolerance}
            onChange={(e) => setConstraints({...constraints, riskTolerance: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Primary Optimization Objective</label>
          <select
            value={constraints.primaryObjective}
            onChange={(e) => setConstraints({...constraints, primaryObjective: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
          >
            <option>Minimize Cost</option>
            <option>Minimize Delay</option>
            <option>Minimize Risk</option>
            <option>Protect Cargo</option>
            <option>Avoid Stockout</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Secondary Objective</label>
          <select
            value={constraints.secondaryObjective}
            onChange={(e) => setConstraints({...constraints, secondaryObjective: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
          >
            <option>Minimize Cost</option>
            <option>Minimize Delay</option>
            <option>Minimize Risk</option>
            <option>Protect Cargo</option>
            <option>Avoid Stockout</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Port Authority Restrictions</label>
          <input
            type="text"
            value={constraints.portRestrictions}
            onChange={(e) => setConstraints({...constraints, portRestrictions: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
            placeholder="e.g. None, Avoid Port X"
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Vessel Operating Restrictions</label>
          <input
            type="text"
            value={constraints.vesselRestrictions}
            onChange={(e) => setConstraints({...constraints, vesselRestrictions: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
            placeholder="e.g. Min fuel reserve 20%"
          />
        </div>
      </div>
    </div>
  )
}
