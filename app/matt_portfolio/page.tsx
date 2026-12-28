import type { Metadata } from "next"
import { Portfolio } from "@/components/portfolio/portfolio"
import { siteConfig } from "@/lib/site"

export const metadata: Metadata = {
  title: "Google Ads Portfolio",
  description: "Google Ads results for TECHY Doral and Cellphone Express: phone calls, ad spend and dashboard screenshots.",
  alternates: { canonical: `${siteConfig.url}/matt_portfolio` },
  robots: { index: false, follow: false },
}

export default function Page() {
  return <Portfolio />
}
