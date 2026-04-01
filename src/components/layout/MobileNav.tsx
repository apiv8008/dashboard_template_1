import { cn } from '@/lib/utils'
import { X, LayoutDashboard, BarChart3, FileText, Shield, Settings } from 'lucide-react'
import { useLocation, Link } from 'react-router-dom'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: FileText, label: 'Reports', href: '/reports' },
  { icon: Shield, label: 'Risk', href: '/risk' },
  { icon: Settings, label: 'Settings', href: '/settings' },
]

interface MobileNavProps {
  open: boolean
  onClose: () => void
}

export function MobileNav({ open, onClose }: MobileNavProps) {
  const location = useLocation()

  return (
    <>
      {/* Backdrop */}
      <div
        className={cn('fixed inset-0 z-50 bg-black/40 backdrop-blur-sm transition-opacity lg:hidden', open ? 'opacity-100' : 'opacity-0 pointer-events-none')}
        onClick={onClose}
      />
      {/* Drawer */}
      <div className={cn('fixed left-0 top-0 z-50 h-full w-[260px] bg-surface border-r border-border shadow-xl transition-transform duration-300 lg:hidden', open ? 'translate-x-0' : '-translate-x-full')}>
        <div className="flex h-16 items-center justify-between px-4 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white font-bold text-sm">D</div>
            <p className="text-sm font-semibold text-text-primary">Dashboard</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-2 text-text-secondary hover:bg-surface-tertiary">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const active = location.pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                onClick={onClose}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  active ? 'bg-primary-50 text-primary-700' : 'text-text-secondary hover:bg-surface-tertiary hover:text-text-primary'
                )}
              >
                <item.icon className={cn('h-[18px] w-[18px]', active && 'text-primary')} />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </>
  )
}
