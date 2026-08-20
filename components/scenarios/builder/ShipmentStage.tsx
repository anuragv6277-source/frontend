import React from 'react'
import { Search } from 'lucide-react'

export interface ShipmentDetails {
  id: string
  cargoType: string
  cargoValue: number
  originPort: string
  destinationPort: string
  requiredDeliveryDate: string
  priority: string
  cargoSensitivity: string
}

interface ShipmentStageProps {
  shipment: ShipmentDetails
  setShipment: (shipment: ShipmentDetails) => void
}

export default function ShipmentStage({ shipment, setShipment }: ShipmentStageProps) {
  return (
    <div className="space-y-5">
      <div>
        <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">STEP 01 / 06</span>
        <h2 className="text-xl font-semibold text-[#171717]">Shipment Specification</h2>
        <p className="mt-0.5 text-xs text-[#6B7280]">Define the container consignment, cargo sensitivity, and origin-destination parameters.</p>
      </div>
      
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Shipment Reference</label>
          <input 
            type="text" 
            value={shipment.id}
            onChange={(e) => setShipment({...shipment, id: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition" 
            placeholder="e.g. MF-2051"
          />
        </div>
        
        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Cargo Classification</label>
          <select 
            value={shipment.cargoType}
            onChange={(e) => setShipment({...shipment, cargoType: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
          >
            <option>Consumer Electronics</option>
            <option>Automotive Parts</option>
            <option>Pharmaceuticals</option>
            <option>Food & Beverage</option>
            <option>Machinery</option>
            <option>Raw Materials</option>
            <option>General Cargo</option>
            <option>Other</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Declared Cargo Value (INR)</label>
          <input 
            type="number" 
            value={shipment.cargoValue}
            onChange={(e) => setShipment({...shipment, cargoValue: parseInt(e.target.value) || 0})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Required Delivery Deadline</label>
          <input 
            type="date" 
            value={shipment.requiredDeliveryDate}
            onChange={(e) => setShipment({...shipment, requiredDeliveryDate: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono" 
          />
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Origin Port</label>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 size-3.5 text-[#9CA3AF]" />
            <input 
              type="text" 
              value={shipment.originPort}
              onChange={(e) => setShipment({...shipment, originPort: e.target.value})}
              className="w-full rounded-lg border border-[#E5E7EB] bg-white pl-8 pr-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition" 
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Destination Port</label>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 size-3.5 text-[#9CA3AF]" />
            <input 
              type="text" 
              value={shipment.destinationPort}
              onChange={(e) => setShipment({...shipment, destinationPort: e.target.value})}
              className="w-full rounded-lg border border-[#E5E7EB] bg-white pl-8 pr-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition" 
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Shipment Priority</label>
          <select 
            value={shipment.priority}
            onChange={(e) => setShipment({...shipment, priority: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
          >
            <option>Critical</option>
            <option>High</option>
            <option>Normal</option>
            <option>Low</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Cargo Sensitivity</label>
          <select 
            value={shipment.cargoSensitivity}
            onChange={(e) => setShipment({...shipment, cargoSensitivity: e.target.value})}
            className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
          >
            <option>Time Sensitive</option>
            <option>High Value</option>
            <option>Temperature Sensitive</option>
            <option>Standard</option>
          </select>
        </div>
      </div>
    </div>
  )
}
