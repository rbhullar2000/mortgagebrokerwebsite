import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactForm } from "@/components/contact-form"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Home,
  Phone,
  Mail,
  ArrowRight,
  HeartHandshake,
  CheckCircle2,
  AlertTriangle,
  Info,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Home Equity and Reverse Mortgages in BC | BC Mortgage Team",
  description:
    "Straight answers on reverse mortgages, HELOCs and using your home in retirement or to pay for care. For BC homeowners 55+ and families helping a parent. Licensed mortgage broker with BRX Mortgage Inc.",
  openGraph: {
    title: "Home Equity and Reverse Mortgages in BC",
    description:
      "Reverse mortgages, HELOCs and property tax deferment compared side by side, for BC homeowners 55+ and their families.",
    url: "https://bcmortgageteam.com/home-equity",
    siteName: "BC Mortgage Team",
    locale: "en_CA",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Home equity and reverse mortgage advice in BC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Equity and Reverse Mortgages in BC",
    description:
      "Reverse mortgages, HELOCs and property tax deferment compared side by side, for BC homeowners 55+ and their families.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://bcmortgageteam.com/home-equity",
  },
}

const phoneDisplay = "778-889-7964"
const phoneHref = "tel:+17788897964"
const email = "info@bcmortgageteam.com"

/* ── Helpers ── */

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-[#1D2D44] underline decoration-[#C79A2B] underline-offset-2 hover:text-[#C79A2B]"
    >
      {children}
    </a>
  )
}

