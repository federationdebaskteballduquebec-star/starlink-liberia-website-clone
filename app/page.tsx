import { PlanGrid } from '@/components/plan-grid'
import { SiteHeader } from '@/components/site-header'
import { plans, siteConfig } from '@/lib/site'

export default function HomePage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl bg-background/80 px-5 py-8 shadow-2xl sm:px-10 sm:py-12">
      <SiteHeader />
      <PlanGrid plans={plans} />
      <p className="mt-8 text-pretty text-sm text-muted-foreground">
        {siteConfig.paymentNote}
      </p>
    </main>
  )
}
