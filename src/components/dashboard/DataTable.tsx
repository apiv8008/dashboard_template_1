import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'
import { ArrowUpDown, ArrowUp, ArrowDown, ExternalLink } from 'lucide-react'
import { useState, useMemo } from 'react'

interface Column {
  key: string
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
}

interface DataTableProps {
  title: string
  subtitle?: string
  columns: Column[]
  data: Record<string, unknown>[]
  searchable?: boolean
  searchPlaceholder?: string
  pageSize?: number
}

const statusVariant = (s: string) => {
  const map: Record<string, 'success' | 'warning' | 'danger' | 'primary' | 'neutral'> = {
    'Resolved': 'success', 'Completed': 'success', 'Done': 'success',
    'In Progress': 'primary', 'Active': 'primary',
    'Open': 'warning', 'Pending Review': 'warning', 'Pending': 'warning',
    'Blocked': 'danger', 'Critical': 'danger', 'High': 'danger',
  }
  return map[s] || 'neutral'
}

const priorityVariant = (p: string) => {
  const map: Record<string, 'danger' | 'warning' | 'primary' | 'neutral'> = {
    'Critical': 'danger', 'High': 'danger', 'Medium': 'warning', 'Low': 'neutral',
  }
  return map[p] || 'neutral'
}

export function DataTable({ title, subtitle, columns, data, searchable = true, searchPlaceholder = 'Search...', pageSize = 10 }: DataTableProps) {
  const [search, setSearch] = useState('')
  const [sortKey, setSortKey] = useState<string | null>(null)
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc')
  const [page, setPage] = useState(0)

  const filtered = useMemo(() => {
    let result = data
    if (search) {
      const q = search.toLowerCase()
      result = result.filter((row) =>
        Object.values(row).some((v) => String(v).toLowerCase().includes(q))
      )
    }
    if (sortKey) {
      result = [...result].sort((a, b) => {
        const av = String(a[sortKey] ?? '')
        const bv = String(b[sortKey] ?? '')
        return sortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av)
      })
    }
    return result
  }, [data, search, sortKey, sortDir])

  const totalPages = Math.ceil(filtered.length / pageSize)
  const paged = filtered.slice(page * pageSize, (page + 1) * pageSize)

  const toggleSort = (key: string) => {
    if (sortKey === key) setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('asc') }
  }

  const renderCell = (col: Column, value: unknown) => {
    const s = String(value ?? '—')
    if (col.key === 'status') return <Badge variant={statusVariant(s)} dot>{s}</Badge>
    if (col.key === 'priority') return <Badge variant={priorityVariant(s)}>{s}</Badge>
    if (col.key === 'ticket') return (
      <span className="font-mono text-xs text-primary font-medium flex items-center gap-1">
        {s} <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
      </span>
    )
    if (col.key === 'slaCompliance') return (
      <div className="flex items-center gap-2">
        <div className="h-1.5 w-16 rounded-full bg-surface-tertiary overflow-hidden">
          <div className={cn('h-full rounded-full', Number(value) >= 95 ? 'bg-success' : Number(value) >= 90 ? 'bg-warning' : 'bg-danger')} style={{ width: `${value}%` }} />
        </div>
        <span className="text-xs text-text-secondary">{s}%</span>
      </div>
    )
    return <span className="text-sm text-text-primary">{s}</span>
  }

  return (
    <Card padding="sm">
      <div className="flex flex-col gap-4 p-2 sm:p-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
            {subtitle && <p className="text-xs text-text-tertiary mt-0.5">{subtitle}</p>}
          </div>
          {searchable && (
            <div className="w-full sm:w-64">
              <Input icon placeholder={searchPlaceholder} value={search} onChange={(e) => { setSearch(e.target.value); setPage(0) }} />
            </div>
          )}
        </div>
        <div className="overflow-x-auto scrollbar-thin -mx-2 sm:-mx-3">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border-light">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    onClick={() => col.sortable && toggleSort(col.key)}
                    className={cn(
                      'px-3 py-2.5 text-left text-xs font-medium text-text-secondary uppercase tracking-wider whitespace-nowrap',
                      col.sortable && 'cursor-pointer select-none hover:text-text-primary',
                      col.align === 'right' && 'text-right',
                      col.align === 'center' && 'text-center',
                    )}
                  >
                    <span className="inline-flex items-center gap-1">
                      {col.label}
                      {col.sortable && (
                        sortKey === col.key
                          ? sortDir === 'asc' ? <ArrowUp className="h-3 w-3" /> : <ArrowDown className="h-3 w-3" />
                          : <ArrowUpDown className="h-3 w-3 opacity-30" />
                      )}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border-light">
              {paged.map((row, i) => (
                <tr key={i} className="group transition-colors hover:bg-surface-secondary">
                  {columns.map((col) => (
                    <td key={col.key} className={cn('px-3 py-3 whitespace-nowrap', col.align === 'right' && 'text-right', col.align === 'center' && 'text-center')}>
                      {renderCell(col, row[col.key])}
                    </td>
                  ))}
                </tr>
              ))}
              {paged.length === 0 && (
                <tr><td colSpan={columns.length} className="px-3 py-8 text-center text-sm text-text-tertiary">No results found</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-between pt-2 border-t border-border-light">
            <p className="text-xs text-text-tertiary">Showing {page * pageSize + 1}–{Math.min((page + 1) * pageSize, filtered.length)} of {filtered.length}</p>
            <div className="flex gap-1">
              <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className="rounded-md px-2.5 py-1 text-xs font-medium text-text-secondary hover:bg-surface-tertiary disabled:opacity-40">Prev</button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => (
                <button key={i} onClick={() => setPage(i)} className={cn('rounded-md px-2.5 py-1 text-xs font-medium', page === i ? 'bg-primary text-white' : 'text-text-secondary hover:bg-surface-tertiary')}>{i + 1}</button>
              ))}
              <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1} className="rounded-md px-2.5 py-1 text-xs font-medium text-text-secondary hover:bg-surface-tertiary disabled:opacity-40">Next</button>
            </div>
          </div>
        )}
      </div>
    </Card>
  )
}
