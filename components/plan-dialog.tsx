'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Clock, Gift, Package, Signal, Sparkles, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { type Plan, formatPrice, siteConfig } from '@/lib/site'

const specIcons = [Package, Clock, Sparkles]

type PlanDialogProps = {
  plan: Plan | null
  onClose: () => void
}

export function PlanDialog({ plan, onClose }: PlanDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (plan && !dialog.open) dialog.showModal()
    if (!plan && dialog.open) dialog.close()
  }, [plan])

  const isFree = plan?.priceLrd === 0

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close()
      }}
      aria-labelledby="plan-dialog-title"
      className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-[22px] border border-border bg-card p-0 text-card-foreground shadow-2xl backdrop:bg-background/80 backdrop:backdrop-blur-sm"
    >
      {plan && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between gap-4 border-b border-border p-6">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'grid size-12 shrink-0 place-items-center rounded-2xl',
                  isFree ? 'bg-success/15 text-success' : 'bg-primary/15 text-primary',
                )}
              >
                {isFree ? (
                  <Gift aria-hidden="true" className="size-6" />
                ) : (
                  <Signal aria-hidden="true" className="size-6" />
                )}
              </span>
              <h2 id="plan-dialog-title" className="text-xl font-bold">
                {plan.name}
              </h2>
            </div>
            <form method="dialog">
              <button
                type="submit"
                aria-label="Close"
                className="grid size-9 place-items-center rounded-full text-muted-foreground transition hover:bg-foreground/10 hover:text-foreground"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </form>
          </div>

          <div className="space-y-6 p-6">
            <p className="text-pretty text-muted-foreground">{plan.summary}</p>
            <ul className="divide-y divide-border rounded-2xl border border-border">
              {plan.specs.map((spec, index) => {
                const Icon = specIcons[index] ?? Sparkles
                return (
                  <li key={spec} className="flex items-center gap-3 px-4 py-3 text-sm">
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                    <span>{spec}</span>
                  </li>
                )
              })}
            </ul>
            <p className="text-pretty text-sm text-muted-foreground">
              {isFree
                ? 'No payment needed for the free trial. We only need the number to activate.'
                : `Next, we ask only for the number to activate. Payment is approved on ${siteConfig.paymentProvider}’s secure page.`}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border p-6">
            <span className="text-lg font-bold">{formatPrice(plan)}</span>
            <div className="flex items-center gap-2">
              <form method="dialog">
                <button
                  type="submit"
                  className="rounded-full px-5 py-3 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
                >
                  Cancel
                </button>
              </form>
              <Link
                href={`/pay?plan=${encodeURIComponent(plan.id)}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
              >
                {isFree ? 'Start free trial' : 'Continue'}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}
