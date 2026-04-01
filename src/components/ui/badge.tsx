import { cn } from '@/lib/utils'

const variants = {
  success: 'bg-success-light text-emerald-700 border-emerald-200',
  warning: 'bg-warning-light text-amber-700 border-amber-200',
  danger: 'bg-danger-light text-red-700 border-red-200',
  neutral: 'bg-slate-100 text-slate-600 border-slate-200',
  primary: 'bg-primary-100 text-primary-700 border-primary-200',
}

interface BadgeProps {
  variant?: keyof typeof variants
  children: React.ReactNode
  className?: string
  dot?: boolean
}

export function Badge({ variant = 'neutral', children, className, dot }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
      variants[variant],
      className
    )}>
      {dot && <span className={cn('h-1.5 w-1.5 rounded-full', {
        'bg-emerald-500': variant === 'success',
        'bg-amber-500': variant === 'warning',
        'bg-red-500': variant === 'danger',
        'bg-slate-400': variant === 'neutral',
        'bg-primary-500': variant === 'primary',
      })} />}
      {children}
    </span>
  )
}
