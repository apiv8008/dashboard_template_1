import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { ChartDataPoint } from '@/data/types'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { useState } from 'react'
import { Download } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'

interface PerformanceChartProps {
  data: ChartDataPoint[]
  title: string
  subtitle?: string
}

const ranges = [
  { label: '7D', value: '7d' },
  { label: '30D', value: '30d' },
  { label: '90D', value: '90d' },
  { label: '12M', value: '12m' },
]

export function PerformanceChart({ data, title, subtitle }: PerformanceChartProps) {
  const [range, setRange] = useState('30d')
  const [chartType, setChartType] = useState<'area' | 'bar'>('area')
  const { theme, palette } = useTheme()
  const dark = theme === 'dark'

  const primary = palette.primary
  const accent = palette.accent
  const gridColor = dark ? '#334155' : '#f1f5f9'
  const tickColor = '#94a3b8'
  const tooltipBg = dark ? '#1e293b' : '#0f172a'
  const dotStroke = dark ? '#1e293b' : '#fff'

  const filteredData = range === '7d' ? data.slice(-7) : range === '90d' ? data : data

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>{title}</CardTitle>
          {subtitle && <p className="text-xs text-text-tertiary mt-0.5">{subtitle}</p>}
        </div>
        <div className="flex items-center gap-2 flex-wrap justify-end">
          <Button variant="ghost" size="sm" onClick={() => setChartType(chartType === 'area' ? 'bar' : 'area')}>
            {chartType === 'area' ? 'Bar' : 'Area'}
          </Button>
          <Button variant="secondary" size="sm">
            <Download className="h-3.5 w-3.5" />
            Export
          </Button>
          <div className="flex rounded-lg border border-border overflow-hidden">
            {ranges.map((r) => (
              <button
                key={r.value}
                onClick={() => setRange(r.value)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors ${
                  range === r.value
                    ? 'bg-primary text-white'
                    : 'bg-surface text-text-secondary hover:bg-surface-tertiary'
                }`}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>
      </CardHeader>
      <div className="h-[300px] sm:h-[340px]">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'area' ? (
            <AreaChart data={filteredData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={primary} stopOpacity={dark ? 0.25 : 0.15} />
                  <stop offset="95%" stopColor={primary} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorSecondary" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={accent} stopOpacity={dark ? 0.2 : 0.1} />
                  <stop offset="95%" stopColor={accent} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 12 }} dx={-5} />
              <Tooltip
                contentStyle={{ background: tooltipBg, border: dark ? '1px solid #334155' : 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', padding: '8px 12px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}
                itemStyle={{ color: '#e2e8f0' }}
                labelStyle={{ color: '#94a3b8', fontWeight: 500, marginBottom: 4 }}
              />
              <Area type="monotone" dataKey="value" stroke={primary} strokeWidth={2.5} fill="url(#colorPrimary)" dot={false} activeDot={{ r: 5, fill: primary, stroke: dotStroke, strokeWidth: 2 }} name="Primary" />
              <Area type="monotone" dataKey="value2" stroke={accent} strokeWidth={2} fill="url(#colorSecondary)" dot={false} activeDot={{ r: 4, fill: accent, stroke: dotStroke, strokeWidth: 2 }} name="Secondary" />
            </AreaChart>
          ) : (
            <BarChart data={filteredData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
              <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: tickColor, fontSize: 12 }} dx={-5} />
              <Tooltip
                contentStyle={{ background: tooltipBg, border: dark ? '1px solid #334155' : 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', padding: '8px 12px', boxShadow: '0 10px 25px rgba(0,0,0,0.3)' }}
              />
              <Bar dataKey="value" fill={primary} radius={[4, 4, 0, 0]} name="Primary" />
              <Bar dataKey="value2" fill={accent} radius={[4, 4, 0, 0]} name="Secondary" opacity={0.7} />
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
