import { cn } from '@/lib/utils'

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg'
}

export function Card({ className, children, hover, padding = 'md', ...props }: CardProps) {
  const paddings = { sm: 'p-4', md: 'p-5 sm:p-6', lg: 'p-6 sm:p-8' }
  return (
    <div className={cn(
      'rounded-xl border border-border bg-surface shadow-sm',
      paddings[padding],
      hover && 'transition-all duration-200 hover:shadow-md hover:border-primary-200 cursor-pointer',
      className
    )} {...props}>
      {children}
    </div>
  )
}

export function CardHeader({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('flex items-center justify-between mb-4', className)} {...props}>{children}</div>
}

export function CardTitle({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn('text-sm font-semibold text-text-primary', className)} {...props}>{children}</h3>
}

export function CardDescription({ className, children, ...props }: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn('text-xs text-text-secondary mt-0.5', className)} {...props}>{children}</p>
}
