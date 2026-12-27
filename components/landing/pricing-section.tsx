import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faArrowRight,
  faBullseye,
  faChartLine,
  faCheck,
  faFilter,
  faGlobe,
  faHeadset,
  faLocationDot,
  faTableColumns,
  faWindowMaximize,
  faXmark,
} from "@fortawesome/free-solid-svg-icons"
import { AuditCtaLink } from "@/components/landing/audit-cta-link"
import { siteConfig } from "@/lib/site"

const services = [
  { icon: faBullseye, title: "Google Ads Management", text: "Show up when someone nearby needs a repair." },
  { icon: faLocationDot, title: "Google Business Profile", text: "A stronger profile on Google Search and Maps." },
  { icon: faChartLine, title: "Premium Tracking", text: "Know which ads bring you calls and quote requests." },
  { icon: faTableColumns, title: "Custom CRM", text: "Your leads organized in a dashboard made for your shop." },
  { icon: faWindowMaximize, title: "Landing Pages", text: "One page, one job: get the customer to contact you." },
  { icon: faGlobe, title: "Websites & SEO", text: "A fast site built to be found and trusted locally." },
  { icon: faFilter, title: "Conversion Funnels", text: "A clear path from the search to your front counter." },
  { icon: faHeadset, title: "Direct WhatsApp Support", text: "Talk straight to Matt, the person running your account." },
]

const goodFit = [
  "Independent phone or electronics repair shop in the US",
  "Ready to invest at least $30/day in ads",
  "Someone answers calls and quote requests during business hours",
]

const notFit = [
  "Looking for results without a real ad budget",
  "Wants misleading ads or promises Google won't allow",
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-28 relative z-10 px-4 scroll-mt-24">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-[5fr_7fr] gap-10 lg:gap-14 items-center mb-12 md:mb-16">
          <div data-aos="fade-up">
            <p className="text-primary font-[var(--font-outfit)] font-bold uppercase tracking-widest text-xs mb-3">
              What I Run For You
            </p>
            <h2 className="font-[var(--font-outfit)] text-3xl md:text-5xl font-black uppercase mb-5 text-balance">
              Your Shop on Google. <span className="text-primary">Run by a Human.</span>
            </h2>
            <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-8">
              Ads, profile, pages and tracking working together, planned and managed by a real specialist. AI helps me
              work faster. It doesn&apos;t make the decisions.
            </p>

            <div className="border border-primary bg-primary/5 p-6 md:p-8 mb-6">
              <p className="flex flex-wrap items-baseline gap-x-3 font-[var(--font-outfit)]">
                <span className="text-sm font-bold uppercase tracking-widest text-muted-foreground">From</span>
                <span className="text-6xl md:text-7xl font-black text-primary leading-none">
                  ${siteConfig.managementFrom}
                </span>
                <span className="text-lg text-white">/month</span>
              </p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-4">
                Services vary by plan. Your ad budget is separate and paid directly to Google.
              </p>
            </div>

            <AuditCtaLink className="btn-primary flex sm:inline-flex items-center justify-center gap-3 px-8 py-4 font-[var(--font-outfit)] font-bold uppercase tracking-wider text-sm md:text-base">
              Get My Free Audit <FontAwesomeIcon icon={faArrowRight} />
            </AuditCtaLink>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border border border-border" data-aos="fade-up">
            {services.map((service) => (
              <li key={service.title} className="bg-surface p-5 md:p-6 flex items-start gap-4">
                <span className="w-10 h-10 shrink-0 flex items-center justify-center bg-primary text-primary-foreground">
                  <FontAwesomeIcon icon={service.icon} />
                </span>
                <div>
                  <h3 className="font-[var(--font-outfit)] font-bold text-base md:text-lg leading-tight text-white mb-1">
                    {service.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="card-border p-8 md:p-12" data-aos="fade-up">
          <div id="who-its-for" className="grid grid-cols-1 md:grid-cols-2 gap-8 scroll-mt-24">
            <div>
              <h3 className="font-[var(--font-outfit)] font-bold uppercase tracking-wide text-white mb-4">Good fit</h3>
              <ul className="flex flex-col gap-3">
                {goodFit.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                    <FontAwesomeIcon icon={faCheck} className="text-primary mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-[var(--font-outfit)] font-bold uppercase tracking-wide text-white mb-4">Not a fit</h3>
              <ul className="flex flex-col gap-3">
                {notFit.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <FontAwesomeIcon icon={faXmark} className="text-destructive mt-1" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
