import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { LandingNav } from "./LandingNav"
import { SocialLinks } from "./SocialLinks"

type PolicyPageProps = {
  eyebrow: string
  title: string
  updated: string
  intro: ReactNode
  children: ReactNode
}

export function PolicyPage({ eyebrow, title, updated, intro, children }: PolicyPageProps) {
  return (
    <div className="min-h-screen bg-lux-background text-lux-text">
      <LandingNav />

      <main>
        <header className="border-b border-lux-text/10 px-6 pb-16 pt-36 sm:px-12 sm:pb-20 sm:pt-44">
          <div className="mx-auto max-w-[920px]">
            <p className="text-xs font-medium tracking-[0.12em] text-lux-text/55">{eyebrow}</p>
            <h1 className="mt-6 max-w-3xl font-serif text-5xl leading-[1.08] tracking-[-0.035em] sm:text-6xl">
              {title}
            </h1>
            <p className="mt-6 text-sm text-lux-text/50">Last updated: {updated}</p>
            <div className="mt-10 max-w-3xl border-l-2 border-lux-accent pl-6 text-lg font-medium leading-[1.75] sm:text-xl">
              {intro}
            </div>
          </div>
        </header>

        <div className="px-6 py-16 sm:px-12 sm:py-24">
          <article className="policy-content mx-auto max-w-[920px]">{children}</article>
        </div>
      </main>

      <PolicyFooter />
    </div>
  )
}

export function PolicySection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function PolicyFooter() {
  return (
    <footer className="border-t border-lux-text/10 bg-white px-6 py-14 sm:px-12">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-10 md:flex-row md:items-end md:justify-between">
        <div>
          <Link href="/" aria-label="Luxivie home">
            <Image src="/luxivie-logo.png" alt="LUXIVIE" width={180} height={48} className="h-9 w-auto" />
          </Link>
          <p className="mt-5 text-sm text-lux-text/55">Hair care for your everyday routine.</p>
        </div>
        <div className="space-y-6 md:text-right">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-7 gap-y-3 text-xs font-medium tracking-[0.04em] md:justify-end">
            <Link href="/#products" className="hover:text-lux-accent">Where to buy</Link>
            <Link href="/blog" className="hover:text-lux-accent">Hair care guides</Link>
            <Link href="/shipping" className="hover:text-lux-accent">Shipping &amp; Delivery</Link>
            <Link href="/returns" className="hover:text-lux-accent">Returns &amp; Refunds</Link>
          </nav>
          <SocialLinks className="flex gap-4 md:justify-end" />
        </div>
      </div>
    </footer>
  )
}
