import React from 'react'

const STAGES = [
  { id: 1, label: '01 SHIPMENT' },
  { id: 2, label: '02 VESSEL & VOYAGE' },
  { id: 3, label: '03 COST & BUSINESS' },
  { id: 4, label: '04 CONSTRAINTS' },
  { id: 5, label: '05 DISRUPTION' },
  { id: 6, label: '06 REVIEW' },
]

interface BuilderProgressProps {
  currentStage: number
  setStage: (stage: number) => void
}

export default function BuilderProgress({ currentStage, setStage }: BuilderProgressProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {STAGES.map(s => (
        <button
          key={s.id}
          type="button"
          onClick={() => s.id < currentStage && setStage(s.id)}
          className={`px-3 py-1.5 rounded-lg text-[10px] font-mono font-semibold tracking-wider transition ${
            currentStage === s.id 
              ? 'bg-[#1D1D1F] text-white shadow-sm' 
              : currentStage > s.id 
                ? 'bg-emerald-50 text-[#16A34A] border border-emerald-200 hover:bg-emerald-100' 
                : 'bg-[#F7F7F5] text-[#9CA3AF] border border-[#E5E7EB] cursor-not-allowed'
          }`}
        >
          {s.label}
        </button>
      ))}
    </div>
  )
}
