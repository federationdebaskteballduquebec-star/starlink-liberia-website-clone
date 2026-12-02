import Link from 'next/link'
import { ArrowLeft, CircleAlert } from 'lucide-react'
import { PayForm } from '@/components/pay-form'
import { findPlan } from '@/lib/site'

type PayPageProps = {
  searchParams: Promise<{ plan?: string | string[] }>
}

export default async function PayPage({ searchParams }: PayPageProps) {
  const { plan: planParam } = await searchParams
  const plan = findPlan(Array.isArray(planParam) ? planParam[0] : planParam)

  return (
    <main className="mx-auto min-h-screen w-full max-w-md bg-background/80 px-5 py-8 shadow-2xl sm:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to plans
      </Link>

      {plan ? (
        <PayForm plan={plan} />
      ) : (
        <section className="mt-8 rounded-[22px] border border-border bg-card p-6 sm:p-8">
          <CircleAlert aria-hidden="true" className="size-8 text-destructive" />
          <h1 className="mt-4 text-2xl font-bold">No plan selected</h1>
          <p className="mt-2 text-muted-foreground">Pick a plan first, then continue to payment.</p>
        </section>
      )}
    </main>
  )
}
