'use client'

import React, { useState } from 'react'
import { Sparkles, Zap, ShieldCheck, CheckCircle2, Play, Terminal, Layers, RefreshCw, Cpu, Activity, Clock } from 'lucide-react'
import { initialDecisionAgents } from '@/lib/mockData'
import { DecisionAgent } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

export default function DecisionAgentsView() {
  const [agents, setAgents] = useState<DecisionAgent[]>(initialDecisionAgents)
  const [selectedAgentIndex, setSelectedAgentIndex] = useState<number>(0)
  const [isRunningPipeline, setIsRunningPipeline] = useState(false)

  const selectedAgent = agents[selectedAgentIndex] || agents[0]

  const handleRunPipeline = () => {
    setIsRunningPipeline(true)
    setTimeout(() => {
      setIsRunningPipeline(false)
    }, 1200)
  }

  const getStatusVariant = (status: string) => {
    switch (status) {
      case 'CRITICAL':
      case 'AT_RISK':
        return 'warning'
      case 'ACTIVE':
      case 'READY':
        return 'info'
      case 'APPROVED':
        return 'success'
      default:
        return 'neutral'
    }
  }

  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">AUTONOMOUS MULTI-AGENT PIPELINE</span>
          <h2 className="mt-1 text-xl font-semibold text-[#171717]">9-Agent Decision Intelligence Grid</h2>
          <p className="text-xs text-[#6B7280]">
            Trained ML inference models (XGBoost, LightGBM, RandomForest), OR-Tools CP-SAT solver, and Multi-Agent Orchestrator.
          </p>
        </div>

        <button 
          onClick={handleRunPipeline}
          disabled={isRunningPipeline}
          className="flex items-center gap-2 rounded-lg bg-[#1677FF] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-[#076ecf] transition disabled:opacity-50 self-start sm:self-auto"
        >
          <Play className={`size-3.5 ${isRunningPipeline ? 'animate-spin' : ''}`} />
          {isRunningPipeline ? 'Running Inference...' : 'Run End-to-End Pipeline'}
        </button>
      </div>

      {/* Agents Interactive Matrix */}
      <div className="grid gap-5 lg:grid-cols-[1.3fr_0.9fr]">
        
        {/* Agent Cards Grid */}
        <div className="grid gap-3 sm:grid-cols-2">
          {agents.map((agent, index) => {
            const isSelected = selectedAgentIndex === index
            return (
              <div 
                key={agent.id}
                onClick={() => setSelectedAgentIndex(index)}
                className={`cursor-pointer rounded-xl border p-4 transition ${
                  isSelected 
                    ? 'border-[#1677FF] bg-white shadow-sm ring-1 ring-[#1677FF]/20' 
                    : 'border-[#E5E7EB] bg-white hover:border-[#D1D5DB]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#1677FF]">
                    STEP {agent.stepNumber}
                  </span>
                  <StatusBadge 
                    label={agent.status} 
                    variant={getStatusVariant(agent.status)} 
                    size="sm" 
                  />
                </div>

                <h3 className="mt-2 text-xs font-semibold text-[#171717]">{agent.name}</h3>
                <p className="text-[10px] text-[#6B7280] mt-0.5 line-clamp-1">{agent.category}</p>

                <div className="mt-3 flex items-center justify-between border-t border-[#F3F4F6] pt-2 text-[10px] text-[#6B7280] font-mono">
                  <span>Confidence: <strong className="text-[#171717]">{agent.confidencePercent}%</strong></span>
                  <span>Latency: <strong className="text-[#171717]">{agent.executionTimeMs}ms</strong></span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Selected Agent Inspector Drawer */}
        <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm self-start">
          <div className="flex items-center justify-between border-b border-[#F3F4F6] pb-3">
            <div>
              <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">AGENT SPECIFICATION</span>
              <h3 className="mt-0.5 text-base font-semibold text-[#171717]">{selectedAgent.name}</h3>
            </div>
            <span className="font-mono text-xs font-semibold text-[#6B7280]">
              AGENT {selectedAgent.stepNumber}
            </span>
          </div>

          <div className="mt-4 space-y-3.5 text-xs">
            <div>
              <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider font-mono">Model / Architecture</span>
              <p className="font-medium text-[#171717] mt-0.5">{selectedAgent.model}</p>
            </div>

            <div>
              <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider font-mono">Input Telemetry</span>
              <p className="text-[#6B7280] mt-0.5 leading-relaxed bg-[#F7F7F5] p-2.5 rounded-lg border border-[#E5E7EB]">
                {selectedAgent.input}
              </p>
            </div>

            <div className="rounded-lg bg-[#1D1D1F] p-3.5 text-white font-mono text-[11px]">
              <div className="flex items-center justify-between text-[#16A34A] text-[9px] mb-1.5 font-bold">
                <span className="flex items-center gap-1.5"><Terminal className="size-3" /> MODEL INFERENCE OUTPUT</span>
                <span>{selectedAgent.executionTimeMs}ms</span>
              </div>
              <p className="leading-relaxed text-gray-200">{selectedAgent.output}</p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs border-t border-[#F3F4F6] pt-3">
              <div>
                <span className="text-[10px] text-[#6B7280] block">Confidence Rating</span>
                <strong className="text-sm font-semibold text-[#16A34A]">{selectedAgent.confidencePercent}%</strong>
              </div>
              <div>
                <span className="text-[10px] text-[#6B7280] block">Inference Execution</span>
                <strong className="text-sm font-semibold text-[#171717]">{selectedAgent.executionTimeMs} ms</strong>
              </div>
            </div>

            <button 
              onClick={() => alert(`Triggered standalone evaluation for ${selectedAgent.name}. Execution latency: ${selectedAgent.executionTimeMs}ms.`)}
              className="w-full flex items-center justify-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F7F7F5] py-2 text-xs font-semibold text-[#171717] hover:bg-gray-200 transition mt-2"
            >
              <Play className="size-3 text-[#1677FF]" /> Execute Agent Standalone
            </button>
          </div>
        </div>

      </div>
    </div>
  )
}
