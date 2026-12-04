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
      <p className="inline-flex items-center gap-3 self-start rounded-2xl bg-[#3d4452] px-4 py-2.5 text-sm text-white/80">
        Powered by
        <span className="grid size-10 place-items-center rounded-lg bg-primary text-center text-[9px] font-extrabold leading-none text-white">
          Max it
          <span className="mt-0.5 block tracking-wide">LR</span>
        </span>
        <span className="leading-tight">
          <span className="block font-bold text-primary">Maxit</span>
          <span className="block">Liberia</span>
        </span>
        <span className="sr-only">{siteConfig.operator}</span>
      </p>
    </header>
  )
}
