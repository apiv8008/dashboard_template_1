import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { StatusConfig } from '@/data/types'

interface StatusBreakdownProps {
  title: string
  items: StatusConfig[]
}

const colorMap: Record<string, { bar: string; text: string; bg: string }> = {
  success: { bar: 'bg-success', text: 'text-emerald-700', bg: 'bg-success-light' },
  warning: { bar: 'bg-warning', text: 'text-amber-700', bg: 'bg-warning-light' },
  danger: { bar: 'bg-danger', text: 'text-red-700', bg: 'bg-danger-light' },
  neutral: { bar: 'bg-slate-400', text: 'text-slate-600', bg: 'bg-slate-100' },
  primary: { bar: 'bg-primary', text: 'text-primary-700', bg: 'bg-primary-100' },
}

export function StatusBreakdown({ title, items }: StatusBreakdownProps) {
  const total = items.reduce((s, i) => s + i.count, 0)

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <span className="text-xs text-text-tertiary">{total.toLocaleString()} total</span>
      </CardHeader>

      {/* Stacked bar */}
      <div className="flex h-3 rounded-full overflow-hidden mb-5">
        {items.map((item) => (
          <div key={item.label} className={cn(colorMap[item.color].bar, 'transition-all')} style={{ width: `${(item.count / total) * 100}%` }} title={`${item.label}: ${item.count}`} />
        ))}
      </div>

      {/* Legend */}
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className={cn('h-2.5 w-2.5 rounded-full', colorMap[item.color].bar)} />
              <span className="text-sm text-text-primary">{item.label}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-text-primary">{item.count.toLocaleString()}</span>
              <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', colorMap[item.color].bg, colorMap[item.color].text)}>
                {item.percentage ?? Math.round((item.count / total) * 100)}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  )
}
