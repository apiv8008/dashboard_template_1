import { KPICard, ChartDataPoint, StatusConfig } from './types'

export const kpiCards: KPICard[] = [
  { title: 'Total Revenue', value: '$48,295', change: 12.5, changeLabel: 'vs last month', trend: 'up', subtitle: 'Last 30 days' },
  { title: 'Active Users', value: '2,847', change: 8.2, changeLabel: 'vs last month', trend: 'up', subtitle: 'Currently online: 142' },
  { title: 'Conversion Rate', value: '3.24%', change: -0.8, changeLabel: 'vs last month', trend: 'down', subtitle: 'From 3.27%' },
  { title: 'Avg. Response Time', value: '1.2s', change: -15.3, changeLabel: 'vs last month', trend: 'up', subtitle: 'Target: < 2s' },
]

export const performanceData: ChartDataPoint[] = Array.from({ length: 30 }, (_, i) => {
  const date = new Date(2026, 2, i + 1)
  const base = 4000 + Math.sin(i / 3) * 2000
  return {
    date: date.toISOString().slice(5, 10),
    value: Math.round(base + Math.random() * 1500),
    value2: Math.round(base * 0.6 + Math.random() * 800),
    label: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  }
})

export const statusBreakdown: StatusConfig[] = [
  { label: 'Completed', color: 'success', count: 847, percentage: 62 },
  { label: 'In Progress', color: 'primary', count: 312, percentage: 23 },
  { label: 'Pending Review', color: 'warning', count: 143, percentage: 10 },
  { label: 'Blocked', color: 'danger', count: 68, percentage: 5 },
]

export const categoryData: ChartDataPoint[] = [
  { date: 'Infrastructure', value: 342, label: 'Infrastructure' },
  { date: 'Trading', value: 285, label: 'Trading' },
  { date: 'Operations', value: 198, label: 'Operations' },
  { date: 'Compliance', value: 156, label: 'Compliance' },
  { date: 'Client Services', value: 134, label: 'Client Services' },
  { date: 'Risk', value: 89, label: 'Risk' },
  { date: 'Other', value: 45, label: 'Other' },
]

export const recentActivity = [
  { id: '1', ticket: 'INC-4821', summary: 'Trading platform latency spike detected', status: 'Open', priority: 'High', team: 'Infrastructure', assignee: 'Alex K.', created: '2026-03-25', updated: '2026-03-26' },
  { id: '2', ticket: 'INC-4820', summary: 'Client onboarding form validation error', status: 'In Progress', priority: 'Medium', team: 'Client Services', assignee: 'Diana S.', created: '2026-03-25', updated: '2026-03-25' },
  { id: '3', ticket: 'INC-4819', summary: 'Reconciliation discrepancy in EUR settlements', status: 'Resolved', priority: 'High', team: 'Operations', assignee: 'Tim F.', created: '2026-03-24', updated: '2026-03-25' },
  { id: '4', ticket: 'INC-4818', summary: 'MFA token generation failure for new users', status: 'Open', priority: 'Critical', team: 'Security', assignee: 'Unassigned', created: '2026-03-24', updated: '2026-03-26' },
  { id: '5', ticket: 'INC-4817', summary: 'Report scheduler not triggering weekend jobs', status: 'In Progress', priority: 'Medium', team: 'Infrastructure', assignee: 'Nigel A.', created: '2026-03-24', updated: '2026-03-24' },
  { id: '6', ticket: 'INC-4816', summary: 'FX conversion rate feed delayed by 30 min', status: 'Resolved', priority: 'High', team: 'Trading', assignee: 'Miks B.', created: '2026-03-23', updated: '2026-03-24' },
  { id: '7', ticket: 'INC-4815', summary: 'Compliance report format change for Q2', status: 'Pending Review', priority: 'Low', team: 'Compliance', assignee: 'Elena D.', created: '2026-03-23', updated: '2026-03-23' },
  { id: '8', ticket: 'INC-4814', summary: 'API rate limiter blocking legitimate requests', status: 'Open', priority: 'High', team: 'Infrastructure', assignee: 'Svitlana S.', created: '2026-03-22', updated: '2026-03-25' },
  { id: '9', ticket: 'INC-4813', summary: 'Client portfolio export missing derivatives', status: 'Resolved', priority: 'Medium', team: 'Client Services', assignee: 'Janis B.', created: '2026-03-22', updated: '2026-03-23' },
  { id: '10', ticket: 'INC-4812', summary: 'Risk exposure calculation timeout on large portfolios', status: 'In Progress', priority: 'High', team: 'Risk', assignee: 'Regina M.', created: '2026-03-21', updated: '2026-03-26' },
]

export const teamPerformance = [
  { team: 'Infrastructure', resolved: 145, open: 32, avgResolution: '4.2h', slaCompliance: 94 },
  { team: 'Trading', resolved: 128, open: 18, avgResolution: '2.1h', slaCompliance: 97 },
  { team: 'Operations', resolved: 98, open: 24, avgResolution: '6.5h', slaCompliance: 88 },
  { team: 'Client Services', resolved: 76, open: 15, avgResolution: '3.8h', slaCompliance: 92 },
  { team: 'Compliance', resolved: 54, open: 8, avgResolution: '12.4h', slaCompliance: 85 },
  { team: 'Risk', resolved: 42, open: 11, avgResolution: '8.7h', slaCompliance: 90 },
  { team: 'Security', resolved: 31, open: 6, avgResolution: '1.5h', slaCompliance: 99 },
]
