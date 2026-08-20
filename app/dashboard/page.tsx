'use client'

import React, { useEffect, useState } from 'react'
import { 
  Box, ChevronLeft, Command, Compass, 
  Menu, PanelRight, Ship, Sparkles, 
  CheckCircle2, AlertTriangle, ArrowRight, ShieldCheck, 
  Building2, Sliders, Cpu, History
} from 'lucide-react'
import InventoryView from '@/components/views/InventoryView'
import LogisticsView from '@/components/views/LogisticsView'
import SuppliersView from '@/components/views/SuppliersView'
import AutomationView from '@/components/views/AutomationView'
import IntegrationsView from '@/components/views/IntegrationsView'
import LiveOperationsView from '@/components/views/LiveOperationsView'
import ReportsView from '@/components/views/ReportsView'
import DecisionAgentsView from '@/components/views/DecisionAgentsView'
import DispatchPane from '@/components/ui/DispatchPane'
import StatusBadge from '@/components/ui/StatusBadge'
import { 
  initialInventory, 
  initialShipments, 
  initialSuppliers, 
  initialAutomations, 
  initialIntegrations,
  initialDecisionAgents
} from '@/lib/mockData'
import { 
  InventoryItem, 
  ShipmentItem, 
  SupplierItem, 
  AutomationRule, 
  IntegrationItem,
  DecisionAgent
} from '@/lib/types'
import { getScenarioHistory, AnalysisResult } from '@/lib/scenarioData'

