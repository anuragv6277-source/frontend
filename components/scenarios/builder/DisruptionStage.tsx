import React from 'react'
import { mockLiveDisruption } from '@/lib/scenarioData'
import StatusBadge from '@/components/ui/StatusBadge'

export interface DisruptionConfiguration {
  mode: string
  type: string
  severity: string
  windSpeed: number
  waveHeight: number
  swellHeight: number
  duration: number
}

interface DisruptionStageProps {
  disruption: DisruptionConfiguration
  setDisruption: (disruption: DisruptionConfiguration) => void
}

export default function DisruptionStage({ disruption, setDisruption }: DisruptionStageProps) {
  const isWeather = ['Storm', 'Cyclone', 'Extreme Weather'].includes(disruption.type)

  return (
    <div className="space-y-5">
      <div>
        <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">STEP 05 / 06</span>
        <h2 className="text-xl font-semibold text-[#171717]">Disruption Configuration</h2>
        <p className="mt-0.5 text-xs text-[#6B7280]">Choose between a live AIS-detected event or configure a Monte Carlo simulated disruption scenario.</p>
      </div>

      {/* Mode Toggle */}
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setDisruption({...disruption, mode: 'LIVE'})}
          className={`flex-1 py-2.5 px-4 rounded-lg border text-xs font-semibold tracking-wide transition ${
            disruption.mode === 'LIVE'
              ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm'
              : 'bg-white border-[#E5E7EB] text-[#6B7280] hover:border-[#1677FF]'
          }`}
        >
          LIVE DETECTED EVENT
        </button>
        <button
          type="button"
          onClick={() => setDisruption({...disruption, mode: 'SIMULATED'})}
          className={`flex-1 py-2.5 px-4 rounded-lg border text-xs font-semibold tracking-wide transition ${
            disruption.mode === 'SIMULATED'
              ? 'bg-[#1D1D1F] text-white border-[#1D1D1F] shadow-sm'
              : 'bg-white border-[#E5E7EB] text-[#6B7280] hover:border-[#1677FF]'
          }`}
        >
          SIMULATE SCENARIO
        </button>
      </div>

      {disruption.mode === 'LIVE' ? (
        /* Live Disruption Read-only Panel */
        <div className="rounded-xl border border-[#E5E7EB] bg-[#F7F7F5] p-5">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E5E7EB]">
            <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">FLOWFORGE DETECTED DISRUPTION</span>
            <StatusBadge label="RADAR LIVE" variant="danger" size="sm" pulse />
          </div>

          <div className="grid gap-4 md:grid-cols-2 text-xs">
            <div className="space-y-3">
              <div>
                <p className="text-[10px] text-[#6B7280] uppercase font-mono font-semibold">Event Classification</p>
                <p className="text-base font-semibold text-[#171717] mt-0.5">{mockLiveDisruption.type}</p>
              </div>
              <div>
                <p className="text-[10px] text-[#6B7280] uppercase font-mono font-semibold">Severity Grade</p>
                <p className="font-semibold text-[#EF4444]">{mockLiveDisruption.severity}</p>
              </div>
              <div>
                <p className="text-[10px] text-[#6B7280] uppercase font-mono font-semibold">ML Confidence</p>
                <p className="font-semibold text-[#171717]">{mockLiveDisruption.confidence}%</p>
              </div>
              <div>
                <p className="text-[10px] text-[#6B7280] uppercase font-mono font-semibold">AIS Status</p>
                <p className="font-semibold text-[#171717]">{mockLiveDisruption.status}</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-[10px] text-[#6B7280] uppercase font-mono font-semibold">Wind Shear</p>
                <p className="font-semibold text-[#171717]">{mockLiveDisruption.windSpeed} km/h</p>
              </div>
              <div>
                <p className="text-[10px] text-[#6B7280] uppercase font-mono font-semibold">Wave Height</p>
                <p className="font-semibold text-[#171717]">{mockLiveDisruption.waveHeight} m</p>
              </div>
              <div>
                <p className="text-[10px] text-[#6B7280] uppercase font-mono font-semibold">Swell Height</p>
                <p className="font-semibold text-[#171717]">{mockLiveDisruption.swellHeight} m</p>
              </div>
              <div>
                <p className="text-[10px] text-[#6B7280] uppercase font-mono font-semibold">Telemetry Sources</p>
                <div className="flex flex-wrap gap-1 mt-1">
                  {mockLiveDisruption.sources?.map((src) => (
                    <span key={src} className="px-2 py-0.5 rounded bg-white border border-[#E5E7EB] text-[10px] font-medium text-[#6B7280]">{src}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="mt-4 pt-3 border-t border-[#E5E7EB] text-[10px] text-[#6B7280] font-mono">
            Last updated: {mockLiveDisruption.lastUpdated} — Read-only. Values auto-synced from satellite telemetry.
          </p>
        </div>
      ) : (
        /* Simulated Disruption Configuration Panel */
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-[#E5E7EB]">
            <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">SIMULATED DISRUPTION PARAMETERS</span>
            <StatusBadge label="MONTE CARLO" variant="info" size="sm" />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Disruption Type</label>
              <select
                value={disruption.type}
                onChange={(e) => setDisruption({...disruption, type: e.target.value})}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
              >
                <option>Storm</option>
                <option>Cyclone</option>
                <option>Extreme Weather</option>
                <option>Port Congestion</option>
                <option>Port Closure</option>
                <option>Vessel Delay</option>
                <option>Route Blockage</option>
                <option>Geopolitical Event</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Severity Grade</label>
              <select
                value={disruption.severity}
                onChange={(e) => setDisruption({...disruption, severity: e.target.value})}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
                <option>Critical</option>
              </select>
            </div>

            {isWeather && (
              <>
                <div>
                  <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Wind Speed (km/h)</label>
                  <input
                    type="number"
                    value={disruption.windSpeed}
                    onChange={(e) => setDisruption({...disruption, windSpeed: parseInt(e.target.value) || 0})}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Wave Height (m)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={disruption.waveHeight}
                    onChange={(e) => setDisruption({...disruption, waveHeight: parseFloat(e.target.value) || 0})}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Swell Height (m)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={disruption.swellHeight}
                    onChange={(e) => setDisruption({...disruption, swellHeight: parseFloat(e.target.value) || 0})}
                    className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono"
                  />
                </div>
              </>
            )}

            <div>
              <label className="block text-[11px] font-semibold text-[#6B7280] uppercase font-mono mb-1">Expected Duration (Days)</label>
              <input
                type="number"
                value={disruption.duration}
                onChange={(e) => setDisruption({...disruption, duration: parseInt(e.target.value) || 0})}
                className="w-full rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs text-[#171717] outline-none focus:border-[#1677FF] transition font-mono"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
