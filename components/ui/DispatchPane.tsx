'use client'

import React from 'react'
import { X, Layers3, Send, Zap, MapPin, Radio, ShieldCheck, ChevronRight } from 'lucide-react'
import { Globe, Marker, Arc } from '@/components/ui/cobe-globe'
import { AnalysisResult } from '@/lib/types'
import StatusBadge from './StatusBadge'

interface DispatchPaneProps {
  onClose?: () => void;
  activeScenario?: AnalysisResult | null;
  onNavigateToMap?: () => void;
  layers: string[];
  onToggleLayer: (layer: string) => void;
}

const globeMarkers: Marker[] = [
  { id: 'mumbai', location: [18.95, 72.95], label: 'Mumbai (BOM)' },
  { id: 'yokohama', location: [35.44, 139.64], label: 'Yokohama (YOK)' },
  { id: 'singapore', location: [1.29, 103.85], label: 'Singapore (SIN)' },
  { id: 'antwerp', location: [51.22, 4.40], label: 'Antwerp (ANR)' },
]

const globeArcs: Arc[] = [
  { id: 'mumbai-yokohama', from: [18.95, 72.95], to: [35.44, 139.64], label: 'Mumbai → Yokohama' },
  { id: 'singapore-antwerp', from: [1.29, 103.85], to: [51.22, 4.40], label: 'Singapore → Antwerp' },
]

export default function DispatchPane({
  onClose,
  activeScenario,
  onNavigateToMap,
  layers,
  onToggleLayer,
}: DispatchPaneProps) {
  const disruptionProbability = activeScenario?.disruption.probability ?? 82
  const etaSlipDays = activeScenario?.predictions.etaSlip ?? 4.2
  const affectedCorridor = activeScenario?.disruption.affectedArea ?? 'YOKOHAMA CORRIDOR'
  const recommendedRoute = activeScenario?.recommendation.routeTitle ?? 'DIVERT TO KOBE'
  const lossAvoidedAmount = activeScenario 
    ? (activeScenario.recommendation.lossAvoided / 100000).toFixed(1) 
    : '21.3'

  return (
    <aside className="w-full md:w-[320px] shrink-0 rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-sm flex flex-col max-h-[calc(100vh-6.5rem)] overflow-y-auto">
      {/* Pane Header */}
      <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-3">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">OPERATIONAL CONTEXT</span>
          <h2 className="text-sm font-semibold text-[#171717]">Live Dispatch Brief</h2>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close dispatch pane"
            className="rounded-lg p-1.5 text-[#6B7280] hover:bg-gray-100 transition"
          >
            <X className="size-4" />
          </button>
        )}
      </div>

      <div className="space-y-4 pt-4">
        {/* 3D Earth Globe Widget */}
        <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F7F5] p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">Global Sea Corridors</span>
            <span className="text-[9px] text-[#6B7280]">3D Earth</span>
          </div>

          <div className="relative aspect-square w-full rounded-lg overflow-hidden bg-white border border-[#E5E7EB]">
            <Globe
              markers={globeMarkers}
              arcs={globeArcs}
              markerColor={[0.09, 0.47, 1]}
              baseColor={[0.96, 0.96, 0.96]}
              arcColor={[0.09, 0.47, 1]}
              glowColor={[0.92, 0.95, 1]}
              dark={0}
              speed={0.005}
            />
          </div>

          {onNavigateToMap && (
            <button
              onClick={onNavigateToMap}
              className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg bg-white border border-[#E5E7EB] py-1.5 text-[11px] font-medium text-[#171717] hover:bg-gray-50 transition"
            >
              <MapPin className="size-3 text-[#1677FF]" /> View 2D Port Authority Map
            </button>
          )}
        </div>

        {/* Corridor Risk Card */}
        <div className="rounded-xl border border-red-200/70 bg-red-50/40 p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider font-mono">{affectedCorridor}</span>
            <StatusBadge label="HIGH RISK" variant="danger" size="sm" />
          </div>

          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-semibold tracking-tight text-[#EF4444]">{disruptionProbability}%</span>
            <span className="text-xs text-[#6B7280]">disruption probability</span>
          </div>

          <p className="text-[11px] text-[#6B7280] mt-1">Predicted corridor slip: +{etaSlipDays} days across active voyage.</p>

          <a
            href="/scenarios/new"
            className="mt-3 flex w-full items-center justify-between rounded-lg bg-[#1D1D1F] px-3 py-2 text-xs font-semibold text-white hover:bg-black transition"
          >
            <span>Run New Scenario</span>
            <Zap className="size-3.5 text-[#F59E0B]" />
          </a>
        </div>

        {/* Network Layers Toggles */}
        <div className="rounded-xl border border-[#E5E7EB] p-3 bg-white">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">Telemetry Layers</span>
            <Layers3 className="size-3.5 text-[#6B7280]" />
          </div>

          <div className="space-y-1.5">
            {['VESSELS', 'PORTS', 'ROUTES'].map((layer) => {
              const active = layers.includes(layer)
              return (
                <button
                  key={layer}
                  onClick={() => onToggleLayer(layer)}
                  className="flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-xs text-[#171717] hover:bg-[#F7F7F5] transition"
                >
                  <span className="flex items-center gap-2">
                    <span className={`size-2 rounded-full ${active ? 'bg-[#1677FF]' : 'bg-[#D1D5DB]'}`} />
                    <span className="font-medium text-xs">{layer}</span>
                  </span>
                  <span className={`text-[10px] font-mono font-semibold ${active ? 'text-[#1677FF]' : 'text-[#9CA3AF]'}`}>
                    {active ? 'ON' : 'OFF'}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Port Authority Automated Notice */}
        <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F7F5] p-3.5">
          <div className="flex items-center gap-1.5 mb-1.5">
            <Radio className="size-3 text-[#1677FF]" />
            <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">Port Authority EDI</span>
          </div>

          <p className="text-xs text-[#6B7280] leading-relaxed">
            Harbor Master notified of {recommendedRoute} recovery plan. Net loss avoided computed at ₹{lossAvoidedAmount}L.
          </p>

          <button
            onClick={() => alert(`Official Notice Dispatched to Port Authority Harbor Master (${recommendedRoute} Protocol EDI & SMTP).`)}
            className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#1677FF] hover:underline"
          >
            <Send className="size-3" />
            Dispatch Port EDI Notice
          </button>
        </div>
      </div>
    </aside>
  )
}
