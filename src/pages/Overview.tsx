import { KPICards } from '@/components/dashboard/KPICards'
import { PerformanceChart } from '@/components/dashboard/PerformanceChart'
import { DataTable } from '@/components/dashboard/DataTable'
import { StatusBreakdown } from '@/components/dashboard/StatusBreakdown'
import { QuickActions } from '@/components/dashboard/QuickActions'
import { CategoryChart } from '@/components/dashboard/CategoryChart'
import { kpiCards, performanceData, statusBreakdown, categoryData, recentActivity, teamPerformance } from '@/data/mock-data'

const incidentColumns = [
  { key: 'ticket', label: 'Ticket', sortable: true },
  { key: 'summary', label: 'Summary', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'priority', label: 'Priority', sortable: true },
  { key: 'team', label: 'Team', sortable: true },
  { key: 'assignee', label: 'Assignee', sortable: true },
  { key: 'updated', label: 'Updated', sortable: true },
]

const teamColumns = [
  { key: 'team', label: 'Team', sortable: true },
  { key: 'resolved', label: 'Resolved', sortable: true, align: 'right' as const },
  { key: 'open', label: 'Open', sortable: true, align: 'right' as const },
  { key: 'avgResolution', label: 'Avg Resolution', sortable: true, align: 'right' as const },
  { key: 'slaCompliance', label: 'SLA Compliance', sortable: true },
]

export function Overview() {
  return (
    <div className="space-y-6">
      <QuickActions />
      <KPICards cards={kpiCards} />
      <PerformanceChart data={performanceData} title="Performance Overview" subtitle="Total active metrics · Last 30 days" />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <StatusBreakdown title="Status Breakdown" items={statusBreakdown} />
        <CategoryChart data={categoryData} title="Volume by Category" subtitle="Incident distribution across categories" />
      </div>
      <DataTable
        title="Recent Activity"
        subtitle="Latest incidents and updates across all teams"
        columns={incidentColumns}
        data={recentActivity}
        searchPlaceholder="Search tickets, summaries, teams..."
      />
      <DataTable
        title="Team Performance"
        subtitle="Resolution metrics and SLA compliance by team"
        columns={teamColumns}
        data={teamPerformance}
        searchPlaceholder="Search teams..."
        pageSize={10}
      />
    </div>
  )
}
