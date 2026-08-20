import React from 'react'
import { Cpu, Database, Radio, Globe, Layers, ArrowUpRight, Activity } from 'lucide-react'
import { IntegrationItem } from '@/lib/types'
import StatusBadge from './StatusBadge'

interface IntegrationCardProps {
  integration: IntegrationItem;
  onSync?: (id: string) => void;
  isSyncing?: boolean;
}

export default function IntegrationCard({
  integration,
  onSync,
  isSyncing = false
}: IntegrationCardProps) {
  const getIcon = () => {
    switch (integration.connectorType) {
      case 'DATABASE':
        return <Database className="size-4 text-[#1677FF]" />
      case 'STREAM':
        return <Radio className="size-4 text-[#1677FF]" />
      case 'EDI':
        return <Layers className="size-4 text-[#1677FF]" />
      default:
        return <Cpu className="size-4 text-[#1677FF]" />
    }
  }

  const getStatusVariant = () => {
    switch (integration.status) {
      case 'Connected':
        return 'success'
      case 'Syncing':
        return 'info'
      case 'Requires Attention':
        return 'warning'
      case 'Disconnected':
        return 'danger'
      default:
        return 'neutral'
    }
  }

  return (
    <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm transition hover:border-[#D1D5DB] flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="flex size-9 items-center justify-center rounded-lg bg-gray-50 border border-[#E5E7EB]">
            {getIcon()}
          </div>
          <StatusBadge 
            label={isSyncing ? 'Syncing...' : integration.status} 
            variant={getStatusVariant()}
            pulse={isSyncing || integration.status === 'Syncing'}
            size="sm"
          />
        </div>

        <h3 className="text-sm font-semibold text-[#171717]">{integration.name}</h3>
        <p className="text-[11px] font-medium text-[#6B7280] mt-0.5">{integration.type}</p>
        <p className="text-xs text-[#6B7280] mt-2.5 leading-relaxed line-clamp-2">{integration.description}</p>
      </div>

      <div className="mt-5 pt-3 border-t border-[#F3F4F6] flex items-center justify-between text-xs">
        <div className="flex items-center gap-3 text-[11px] text-[#6B7280]">
          <span>Latency: <strong className="font-mono text-[#171717] font-semibold">{integration.latency}</strong></span>
          <span>•</span>
          <span>Sync: <span className="text-[#171717]">{integration.lastSync}</span></span>
        </div>

        {onSync && (
          <button
            onClick={() => onSync(integration.id)}
            disabled={isSyncing}
            className="text-[11px] font-semibold text-[#1677FF] hover:underline flex items-center gap-0.5 disabled:opacity-50"
          >
            Sync <ArrowUpRight className="size-3" />
          </button>
        )}
      </div>
    </div>
  )
}
