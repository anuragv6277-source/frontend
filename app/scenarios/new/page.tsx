'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, ChevronLeft, Zap, CheckCircle2 } from 'lucide-react'
import { getBaseMockAnalysisResult, saveScenarioResult } from '@/lib/scenarioData'
import BuilderProgress from '@/components/scenarios/builder/BuilderProgress'
import ShipmentStage, { ShipmentDetails } from '@/components/scenarios/builder/ShipmentStage'
import VesselVoyageStage, { VesselVoyageDetails } from '@/components/scenarios/builder/VesselVoyageStage'
import CostBusinessStage, { CostBusinessParameters } from '@/components/scenarios/builder/CostBusinessStage'
import ConstraintsStage, { DecisionConstraints } from '@/components/scenarios/builder/ConstraintsStage'
import DisruptionStage, { DisruptionConfiguration } from '@/components/scenarios/builder/DisruptionStage'
import ReviewStage from '@/components/scenarios/builder/ReviewStage'

export default function ScenarioBuilder() {
  const router = useRouter()
  const [stage, setStage] = useState(1)

  const [shipment, setShipment] = useState<ShipmentDetails>({
    id: 'MF-2051',
    cargoType: 'Consumer Electronics',
    cargoValue: 5000000,
    originPort: 'Jawaharlal Nehru Port / Mumbai',
    destinationPort: 'Port of Yokohama',
    requiredDeliveryDate: '2026-11-25',
    priority: 'High',
    cargoSensitivity: 'High Value',
  })

  const [vessel, setVessel] = useState<VesselVoyageDetails>({
    vesselId: 'IMO-9834212',
    vesselType: 'Container Ship (ULCV)',
    departureDate: '2026-11-15',
    currentEta: '2026-11-22',
  })

  const [costs, setCosts] = useState<CostBusinessParameters>({
    fuelCost: 50000,
    fuelConsumption: 80,
    delayPenalty: 150000,
    portHandlingCost: 200000,
    alternativePortCost: 350000,
    maxAdditionalBudget: 1000000,
    emergencyTransportCost: 800000,
    estimatedBusinessLoss: 2000000,
  })

  const [constraints, setConstraints] = useState<DecisionConstraints>({
    maxAcceptableDelay: 2,
    maxAdditionalCost: 1000000,
    riskTolerance: 'Low',
    primaryObjective: 'Minimize Cost',
    secondaryObjective: 'Minimize Risk',
    portRestrictions: 'None',
    vesselRestrictions: 'None',
  })

  const [disruption, setDisruption] = useState<DisruptionConfiguration>({
    mode: 'LIVE',
    type: 'Storm',
    severity: 'Medium',
    windSpeed: 40,
    waveHeight: 3.5,
    swellHeight: 3.5,
    duration: 2,
  })

  const handleNext = () => { if (stage < 6) setStage(stage + 1) }

  const handleBack = () => {
    if (stage > 1) setStage(stage - 1)
    else router.push('/dashboard')
  }

  const handleRunAnalysis = () => {
    const newResult = getBaseMockAnalysisResult()
    if (disruption.mode === 'SIMULATED') {
      newResult.disruption.type = disruption.type
      newResult.disruption.severity = disruption.severity as any
      newResult.disruption.affectedArea = 'SIMULATED CORRIDOR'
      newResult.disruption.mode = 'SIMULATED'
    }
    saveScenarioResult(newResult)
    router.push(`/scenarios/${newResult.id}`)
  }

  const renderStage = () => {
    switch (stage) {
      case 1: return <ShipmentStage shipment={shipment} setShipment={setShipment} />
      case 2: return <VesselVoyageStage vessel={vessel} setVessel={setVessel} originPort={shipment.originPort} destinationPort={shipment.destinationPort} />
      case 3: return <CostBusinessStage costs={costs} setCosts={setCosts} />
      case 4: return <ConstraintsStage constraints={constraints} setConstraints={setConstraints} />
      case 5: return <DisruptionStage disruption={disruption} setDisruption={setDisruption} />
      case 6: return <ReviewStage shipment={shipment} vessel={vessel} costs={costs} constraints={constraints} disruption={disruption} setStage={setStage} />
      default: return null
    }
  }

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#171717] pb-16">
      {/* Top Header */}
      <header className="fixed inset-x-0 top-0 z-50 h-14 bg-white/90 border-b border-[#E5E7EB] backdrop-blur-md flex items-center px-4 md:px-8">
        <button 
          onClick={handleBack} 
          className="flex items-center gap-2 text-xs font-semibold text-[#6B7280] hover:text-[#171717] transition"
        >
          <ChevronLeft className="size-4" /> FLOWFORGE / DASHBOARD
        </button>
      </header>

      <div className="mx-auto max-w-[960px] pt-24 px-4 md:px-8">
        <div className="mb-6 text-center">
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">SCENARIO CONFIGURATION WIZARD</span>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717]">Create Disruption Scenario</h1>
          <p className="mt-1 text-xs text-[#6B7280]">
            Configure shipment, voyage, financial parameters, and disruption conditions for multi-agent optimization.
          </p>
        </div>

        <BuilderProgress currentStage={stage} setStage={setStage} />

        <div className="bg-white rounded-2xl border border-[#E5E7EB] shadow-sm p-6 md:p-8 mb-6 min-h-[420px]">
          {renderStage()}
        </div>

        {/* Wizard Controls */}
        <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-4">
          <div className="flex gap-2">
            <button 
              onClick={handleBack} 
              className="px-4 py-2 rounded-lg border border-[#E5E7EB] bg-white text-xs font-semibold text-[#171717] hover:bg-[#F7F7F5] transition shadow-sm"
            >
              Back
            </button>
          </div>

          {stage < 6 ? (
            <button 
              onClick={handleNext} 
              className="px-5 py-2 rounded-lg bg-[#1677FF] text-xs font-semibold text-white shadow-sm hover:bg-[#076ecf] transition flex items-center gap-1.5"
            >
              Next Step <ArrowRight className="size-3.5" />
            </button>
          ) : (
            <button 
              onClick={handleRunAnalysis} 
              className="px-6 py-2.5 rounded-lg bg-[#1D1D1F] text-xs font-semibold text-white shadow-md hover:bg-black transition flex items-center gap-2"
            >
              Run FlowForge Analysis <Zap className="size-3.5 text-[#F59E0B]" />
            </button>
          )}
        </div>
      </div>
    </main>
  )
}
