import { Card, CardHeader, CardTitle } from '@/components/ui/card'
import { ChartDataPoint } from '@/data/types'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { Download } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from '@/hooks/useTheme'

interface CategoryChartProps {
  data: ChartDataPoint[]
  title: string
  subtitle?: string
}

function generateShades(hex: string, count: number): string[] {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return Array.from({ length: count }, (_, i) => {
    const factor = 1 - (i / (count + 1)) * 0.7
    return `rgb(${Math.round(r * factor + 255 * (1 - factor))}, ${Math.round(g * factor + 255 * (1 - factor))}, ${Math.round(b * factor + 255 * (1 - factor))})`
  })
}

export function CategoryChart({ data, title, subtitle }: CategoryChartProps) {
  const { theme, palette } = useTheme()
  const dark = theme === 'dark'
  const colors = generateShades(palette.primary, data.length)

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>{title}</CardTitle>
          {subtitle && <p className="text-xs text-text-tertiary mt-0.5">{subtitle}</p>}
        </div>
        <Button variant="ghost" size="sm"><Download className="h-3.5 w-3.5" /></Button>
      </CardHeader>
      <div className="h-[260px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 0, right: 5, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={dark ? '#334155' : '#f1f5f9'} horizontal={false} />
            <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
            <YAxis type="category" dataKey="label" width={110} axisLine={false} tickLine={false} tick={{ fill: dark ? '#94a3b8' : '#64748b', fontSize: 12 }} />
            <Tooltip
              contentStyle={{ background: dark ? '#1e293b' : '#0f172a', border: dark ? '1px solid #334155' : 'none', borderRadius: '8px', color: '#fff', fontSize: '13px', padding: '8px 12px' }}
              cursor={{ fill: dark ? 'rgba(51,65,85,0.3)' : '#f8fafc' }}
            />
            <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={24} name="Count">
              {data.map((_, i) => <Cell key={i} fill={colors[i]} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  )
}
