import React from 'react'
import { CheckCircle, XCircle } from 'lucide-react'
import { AnalysisResult } from '@/lib/types'
import StatusBadge from '@/components/ui/StatusBadge'

interface FactorsAndConstraintsProps {
  result: AnalysisResult
}

export default function FactorsAndConstraints({ result }: FactorsAndConstraintsProps) {
  const factors = [
    { label: 'WEATHER RISK', value: 'Category 3 Cyclone (4.8m Swell)', variant: 'danger' as const, note: 'Direct transit intersects storm center' },
    { label: 'ETA IMPACT', value: '+1.8d vs +6.1d Delay', variant: 'warning' as const, note: 'Saves 4.3 days schedule delay' },
    { label: 'PORT CONGESTION', value: 'Kobe 8h (38% Load)', variant: 'success' as const, note: 'Immediate berth slot available' },
    { label: 'ADDITIONAL COST', value: '₹5.4L Incurred', variant: 'info' as const, note: 'Within configured ₹10.0L budget' },
    { label: 'INVENTORY IMPACT', value: 'Stockout Eliminated', variant: 'success' as const, note: 'Protects SKU-001 assembly line' },
    { label: 'BUSINESS CONSTRAINTS', value: 'All 6 Satisfied', variant: 'success' as const, note: 'Complies with all enterprise rules' }
  ]

  const constraints = result.constraintsCheck && result.constraintsCheck.length > 0
    ? result.constraintsCheck
    : [
        { id: 'c1', label: 'Maximum additional budget', satisfied: true, limitValue: '₹10.0L max', actualValue: '₹5.4L' },
        { id: 'c2', label: 'Maximum acceptable delay', satisfied: true, limitValue: '2.0 days max', actualValue: '1.8 days' },
        { id: 'c3', label: 'Risk tolerance threshold', satisfied: true, limitValue: 'Low/Moderate', actualValue: 'Low risk path' },
        { id: 'c4', label: 'Delivery deadline adherence', satisfied: true, limitValue: 'Nov 24 target', actualValue: 'Nov 22 arrival' },
        { id: 'c5', label: 'Vessel draft & size restrictions', satisfied: true, limitValue: '14.5m draft max', actualValue: '13.2m actual' },
        { id: 'c6', label: 'Port hazardous berthing clearance', satisfied: true, limitValue: 'Class-A verified', actualValue: 'Kobe authorized' }
      ]

  return (
    <section className="grid gap-4 md:grid-cols-2">
      {/* Decision Factors */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#F3F4F6]">
          <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">DECISION FACTORS</span>
          <span className="text-[10px] text-[#6B7280]">Multi-criteria weights</span>
        </div>

        <div className="space-y-3">
          {factors.map((f, i) => (
            <div key={i} className="flex items-center justify-between text-xs py-1 border-b border-[#F3F4F6] last:border-0">
              <div>
                <span className="font-semibold text-[#171717]">{f.label}</span>
                <p className="text-[11px] text-[#6B7280]">{f.note}</p>
              </div>
              <StatusBadge label={f.value} variant={f.variant} size="sm" />
            </div>
          ))}
        </div>
      </div>

      {/* Constraint Check */}
      <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4 pb-2.5 border-b border-[#F3F4F6]">
          <span className="text-[10px] font-semibold tracking-wider text-[#6B7280] uppercase font-mono">CONSTRAINT VALIDATION</span>
          <span className="text-[10px] text-[#16A34A] font-semibold">100% Passed</span>
        </div>

        <div className="space-y-2.5 text-xs">
          {constraints.map(constraint => (
            <div key={constraint.id} className="flex items-start justify-between gap-2 py-1 border-b border-[#F3F4F6] last:border-0">
              <div className="flex items-start gap-2">
                {constraint.satisfied ? (
                  <CheckCircle className="size-4 text-[#16A34A] shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="size-4 text-[#EF4444] shrink-0 mt-0.5" />
                )}
                <div>
                  <span className={`font-medium ${constraint.satisfied ? 'text-[#171717]' : 'text-[#EF4444]'}`}>
                    {constraint.label}
                  </span>
                  {constraint.limitValue && (
                    <p className="text-[10px] text-[#6B7280]">Limit: {constraint.limitValue}</p>
                  )}
                </div>
              </div>

              {constraint.actualValue && (
                <span className="text-[11px] font-mono text-[#1677FF] shrink-0">
                  {constraint.actualValue}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
