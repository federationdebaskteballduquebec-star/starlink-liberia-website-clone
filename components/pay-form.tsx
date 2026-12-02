'use client'

import { useActionState } from 'react'
import { createOrder, type OrderState } from '@/app/pay/actions'
import { type Plan, formatDuration, formatPrice, siteConfig } from '@/lib/site'

const initialState: OrderState = {}
const phoneErrorId = 'phone-error'

export function PayForm({ plan }: { plan: Plan }) {
  const [state, formAction, isPending] = useActionState(createOrder, initialState)
  const isFree = plan.priceLrd === 0

  return (
    <section className="mt-8 rounded-[22px] border border-border bg-card p-6 sm:p-8">
      <p className="text-sm font-semibold text-primary">{formatPrice(plan)}</p>
      <h1 className="mt-2 text-2xl font-bold">{plan.name}</h1>
      <p className="mt-1 text-muted-foreground">{`${formatDuration(plan.durationDays)} Plan`}</p>

      <form action={formAction} className="mt-8 space-y-6">
        <input type="hidden" name="planId" value={plan.id} />

        <div className="space-y-2">
          <label htmlFor="phone" className="block text-sm font-semibold">
            Phone number to activate
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="e.g. 0770000000"
            required
            aria-invalid={Boolean(state.error)}
            aria-describedby={state.error ? phoneErrorId : undefined}
            className="w-full rounded-2xl border border-input bg-background px-4 py-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2"
          />
          {state.error && (
            <p id={phoneErrorId} role="alert" className="text-sm text-destructive">
              {state.error}
            </p>
          )}
        </div>

        <p className="text-pretty text-sm text-muted-foreground">
          {isFree
            ? 'No payment needed for the free trial. We only need the number to activate.'
            : `Next, approve payment on ${siteConfig.paymentProvider}’s secure page. We never see your PIN.`}
        </p>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex w-full items-center justify-center rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? 'Please wait…' : isFree ? 'Start free trial' : 'Continue to payment'}
        </button>
      </form>
    </section>
  )
}
