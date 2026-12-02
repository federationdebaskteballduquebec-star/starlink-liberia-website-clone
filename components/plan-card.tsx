import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { type Plan, formatDuration, formatPrice } from '@/lib/site'

type PlanCardProps = {
  plan: Plan
  onSelect: (plan: Plan) => void
}

export function PlanCard({ plan, onSelect }: PlanCardProps) {
  const isFree = plan.priceLrd === 0

  return (
    <button
      type="button"
      onClick={() => onSelect(plan)}
      aria-haspopup="dialog"
      className={cn(
        'group flex h-full w-full flex-col gap-5 rounded-[22px] border bg-card p-5 text-left transition duration-300 hover:-translate-y-0.5 hover:shadow-2xl focus-visible:outline-2 focus-visible:outline-offset-2',
        plan.popular ? 'border-primary' : 'border-border hover:border-primary/60',
        isFree && 'border-success/60',
      )}
    >
      <span
        className={cn(
          'w-fit rounded-full px-3 py-1 text-xs font-semibold',
          plan.popular && 'bg-primary text-primary-foreground',
          isFree && 'bg-success text-success-foreground',
          !plan.popular && !isFree && 'bg-foreground/10 text-foreground',
        )}
      >
        {plan.tag}
      </span>
      <div className="flex-1 space-y-1">
        <p className="text-xl font-bold">{plan.name}</p>
        <p className="text-sm text-muted-foreground">{`${formatDuration(plan.durationDays)} Plan`}</p>
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className={cn('text-2xl font-bold', isFree && 'text-success')}>{formatPrice(plan)}</p>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
          View details
          <ArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  )
}
