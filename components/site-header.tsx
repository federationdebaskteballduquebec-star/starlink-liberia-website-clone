import { siteConfig } from '@/lib/site'

export function SiteHeader() {
  return (
    <header className="flex flex-col gap-6 border-b border-border pb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="space-y-3">
        <h1 className="text-balance text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
          {siteConfig.name}
          <span className="block text-primary">Data Plans</span>
        </h1>
        <p className="max-w-md text-pretty text-muted-foreground">
          {`Fast, reliable satellite data — paid via ${siteConfig.paymentProvider}`}
        </p>
      </div>
      <p className="text-sm text-muted-foreground">
        Powered by <span className="font-semibold text-foreground">{siteConfig.operator}</span>
      </p>
    </header>
  )
}
