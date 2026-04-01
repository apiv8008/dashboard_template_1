import { ArrowUpRight, FileText, BarChart3, Shield, Settings } from 'lucide-react'

const actions = [
  { title: 'Create Report', description: 'Generate analytics and incident reports.', icon: FileText, color: 'bg-violet-100 text-violet-600 dark:bg-violet-500/15 dark:text-violet-400' },
  { title: 'View Analytics', description: 'Explore trends and performance metrics.', icon: BarChart3, color: 'bg-blue-100 text-blue-600 dark:bg-blue-500/15 dark:text-blue-400' },
  { title: 'Risk Overview', description: 'Monitor risk exposure and compliance.', icon: Shield, color: 'bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400' },
  { title: 'Settings', description: 'Configure preferences and integrations.', icon: Settings, color: 'bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-400' },
]

export function QuickActions() {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {actions.map((action) => (
        <button
          key={action.title}
          className="group flex items-center gap-3.5 rounded-xl border border-border bg-surface px-4 py-3.5 text-left transition-all hover:shadow-md hover:border-primary-200 hover:-translate-y-0.5 active:translate-y-0"
        >
          <div className={`rounded-lg p-2 ${action.color} shrink-0`}>
            <action.icon className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-text-primary truncate">{action.title}</p>
            <p className="text-[11px] text-text-tertiary leading-snug truncate">{action.description}</p>
          </div>
          <ArrowUpRight className="h-4 w-4 text-text-tertiary opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
        </button>
      ))}
    </div>
  )
}
