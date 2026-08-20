import React from 'react'
import { mockLiveDisruption } from '@/lib/scenarioData'
import { ShipmentDetails } from './ShipmentStage'
import { VesselVoyageDetails } from './VesselVoyageStage'
import { CostBusinessParameters } from './CostBusinessStage'
import { DecisionConstraints } from './ConstraintsStage'
import { DisruptionConfiguration } from './DisruptionStage'

interface ReviewStageProps {
  shipment: ShipmentDetails
  vessel: VesselVoyageDetails
  costs: CostBusinessParameters
  constraints: DecisionConstraints
  disruption: DisruptionConfiguration
  setStage: (stage: number) => void
}

export default function ReviewStage({ shipment, vessel, costs, constraints, disruption, setStage }: ReviewStageProps) {
  return (
    <div className="space-y-6">
      <div>
        <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">STEP 06 / 06</span>
        <h2 className="text-xl font-semibold text-[#171717]">Review Scenario Parameters</h2>
        <p className="mt-1 text-xs text-[#6B7280]">Review all configured inputs and constraints before launching the multi-agent decision solver.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#F3F4F6]">
            <h3 className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">SHIPMENT SPECIFICATION</h3>
            <button onClick={() => setStage(1)} className="text-[11px] font-semibold text-[#1677FF] hover:underline">EDIT</button>
          </div>
          <div className="space-y-2 text-xs divide-y divide-[#F3F4F6]">
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Shipment ID</span> <strong className="font-mono text-[#171717]">{shipment.id}</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Cargo Classification</span> <strong className="text-[#171717]">{shipment.cargoType}</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Origin Port</span> <strong className="text-[#171717]">{shipment.originPort}</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Destination Port</span> <strong className="text-[#171717]">{shipment.destinationPort}</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Priority Level</span> <strong className="text-[#1677FF]">{shipment.priority}</strong></p>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#F3F4F6]">
            <h3 className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">VESSEL & VOYAGE</h3>
            <button onClick={() => setStage(2)} className="text-[11px] font-semibold text-[#1677FF] hover:underline">EDIT</button>
          </div>
          <div className="space-y-2 text-xs divide-y divide-[#F3F4F6]">
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Vessel Registration</span> <strong className="font-mono text-[#171717]">{vessel.vesselId}</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Vessel Type</span> <strong className="text-[#171717]">{vessel.vesselType}</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Current Coordinates</span> <strong className="font-mono text-[#171717]">18.923° N, 72.831° E</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">AIS Beacon Status</span> <strong className="text-[#16A34A]">Live (Stream Synced)</strong></p>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#F3F4F6]">
            <h3 className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">COST & FINANCIAL EXPOSURE</h3>
            <button onClick={() => setStage(3)} className="text-[11px] font-semibold text-[#1677FF] hover:underline">EDIT</button>
          </div>
          <div className="space-y-2 text-xs divide-y divide-[#F3F4F6]">
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Fuel Rate</span> <strong className="font-mono text-[#171717]">₹{costs.fuelCost.toLocaleString()}/ton</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Delay Penalty</span> <strong className="font-mono text-[#171717]">₹{costs.delayPenalty.toLocaleString()}/day</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Max Reroute Budget</span> <strong className="font-mono text-[#171717]">₹{costs.maxAdditionalBudget.toLocaleString()}</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Factory Disruption Risk</span> <strong className="font-mono text-[#EF4444]">₹{costs.estimatedBusinessLoss.toLocaleString()}</strong></p>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#F3F4F6]">
            <h3 className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">DECISION CONSTRAINTS</h3>
            <button onClick={() => setStage(4)} className="text-[11px] font-semibold text-[#1677FF] hover:underline">EDIT</button>
          </div>
          <div className="space-y-2 text-xs divide-y divide-[#F3F4F6]">
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Max Acceptable Delay</span> <strong className="font-mono text-[#171717]">{constraints.maxAcceptableDelay} days</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Risk Tolerance</span> <strong className="text-[#171717]">{constraints.riskTolerance}</strong></p>
            <p className="flex justify-between py-1"><span className="text-[#6B7280]">Primary Optimization Goal</span> <strong className="text-[#171717]">{constraints.primaryObjective}</strong></p>
          </div>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm md:col-span-2">
          <div className="flex justify-between items-center mb-3 pb-2 border-b border-[#F3F4F6]">
            <h3 className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">DISRUPTION CONDITION ({disruption.mode})</h3>
            <button onClick={() => setStage(5)} className="text-[11px] font-semibold text-[#1677FF] hover:underline">EDIT</button>
          </div>
          {disruption.mode === 'LIVE' ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-[#F7F7F5] p-3 rounded-lg border border-[#E5E7EB]">
              <div><span className="text-[#6B7280] block text-[10px] uppercase font-mono">Detected Event</span> <strong className="text-[#171717]">{mockLiveDisruption.type}</strong></div>
              <div><span className="text-[#6B7280] block text-[10px] uppercase font-mono">Severity Level</span> <strong className="text-[#EF4444]">{mockLiveDisruption.severity}</strong></div>
              <div><span className="text-[#6B7280] block text-[10px] uppercase font-mono">Radar Confidence</span> <strong className="text-[#171717]">{mockLiveDisruption.confidence}%</strong></div>
              <div><span className="text-[#6B7280] block text-[10px] uppercase font-mono">Atmospheric Data</span> <strong className="text-[#171717]">Wind {mockLiveDisruption.windSpeed} km/h • Wave {mockLiveDisruption.waveHeight}m</strong></div>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs bg-[#F7F7F5] p-3 rounded-lg border border-[#E5E7EB]">
              <div><span className="text-[#6B7280] block text-[10px] uppercase font-mono">Simulated Anomaly</span> <strong className="text-[#171717]">{disruption.type}</strong></div>
              <div><span className="text-[#6B7280] block text-[10px] uppercase font-mono">Severity Level</span> <strong className="text-[#EF4444]">{disruption.severity}</strong></div>
              <div><span className="text-[#6B7280] block text-[10px] uppercase font-mono">Duration Slip</span> <strong className="text-[#171717]">{disruption.duration} days</strong></div>
              <div><span className="text-[#6B7280] block text-[10px] uppercase font-mono">Simulation Mode</span> <strong className="text-[#1677FF]">Monte Carlo Digital Twin</strong></div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
