import Link from "next/link"
import { ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { PulseLogo } from "@/components/shell/pulse-logo"
import { MODULES } from "@/lib/modules"
import { Badge } from "@/components/ui/badge"

export default function LandingPage() {
  return (
    <div className="min-h-svh bg-background">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <PulseLogo className="h-7 w-7 text-primary" />
          <span className="font-display text-base font-semibold">GrowthOS <span className="text-gradient-signal">AI</span></span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" asChild><Link href="/login">Log in</Link></Button>
          <Button asChild><Link href="/signup">Start free</Link></Button>
        </div>
      </header>

      <section className="relative overflow-hidden bg-grid">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="relative mx-auto max-w-4xl px-6 py-20 text-center sm:py-28">
          <Badge variant="outline" className="mb-5">15 modules · one AI marketing department</Badge>
          <h1 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
            The AI marketing department that <span className="text-gradient-signal">never sleeps.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-balance text-lg text-muted">
            Strategy, content, creative, SEO, ads, CRM, and analytics — unified in one workspace, run by AI, approved by you.
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <Button size="lg" asChild><Link href="/signup">Start free <ArrowRight className="h-4 w-4" /></Link></Button>
            <Button size="lg" variant="outline" asChild><Link href="/login">See a live demo</Link></Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {MODULES.map((m) => {
            const Icon = m.icon
            return (
              <div key={m.slug} className="group rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/40">
                <Icon className="h-5 w-5 text-primary" />
                <p className="mt-3 font-display text-sm font-semibold">{m.name}</p>
                <p className="mt-1 text-xs text-muted line-clamp-2">{m.description}</p>
                {m.status === "live" && (
                  <div className="mt-2.5 flex items-center gap-1.5 text-xs text-growth">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Live now
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-sm text-muted">
        GrowthOS AI — built with Next.js, Tailwind, and shadcn/ui. Demo workspace, no credit card required.
      </footer>
    </div>
  )
}
