'use client'

import { useState } from 'react'
import type { Plan } from '@/lib/site'
import { PlanCard } from '@/components/plan-card'
import { PlanDialog } from '@/components/plan-dialog'

export function PlanGrid({ plans }: { plans: Plan[] }) {
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null)

  return (
    <section aria-labelledby="plans-heading" className="mt-10">
      <h2
        id="plans-heading"
        className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground"
      >
        Choose your plan
      </h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {plans.map((plan) => (
          <li key={plan.id}>
            <PlanCard plan={plan} onSelect={setSelectedPlan} />
          </li>
        ))}
      </ul>
      <PlanDialog plan={selectedPlan} onClose={() => setSelectedPlan(null)} />
    </section>
  )
}
