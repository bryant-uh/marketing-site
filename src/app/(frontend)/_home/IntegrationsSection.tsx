import Link from 'next/link'
import { integrations } from './homeConstants'
import { AnimateOnScroll } from '@/components/marketing/AnimateOnScroll'
import { Zap } from 'lucide-react'

interface IntegrationsSectionProps {
  talkToSalesHref: string
}

export function IntegrationsSection({ talkToSalesHref }: IntegrationsSectionProps) {
  return (
    <section className="py-20 px-4 bg-gray-950 text-white relative overflow-hidden">
      <div className="uh-dot-pattern absolute inset-0 pointer-events-none opacity-40" />
      <div className="pointer-events-none absolute top-0 right-0 h-64 w-64 rounded-full bg-[var(--color-uh-blue)]/20 blur-3xl" />
      <div className="relative mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <AnimateOnScroll>
            <p className="text-xs font-bold uppercase tracking-widest text-[var(--color-uh-green)] mb-4">Integrations</p>
            <h2 className="text-3xl font-bold mb-5 leading-snug">Plug into Your Existing Stack</h2>
            <p className="text-white/60 mb-8 leading-relaxed">
              Connect UniHop to your POS, e-commerce platform, or custom app via our REST API. Orders can flow in automatically — no manual entry, no extra tools.
            </p>
            <div className="grid grid-cols-2 gap-3 mb-8">
              {integrations.map((int) => (
                <div key={int.name} className="flex items-center gap-3 rounded-xl bg-white/[0.06] border border-white/10 px-4 py-3">
                  <div className="h-2 w-2 rounded-full bg-[var(--color-uh-green)] shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-white">{int.name}</p>
                    <p className="text-xs text-white/40">{int.category}</p>
                  </div>
                </div>
              ))}
            </div>
            <Link href={talkToSalesHref} className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--color-uh-orange)] hover:underline">
              <Zap className="h-4 w-4" />
              Talk to sales about API integration →
            </Link>
          </AnimateOnScroll>

          {/* Right: macOS code window */}
          <AnimateOnScroll delay={150}>
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
              {/* macOS window chrome */}
              <div className="flex items-center gap-2 bg-gray-800 px-4 py-3">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
                <span className="ml-3 text-xs text-gray-400 font-mono">POST /v1/delivery/order</span>
              </div>
              {/* code body */}
              <div className="bg-gray-950 p-5 font-mono text-xs leading-[1.8] overflow-x-auto">
                <p><span className="text-gray-500">// Create a new delivery order</span></p>
                <p className="mt-1"><span className="text-purple-400">const</span> <span className="text-blue-300">order</span> <span className="text-white">=</span> <span className="text-yellow-300">await</span> <span className="text-blue-300">unihop</span><span className="text-white">.</span><span className="text-green-400">createOrder</span><span className="text-white">({"{"}</span></p>
                <p className="pl-5"><span className="text-orange-300">pickup</span><span className="text-white">:</span> <span className="text-green-300">&quot;123 Oak St, Miami FL&quot;</span><span className="text-white">,</span></p>
                <p className="pl-5"><span className="text-orange-300">dropoff</span><span className="text-white">:</span> <span className="text-green-300">&quot;456 Elm Ave, Miami FL&quot;</span><span className="text-white">,</span></p>
                <p className="pl-5"><span className="text-orange-300">vehicle</span><span className="text-white">:</span> <span className="text-green-300">&quot;sedan&quot;</span><span className="text-white">,</span></p>
                <p className="pl-5"><span className="text-orange-300">items</span><span className="text-white">: [{"{"}</span></p>
                <p className="pl-10"><span className="text-orange-300">description</span><span className="text-white">:</span> <span className="text-green-300">&quot;Restaurant Order #4821&quot;</span></p>
                <p className="pl-5"><span className="text-white">{"}"}],</span></p>
                <p className="pl-5"><span className="text-orange-300">notify_recipient</span><span className="text-white">:</span> <span className="text-blue-300">true</span></p>
                <p><span className="text-white">{"}"});</span></p>
                <p className="mt-3 text-gray-500">// → {"{"} id: &quot;ord_8k2x&quot;, status: &quot;dispatched&quot;, eta: &quot;14 min&quot; {"}"}</p>
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </div>
    </section>
  )
}
