'use client'

import React, { useState } from 'react'
import { Building2, Star, Plus, MapPin, Compass, ArrowUpRight } from 'lucide-react'
import { SupplierItem } from '@/lib/types'
import GlobalMap from '@/components/ui/GlobalMap'
import StatusBadge from '@/components/ui/StatusBadge'

interface SuppliersViewProps {
  suppliers: SupplierItem[]
  onAddSupplier: (supplier: SupplierItem) => void
}

export default function SuppliersView({ suppliers, onAddSupplier }: SuppliersViewProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [name, setName] = useState('')
  const [category, setCategory] = useState('Semiconductor & Electronics')
  const [location, setLocation] = useState('Yokohama, Japan')

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return

    const newSupplier: SupplierItem = {
      id: `SUP-0${suppliers.length + 1}`,
      name: name.trim(),
      category: category.trim(),
      rating: 4.8,
      onTimeDeliveryRate: 95.5,
      activeOrders: 5,
      location: location.trim(),
      status: 'Active',
      complianceScore: 98
    }

    onAddSupplier(newSupplier)
    setIsAdding(false)
    setName('')
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">SUPPLIERS & TERMINALS</span>
          <h2 className="mt-1 text-xl font-semibold text-[#171717]">Supplier & Port Authority Directory</h2>
          <p className="text-xs text-[#6B7280]">Partner scorecard, berth dwell compliance, and global terminal network distribution.</p>
        </div>

        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-black transition self-start sm:self-auto"
        >
          <Plus className="size-3.5" /> Add Verified Partner
        </button>
      </div>

      {/* 2D World Map for Global Suppliers and Ports */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between mb-3 px-1">
          <div className="flex items-center gap-2">
            <Compass className="size-4 text-[#1677FF]" />
            <h3 className="text-sm font-semibold text-[#171717]">Global Supplier & Port Authority Network</h3>
          </div>
          <span className="text-xs text-[#6B7280]">
            Interactive Dwell & Geolocation
          </span>
        </div>

        <div className="relative">
          <GlobalMap />
        </div>
      </div>

      {/* Supplier Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {suppliers.map((supplier) => (
          <div key={supplier.id} className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm hover:border-[#D1D5DB] transition flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between">
                <div className="flex size-9 items-center justify-center rounded-lg bg-gray-50 border border-[#E5E7EB] text-[#1677FF]">
                  <Building2 className="size-4" />
                </div>
                <StatusBadge 
                  label={supplier.status} 
                  variant={supplier.status === 'Active' ? 'success' : 'warning'} 
                  size="sm" 
                />
              </div>

              <h3 className="mt-3 text-xs font-semibold text-[#171717] line-clamp-1">{supplier.name}</h3>
              <p className="text-[11px] text-[#6B7280] mt-0.5">{supplier.category} • {supplier.location}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#F3F4F6]">
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[10px] text-[#6B7280] block">Rating</span>
                  <p className="flex items-center gap-1 font-semibold text-[#171717] mt-0.5">
                    <Star className="size-3 fill-[#F59E0B] text-[#F59E0B]" /> {supplier.rating}
                  </p>
                </div>
                <div>
                  <span className="text-[10px] text-[#6B7280] block">On-Time Rate</span>
                  <p className="font-semibold text-[#16A34A] mt-0.5">{supplier.onTimeDeliveryRate}%</p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between pt-2 border-t border-[#F3F4F6] text-[11px]">
                <span className="text-[#6B7280]">Active Orders: <strong className="text-[#171717]">{supplier.activeOrders}</strong></span>
                <button className="flex items-center gap-0.5 text-[#1677FF] font-semibold hover:underline">
                  Dwell <ArrowUpRight className="size-3" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Supplier Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl">
            <h3 className="text-base font-semibold text-[#171717]">Register Supplier / Port</h3>
            <p className="text-xs text-[#6B7280] mt-0.5">Add a maritime logistics partner or terminal authority.</p>

            <form onSubmit={handleCreate} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-medium text-[#6B7280] mb-1">Company / Authority Name</label>
                <input 
                  value={name} 
                  onChange={e => setName(e.target.value)} 
                  placeholder="e.g. Pacific Marine Logistics Ltd" 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none focus:border-[#1677FF]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#6B7280] mb-1">Industry Domain</label>
                <input 
                  value={category} 
                  onChange={e => setCategory(e.target.value)} 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-[#6B7280] mb-1">Primary Port / Hub Location</label>
                <input 
                  value={location} 
                  onChange={e => setLocation(e.target.value)} 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-[#E5E7EB]">
                <button 
                  type="button" 
                  onClick={() => setIsAdding(false)} 
                  className="rounded-lg px-4 py-2 text-xs font-medium text-[#6B7280] hover:bg-[#F7F7F5]"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="rounded-lg bg-[#1677FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#076ecf]"
                >
                  Register Partner
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
