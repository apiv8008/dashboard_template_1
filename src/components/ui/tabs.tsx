import { cn } from '@/lib/utils'
import { useState } from 'react'

interface Tab {
  label: string
  value: string
  count?: number
}

interface TabsProps {
  tabs: Tab[]
  value?: string
  onChange?: (value: string) => void
  className?: string
}

export function Tabs({ tabs, value, onChange, className }: TabsProps) {
  const [active, setActive] = useState(value || tabs[0]?.value)
  const current = value ?? active

  const handleChange = (val: string) => {
    setActive(val)
    onChange?.(val)
  }

  return (
    <div className={cn('flex gap-1 rounded-lg bg-surface-tertiary p-1', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          onClick={() => handleChange(tab.value)}
          className={cn(
            'rounded-md px-3 py-1.5 text-sm font-medium transition-all',
            current === tab.value
              ? 'bg-surface text-text-primary shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={cn(
              'ml-1.5 rounded-full px-1.5 py-0.5 text-xs',
              current === tab.value ? 'bg-primary-100 text-primary-700' : 'bg-surface text-text-tertiary'
            )}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}
