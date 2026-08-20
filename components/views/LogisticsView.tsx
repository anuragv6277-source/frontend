'use client'

import React, { useState } from 'react'
import { Ship, Navigation, Plus, MapPin, Radio, ShieldCheck, Gauge, ArrowRight } from 'lucide-react'
import { ShipmentItem } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface LogisticsViewProps {
  shipments: ShipmentItem[]
  onSelectShipment: (shipment: ShipmentItem) => void
  onCreateShipment: (shipment: ShipmentItem) => void
}

export default function LogisticsView({ shipments, onSelectShipment, onCreateShipment }: LogisticsViewProps) {
  const [selectedVessel, setSelectedVessel] = useState<ShipmentItem>(shipments[0])
  const [isCreating, setIsCreating] = useState(false)

  // Form State
  const [vesselName, setVesselName] = useState('')
  const [origin, setOrigin] = useState('Jawaharlal Nehru Port (Mumbai, IN)')
  const [destination, setDestination] = useState('Port of Yokohama (JP)')
  const [capacityTeu, setCapacityTeu] = useState(3500)
  const [speedKnots, setSpeedKnots] = useState(17.5)

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!vesselName.trim()) return

    const newShipment: ShipmentItem = {
      id: `SH-${Math.floor(1000 + Math.random() * 9000)}`,
      trackingId: `TRK-2026-00${shipments.length + 1}`,
      vesselName: vesselName.trim(),
      vesselType: 'Post-Panamax Container Carrier',
      origin: origin.trim(),
      destination: destination.trim(),
      eta: 'Dec 05, 2026 18:00 UTC',
      speedKnots: Number(speedKnots),
      capacityTeu: Number(capacityTeu),
      status: 'On Schedule',
      disruptionProbability: 15,
      riskLevel: 'LOW',
      cargoValue: 32000000,
      cargoDescription: 'Standard Industrial Freight',
      lastUpdated: 'Just now (Manual Entry)',
      vessel: vesselName.trim(),
      speed: `${speedKnots} kn`,
      containers: Number(capacityTeu),
      riskFactor: 15
    }

    onCreateShipment(newShipment)
    setSelectedVessel(newShipment)
    setIsCreating(false)
    setVesselName('')
  }

  const getStatusVariant = (status: string) => {
    if (status === 'Delayed') return 'danger'
    if (status === 'At Risk') return 'warning'
    return 'success'
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">MARITIME AIS FLEET</span>
          <h2 className="mt-1 text-xl font-semibold text-[#171717]">Logistics & Fleet Operations</h2>
          <p className="text-xs text-[#6B7280]">Real-time Class-A satellite AIS telemetry, voyage disruption risk, and corridor routing.</p>
        </div>

        <button 
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-black transition self-start sm:self-auto"
        >
          <Plus className="size-3.5" /> Register Sea Voyage
        </button>
      </div>

      {/* Fleet Summary KPI */}
      <div className="grid gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">ACTIVE VESSELS</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#171717]">{shipments.length} Carriers</p>
          <p className="mt-1 text-xs text-[#16A34A] font-medium">100% AIS beacon coverage active</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">IN-TRANSIT CAPACITY</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#171717]">
            {shipments.reduce((a, c) => a + (c.capacityTeu ?? c.containers ?? 0), 0).toLocaleString()} TEU
          </p>
          <p className="mt-1 text-xs text-[#6B7280]">Active ocean transit cargo</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">AVERAGE SPEED</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#1677FF]">16.8 Knots</p>
          <p className="mt-1 text-xs text-[#16A34A]">Optimal hydrodynamic fuel burn</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">AT-RISK VOYAGES</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#F59E0B]">
            {shipments.filter(s => s.status !== 'On Schedule').length} Voyages
          </p>
          <p className="mt-1 text-xs text-[#F59E0B] font-medium">Corridor weather recovery active</p>
        </div>
      </div>

      {/* Main Logistics Grid */}
      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.9fr]">
        
        {/* Active Voyages List */}
        <div className="space-y-3">
          <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">MONITORED SEA TRANSITS</span>
          
          <div className="space-y-2.5">
            {shipments.map((shipment) => {
              const isSelected = selectedVessel.id === shipment.id
              const vName = shipment.vesselName || shipment.vessel || 'Vessel'
              const vSpeed = shipment.speedKnots ? `${shipment.speedKnots} kn` : shipment.speed
              const vCapacity = shipment.capacityTeu || shipment.containers || 0
              const vRisk = shipment.disruptionProbability ?? shipment.riskFactor ?? 0

              return (
                <div 
                  key={shipment.id}
                  onClick={() => {
                    setSelectedVessel(shipment)
                    onSelectShipment(shipment)
                  }}
                  className={`cursor-pointer rounded-xl border p-4 transition ${
                    isSelected 
                      ? 'border-[#1677FF] bg-white shadow-sm ring-1 ring-[#1677FF]/20' 
                      : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-gray-50 border border-[#E5E7EB]">
                        <Ship className={`size-4 ${isSelected ? 'text-[#1677FF]' : 'text-[#6B7280]'}`} />
                      </div>
                      <div>
                        <h4 className="text-xs font-semibold text-[#171717]">{vName}</h4>
                        <p className="text-[10px] font-mono text-[#6B7280]">{shipment.trackingId} • {shipment.id}</p>
                      </div>
                    </div>

                    <StatusBadge 
                      label={shipment.status} 
                      variant={getStatusVariant(shipment.status)} 
                      size="sm" 
                    />
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 text-xs border-t border-[#F3F4F6] pt-2.5 text-[#6B7280]">
                    <div>
                      <span className="text-[10px] text-[#6B7280] block">Origin</span>
                      <p className="font-medium text-[#171717] truncate">{shipment.origin}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-[#6B7280] block">Destination</span>
                      <p className="font-medium text-[#171717] truncate">{shipment.destination}</p>
                    </div>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#6B7280] pt-1">
                    <span>Speed: <strong className="font-mono text-[#171717]">{vSpeed}</strong></span>
                    <span>Capacity: <strong className="font-mono text-[#171717]">{vCapacity.toLocaleString()} TEU</strong></span>
                    <span>ETA: <strong className="text-[#1677FF]">{shipment.eta}</strong></span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Selected Vessel Telemetry & Inspector */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm self-start">
          <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-3">
            <div>
              <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">TELEMETRY INSPECTOR</span>
              <h3 className="mt-0.5 text-base font-semibold text-[#171717]">
                {selectedVessel.vesselName || selectedVessel.vessel}
              </h3>
            </div>
            <span className="rounded bg-gray-100 px-2 py-0.5 text-[10px] font-mono text-[#6B7280]">
              {selectedVessel.trackingId}
            </span>
          </div>

          <div className="mt-4 space-y-3.5 text-xs">
            <div className="rounded-lg bg-[#F7F7F5] p-3.5 border border-[#E5E7EB]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider font-mono">DISRUPTION PROBABILITY</span>
                <span className={`text-[10px] font-semibold ${
                  (selectedVessel.disruptionProbability ?? selectedVessel.riskFactor ?? 0) > 50 ? 'text-[#EF4444]' : 'text-[#16A34A]'
                }`}>
                  {(selectedVessel.disruptionProbability ?? selectedVessel.riskFactor ?? 0) > 50 ? 'High Corridor Risk' : 'Nominal Transit'}
                </span>
              </div>
              
              <div className="mt-1.5 flex items-baseline gap-2">
                <span className="text-2xl font-semibold tracking-tight text-[#171717]">
                  {selectedVessel.disruptionProbability ?? selectedVessel.riskFactor ?? 0}%
                </span>
                <span className="text-[11px] text-[#6B7280]">weather & dwell exposure</span>
              </div>

              <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                <div 
                  className={`h-full ${
                    (selectedVessel.disruptionProbability ?? selectedVessel.riskFactor ?? 0) > 50 ? 'bg-[#EF4444]' : 'bg-[#16A34A]'
                  }`}
                  style={{ width: `${selectedVessel.disruptionProbability ?? selectedVessel.riskFactor ?? 0}%` }}
                />
              </div>
            </div>

            <div className="space-y-2 text-xs divide-y divide-[#F3F4F6]">
              <div className="flex justify-between py-1.5">
                <span className="text-[#6B7280]">Vessel Classification</span>
                <strong className="text-[#171717]">{selectedVessel.vesselType || 'Container Carrier'}</strong>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#6B7280]">Carried Cargo Value</span>
                <strong className="font-mono text-[#171717]">₹{(selectedVessel.cargoValue ? selectedVessel.cargoValue / 10000000 : 4.2).toFixed(1)} Cr</strong>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#6B7280]">Telemetry Stream</span>
                <span className="text-[#16A34A] font-medium flex items-center gap-1">
                  <span className="size-1.5 rounded-full bg-[#16A34A] animate-ping" /> Live (AIS Class A)
                </span>
              </div>
              <div className="flex justify-between py-1.5">
                <span className="text-[#6B7280]">Estimated Schedule</span>
                <strong className="text-[#1677FF]">{selectedVessel.eta}</strong>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E5E7EB] space-y-2">
              <a 
                href="/scenarios/new"
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-[#1677FF] py-2 text-xs font-semibold text-white hover:bg-[#076ecf] transition"
              >
                <Navigation className="size-3.5" /> Re-optimize Route (OR-Tools)
              </a>
              <button 
                onClick={() => alert(`AIS telemetry stream refresh requested for ${selectedVessel.vesselName || selectedVessel.vessel}. Latency: 42ms.`)}
                className="w-full flex items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-white py-2 text-xs font-medium text-[#171717] hover:bg-[#F7F7F5] transition"
              >
                <Radio className="size-3.5 text-[#1677FF]" /> Request Direct AIS Ping
              </button>
            </div>
          </div>
        </div>

      </div>

      {/* Create Voyage Modal */}
      {isCreating && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl">
            <h3 className="text-base font-semibold text-[#171717]">Register Sea Voyage</h3>
            <p className="text-xs text-[#6B7280] mt-0.5">Register a container vessel for AIS tracking & disruption analysis.</p>

            <form onSubmit={handleCreate} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-medium text-[#6B7280] mb-1">Vessel Name</label>
                <input 
                  value={vesselName} 
                  onChange={e => setVesselName(e.target.value)} 
                  placeholder="e.g. MV Pacific Voyager" 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none focus:border-[#1677FF]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#6B7280] mb-1">Origin Port</label>
                <input 
                  value={origin} 
                  onChange={e => setOrigin(e.target.value)} 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-[#6B7280] mb-1">Destination Port</label>
                <input 
                  value={destination} 
                  onChange={e => setDestination(e.target.value)} 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#6B7280] mb-1">Capacity (TEU)</label>
                  <input 
                    type="number"
                    value={capacityTeu} 
                    min={100}
                    onChange={e => setCapacityTeu(Number(e.target.value))} 
                    className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-[#6B7280] mb-1">Target Speed (Knots)</label>
                  <input 
                    type="number"
                    step="0.1"
                    value={speedKnots} 
                    min={5}
                    onChange={e => setSpeedKnots(Number(e.target.value))} 
                    className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-[#E5E7EB]">
                <button 
                  type="button" 
                  onClick={() => setIsCreating(false)} 
                  className="rounded-lg px-4 py-2 text-xs font-medium text-[#6B7280] hover:bg-[#F7F7F5]"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="rounded-lg bg-[#1677FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#076ecf]"
                >
                  Launch Tracking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
