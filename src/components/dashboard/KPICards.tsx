import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown, Minus, DollarSign, Users, Target, Clock } from 'lucide-react'
import { KPICard } from '@/data/types'

const icons = [DollarSign, Users, Target, Clock]

interface KPICardsProps {
  cards: KPICard[]
}

export function KPICards({ cards }: KPICardsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card, i) => {
        const Icon = icons[i % icons.length]
        return (
          <Card key={card.title} padding="md" hover>
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-text-secondary uppercase tracking-wider">{card.title}</p>
                <p className="mt-2 text-2xl font-bold text-text-primary tracking-tight">{card.value}</p>
                <div className="mt-2 flex items-center gap-1.5">
                  {card.change !== undefined && (
                    <>
                      {card.trend === 'up' ? (
                        <TrendingUp className="h-3.5 w-3.5 text-success" />
                      ) : card.trend === 'down' ? (
                        <TrendingDown className="h-3.5 w-3.5 text-danger" />
                      ) : (
                        <Minus className="h-3.5 w-3.5 text-text-tertiary" />
                      )}
                      <span className={cn('text-xs font-medium', {
                        'text-success': card.trend === 'up',
                        'text-danger': card.trend === 'down',
                        'text-text-tertiary': card.trend === 'neutral',
                      })}>
                        {card.change > 0 ? '+' : ''}{card.change}%
                      </span>
                      {card.changeLabel && <span className="text-xs text-text-tertiary">{card.changeLabel}</span>}
                    </>
                  )}
                </div>
                {card.subtitle && <p className="mt-1 text-xs text-text-tertiary">{card.subtitle}</p>}
              </div>
              <div className="rounded-lg bg-primary-50 p-2.5">
                <Icon className="h-5 w-5 text-primary" />
              </div>
            </div>
          </Card>
        )
      })}
    </div>
  )
}
