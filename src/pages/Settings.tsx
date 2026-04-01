import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useTheme, palettes } from '@/hooks/useTheme'
import { cn } from '@/lib/utils'
import { Check, Sun, Moon, Monitor } from 'lucide-react'

export function Settings() {
  const { mode, toggleMode, palette, setPalette } = useTheme()

  return (
    <div className="max-w-3xl space-y-6">
      {/* Appearance mode */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Appearance</CardTitle>
            <CardDescription>Choose between light and dark mode</CardDescription>
          </div>
        </CardHeader>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          <button
            onClick={() => mode !== 'light' && toggleMode()}
            className={cn(
              'flex flex-col items-center gap-2.5 rounded-xl border-2 p-4 transition-all',
              mode === 'light' ? 'border-primary bg-primary-50' : 'border-border hover:border-primary-200'
            )}
          >
            <div className="rounded-lg bg-white border border-slate-200 p-3 shadow-sm">
              <Sun className="h-5 w-5 text-amber-500" />
            </div>
            <span className="text-sm font-medium text-text-primary">Light</span>
            {mode === 'light' && <Check className="h-4 w-4 text-primary" />}
          </button>
          <button
            onClick={() => mode !== 'dark' && toggleMode()}
            className={cn(
              'flex flex-col items-center gap-2.5 rounded-xl border-2 p-4 transition-all',
              mode === 'dark' ? 'border-primary bg-primary-50' : 'border-border hover:border-primary-200'
            )}
          >
            <div className="rounded-lg bg-slate-900 border border-slate-700 p-3 shadow-sm">
              <Moon className="h-5 w-5 text-slate-300" />
            </div>
            <span className="text-sm font-medium text-text-primary">Dark</span>
            {mode === 'dark' && <Check className="h-4 w-4 text-primary" />}
          </button>
          <button
            disabled
            className="flex flex-col items-center gap-2.5 rounded-xl border-2 border-border p-4 opacity-50 cursor-not-allowed"
          >
            <div className="rounded-lg bg-gradient-to-br from-white to-slate-900 border border-slate-300 p-3 shadow-sm">
              <Monitor className="h-5 w-5 text-slate-500" />
            </div>
            <span className="text-sm font-medium text-text-primary">System</span>
            <span className="text-[10px] text-text-tertiary">Coming soon</span>
          </button>
        </div>
      </Card>

      {/* Color theme */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Color Theme</CardTitle>
            <CardDescription>Select a primary color palette for the dashboard</CardDescription>
          </div>
        </CardHeader>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {palettes.map((p) => {
            const active = palette.id === p.id
            return (
              <button
                key={p.id}
                onClick={() => setPalette(p.id)}
                className={cn(
                  'group relative flex flex-col items-center gap-2.5 rounded-xl border-2 p-4 transition-all',
                  active ? 'border-primary bg-primary-50' : 'border-border hover:border-primary-200'
                )}
              >
                {/* Color swatch */}
                <div className="flex gap-1.5">
                  <div className="h-8 w-8 rounded-lg shadow-sm" style={{ background: p.primary }} />
                  <div className="flex flex-col gap-1">
                    <div className="h-3.5 w-5 rounded" style={{ background: p.primaryLight }} />
                    <div className="h-3.5 w-5 rounded" style={{ background: p.primary50, border: `1px solid ${p.primary200}` }} />
                  </div>
                </div>
                <span className="text-xs font-medium text-text-primary">{p.name}</span>
                {active && (
                  <div className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full" style={{ background: p.primary }}>
                    <Check className="h-3 w-3 text-white" />
                  </div>
                )}
              </button>
            )
          })}
        </div>
      </Card>

      {/* Preview */}
      <Card>
        <CardHeader>
          <div>
            <CardTitle>Preview</CardTitle>
            <CardDescription>See how the selected theme looks on common elements</CardDescription>
          </div>
        </CardHeader>
        <div className="space-y-4">
          {/* Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white hover:opacity-90 transition-opacity">
              Primary Button
            </button>
            <button className="rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary hover:bg-surface-tertiary transition-colors">
              Secondary Button
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary-100 px-2.5 py-1 text-xs font-medium text-primary-700">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
              Badge
            </span>
          </div>
          {/* Progress bars */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-text-secondary">SLA Compliance</span>
              <span className="font-medium text-text-primary">94%</span>
            </div>
            <div className="h-2 rounded-full bg-surface-tertiary overflow-hidden">
              <div className="h-full rounded-full bg-primary transition-all" style={{ width: '94%' }} />
            </div>
          </div>
          {/* Cards */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-lg bg-primary-50 p-3 text-center">
              <p className="text-lg font-bold text-primary-700">128</p>
              <p className="text-[11px] text-text-secondary">Resolved</p>
            </div>
            <div className="rounded-lg bg-surface-tertiary p-3 text-center">
              <p className="text-lg font-bold text-text-primary">42</p>
              <p className="text-[11px] text-text-secondary">Open</p>
            </div>
            <div className="rounded-lg bg-primary p-3 text-center">
              <p className="text-lg font-bold text-white">97%</p>
              <p className="text-[11px] text-white/70">Target</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
