'use client'

import React from 'react'
import { Sliders, Zap, Plus, Power, ShieldCheck, UserCheck, CheckCircle2, Clock } from 'lucide-react'
import { AutomationRule } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface AutomationViewProps {
  rules: AutomationRule[]
  onToggleRule: (id: string) => void
}

export default function AutomationView({ rules, onToggleRule }: AutomationViewProps) {
  return (
    <div className="space-y-5 animate-in fade-in duration-300">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-semibold tracking-wider text-[#1677FF] uppercase font-mono">AUTONOMOUS ORCHESTRATION</span>
          <h2 className="mt-1 text-xl font-semibold text-[#171717]">Automation & Human-in-the-Loop Policies</h2>
          <p className="text-xs text-[#6B7280]">Configured event triggers, automated solver reroutes, and supervisory sign-off gates.</p>
        </div>

        <button 
          onClick={() => alert('New policy builder will be connected to the backend workflow engine.')}
          className="flex items-center gap-2 rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white shadow-sm hover:bg-black transition self-start sm:self-auto"
        >
          <Plus className="size-3.5" /> Create Automation Rule
        </button>
      </div>

      <div className="grid gap-3.5">
        {rules.map((rule) => {
          const ruleTitle = rule.name || rule.title
          const ruleTrigger = rule.triggerCondition || rule.trigger
          const ruleAgent = rule.agentId || rule.agent
          const ruleLastRun = rule.lastExecution || rule.lastRun

          return (
            <div 
              key={rule.id} 
              className={`rounded-xl border p-5 transition bg-white shadow-sm ${
                rule.enabled ? 'border-[#E5E7EB]' : 'border-[#E5E7EB] opacity-75 bg-[#FAFAFA]'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`mt-0.5 flex size-9 items-center justify-center rounded-lg border ${
                    rule.enabled 
                      ? 'bg-blue-50/70 border-blue-200/60 text-[#1677FF]' 
                      : 'bg-gray-100 border-gray-200 text-[#9CA3AF]'
                  }`}>
                    <Zap className="size-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-[#171717]">{ruleTitle}</h3>
                      {rule.hitlRequired ? (
                        <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2 py-0.5 text-[9px] font-semibold text-[#F59E0B] border border-amber-200/60">
                          <UserCheck className="size-2.5" /> HITL APPROVAL REQUIRED
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded bg-emerald-50 px-2 py-0.5 text-[9px] font-semibold text-[#16A34A] border border-emerald-200/60">
                          <ShieldCheck className="size-2.5" /> FULLY AUTONOMOUS
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] font-mono text-[#1677FF] mt-0.5">{ruleAgent} • ID: {rule.id}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button 
                    onClick={() => onToggleRule(rule.id)}
                    className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[11px] font-semibold border transition ${
                      rule.enabled 
                        ? 'bg-emerald-50 text-[#16A34A] border-emerald-200 hover:bg-emerald-100' 
                        : 'bg-gray-100 text-[#6B7280] border-gray-200 hover:bg-gray-200'
                    }`}
                  >
                    <Power className="size-3" /> {rule.enabled ? 'ACTIVE' : 'DISABLED'}
                  </button>
                </div>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2 rounded-lg bg-[#F7F7F5] p-3.5 border border-[#E5E7EB] text-xs">
                <div>
                  <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider font-mono">Trigger Condition</span>
                  <p className="font-medium text-[#171717] mt-0.5 leading-relaxed">{ruleTrigger}</p>
                </div>
                <div>
                  <span className="text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider font-mono">Automated Action</span>
                  <p className="font-medium text-[#171717] mt-0.5 leading-relaxed">{rule.action}</p>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between text-[11px] text-[#6B7280] pt-1">
                <span>Last Execution: <strong className="text-[#171717]">{ruleLastRun}</strong></span>
                <span className="text-[#16A34A] font-medium flex items-center gap-1">
                  <CheckCircle2 className="size-3" /> {rule.successRatePercent ?? 100}% reliability across past runs
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
