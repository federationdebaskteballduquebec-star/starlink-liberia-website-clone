import Link from 'next/link'
import { ArrowLeft, CircleAlert, CircleCheck } from 'lucide-react'
import { findPlan, formatDuration } from '@/lib/site'

type StatusPageProps = {
  searchParams: Promise<{ ref?: string | string[]; plan?: string | string[] }>
}

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value
}

export default async function StatusPage({ searchParams }: StatusPageProps) {
  const params = await searchParams
  const reference = firstParam(params.ref)
  const plan = findPlan(firstParam(params.plan))

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-background/80 px-5 py-8 shadow-2xl sm:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to plans
      </Link>

      <section aria-live="polite" className="mt-8 rounded-[22px] border border-border bg-card p-6 text-center sm:p-8">
        {reference && plan ? (
          <>
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-success/15 text-success">
              <CircleCheck aria-hidden="true" className="size-7" />
            </span>
            <h1 className="mt-5 text-2xl font-bold">Order received</h1>
            <p className="mt-2 text-muted-foreground">{`${plan.name} · ${formatDuration(plan.durationDays)} Plan`}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              Reference <span className="font-mono font-semibold text-foreground">{reference}</span>
            </p>
            <p className="mt-4 text-pretty text-sm text-muted-foreground">
              Presentation demo only. No payment was taken, and no mobile-money account was used.
            </p>
          </>
        ) : (
          <>
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-destructive/15 text-destructive">
              <CircleAlert aria-hidden="true" className="size-7" />
            </span>
            <h1 className="mt-5 text-2xl font-bold">No order found</h1>
            <p className="mt-2 text-muted-foreground">Choose a plan to start a new order.</p>
          </>
        )}
      </section>
    </main>
  )
}