function CheckList({
  items,
  icon = "check",
}: {
  items: ReactNode[]
  icon?: "check" | "warn"
}) {
  const Icon = icon === "check" ? CheckCircle2 : AlertTriangle
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 text-base leading-relaxed text-gray-700">
          <Icon
            aria-hidden="true"
            className={`mt-1 h-5 w-5 flex-shrink-0 ${
              icon === "check" ? "text-[#C79A2B]" : "text-[#B45309]"
            }`}
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

type Row = ReactNode[]

function InfoTable({ headers, rows }: { headers: string[]; rows: Row[] }) {
  return (
    <>
      <div className="hidden overflow-hidden rounded-xl border border-gray-200 md:block">
        <table className="w-full text-left text-sm">
          <thead className="bg-[#F4F6F8] text-[#1D2D44]">
            <tr>
              {headers.map((h) => (
                <th key={h} className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i} className="border-t border-gray-200 align-top">
                {row.map((cell, j) => (
                  <td
                    key={j}
                    className={`px-4 py-3 leading-relaxed ${
                      j === 0 ? "font-semibold text-[#1D2D44]" : "text-gray-700"
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 md:hidden">
        {rows.map((row, i) => (
          <div key={i} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
            <p className="mb-2 text-base font-semibold text-[#1D2D44]">{row[0]}</p>
            <dl className="space-y-2">
              {row.slice(1).map((cell, j) => (
                <div key={j}>
                  <dt className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                    {headers[j + 1]}
                  </dt>
                  <dd className="text-sm leading-relaxed text-gray-700">{cell}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  )
}

/* ── Content ── */

const whoIHelp = [
  {
    title: "Homeowners 55+",
    text: "You want to stay in your home and need more monthly cash flow, or a lump sum for repairs, debts or care.",
  },
  {
    title: "Families helping a parent",
    text: "Mom or Dad needs care at home or is moving to assisted living, and the house is the main asset.",
  },
  {
    title: "Retirees turned down by the bank",
    text: "Your bank declined a line of credit because your retirement income is too low to qualify.",
  },
  {
    title: "Renewing in retirement",
    text: "Your mortgage is up for renewal and the payments no longer fit your retirement income.",
  },
]

const steps = [
  {
    title: "A free conversation",
    text: "We talk through what you need the money for, how long you plan to stay in the home, and who else in the family should be involved.",
  },
  {
    title: "The whole picture first",
    text: "Before any borrowing, we check what doesn't cost interest: the home owner grant, property tax deferment, tax credits, and health authority and veterans' programs.",
  },
  {
    title: "Options compared in writing",
    text: "If borrowing makes sense, you get a written comparison of the options and lenders, including what the balance could grow to over 5, 10 and 15 years.",
  },
  {
    title: "Your decision, with advice",
    text: "You decide with your family. Reverse mortgage lenders require independent legal advice before you sign, and I encourage it for any option.",
  },
]

export default function HomeEquityPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* ── Hero ── */}
      <section className="bg-[#1D2D44] pb-12 pt-24 lg:pb-16 lg:pt-28">
        <div className="container mx-auto max-w-5xl px-4">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C79A2B]">
            <Home aria-hidden="true" className="h-6 w-6 text-white" />
          </div>
          <Badge className="mb-4 bg-white/10 text-[10px] uppercase tracking-[0.16em] text-[#E6C86A] hover:bg-white/10 sm:text-xs">
            {"Reverse Mortgages · HELOCs · Retirement Renewals"}
          </Badge>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-white lg:text-5xl">
            {"Home equity and reverse mortgages"}
          </h1>
          <p className="mb-8 max-w-3xl text-base leading-relaxed text-gray-200 lg:text-lg">
            {"Straight answers for BC homeowners 55+ and families helping a parent. I compare every option, including the ones that don't involve borrowing at all."}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <a
              href={phoneHref}
              className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#C79A2B] px-6 text-base font-semibold text-white shadow-xl hover:bg-[#D4AF37]"
            >
              <Phone aria-hidden="true" className="h-5 w-5" />
              {`Call ${phoneDisplay}`}
            </a>
            <a
              href={`mailto:${email}`}
              className="flex h-12 items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 text-base font-semibold text-white hover:bg-white/20"
            >
              <Mail aria-hidden="true" className="h-5 w-5" />
              {email}
            </a>
          </div>
        </div>
      </section>

      <main className="container mx-auto max-w-5xl px-4 pb-16">
        {/* ── Who I help ── */}
        <section className="py-10 lg:py-14">
          <h2 className="mb-6 text-2xl font-bold text-[#1D2D44] lg:text-3xl">{"Who I help"}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {whoIHelp.map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <h3 className="mb-2 text-lg font-bold text-[#1D2D44]">{item.title}</h3>
                <p className="text-base leading-relaxed text-gray-700">{item.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── How a reverse mortgage works ── */}
        <section className="border-t border-gray-200 py-10 lg:py-14">
          <h2 className="mb-3 text-2xl font-bold text-[#1D2D44] lg:text-3xl">
            {"How a reverse mortgage works"}
          </h2>
          <p className="mb-6 text-base leading-relaxed text-gray-700 lg:text-lg">
            {"A reverse mortgage lets you borrow against your home without making monthly payments. The loan and interest are repaid when you sell, move out, or pass away."}
          </p>
          <CheckList
            items={[
              "Everyone on title must be 55 or older, and the home must be your principal residence.",
              "You can usually borrow up to about 55% of the home's value with HomeEquity Bank (CHIP), and up to 59% with Equitable Bank in some urban areas. Older borrowers and higher-value homes qualify for more.",
              "No monthly payments are required, but interest is added to the balance and compounds, so the loan grows over time.",
              "Rates are higher than a regular mortgage or line of credit, and set-up fees run roughly $995 to $1,795, plus appraisal and legal costs.",
              <>{"The money does not affect Old Age Security or the Guaranteed Income Supplement, according to the "}<A href="https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reverse-mortgages.html">Financial Consumer Agency of Canada</A>{"."}</>,
              "You keep ownership of your home, and you remain responsible for property taxes, insurance and upkeep.",
            ]}
          />
        </section>

        {/* ── When not to ── */}
        <section className="border-t border-gray-200 py-10 lg:py-14">
          <h2 className="mb-3 text-2xl font-bold text-[#1D2D44] lg:text-3xl">
            {"When a reverse mortgage may not be right"}
          </h2>
          <p className="mb-6 text-base leading-relaxed text-gray-700 lg:text-lg">
            {"A reverse mortgage is a good tool in the right situation and an expensive one in the wrong one. It may not fit if:"}
          </p>
          <div className="rounded-2xl border border-[#B45309]/25 bg-[#FFF8EB] p-5 lg:p-7">
            <CheckList
              icon="warn"
              items={[
                "You expect to sell or move within a few years. Set-up costs and prepayment penalties make short-term use costly.",
                "You can qualify for a line of credit and comfortably make the payments. It usually costs less.",
                "Free or low-cost help would cover the need: the home owner grant, property tax deferment, tax credits, or health authority and veterans' programs.",
                "Leaving the full value of the home to your family matters more to you than extra cash now.",
                "Care needs will soon require a move to assisted living or long-term care.",
              ]}
            />
          </div>
        </section>

        {/* ── Options compared ── */}
        <section className="border-t border-gray-200 py-10 lg:py-14">
          <h2 className="mb-3 text-2xl font-bold text-[#1D2D44] lg:text-3xl">
            {"Your options, side by side"}
          </h2>
          <p className="mb-6 text-base leading-relaxed text-gray-700 lg:text-lg">
            {"Start with the lowest-cost options and work up. Borrowing should be a decision, not a default."}
          </p>
          <InfoTable
            headers={["Option", "Key facts", "Best when"]}
            rows={[
              ["Home owner grant", "Seniors 65+, veterans and people with disabilities in Metro Vancouver and the Fraser Valley get up to $845 off property tax. Apply every year", "Always; it is free"],
              ["Property tax deferment", "Age 55+, surviving spouse or person with disabilities; 25% minimum equity. Taxes deferred for 2026 onward accrue compound interest at prime plus 2%, repaid when the home is sold", "Cash flow is tight and you plan to keep the home"],
              ["Home equity line of credit (HELOC)", "Lower rate than a reverse mortgage, but needs income to qualify and monthly interest payments", "Someone has steady income to carry the payments"],
              ["Reverse mortgage", "No payments until sale or move; interest compounds; up to about 55% of value (59% with some lenders)", "No one can carry payments and you want to stay home for years"],
              ["Selling or downsizing", "Sale of a principal residence is usually tax-free; frees up equity with no interest cost", "Care needs or upkeep will soon require a move"],
            ]}
          />
          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            {"Sources: "}
            <A href="https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/home-owner-grant">BC home owner grant</A>
            {", "}
            <A href="https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/tax-deferment-interest-fees">property tax deferment interest</A>
            {", "}
            <A href="https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reverse-mortgages.html">FCAC on reverse mortgages</A>
            {", "}
            <A href="https://www.equitablebank.ca/reverse-mortgage">Equitable Bank</A>
            {". Figures as of December 2026; programs and rates change."}
          </p>
        </section>

        {/* ── How I work ── */}
        <section className="border-t border-gray-200 py-10 lg:py-14">
          <h2 className="mb-6 text-2xl font-bold text-[#1D2D44] lg:text-3xl">{"How I work"}</h2>
          <ol className="grid gap-4 sm:grid-cols-2">
            {steps.map((step, i) => (
              <li key={step.title} className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#1D2D44] text-sm font-bold text-white">
                  {i + 1}
                </div>
                <h3 className="mb-2 text-lg font-bold text-[#1D2D44]">{step.title}</h3>
                <p className="text-base leading-relaxed text-gray-700">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Guide ── */}
        <section className="my-4 rounded-2xl bg-[#1D2D44] p-6 lg:p-10">
          <div className="flex flex-col items-start gap-6 lg:flex-row lg:items-center">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-[#C79A2B]">
              <HeartHandshake aria-hidden="true" className="h-6 w-6 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="mb-2 text-xl font-bold text-white lg:text-2xl">
                {"Helping a parent pay for care?"}
              </h2>
              <p className="text-base leading-relaxed text-gray-200">
                {"Read the free guide to BC care programs, tax credits, benefits and insurance before you borrow against the home."}
              </p>
            </div>
            <Button
              size="lg"
              className="h-12 w-full flex-shrink-0 bg-[#C79A2B] px-8 text-base font-semibold text-white hover:bg-[#D4AF37] sm:w-auto"
              asChild
            >
              <Link href="/paying-for-care">
                {"Read the free guide"}
                <ArrowRight aria-hidden="true" className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>

        {/* ── Disclosure ── */}
        <section className="py-8">
          <div className="flex items-start gap-3 rounded-xl border border-gray-200 bg-[#F4F6F8] p-5 text-sm leading-relaxed text-gray-700">
            <Info aria-hidden="true" className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#C79A2B]" />
            <p>
              <strong className="text-[#1D2D44]">{"Disclosure:"}</strong>{" "}
              {"Rob Bhullar is a licensed mortgage broker with BRX Mortgage Inc. (BCFSA X301291) and can be paid by a lender for arranging a mortgage, line of credit or reverse mortgage. Rob also owns Wellstone Living Inc., a home care agency. This page is general information, not financial, tax or legal advice."}
            </p>
          </div>
        </section>

        {/* ── Contact ── */}
        <section id="contact" className="scroll-mt-24 border-t border-gray-200 py-10 lg:py-14">
          <div className="mb-6 text-center">
            <h2 className="mb-2 text-2xl font-bold text-[#1D2D44] lg:text-3xl">
              {"Talk it through"}
            </h2>
            <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600">
              {"A free, no-pressure conversation. If borrowing isn't the right answer for your family, I'll tell you."}
            </p>
            <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={phoneHref}
                className="flex h-12 w-full max-w-[340px] items-center justify-center gap-2 rounded-xl bg-[#1D2D44] px-6 text-base font-semibold text-white shadow-md hover:bg-[#263C59] sm:w-auto"
              >
                <Phone aria-hidden="true" className="h-5 w-5 text-[#D4AF37]" />
                {phoneDisplay}
              </a>
              <a
                href={`mailto:${email}`}
                className="flex h-12 w-full max-w-[340px] items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 text-base font-semibold text-[#1D2D44] shadow-sm hover:border-[#C79A2B] sm:w-auto"
              >
                <Mail aria-hidden="true" className="h-5 w-5 text-[#C79A2B]" />
                {email}
              </a>
            </div>
          </div>
          <div className="mx-auto max-w-2xl">
            <ContactForm />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
