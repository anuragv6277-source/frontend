'use client'

import React, { useState } from 'react'
import { Activity, Radio, Ship, Wind, Waves, RefreshCw } from 'lucide-react'
import StatusBadge from '@/components/ui/StatusBadge'

export default function LiveOperationsView() {
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleRefresh = () => {
    setIsRefreshing(true)
    setTimeout(() => setIsRefreshing(false), 800)
  }

  const liveFeeds = [
    { id: 'AIS-01', source: 'AIS Transponder #8842', vessel: 'MV Tokyo Express', speed: '18.2 kn', heading: '065° ENE', lat: '18.95 N', lng: '72.95 E', status: 'Optimal' },
    { id: 'AIS-02', source: 'Satellite Uplink #1092', vessel: 'CSCL Globe Supermax', speed: '14.1 kn', heading: '112° ESE', lat: '35.44 N', lng: '139.64 E', status: 'Warning - High Swell' },
    { id: 'AIS-03', source: 'Tuas Marine Radar Station', vessel: 'Maersk Mc-Kinney', speed: '19.5 kn', heading: '280° W', lat: '1.29 N', lng: '103.85 E', status: 'Optimal' },
  ]

  const liveTelemetry = [
    { label: 'Pacific Sea Swell', value: '2.8m', delta: '+0.4m in 1h', trend: 'up' },
    { label: 'Wind Velocity (Suez/Malacca)', value: '34 km/h', delta: 'Nominal gusts', trend: 'stable' },
    { label: 'Mean Port Dwell (Yokohama)', value: '31.4 hrs', delta: '+6.2h vs normal', trend: 'up' },
    { label: 'Fleet Fuel Burn Efficiency', value: '94.2%', delta: 'Optimal trim', trend: 'stable' },
  ]

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">REAL-TIME TELEMETRY</span>
          <h2 className="mt-1 text-xl font-semibold text-[#171717]">Live Operations Command</h2>
          <p className="text-xs text-[#6B7280]">Class-A Satellite transponder streams, Open-Meteo marine radar, and live telemetry feeds.</p>
        </div>

        <button 
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-black transition self-start sm:self-auto disabled:opacity-50"
        >
          <RefreshCw className={`size-3.5 ${isRefreshing ? 'animate-spin' : ''}`} /> Refresh Telemetry
        </button>
      </div>

      {/* Live Operations KPIs */}
      <div className="grid gap-4 sm:grid-cols-4">
        {liveTelemetry.map((item, idx) => (
          <div key={idx} className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
            <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">{item.label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-[#171717]">{item.value}</p>
            <p className={`mt-1 text-xs font-medium ${item.trend === 'up' ? 'text-[#F59E0B]' : 'text-[#16A34A]'}`}>
              {item.delta}
            </p>
          </div>
        ))}
      </div>

      {/* Real-time Feeds Grid */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Radio className="size-4 text-[#16A34A] animate-pulse" />
            <h3 className="text-sm font-semibold text-[#171717]">Active Ocean Vessel Transponders</h3>
          </div>
          <StatusBadge label="3 BEACONS LIVE" variant="success" size="sm" pulse />
        </div>

        <div className="space-y-3">
          {liveFeeds.map((feed) => (
            <div key={feed.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg bg-[#F7F7F5] p-3.5 border border-[#E5E7EB] hover:border-[#D1D5DB] transition">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-white border border-[#E5E7EB]">
                  <Ship className="size-4 text-[#1677FF]" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-[#171717]">{feed.vessel}</h4>
                  <p className="text-[10px] font-mono text-[#6B7280]">{feed.source} • Lat {feed.lat}, Lng {feed.lng}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs">
                <div>
                  <span className="text-[10px] text-[#6B7280] block">Speed / Heading</span>
                  <strong className="font-mono text-[#171717]">{feed.speed} • {feed.heading}</strong>
                </div>

                <StatusBadge 
                  label={feed.status} 
                  variant={feed.status.includes('Warning') ? 'warning' : 'success'} 
                  size="sm" 
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
