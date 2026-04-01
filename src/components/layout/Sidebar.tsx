import { cn } from '@/lib/utils'
import { useState } from 'react'
import { useLocation, Link } from 'react-router-dom'
import {
  LayoutDashboard, BarChart3, FileText, Shield, Settings,
  ChevronsLeft, ChevronsRight
} from 'lucide-react'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview', href: '/' },
  { icon: BarChart3, label: 'Analytics', href: '/analytics' },
  { icon: FileText, label: 'Reports', href: '/reports' },
  { icon: Shield, label: 'Risk', href: '/risk' },
]

const bottomItems = [
  { icon: Settings, label: 'Settings', href: '/settings' },
]

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false)
  const location = useLocation()

  return (
    <>
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 flex h-full flex-col border-r border-border bg-surface transition-all duration-300 ease-in-out',
          collapsed ? 'w-[68px]' : 'w-[240px]',
          'hidden lg:flex'
        )}
      >
        {/* Logo */}
        <div className={cn(
          'flex h-16 items-center border-b border-border shrink-0 overflow-hidden',
          collapsed ? 'justify-center px-3' : 'gap-3 px-5'
        )}>
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white font-bold text-sm shrink-0">
            D
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-semibold text-text-primary truncate">Dashboard</p>
              <p className="text-[10px] text-text-tertiary truncate">Template v1.0</p>
            </div>
          )}
        </div>

        {/* Floating circle toggle on the edge */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="absolute -right-3 top-20 z-50 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-surface shadow-md text-text-tertiary hover:text-text-primary hover:bg-surface-tertiary transition-all overflow-visible"
          style={{ overflow: 'visible' }}
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronsRight className="h-3 w-3" /> : <ChevronsLeft className="h-3 w-3" />}
        </button>

        {/* Section label */}
        {!collapsed && (
          <div className="px-5 pt-5 pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-text-tertiary">Menu</p>
          </div>
        )}

        {/* Nav */}
        <nav className={cn('flex-1 overflow-y-auto overflow-x-hidden scrollbar-thin', collapsed ? 'px-2 py-4' : 'px-3 py-1')}>
          <div className="space-y-1">
            {navItems.map((item) => {
              const active = location.pathname === item.href || (item.href !== '/' && location.pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  title={collapsed ? item.label : undefined}
                  className={cn(
                    'flex items-center rounded-lg text-sm font-medium transition-all duration-150',
                    active
                      ? 'bg-primary-50 text-primary-700'
                      : 'text-text-secondary hover:bg-surface-tertiary hover:text-text-primary',
                    collapsed ? 'justify-center h-10 w-10 mx-auto' : 'gap-3 px-3 py-2.5'
                  )}
                >
                  <item.icon className={cn('h-[18px] w-[18px] shrink-0', active ? 'text-primary' : '')} />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              )
            })}
          </div>
        </nav>

        {/* Bottom nav */}
        {!collapsed && (
          <div className="px-5 pb-2">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-text-tertiary">System</p>
          </div>
        )}
        <div className={cn('border-t border-border space-y-1', collapsed ? 'px-2 py-3' : 'px-3 py-3')}>
          {bottomItems.map((item) => {
            const active = location.pathname === item.href
            return (
              <Link
                key={item.href}
                to={item.href}
                title={collapsed ? item.label : undefined}
                className={cn(
                  'flex items-center rounded-lg text-sm font-medium transition-all duration-150',
                  active ? 'bg-primary-50 text-primary-700' : 'text-text-secondary hover:bg-surface-tertiary hover:text-text-primary',
                  collapsed ? 'justify-center h-10 w-10 mx-auto' : 'gap-3 px-3 py-2'
                )}
              >
                <item.icon className={cn('h-[18px] w-[18px] shrink-0', active && 'text-primary')} />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            )
          })}
        </div>

        {/* User profile */}
        <div className={cn('border-t border-border shrink-0', collapsed ? 'px-2 py-3' : 'px-3 py-3')}>
          <div className={cn('flex items-center rounded-lg', collapsed ? 'justify-center' : 'gap-3 px-3 py-2')}>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-white text-xs font-semibold shrink-0">
              U
            </div>
            {!collapsed && (
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-text-primary truncate">User</p>
                <p className="text-[10px] text-text-tertiary truncate">user@example.com</p>
              </div>
            )}
          </div>
        </div>

      </aside>

      {/* Spacer */}
      <div className={cn('hidden lg:block shrink-0 transition-all duration-300 ease-in-out', collapsed ? 'w-[68px]' : 'w-[240px]')} />
    </>
  )
}
