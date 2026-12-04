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

  if (plan) return <PayForm plan={plan} />

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col bg-white px-6 py-8 text-[#101828]">
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm font-semibold text-[#667085]"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        Back to plans
      </Link>
      <section className="mt-8">
        <CircleAlert aria-hidden="true" className="size-8 text-red-600" />
        <h1 className="mt-4 text-2xl font-bold">No plan selected</h1>
        <p className="mt-2 text-[#667085]">Pick a plan first, then continue to the demo checkout.</p>
      </section>
    </main>
  )
}
