'use client'

import React, { useState } from 'react'
import { RefreshCw, Plus, ShieldCheck } from 'lucide-react'
import { IntegrationItem } from '@/lib/types'
import IntegrationCard from '@/components/ui/IntegrationCard'

interface IntegrationsViewProps {
  integrations: IntegrationItem[]
  onSyncAll: () => void
}

export default function IntegrationsView({ integrations, onSyncAll }: IntegrationsViewProps) {
  const [syncingAll, setSyncingAll] = useState(false)
  const [syncingId, setSyncingId] = useState<string | null>(null)

  const handleSyncAll = () => {
    setSyncingAll(true)
    setTimeout(() => {
      setSyncingAll(false)
      onSyncAll()
    }, 1200)
  }

  const handleSyncSingle = (id: string) => {
    setSyncingId(id)
    setTimeout(() => {
      setSyncingId(null)
      onSyncAll()
    }, 800)
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">TELEMETRY & DATA CONNECTORS</span>
          <h2 className="mt-1 text-xl font-semibold text-[#171717]">System Connectors & Integrations</h2>
          <p className="text-xs text-[#6B7280]">Class-A Satellite AIS feeds, Open-Meteo radar, PostgreSQL relational storage, and ERP connectors.</p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button 
            onClick={handleSyncAll}
            disabled={syncingAll}
            className="flex items-center gap-2 rounded-lg bg-[#1677FF] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#076ecf] transition disabled:opacity-50"
          >
            <RefreshCw className={`size-3.5 ${syncingAll ? 'animate-spin' : ''}`} /> Sync All Connectors
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {integrations.map((item) => (
          <IntegrationCard
            key={item.id}
            integration={item}
            onSync={handleSyncSingle}
            isSyncing={syncingAll || syncingId === item.id}
          />
        ))}
      </div>
    </div>
  )
}
