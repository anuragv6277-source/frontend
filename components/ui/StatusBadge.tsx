import React from 'react'

export type BadgeVariant = 'danger' | 'warning' | 'success' | 'info' | 'neutral';

interface StatusBadgeProps {
  label: string;
  variant?: BadgeVariant;
  pulse?: boolean;
  size?: 'sm' | 'md';
}

export default function StatusBadge({
  label,
  variant = 'neutral',
  pulse = false,
  size = 'md'
}: StatusBadgeProps) {
  const variantStyles: Record<BadgeVariant, { bg: string; text: string; dot: string; border: string }> = {
    danger: {
      bg: 'bg-red-50',
      text: 'text-[#EF4444]',
      dot: 'bg-[#EF4444]',
      border: 'border-red-200/80',
    },
    warning: {
      bg: 'bg-amber-50',
      text: 'text-[#F59E0B]',
      dot: 'bg-[#F59E0B]',
      border: 'border-amber-200/80',
    },
    success: {
      bg: 'bg-emerald-50',
      text: 'text-[#16A34A]',
      dot: 'bg-[#16A34A]',
      border: 'border-emerald-200/80',
    },
    info: {
      bg: 'bg-blue-50',
      text: 'text-[#1677FF]',
      dot: 'bg-[#1677FF]',
      border: 'border-blue-200/80',
    },
    neutral: {
      bg: 'bg-gray-100',
      text: 'text-[#6B7280]',
      dot: 'bg-[#9CA3AF]',
      border: 'border-gray-200',
    }
  }

  const { bg, text, dot, border } = variantStyles[variant] || variantStyles.neutral
  const sizeStyles = size === 'sm' ? 'px-2 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[10px]'

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-md border font-semibold tracking-wider uppercase font-mono ${bg} ${text} ${border} ${sizeStyles}`}>
      <span className={`size-1.5 rounded-full ${dot} ${pulse ? 'animate-pulse' : ''}`} />
      {label}
    </span>
  )
}
