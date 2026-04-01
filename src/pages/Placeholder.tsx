import { Card } from '@/components/ui/card'
import { Construction } from 'lucide-react'

interface PlaceholderProps {
  title: string
}

export function Placeholder({ title }: PlaceholderProps) {
  return (
    <Card className="flex flex-col items-center justify-center py-20 text-center">
      <div className="rounded-2xl bg-primary-50 p-4 mb-4">
        <Construction className="h-8 w-8 text-primary" />
      </div>
      <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
      <p className="mt-1 text-sm text-text-secondary max-w-md">
        This page is a placeholder. Replace it with your own content when customizing the template.
      </p>
    </Card>
  )
}
