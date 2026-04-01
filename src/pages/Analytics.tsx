import { PerformanceChart } from '@/components/dashboard/PerformanceChart'
import { CategoryChart } from '@/components/dashboard/CategoryChart'
import { StatusBreakdown } from '@/components/dashboard/StatusBreakdown'
import { KPICards } from '@/components/dashboard/KPICards'
import { performanceData, categoryData, statusBreakdown } from '@/data/mock-data'

const analyticsKPIs = [
  { title: 'Avg. Resolution Time', value: '4.2h', change: -12.3, changeLabel: 'vs last period', trend: 'up' as const, subtitle: 'Across all teams' },
  { title: 'SLA Compliance', value: '93.4%', change: 2.1, changeLabel: 'vs last period', trend: 'up' as const, subtitle: 'Target: 95%' },
  { title: 'First Response', value: '18 min', change: -8.5, changeLabel: 'vs last period', trend: 'up' as const, subtitle: 'Median time' },
  { title: 'Reopened Rate', value: '4.7%', change: 1.2, changeLabel: 'vs last period', trend: 'down' as const, subtitle: 'Target: < 5%' },
]

export function Analytics() {
  return (
    <div className="space-y-6">
      <KPICards cards={analyticsKPIs} />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PerformanceChart data={performanceData} title="Incident Trend" subtitle="New vs resolved over time" />
        <CategoryChart data={categoryData} title="By Category" subtitle="Distribution across categories" />
      </div>
      <StatusBreakdown title="Resolution Funnel" items={statusBreakdown} />
    </div>
  )
}