export default function Dashboard() {
  const [sidebar, setSidebar] = useState(true)
  const [drawer, setDrawer] = useState(true)
  const [command, setCommand] = useState(false)
  const [activeTab, setActiveTab] = useState<'dashboard' | 'inventory' | 'logistics' | 'suppliers' | 'automation' | 'integrations' | 'live-operations' | 'reports' | 'decision-agents'>('dashboard')
  const [layers, setLayers] = useState<string[]>(['VESSELS', 'PORTS', 'ROUTES'])

  // Workspace Data State (Structured for backend integration)
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory)
  const [shipments, setShipments] = useState<ShipmentItem[]>(initialShipments)
  const [suppliers, setSuppliers] = useState<SupplierItem[]>(initialSuppliers)
  const [automations, setAutomations] = useState<AutomationRule[]>(initialAutomations)
  const [integrations, setIntegrations] = useState<IntegrationItem[]>(initialIntegrations)
  const [decisionAgents, setDecisionAgents] = useState<DecisionAgent[]>(initialDecisionAgents)
  const [activeScenario, setActiveScenario] = useState<AnalysisResult | null>(null)

  // Load scenarios from storage
  useEffect(() => {
    const history = getScenarioHistory()
    if (history.length > 0) {
      setActiveScenario(history[0])
    }
  }, [])

  const toggleLayer = (layer: string) => {
    setLayers(current => current.includes(layer) ? current.filter(item => item !== layer) : [...current, layer])
  }

  // State modification handlers
  const handleAddInventory = (item: InventoryItem) => setInventory(prev => [item, ...prev])
  const handleUpdateStock = (sku: string, newStock: number) => {
    setInventory(prev => prev.map(i => i.sku === sku ? { 
      ...i, 
      quantity: newStock,
      stock: newStock, 
      status: newStock === 0 ? 'Stockout' : newStock <= i.reorderPoint ? 'Low Stock' : 'In Stock',
      updatedAt: new Date().toISOString()
    } : i))
  }
  const handleCreateShipment = (shipment: ShipmentItem) => setShipments(prev => [shipment, ...prev])
  const handleAddSupplier = (supplier: SupplierItem) => setSuppliers(prev => [supplier, ...prev])
  const handleToggleAutomation = (id: string) => {
    setAutomations(prev => prev.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a))
  }
  const handleSyncIntegrations = () => {
    setIntegrations(prev => prev.map(item => ({ ...item, status: 'Connected', lastSync: 'Just now' })))
  }

  // Keyboard Shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCommand(true)
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'b') {
        e.preventDefault()
        setSidebar(v => !v)
      }
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault()
        setDrawer(v => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const disruptionProbability = activeScenario?.disruption.probability ?? 82
  const etaSlipDays = activeScenario?.predictions.etaSlip ?? 4.2
  const affectedCorridor = activeScenario?.disruption.affectedArea ?? 'YOKOHAMA MARITIME CORRIDOR'
  const recommendedRoute = activeScenario?.recommendation.routeTitle ?? 'DIVERT TO KOBE'
  const lossAvoidedAmount = activeScenario ? (activeScenario.recommendation.lossAvoided / 100000).toFixed(1) : '21.3'

  return (
    <main className="min-h-screen bg-[#F7F7F5] text-[#171717] selection:bg-[#1677FF] selection:text-white">
      
      {/* Top Floating Glass Navigation Header */}
      <header className="fixed inset-x-4 top-3 z-50 mx-auto flex h-13 max-w-[1600px] items-center justify-between rounded-xl border border-[#E5E7EB] bg-white/90 px-4 shadow-sm backdrop-blur-md md:inset-x-8 md:px-5">
        <a href="/dashboard" className="flex items-center gap-2.5 text-xs font-semibold tracking-tight">
          <span className="flex size-5 items-center justify-center rounded-md bg-[#1D1D1F] text-white text-[10px] font-bold">
            FF
          </span>
          <span className="font-semibold text-sm">FLOWFORGE</span>
          <span className="hidden text-[#6B7280] sm:inline font-normal text-xs font-mono">/ MARITIME OPS</span>
        </a>

        {/* Global Navigation Tabs */}
        <div className="hidden items-center gap-6 text-[11px] font-medium tracking-wider text-[#6B7280] md:flex">
          <button 
            onClick={() => setActiveTab('dashboard')} 
            className={`pb-1 transition ${activeTab === 'dashboard' ? 'text-[#1677FF] font-semibold border-b-2 border-[#1677FF]' : 'hover:text-[#171717]'}`}
          >
            GLOBAL NETWORK
          </button>
          <button 
            onClick={() => setActiveTab('live-operations')} 
            className={`pb-1 transition ${activeTab === 'live-operations' ? 'text-[#1677FF] font-semibold border-b-2 border-[#1677FF]' : 'hover:text-[#171717]'}`}
          >
            LIVE TELEMETRY
          </button>
          <button 
            onClick={() => setActiveTab('reports')} 
            className={`pb-1 transition ${activeTab === 'reports' ? 'text-[#1677FF] font-semibold border-b-2 border-[#1677FF]' : 'hover:text-[#171717]'}`}
          >
            DECISION AUDIT
          </button>
          <button 
            onClick={() => setActiveTab('decision-agents')} 
            className={`pb-1 transition ${activeTab === 'decision-agents' ? 'text-[#1677FF] font-semibold border-b-2 border-[#1677FF]' : 'hover:text-[#171717]'}`}
          >
            AGENT STUDIO
          </button>
        </div>

        {/* Right Header Status & Controls */}
        <div className="flex items-center gap-2.5">
          <button 
            onClick={() => setCommand(true)} 
            className="hidden items-center gap-1.5 rounded-lg border border-[#E5E7EB] bg-[#F7F7F5] px-2.5 py-1 text-[11px] text-[#6B7280] hover:border-[#D1D5DB] sm:flex transition"
          >
            <Command className="size-3" /> ⌘K
          </button>
          
          <StatusBadge label="AIS LIVE" variant="success" size="sm" pulse />

          <button 
            onClick={() => setDrawer(v => !v)} 
            aria-label="Toggle dispatch drawer" 
            className="rounded-lg p-1.5 text-[#6B7280] hover:bg-gray-100 transition border border-[#E5E7EB]"
          >
            <PanelRight className="size-4" />
          </button>
        </div>
      </header>

      {/* Main Workspace Container */}
      <div className="mx-auto flex min-h-screen max-w-[1600px] gap-4 px-4 pb-8 pt-20 md:px-8">
        
        {/* Left Collapsible Navigation Sidebar */}
        <aside className={`${sidebar ? 'w-56' : 'w-13'} hidden shrink-0 flex-col rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-sm transition-all duration-300 md:flex`}>
          <button 
            onClick={() => setSidebar(v => !v)} 
            aria-label="Toggle sidebar" 
            className="mb-4 flex items-center gap-2.5 rounded-lg p-1.5 text-[#6B7280] hover:bg-[#F7F7F5] transition"
          >
            {sidebar ? <ChevronLeft className="size-4" /> : <Menu className="size-4" />}
            {sidebar && <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] font-mono uppercase">COLLAPSE (⌘B)</span>}
          </button>

          {sidebar && (
            <>
              <p className="px-2 text-[10px] font-semibold tracking-wider text-[#6B7280] font-mono uppercase">Workspace</p>
              <nav className="mt-2 space-y-1">
                <button 
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                    activeTab === 'dashboard' ? 'bg-[#F7F7F5] text-[#171717] font-semibold border border-[#E5E7EB]' : 'text-[#6B7280] hover:bg-[#F7F7F5]'
                  }`}
                >
                  <Compass className={`size-4 ${activeTab === 'dashboard' ? 'text-[#1677FF]' : ''}`} />
                  Control Room
                </button>

                <button 
                  onClick={() => setActiveTab('inventory')}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                    activeTab === 'inventory' ? 'bg-[#F7F7F5] text-[#171717] font-semibold border border-[#E5E7EB]' : 'text-[#6B7280] hover:bg-[#F7F7F5]'
                  }`}
                >
                  <Box className={`size-4 ${activeTab === 'inventory' ? 'text-[#1677FF]' : ''}`} />
                  Inventory
                </button>

                <button 
                  onClick={() => setActiveTab('logistics')}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                    activeTab === 'logistics' ? 'bg-[#F7F7F5] text-[#171717] font-semibold border border-[#E5E7EB]' : 'text-[#6B7280] hover:bg-[#F7F7F5]'
                  }`}
                >
                  <Ship className={`size-4 ${activeTab === 'logistics' ? 'text-[#1677FF]' : ''}`} />
                  Logistics & Fleet <span className="ml-auto rounded bg-gray-100 px-1.5 py-0.2 text-[10px] font-mono font-medium">{shipments.length}</span>
                </button>

                <button 
                  onClick={() => setActiveTab('suppliers')}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                    activeTab === 'suppliers' ? 'bg-[#F7F7F5] text-[#171717] font-semibold border border-[#E5E7EB]' : 'text-[#6B7280] hover:bg-[#F7F7F5]'
                  }`}
                >
                  <Building2 className={`size-4 ${activeTab === 'suppliers' ? 'text-[#1677FF]' : ''}`} />
                  Suppliers & Ports
                </button>

                <button 
                  onClick={() => setActiveTab('automation')}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                    activeTab === 'automation' ? 'bg-[#F7F7F5] text-[#171717] font-semibold border border-[#E5E7EB]' : 'text-[#6B7280] hover:bg-[#F7F7F5]'
                  }`}
                >
                  <Sliders className={`size-4 ${activeTab === 'automation' ? 'text-[#1677FF]' : ''}`} />
                  Automation & HITL
                </button>

                <button 
                  onClick={() => setActiveTab('integrations')}
                  className={`w-full flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium transition ${
                    activeTab === 'integrations' ? 'bg-[#F7F7F5] text-[#171717] font-semibold border border-[#E5E7EB]' : 'text-[#6B7280] hover:bg-[#F7F7F5]'
                  }`}
                >
                  <Cpu className={`size-4 ${activeTab === 'integrations' ? 'text-[#1677FF]' : ''}`} />
                  Integrations
                </button>
              </nav>

              <p className="mt-6 px-2 text-[10px] font-semibold tracking-wider text-[#6B7280] font-mono uppercase">Decision Tools</p>
              <nav className="mt-2 space-y-1">
                <a 
                  href="/scenarios/new"
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-semibold text-[#171717] hover:bg-[#F7F7F5] transition"
                >
                  <span className="flex size-4 items-center justify-center rounded bg-[#1D1D1F] text-white text-[10px] leading-none">+</span>
                  Create Scenario
                </a>
                <a 
                  href="/scenarios"
                  className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-xs font-medium text-[#6B7280] hover:bg-[#F7F7F5] transition"
                >
                  <History className="size-4 text-[#6B7280]" />
                  Scenario History
                </a>
              </nav>

              <div className="mt-auto rounded-xl border border-[#E5E7EB] bg-[#F7F7F5] p-3 text-xs">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#16A34A] animate-ping" />
                  <p className="text-[11px] font-semibold text-[#171717]">Relational Schema Synced</p>
                </div>
                <p className="mt-0.5 text-[10px] text-[#6B7280]">SQLAlchemy 2.0 • PostgreSQL</p>
              </div>
            </>
          )}
        </aside>

        {/* Center Canvas Section */}
        <section className="flex min-w-0 flex-1 flex-col gap-4">
          
          {/* Main Dashboard View */}
          {activeTab === 'dashboard' && (
            <>
              {/* Operational Header Bar */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between px-1">
                <div>
                  <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">
                    MARITIME DISRUPTION CONTROL ROOM
                  </span>
                  <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#171717] md:text-3xl">
                    Operations Overview
                  </h1>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    {activeScenario 
                      ? `${activeScenario.currentRoute.path[0]} → ${activeScenario.currentRoute.path[1]}` 
                      : 'Jawaharlal Nehru (Mumbai) → Port of Yokohama'} • Active Disruption Recovery Corridor
                  </p>
                </div>

                <div className="flex items-center gap-2.5 self-start sm:self-auto">
                  <a 
                    href="/scenarios/new" 
                    className="flex items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-black transition"
                  >
                    <span>+ Create Scenario</span>
                  </a>
                </div>
              </div>

              {/* 1. Active Disruption Overview Banner */}
              <div className="rounded-xl border border-red-200/80 bg-red-50/40 p-4 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-9 items-center justify-center rounded-lg bg-red-100 text-[#EF4444] shrink-0 border border-red-200">
                    <AlertTriangle className="size-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="text-sm font-semibold text-[#171717]">
                        Active Exception: {activeScenario?.disruption.type || 'Cyclone Anomaly'} along {affectedCorridor}
                      </h2>
                      <StatusBadge label={`${disruptionProbability}% RISK`} variant="danger" size="sm" pulse />
                    </div>
                    <p className="text-xs text-[#6B7280] mt-1">
                      Satellite AIS & Open-Meteo radar detected 4.8m wave swell and 52 km/h wind shear. Schedule slip estimated at +{etaSlipDays} days.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
                  <a 
                    href={`/scenarios/${activeScenario?.id || 'SC-892104'}?skipAnimation=true`}
                    className="flex items-center gap-1.5 rounded-lg bg-white border border-[#E5E7EB] px-3.5 py-1.5 text-xs font-semibold text-[#171717] hover:bg-gray-50 transition shadow-sm"
                  >
                    Inspect Recovery Plan <ArrowRight className="size-3 text-[#1677FF]" />
                  </a>
                </div>
              </div>

              {/* 2. Key Metric Telemetry Cards */}
              <div className="grid gap-3.5 sm:grid-cols-3">
                <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
                  <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">PRIMARY VESSEL TELEMETRY</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-[#171717]">18.2 Knots</p>
                  <p className="mt-1 text-xs text-[#16A34A] font-medium">065° heading • AIS Class A Lock Verified</p>
                </div>

                <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
                  <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">CORRIDOR DISRUPTION PROBABILITY</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-[#F59E0B]">{disruptionProbability}%</p>
                  <p className="mt-1 text-xs text-[#6B7280]">XGBoost ML Classifier inference</p>
                </div>

                <div className="rounded-xl border border-[#E5E7EB] bg-white p-4 shadow-sm">
                  <p className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">ESTIMATED SCHEDULE SLIP</p>
                  <p className="mt-2 text-2xl font-semibold tracking-tight text-[#EF4444]">+{etaSlipDays} Days</p>
                  <p className="mt-1 text-xs text-[#6B7280]">LightGBM delay regressor calculation</p>
                </div>
              </div>

              {/* 3. The FlowForge 9-Agent Decision Pipeline Card */}
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-[#F3F4F6] pb-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-[#1D1D1F] text-white">
                      <Sparkles className="size-3.5 text-[#1677FF]" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-[#171717]">Autonomous Decision Pipeline Traces</h3>
                      <p className="text-[11px] text-[#6B7280]">Real-time cooperative AI agents evaluating nautical routes, port dwell, and buffer stockouts.</p>
                    </div>
                  </div>

                  <StatusBadge label="9 AGENTS SYNCED" variant="success" size="sm" pulse />
                </div>

                {/* Agent Cards Grid */}
                <div className="grid gap-3 md:grid-cols-3">
                  {decisionAgents.slice(0, 6).map((agent) => (
                    <div 
                      key={agent.id}
                      className="rounded-lg border border-[#E5E7EB] bg-[#F7F7F5] p-3.5 hover:border-[#D1D5DB] transition"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-[10px] font-semibold text-[#1677FF]">
                          STEP {agent.stepNumber}
                        </span>
                        <span className="font-mono text-[9px] text-[#6B7280] font-medium">
                          {agent.confidencePercent}% conf
                        </span>
                      </div>

                      <h4 className="mt-2 text-xs font-semibold text-[#171717]">{agent.name}</h4>
                      <p className="mt-1 text-[11px] text-[#6B7280] leading-relaxed line-clamp-2">
                        {agent.output}
                      </p>
                    </div>
                  ))}
                </div>

                {/* Supervisor Executive Action Pill */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#1D1D1F] p-3.5 text-white shadow-sm">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="size-4 text-[#16A34A] shrink-0" />
                    <span className="text-xs font-medium">
                      <strong>Supervisor Decision:</strong> {recommendedRoute}. Net loss avoided: ₹{lossAvoidedAmount}L.
                    </span>
                  </div>

                  <a 
                    href={`/scenarios/${activeScenario?.id || 'SC-892104'}?skipAnimation=true`}
                    className="flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-[11px] font-semibold text-[#171717] hover:bg-gray-100 transition"
                  >
                    View Decision Evidence <ArrowRight className="size-3 text-[#1677FF]" />
                  </a>
                </div>
              </div>

              {/* 4. Recent Supply Chain Activities Feed */}
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3 border-b border-[#F3F4F6] pb-2.5">
                  <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">RECENT OPERATIONAL EVENTS</span>
                  <span className="text-[11px] text-[#6B7280]">Real-time event bus</span>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-start gap-3 rounded-lg bg-[#F7F7F5] p-3 border border-[#E5E7EB]">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-blue-50 border border-blue-200 text-[#1677FF] shrink-0">
                      <Ship className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#171717]">New Sea Voyage Registered</p>
                      <p className="text-[11px] text-[#6B7280]">Shipment #SH-2051 scheduled for Mumbai → Yokohama transit.</p>
                    </div>
                    <span className="text-[10px] text-[#6B7280] font-mono">Just now</span>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg bg-[#F7F7F5] p-3 border border-[#E5E7EB]">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-emerald-50 border border-emerald-200 text-[#16A34A] shrink-0">
                      <CheckCircle2 className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#171717]">Satellite AIS Telemetry Synced</p>
                      <p className="text-[11px] text-[#6B7280]">MV Tokyo Express transponder locked at 18.923° N, 72.831° E.</p>
                    </div>
                    <span className="text-[10px] text-[#6B7280] font-mono">32s ago</span>
                  </div>

                  <div className="flex items-start gap-3 rounded-lg bg-[#F7F7F5] p-3 border border-[#E5E7EB]">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-amber-50 border border-amber-200 text-[#F59E0B] shrink-0">
                      <AlertTriangle className="size-3.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#171717]">Marine Radar Anomaly Logged</p>
                      <p className="text-[11px] text-[#6B7280]">Open-Meteo flagged 4.8m wave swell in the Pacific northern approach.</p>
                    </div>
                    <span className="text-[10px] text-[#6B7280] font-mono">5m ago</span>
                  </div>
                </div>
              </div>

            </>
          )}

          {/* Tab Views */}
          {activeTab === 'inventory' && (
            <InventoryView 
              items={inventory} 
              onAddItem={handleAddInventory} 
              onUpdateStock={handleUpdateStock} 
            />
          )}

          {activeTab === 'logistics' && (
            <LogisticsView 
              shipments={shipments} 
              onSelectShipment={(s) => console.log('Selected shipment:', s)} 
              onCreateShipment={handleCreateShipment} 
            />
          )}

          {activeTab === 'suppliers' && (
            <SuppliersView 
              suppliers={suppliers} 
              onAddSupplier={handleAddSupplier} 
            />
          )}

          {activeTab === 'automation' && (
            <AutomationView 
              rules={automations} 
              onToggleRule={handleToggleAutomation} 
            />
          )}

          {activeTab === 'integrations' && (
            <IntegrationsView 
              integrations={integrations} 
              onSyncAll={handleSyncIntegrations} 
            />
          )}

          {activeTab === 'live-operations' && (
            <LiveOperationsView />
          )}

          {activeTab === 'reports' && (
            <ReportsView />
          )}

          {activeTab === 'decision-agents' && (
            <DecisionAgentsView />
          )}

        </section>

        {/* Right-Side Reusable Dispatch Drawer */}
        {drawer && (
          <div className="fixed inset-x-4 bottom-4 z-40 md:static md:block md:w-[320px]">
            <DispatchPane
              onClose={() => setDrawer(false)}
              activeScenario={activeScenario}
              onNavigateToMap={() => setActiveTab('suppliers')}
              layers={layers}
              onToggleLayer={toggleLayer}
            />
          </div>
        )}
      </div>

      {/* Command Palette (⌘K) Modal */}
      {command && (
        <div 
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 pt-20 backdrop-blur-sm p-4"
          onClick={() => setCommand(false)}
        >
          <div 
            onClick={e => e.stopPropagation()} 
            className="w-full max-w-lg rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-2xl"
          >
            <div className="flex items-center gap-2 border-b border-[#E5E7EB] pb-3 px-2">
              <Command className="size-4 text-[#6B7280]" />
              <input 
                autoFocus
                placeholder="Search commands, vessels, SKUs, or recovery routes..." 
                className="w-full bg-transparent text-sm text-[#171717] outline-none placeholder:text-[#9CA3AF]"
              />
              <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-[#6B7280] font-mono">ESC</span>
            </div>

            <div className="mt-3 space-y-1 text-xs">
              <p className="px-2 py-1 text-[10px] font-semibold text-[#6B7280] uppercase font-mono">Quick Navigation</p>
              <button 
                onClick={() => { setActiveTab('dashboard'); setCommand(false); }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F7F7F5]"
              >
                <span>Navigate to Control Room</span>
                <span className="text-[10px] text-[#6B7280]">Tab 1</span>
              </button>
              <button 
                onClick={() => { setActiveTab('inventory'); setCommand(false); }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F7F7F5]"
              >
                <span>Check Warehouse Safety Buffers</span>
                <span className="text-[10px] text-[#6B7280]">Inventory</span>
              </button>
              <button 
                onClick={() => { setActiveTab('decision-agents'); setCommand(false); }}
                className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left hover:bg-[#F7F7F5]"
              >
                <span>Inspect 9-Agent Decision Studio</span>
                <span className="text-[10px] text-[#6B7280]">ML Pipeline</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
