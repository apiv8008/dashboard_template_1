export interface KPICard {
  title: string
  value: string | number
  subtitle?: string
  change?: number
  changeLabel?: string
  icon?: string
  trend?: 'up' | 'down' | 'neutral'
}

export interface ChartDataPoint {
  date: string
  value: number
  value2?: number
  label?: string
}

export interface TableRow {
  id: string
  [key: string]: unknown
}

export interface ColumnDef {
  key: string
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  render?: (value: unknown, row: TableRow) => React.ReactNode
  width?: string
}

export interface FilterOption {
  label: string
  value: string
  count?: number
}

export interface StatusConfig {
  label: string
  color: 'success' | 'warning' | 'danger' | 'neutral' | 'primary'
  count: number
  percentage?: number
}

export interface QuickAction {
  title: string
  description: string
  icon: string
  href?: string
}

export interface NavItem {
  icon: string
  label: string
  href: string
  badge?: number
  active?: boolean
}

export type TimeRange = '7d' | '30d' | '90d' | '12m'
