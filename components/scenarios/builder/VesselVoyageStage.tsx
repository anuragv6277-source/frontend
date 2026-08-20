import React from 'react'
import { MapPin, ArrowRight } from 'lucide-react'
import StatusBadge from '@/components/ui/StatusBadge'

export interface VesselVoyageDetails {
  vesselId: string
  vesselType: string
  departureDate: string
  currentEta: string
}

interface VesselVoyageStageProps {
  vessel: VesselVoyageDetails
  setVessel: (vessel: VesselVoyageDetails) => void
  originPort: string
  destinationPort: string
}

export default function VesselVoyageStage({ vessel, setVessel, originPort, destinationPort }: VesselVoyageStageProps) {
  return (
    <div className="space-y-5">
      <div>
        <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">STEP 02 / 06</span>
        <h2 className="text-xl font-semibold text-[#171717]">Vessel & Sea Voyage</h2>
        <p className="mt-0.5 text-xs text-[#6B7280]">Select the vessel transponder and synchronize planned trajectory coordinates.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Vessel ID / MMSI</label>
          <input 
            type="text" 
            value={vessel.vesselId}
            onChange={(e) => setVessel({...vessel, vesselId: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Vessel Classification</label>
          <select 
            value={vessel.vesselType}
            onChange={(e) => setVessel({...vessel, vesselType: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
          >
            <option>Container Ship (ULCV)</option>
            <option>Post-Panamax Carrier</option>
            <option>Bulk Carrier</option>
            <option>Tanker</option>
            <option>Ro-Ro Vessel</option>
            <option>General Cargo</option>
          </select>
        </div>
      </div>

      {/* Live AIS Telemetry Box */}
      <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F7F5] p-4">
        <div className="flex items-center justify-between mb-3 border-b border-[#E5E7EB] pb-2">
          <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">
            LIVE AIS SATELLITE TELEMETRY
          </span>
          <StatusBadge label="AIS STREAM LOCKED" variant="success" size="sm" pulse />
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div>
            <p className="text-[10px] text-[#6B7280] font-mono">LATITUDE</p>
            <p className="text-base font-semibold text-[#171717] font-mono mt-0.5">18.923° N</p>
          </div>
          <div>
            <p className="text-[10px] text-[#6B7280] font-mono">LONGITUDE</p>
            <p className="text-base font-semibold text-[#171717] font-mono mt-0.5">72.831° E</p>
          </div>
          <div>
            <p className="text-[10px] text-[#6B7280] font-mono">SPEED OVER GROUND</p>
            <p className="text-base font-semibold text-[#1677FF] font-mono mt-0.5">18.2 knots</p>
          </div>
          <div>
            <p className="text-[10px] text-[#6B7280] font-mono">HEADING</p>
            <p className="text-base font-semibold text-[#171717] font-mono mt-0.5">065° ENE</p>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="md:col-span-2">
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Planned Sea Transit Corridor</label>
          <div className="flex items-center gap-2.5 p-3 rounded-lg bg-white border border-[#E5E7EB] text-xs">
            <MapPin className="size-3.5 text-[#1677FF]" />
            <span className="font-semibold text-[#171717]">{originPort}</span>
            <ArrowRight className="size-3 text-[#9CA3AF]" />
            <span className="font-semibold text-[#171717]">{destinationPort}</span>
          </div>
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Departure Schedule</label>
          <input 
            type="datetime-local" 
            value={vessel.departureDate}
            onChange={(e) => setVessel({...vessel, departureDate: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1 flex justify-between">
            <span>Planned Arrival (ETA)</span>
            <span className="text-[9px] text-[#16A34A] font-semibold font-mono">CALCULATED</span>
          </label>
          <input 
            type="datetime-local" 
            value={vessel.currentEta}
            onChange={(e) => setVessel({...vessel, currentEta: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>
      </div>
    </div>
  )
}
