'use client'

import React, { useState } from 'react'
import { Plus, Search, Box, ArrowUpDown, ShieldAlert, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react'
import { InventoryItem, StockStatus } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface InventoryViewProps {
  items: InventoryItem[]
  onAddItem: (item: InventoryItem) => void
  onUpdateStock: (sku: string, newStock: number) => void
}

export default function InventoryView({ items, onAddItem, onUpdateStock }: InventoryViewProps) {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterCategory, setFilterCategory] = useState('All')
  const [isAdding, setIsAdding] = useState(false)
  
  // Form State
  const [sku, setSku] = useState('')
  const [productName, setProductName] = useState('')
  const [category, setCategory] = useState<string>('Automotive')
  const [quantity, setQuantity] = useState(100)
  const [reorderPoint, setReorderPoint] = useState(50)
  const [location, setLocation] = useState('Mumbai JNPT Port Buffer')
  const [unitCost, setUnitCost] = useState(500)

  const filteredItems = items.filter(item => {
    const term = searchTerm.toLowerCase()
    const matchesSearch = item.productName.toLowerCase().includes(term) || item.sku.toLowerCase().includes(term) || item.location.toLowerCase().includes(term)
    const matchesCat = filterCategory === 'All' || item.category === filterCategory
    return matchesSearch && matchesCat
  })

  const totalQuantity = items.reduce((acc, curr) => acc + (curr.quantity ?? curr.stock ?? 0), 0)
  const lowStockCount = items.filter(i => i.status === 'Low Stock').length
  const stockoutCount = items.filter(i => i.status === 'Stockout').length

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault()
    if (!sku.trim() || !productName.trim()) return

    const qty = Number(quantity)
    const rop = Number(reorderPoint)
    let status: StockStatus = 'In Stock'
    if (qty === 0) status = 'Stockout'
    else if (qty <= rop) status = 'Low Stock'

    const newItem: InventoryItem = {
      sku: sku.trim().toUpperCase(),
      productName: productName.trim(),
      category: category as any,
      location: location.trim(),
      quantity: qty,
      reorderPoint: rop,
      unitCost: Number(unitCost),
      status,
      updatedAt: new Date().toISOString(),
      stock: qty,
      warehouse: location.trim()
    }

    onAddItem(newItem)
    setIsAdding(false)
    setSku('')
    setProductName('')
    setQuantity(100)
  }

  const getStatusVariant = (status: StockStatus) => {
    if (status === 'Stockout') return 'danger'
    if (status === 'Low Stock') return 'warning'
    return 'success'
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">SUPPLY CHAIN INVENTORY</span>
          <h2 className="mt-1 text-xl font-semibold text-[#171717]">Warehouse & Buffer Stock Monitoring</h2>
          <p className="text-xs text-[#6B7280]">Real-time SKU quantities, factory buffer burn rates, and automated stockout prevention.</p>
        </div>

        <button 
          onClick={() => setIsAdding(true)}
          className="flex items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-black transition self-start sm:self-auto"
        >
          <Plus className="size-3.5" /> Add Inventory Item
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">TOTAL UNITS IN STOCK</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#171717]">{totalQuantity.toLocaleString()} Units</p>
          <p className="mt-1 text-xs text-[#16A34A] font-medium">Distributed across 4 maritime port buffers</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">LOW STOCK ALERTS</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#F59E0B]">{lowStockCount} SKUs</p>
          <p className="mt-1 text-xs text-[#6B7280]">Quantity at or below reorder threshold</p>
        </div>

        <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
          <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">CRITICAL STOCKOUTS</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-[#EF4444]">{stockoutCount} SKUs</p>
          <p className="mt-1 text-xs text-[#EF4444] font-medium">Immediate factory replenishment required</p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-white p-3 shadow-sm">
        <div className="flex items-center gap-2 flex-1 min-w-[240px] px-1">
          <Search className="size-4 text-[#6B7280]" />
          <input 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by SKU, product name, or warehouse location..."
            className="w-full bg-transparent text-xs text-[#171717] outline-none placeholder:text-[#9CA3AF]"
          />
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-[#6B7280]">Category:</span>
          <select 
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="rounded-lg border border-[#E5E7EB] bg-[#F7F7F5] px-3 py-1.5 text-xs text-[#171717] outline-none focus:border-[#1677FF]"
          >
            <option value="All">All Categories</option>
            <option value="Automotive">Automotive</option>
            <option value="Electronics">Electronics</option>
            <option value="Energy">Energy</option>
            <option value="Machinery">Machinery</option>
            <option value="Pharma">Pharma</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="overflow-hidden rounded-xl border border-[#E5E7EB] bg-white shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-[#171717]">
            <thead className="border-b border-[#E5E7EB] bg-[#F7F7F5] text-[10px] font-semibold uppercase tracking-wider text-[#6B7280] font-mono">
              <tr>
                <th className="px-5 py-3">SKU</th>
                <th className="px-5 py-3">Product Name</th>
                <th className="px-5 py-3">Category</th>
                <th className="px-5 py-3">Warehouse Location</th>
                <th className="px-5 py-3">Quantity / Reorder Point</th>
                <th className="px-5 py-3">Unit Cost</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-5 py-8 text-center text-[#6B7280]">
                    No inventory records match the current search filter.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => {
                  const qty = item.quantity ?? item.stock ?? 0
                  return (
                    <tr key={item.sku} className="hover:bg-gray-50/70 transition">
                      <td className="px-5 py-3.5 font-mono font-semibold text-[#1677FF]">{item.sku}</td>
                      <td className="px-5 py-3.5 font-medium text-[#171717]">{item.productName}</td>
                      <td className="px-5 py-3.5 text-[#6B7280]">{item.category}</td>
                      <td className="px-5 py-3.5 text-[#6B7280]">{item.location || item.warehouse}</td>
                      <td className="px-5 py-3.5 font-medium">
                        <span className={qty <= item.reorderPoint ? (qty === 0 ? 'text-[#EF4444] font-semibold' : 'text-[#F59E0B] font-semibold') : 'text-[#171717]'}>
                          {qty.toLocaleString()}
                        </span>
                        <span className="text-[10px] font-normal text-[#6B7280] ml-1.5">/ min {item.reorderPoint}</span>
                      </td>
                      <td className="px-5 py-3.5 font-mono text-[#6B7280]">₹{item.unitCost.toLocaleString()}</td>
                      <td className="px-5 py-3.5">
                        <StatusBadge label={item.status} variant={getStatusVariant(item.status)} size="sm" />
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button 
                          onClick={() => onUpdateStock(item.sku, qty + 50)}
                          className="rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1 text-[11px] font-medium text-[#171717] hover:bg-[#F7F7F5] transition"
                        >
                          +50 Restock
                        </button>
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xl">
            <h3 className="text-base font-semibold text-[#171717]">Add Inventory Item</h3>
            <p className="text-xs text-[#6B7280] mt-0.5">Register a new SKU for safety buffer monitoring and stockout alerts.</p>

            <form onSubmit={handleCreate} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block font-medium text-[#6B7280] mb-1">SKU Code</label>
                <input 
                  value={sku} 
                  onChange={e => setSku(e.target.value)} 
                  placeholder="e.g. SKU-007" 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none focus:border-[#1677FF]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#6B7280] mb-1">Product Description</label>
                <input 
                  value={productName} 
                  onChange={e => setProductName(e.target.value)} 
                  placeholder="e.g. Industrial Inverter Control Module" 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none focus:border-[#1677FF]"
                />
              </div>

              <div>
                <label className="block font-medium text-[#6B7280] mb-1">Warehouse Location</label>
                <input 
                  value={location} 
                  onChange={e => setLocation(e.target.value)} 
                  placeholder="e.g. Mumbai JNPT Port Buffer (Bay 04)" 
                  required
                  className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none focus:border-[#1677FF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#6B7280] mb-1">Category</label>
                  <select 
                    value={category} 
                    onChange={e => setCategory(e.target.value)}
                    className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                  >
                    <option value="Automotive">Automotive</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Energy">Energy</option>
                    <option value="Machinery">Machinery</option>
                    <option value="Pharma">Pharma</option>
                  </select>
                </div>

                <div>
                  <label className="block font-medium text-[#6B7280] mb-1">Initial Quantity</label>
                  <input 
                    type="number"
                    value={quantity} 
                    min={0}
                    onChange={e => setQuantity(Number(e.target.value))} 
                    className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-[#6B7280] mb-1">Reorder Point</label>
                  <input 
                    type="number"
                    value={reorderPoint} 
                    min={0}
                    onChange={e => setReorderPoint(Number(e.target.value))} 
                    className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                  />
                </div>

                <div>
                  <label className="block font-medium text-[#6B7280] mb-1">Unit Cost (₹)</label>
                  <input 
                    type="number"
                    value={unitCost} 
                    min={0}
                    onChange={e => setUnitCost(Number(e.target.value))} 
                    className="w-full rounded-lg border border-[#E5E7EB] p-2.5 text-xs text-[#171717] outline-none"
                  />
                </div>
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
                  Save Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
