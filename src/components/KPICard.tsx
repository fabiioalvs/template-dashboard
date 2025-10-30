import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface KPICardProps {
  title: string
  value: string
  change: string
  trend: 'up' | 'down'
  prefix?: string
}

export function KPICard({ title, value, change, trend, prefix }: KPICardProps) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium text-gray-600">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1 mb-2">
          {prefix && (
            <span className="text-2xl font-bold">{prefix}</span>
          )}
          <span className="text-3xl font-bold">{value}</span>
        </div>
        <p
          className={cn(
            'text-sm font-medium',
            trend === 'up' ? 'text-green-600' : 'text-red-600'
          )}
        >
          {change}
        </p>
      </CardContent>
    </Card>
  )
}
