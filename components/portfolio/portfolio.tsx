"use client"

import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react"
import Link from "next/link"
import { siteConfig } from "@/lib/site"
import { trackWhatsAppClick } from "@/lib/track"
import { clients, type Month } from "./data"
import s from "./portfolio.module.css"

const fmt = (n: number) => Math.round(n).toLocaleString("en-US")
const usd2 = (n: number) => `$${n.toFixed(2)}`

function useInView<T extends Element>() {
  const ref = useRef<T>(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setSeen(true), io.disconnect()), { threshold: 0.15 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return [ref, seen] as const
}

function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  return <div ref={ref} className={`${s.reveal} ${seen ? s.in : ""} ${className}`}>{children}</div>
}

/** Animates from 0 to value when visible. The server renders the final number. */
function Count({ value, prefix = "", suffix = "", digits = 0 }: { value: number; prefix?: string; suffix?: string; digits?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>()
  const [n, setN] = useState(value)
  useEffect(() => {
    if (!seen || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    let raf = 0
    const start = performance.now()
    const tick = (t: number) => {
      const p = Math.min(Math.max((t - start) / 1400, 0), 1)
      setN(value * (1 - Math.pow(1 - p, 4)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [seen, value])
  return <span ref={ref} className="tabular-nums">{prefix}{n.toLocaleString("en-US", { minimumFractionDigits: digits, maximumFractionDigits: digits })}{suffix}</span>
}

function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`)
}

function Stat({ label, children, big = false }: { label: string; children: ReactNode; big?: boolean }) {
  return (
    <div onPointerMove={spotlight} className={`${s.card} p-5 md:p-7`}>
      <p className={`font-black tracking-tight text-primary ${big ? "text-5xl md:text-7xl" : "text-3xl md:text-4xl"}`}>{children}</p>
      <p className="mt-2 text-sm text-muted-foreground">{label}</p>
    </div>
  )
}

function Chart({ months }: { months: Month[] }) {
  const [ref, seen] = useInView<HTMLDivElement>()
  const [active, setActive] = useState(months.length - 1)
  const max = Math.max(...months.map((m) => m.calls))
  const cur = months[active]
  return (
    <div ref={ref} className={`border border-border bg-card p-4 md:p-8 ${seen ? s.in : ""}`}>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h3 className="text-lg font-bold">Phone calls from ads per month</h3>
        <p className="text-sm text-muted-foreground" aria-live="polite">
          <span className="font-bold text-foreground">{cur.m}</span>: <span className="font-bold text-primary">{cur.calls} calls</span>, ${fmt(cur.cost)} spend, {usd2(cur.cost / cur.calls)} per call
        </p>
      </div>
      <div className="mt-6 flex h-56 items-end gap-1 md:h-72 md:gap-2">
        {months.map((m, i) => (
          <button key={m.m} type="button" onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} aria-label={`${m.m}: ${m.calls} calls`} className="flex h-full min-w-0 flex-1 flex-col justify-end">
            <span className={`mb-1 text-[11px] font-bold md:text-sm ${i === active ? "text-primary" : "hidden md:block"}`}>{m.calls}</span>
            <span className={`${s.bar} block w-full ${i === active ? "bg-primary" : "bg-primary/35"}`} style={{ height: `${(m.calls / max) * 82}%`, transitionDelay: `${i * 40}ms` }} />
            <span className="mt-2 block text-[10px] text-muted-foreground md:text-xs">{m.m.slice(0, 3)}</span>
          </button>
        ))}
      </div>
      <p className="mt-3 text-xs text-muted-foreground">Hover or tap a month. December 2026 counted up to the 28th.</p>
    </div>
  )
}

function Tabs<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: [T, string][]; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap border border-border bg-card p-1">
      {options.map(([v, text]) => (
        <button key={v} type="button" aria-pressed={v === value} onClick={() => onChange(v)} className={`px-4 py-2.5 text-sm font-bold uppercase transition-colors md:px-6 ${v === value ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>
          {text}
        </button>
      ))}
    </div>
  )
}

function Shot({ src, alt, onZoom, w = 1568, h = 698 }: { src: string; alt: string; onZoom: (src: string) => void; w?: number; h?: number }) {
  return (
    <button type="button" onClick={() => onZoom(src)} className={`${s.shot} group relative block w-full overflow-hidden border border-border transition-colors hover:border-primary`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={w} height={h} loading="lazy" className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]" />
      <span className="absolute bottom-2 right-2 bg-primary px-3 py-1 text-xs font-bold uppercase text-primary-foreground">Enlarge</span>
    </button>
  )
}

export function Portfolio() {
  const [id, setId] = useState("techy")
  const [period, setPeriod] = useState<"all" | "last30">("all")
  const [zoom, setZoom] = useState<string | null>(null)
  const bar = useRef<HTMLDivElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const c = clients.find((x) => x.id === id)!

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`
    }
    addEventListener("scroll", onScroll, { passive: true })
    return () => removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    if (zoom) dialog.current?.showModal()
  }, [zoom])

  const ticker = ["4,000+ phone calls", "$28,833 ad spend managed", "45,323 clicks", "1,191,610 impressions", "TECHY Doral, Miami FL", "Cellphone Express, Kissimmee FL"]
  const whatsapp = (className: string, text: string) => (
    <a href={siteConfig.whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => trackWhatsAppClick("portfolio")} className={`bg-primary font-bold uppercase text-primary-foreground transition-transform hover:scale-105 ${className}`}>
      {text}
    </a>
  )

  return (
    <main className={s.page}>
      <div ref={bar} className={s.progress} />
      <div className={s.aurora} />

      <header className="relative mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <Link href="/" className="text-xl font-black">MATT<span className="text-primary">4</span>TECH</Link>
        {whatsapp("px-4 py-2 text-xs", "WhatsApp")}
      </header>

      <section className="relative mx-auto max-w-6xl px-5 pb-14 pt-10 md:pt-20">
        <p className="text-sm font-bold uppercase tracking-widest text-primary">Google Ads for repair shops</p>
        <h1 className="mt-4 text-5xl font-black uppercase leading-none tracking-tight md:text-8xl">Portfolio</h1>
        <p className="mt-5 max-w-xl text-muted-foreground">Two client accounts, full history. Data read from Google Ads on December 28, 2026.</p>
        <div className="mt-10 grid gap-3 md:grid-cols-3">
          <div className="md:col-span-3">
            <Stat big label="Phone calls from Google Ads, both accounts"><Count value={4000} suffix="+" /></Stat>
          </div>
          <Stat label="Ad spend managed"><Count value={28833} prefix="$" /></Stat>
          <Stat label="Clicks"><Count value={45323} /></Stat>
          <Stat label="Impressions"><Count value={1191610} /></Stat>
        </div>
      </section>

      <div className="overflow-hidden border-y border-border bg-card py-4" aria-hidden="true">
        <div className={s.marquee}>
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="whitespace-nowrap px-6 text-sm font-bold uppercase">{t}<span className="ml-12 text-primary">/</span></span>
          ))}
        </div>
      </div>

      <section className="relative mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <h2 className="text-3xl font-black uppercase md:text-5xl">Client cases</h2>
          <div className="mt-6"><Tabs label="Client" value={id} onChange={setId} options={clients.map((x) => [x.id, x.name])} /></div>
        </Reveal>

        <div key={c.id} className={`${s.shot} mt-8`}>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-2xl font-black">{c.name}</p>
              <p className="text-sm text-muted-foreground">{c.type}. {c.place}. Account {c.account}. {c.range}.</p>
            </div>
            {c.id === "techy" && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src="/portfolio/techy-logo.webp" alt="TECHY Doral logo" width={180} height={73} />
            )}
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label="Phone calls from ads"><Count value={c.calls / 1000} digits={2} suffix="K" /></Stat>
            <Stat label="Ad spend"><Count value={c.spend} prefix="$" /></Stat>
            <Stat label="Calls in the last 30 days"><Count value={c.calls30} /></Stat>
            <Stat label="Cost per call, last 30 days">{usd2(c.cpc30)}</Stat>
          </div>
          <div className="mt-3"><Chart months={c.months} /></div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xl font-bold">Google Ads dashboard</h3>
            <Tabs label="Period" value={period} onChange={setPeriod} options={[["all", "All time"], ["last30", "Last 30 days"]]} />
          </div>
          <div key={period} className="mt-4">
            <Shot onZoom={setZoom} src={c.shots[period]} h={period === "all" ? 698 : 744} alt={`${c.name} Google Ads dashboard, ${period === "all" ? c.range : "Nov 28 to Dec 27, 2026"}`} />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Reveal>
          <h2 className="text-3xl font-black uppercase md:text-5xl">Manager account</h2>
          <p className="mt-3 text-muted-foreground">Account names, IDs, cost and date range. Sep 11, 2025 to Dec 28, 2026. Other clients are blurred.</p>
          <div className="mt-6 space-y-3">
            <Shot onZoom={setZoom} src="/portfolio/manager-rows.webp" w={1868} h={230} alt="Account rows for Cellphone Express and TECHY Doral" />
            <Shot onZoom={setZoom} src="/portfolio/manager.webp" w={1555} h={682} alt="Google Ads manager account screen" />
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <Reveal>
          <h2 className="text-3xl font-black uppercase md:text-5xl">Method</h2>
          <ol className="mt-8 grid gap-3 md:grid-cols-5">
            {[
              ["Search", "Target what people type when they need a shop."],
              ["Ad", "Write copy that follows Google's repair policies."],
              ["Page", "Send each click to a page built to get a call."],
              ["Track", "Measure calls and quote requests."],
              ["Improve", "Cut waste and move budget to what brings calls."],
            ].map(([t, d], i) => (
              <li key={t} onPointerMove={spotlight} className={`${s.card} p-5`}>
                <p className="text-4xl font-black text-primary">{i + 1}</p>
                <p className="mt-6 font-bold">{t}</p>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal>
          <h2 className="text-3xl font-black uppercase md:text-5xl">Client reference</h2>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            <div className="flex items-center justify-center border border-border bg-card p-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/portfolio/techy-logo.webp" alt="TECHY Doral logo" width={420} height={170} loading="lazy" className="h-auto w-full max-w-sm" />
            </div>
            <div onPointerMove={spotlight} className={`${s.card} p-8`}>
              <p className="text-sm font-bold uppercase text-primary">Contact</p>
              <p className="mt-1 text-3xl font-black">Belen Leal</p>
              <p className="text-muted-foreground">TECHY Doral. Speaks Spanish.</p>
              <a href="tel:+13056662660" className="mt-6 block text-3xl font-black text-primary">(305) 666-2660</a>
              <p className="mt-4">1850 NW 117th Pl Suite 302, Miami, FL 33182</p>
              <a href="https://techy-doral.com" target="_blank" rel="noopener noreferrer" className="underline">techy-doral.com</a>
            </div>
          </div>
        </Reveal>
        <div className="mt-14 flex justify-center">{whatsapp("px-8 py-4", "Talk to Matt on WhatsApp")}</div>
        <p className="mt-10 text-center text-xs text-muted-foreground">Phone calls are counted by Google Ads. Not every call becomes a sale.</p>
      </section>

      <dialog ref={dialog} onClose={() => setZoom(null)} onClick={() => dialog.current?.close()} className="m-auto max-h-[92vh] w-[96vw] max-w-none overflow-auto border border-primary bg-black p-0 backdrop:bg-black/90">
        {zoom && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={zoom} alt="Enlarged screenshot" className="h-auto w-full min-w-[900px] cursor-zoom-out" />
        )}
        <button type="button" className="fixed right-4 top-4 bg-primary px-4 py-2 text-sm font-bold uppercase text-primary-foreground">Close</button>
      </dialog>
    </main>
  )
}
