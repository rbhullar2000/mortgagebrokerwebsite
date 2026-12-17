import type { Metadata } from "next"
import type { ReactNode } from "react"
import Link from "next/link"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { HeartHandshake, Phone, Mail, ArrowRight, Info } from "lucide-react"

export const metadata: Metadata = {
  title: "Paying for Care in BC: A Family Guide (2027) | BC Mortgage Team",
  description:
    "A free, plain-language guide to paying for home care, assisted living and long-term care in BC: health authority programs, tax credits, income benefits, veterans' and insurance coverage, and using the family home.",
  openGraph: {
    title: "Paying for Care in BC: A Family Guide (2027)",
    description:
      "Free guide for BC families: public care programs, tax credits, income benefits, insurance, and using the family home to pay for care.",
    url: "https://bcmortgageteam.com/paying-for-care",
    siteName: "BC Mortgage Team",
    locale: "en_CA",
    type: "article",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Paying for Care in BC: A Family Guide",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Paying for Care in BC: A Family Guide (2027)",
    description:
      "Free guide for BC families: public care programs, tax credits, income benefits, insurance, and using the family home to pay for care.",
    images: ["/og-image.jpg"],
  },
  alternates: {
    canonical: "https://bcmortgageteam.com/paying-for-care",
  },
}

const phoneDisplay = "778-889-7964"
const phoneHref = "tel:+17788897964"
const email = "info@bcmortgageteam.com"
const lastUpdated = "December 17, 2026"

/* ── Small helpers ── */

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

function Section({
  id,
  title,
  lead,
  children,
}: {
  id: string
  title: string
  lead?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-gray-200 py-10 lg:py-12">
      <h2 className="mb-3 text-2xl font-bold text-[#1D2D44] lg:text-3xl">{title}</h2>
      {lead && (
        <p className="mb-6 text-base leading-relaxed text-gray-700 lg:text-lg">{lead}</p>
      )}
      <div className="space-y-6">{children}</div>
    </section>
  )
}

type Row = ReactNode[]

function InfoTable({ headers, rows }: { headers: string[]; rows: Row[] }) {
  return (
    <>
      {/* Desktop and tablet: table */}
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

      {/* Mobile: stacked cards */}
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

type Point = { label: string; text: ReactNode }

function Points({ items }: { items: Point[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item.label} className="flex items-start text-base leading-relaxed text-gray-700">
          <span className="mr-3 mt-[10px] h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#C79A2B]" />
          <span>
            <strong className="text-[#1D2D44]">{item.label}</strong> {item.text}
          </span>
        </li>
      ))}
    </ul>
  )
}

function SourceNote({ children }: { children: ReactNode }) {
  return <p className="text-sm leading-relaxed text-gray-500">{children}</p>
}

/* ── Content ── */

const contents = [
  { id: "where-to-start", label: "Where to start" },
  { id: "public-care", label: "Publicly subsidized care" },
  { id: "federal-tax", label: "Federal tax credits" },
  { id: "bc-tax", label: "BC tax credits and home renovation help" },
  { id: "income", label: "Income benefits" },
  { id: "veterans", label: "Veterans" },
  { id: "insurance", label: "Insurance and other payers" },
  { id: "home", label: "Using the home" },
  { id: "legal", label: "Legal planning" },
  { id: "sources", label: "Sources" },
]

const steps: Point[] = [
  {
    label: "Establish legal authority:",
    text: "ensure an enduring power of attorney and a representation agreement are signed while the person still has the capacity to make them (see Legal planning).",
  },
  {
    label: "File all tax returns,",
    text: "including any outstanding prior years, so that GIS, the BC Senior's Supplement and income-based care rates are calculated correctly.",
  },
  {
    label: "Contact the health authority",
    text: "for the area in which the person lives (telephone numbers are listed under Publicly subsidized care) to request a free assessment for home support, day programs, respite and care placement.",
  },
  {
    label: "Apply for the Disability Tax Credit",
    text: "(Form T2201) if the person has dementia or another severe and prolonged impairment, and request that CRA reassess up to 10 prior years.",
  },
  {
    label: "Identify other payers:",
    text: "Veterans Affairs Canada, ICBC, WorkSafeBC, workplace or retiree health plans, and long-term care insurance policies.",
  },
  {
    label: "Retain all receipts",
    text: "for care, equipment and renovations, including the provider's details, to support claims for the medical expense, caregiver and home accessibility credits.",
  },
  {
    label: "Claim the home owner grant annually",
    text: "and consider property tax deferment where cash flow is limited.",
  },
  {
    label: "Consider borrowing against or selling the home last,",
    text: "and only after comparing the full cost of each option.",
  },
  {
    label: "Plan for future care needs:",
    text: "subsidized assisted living and long-term care are subject to waitlists, so enquire well before a placement becomes urgent.",
  },
]

const sources: { label: string; href: string }[] = [
  { label: "BC Home and Community Care Policy Manual, chapter 7 (client rates)", href: "https://www2.gov.bc.ca/assets/gov/health-safety/home-community-care/accountability/hcc-policy-manual/hccpm_chapter_7.pdf" },
  { label: "BC home support costs", href: "https://www2.gov.bc.ca/gov/content/health/accessing-health-care/home-community-care/care-options-and-cost/home-support" },
  { label: "BC assisted living costs", href: "https://www2.gov.bc.ca/gov/content/health/accessing-health-care/home-community-care/care-options-and-cost/assisted-living" },
  { label: "BC Choice in Supports for Independent Living", href: "https://www2.gov.bc.ca/gov/content/health/accessing-health-care/home-community-care/care-options-and-cost/choice-in-supports-for-independent-living" },
  { label: "Fraser Health home support services", href: "https://www.fraserhealth.ca/health-topics-a-to-z/home-and-community-care/home-support-services" },
  { label: "BC end-of-life care and Palliative Care Benefits", href: "https://www2.gov.bc.ca/gov/content/health/accessing-health-care/home-community-care/care-options-and-cost/end-of-life-care" },
  { label: "CRA indexation adjustment, 2027 amounts", href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html" },
  { label: "CRA Medical Expenses guide (RC4065)", href: "https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4065/medical-expenses.html" },
  { label: "CRA Disability Tax Credit: how to apply", href: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/how-apply-dtc.html" },
  { label: "CRA line 31285, home accessibility expenses", href: "https://www.canada.ca/line-31285" },
  { label: "Budget 2025 Implementation Act, No. 1", href: "https://laws-lois.justice.gc.ca/eng/AnnualStatutes/2026_3/page-1.html" },
  { label: "Disability Tax Credit Promoters Restrictions Regulations", href: "https://laws.justice.gc.ca/eng/regulations/SOR-2021-55/page-1.html" },
  { label: "BC basic personal income tax credits", href: "https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/credits/basic" },
  { label: "BC budget tax changes (indexation pause)", href: "https://www2.gov.bc.ca/gov/content/taxes/tax-updates/budget-changes" },
  { label: "BC home renovation tax credit for seniors and persons with disabilities", href: "https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/credits/seniors-renovation" },
  { label: "BC home improvement assistance programs (BC RAHA)", href: "https://www2.gov.bc.ca/gov/content/family-social-supports/seniors/housing/home-improvement-assistance-programs" },
  { label: "Old Age Security payment amounts", href: "https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html" },
  { label: "CPP payment amounts", href: "https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html" },
  { label: "Canada Disability Benefit amounts", href: "https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount" },
  { label: "BC Senior's Supplement", href: "https://www2.gov.bc.ca/gov/content/family-social-supports/seniors/financial-legal-matters/income-security-programs/seniors-supplement" },
  { label: "VAC Veterans Independence Program 2026 maximum rates", href: "https://public.cdn.cloud.veterans.gc.ca/pdf/resources/rates/vip-max-rates-table-2026.pdf" },
  { label: "VAC Nursing Services Policy", href: "https://veterans.gc.ca/en/node/721344" },
  { label: "ICBC personal care assistance providers", href: "https://www.partners.icbc.com/health-services/providers/personal-care-assistance-providers" },
  { label: "EI caregiving benefits", href: "https://www.canada.ca/en/services/benefits/ei/family-caregiver-adults.html" },
  { label: "BC home owner grant", href: "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/home-owner-grant" },
  { label: "BC low income grant supplement for seniors", href: "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/home-owner-grant/senior/low-income" },
  { label: "BC property tax deferment interest and fees", href: "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/tax-deferment-interest-fees" },
  { label: "BC property tax deferment eligibility", href: "https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/eligibility" },
  { label: "Financial Consumer Agency of Canada: reverse mortgages", href: "https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reverse-mortgages.html" },
  { label: "Equitable Bank reverse mortgage", href: "https://www.equitablebank.ca/reverse-mortgage" },
  { label: "Seniors First BC: get help", href: "https://seniorsfirstbc.ca/get-help/" },
]

export default function PayingForCarePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* ── Title ── */}
      <section className="bg-[#1D2D44] pb-10 pt-24 lg:pb-14 lg:pt-28">
        <div className="container mx-auto max-w-4xl px-4">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C79A2B]">
            <HeartHandshake aria-hidden="true" className="h-6 w-6 text-white" />
          </div>
          <Badge className="mb-4 bg-white/10 text-[10px] uppercase tracking-[0.16em] text-[#E6C86A] hover:bg-white/10 sm:text-xs">
            {"Free Guide · Updated for 2027"}
          </Badge>
          <h1 className="mb-4 text-3xl font-bold leading-tight text-white lg:text-5xl">
            {"Paying for Care in BC: A Family Guide"}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-gray-200 lg:text-lg">
            {"This guide outlines the principal ways in which BC families can fund care for an aging parent or a family member living with dementia or a disability: public programs, tax credits, income benefits, insurance and the family home."}
          </p>
          <p className="mt-4 text-sm text-gray-300">{`Last updated: ${lastUpdated}`}</p>
        </div>
      </section>

      <main className="container mx-auto max-w-4xl px-4 pb-16">
        {/* ── About this guide ── */}
        <section className="py-10">
          <div className="rounded-2xl border border-gray-200 bg-[#F4F6F8] p-5 lg:p-7">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-[#1D2D44]">
              <Info aria-hidden="true" className="h-5 w-5 text-[#C79A2B]" />
              {"About this guide"}
            </h2>
            <Points
              items={[
                {
                  label: "Who it is for:",
                  text: "adult children and spouses arranging care in the Lower Mainland (Fraser Health and Vancouver Coastal Health regions).",
                },
                {
                  label: "Author disclosure:",
                  text: "Rob Bhullar is a licensed mortgage broker with BRX Mortgage Inc. and owns Wellstone Living Inc., a home care agency. The information here applies whichever broker or care provider you choose.",
                },
                {
                  label: "Not advice:",
                  text: "this guide provides general information and does not constitute tax, legal or financial advice. Please confirm your circumstances with the relevant program, an accountant or a lawyer before acting.",
                },
                {
                  label: "Dates:",
                  text: "figures are for 2027 where published and are labelled with the year to which they apply. Programs change; each figure is linked to its official source.",
                },
              ]}
            />
          </div>

          {/* Contents */}
          <nav aria-label="Guide contents" className="mt-8">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-gray-500">
              {"In this guide"}
            </h2>
            <ol className="grid gap-2 sm:grid-cols-2">
              {contents.map((c, i) => (
                <li key={c.id}>
                  <a
                    href={`#${c.id}`}
                    className="flex items-center gap-3 rounded-lg border border-gray-200 px-4 py-3 text-sm font-medium text-[#1D2D44] hover:border-[#C79A2B]"
                  >
                    <span className="text-[#C79A2B]">{i + 1}</span>
                    {c.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </section>

        {/* ── Where to start ── */}
        <Section
          id="where-to-start"
          title="Where to start"
          lead="The following steps are listed in recommended order. The early steps are free and often determine eligibility for the later ones."
        >
          <ol className="space-y-3">
            {steps.map((step, i) => (
              <li key={step.label} className="flex items-start gap-4 text-base leading-relaxed text-gray-700">
                <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#1D2D44] text-sm font-bold text-white">
                  {i + 1}
                </span>
                <span>
                  <strong className="text-[#1D2D44]">{step.label}</strong> {step.text}
                </span>
              </li>
            ))}
          </ol>
        </Section>

        {/* ── Publicly subsidized care ── */}
        <Section
          id="public-care"
          title="Publicly subsidized care"
          lead="The health authority should be the first point of contact. Assessments are free, and the cost of subsidized care is based on income rather than on the cost of the care provided."
        >
          <p className="text-base leading-relaxed text-gray-700">
            <strong className="text-[#1D2D44]">{"Requesting an assessment:"}</strong>{" "}
            {"contact the home and community care intake line for the health authority in which the person resides, or request a referral from a physician. A community health professional will assess eligibility for home support, day programs, respite, assisted living, long-term care and caregiver support. Self-referrals are accepted."}
          </p>

          <InfoTable
            headers={["Health authority", "Area", "Intake line"]}
            rows={[
              ["Fraser Health", "Surrey, Delta, Langley, Burnaby, Tri-Cities, Abbotsford, Chilliwack and the rest of the Fraser Valley", <>{"1-855-412-2121, 7 a.m. to 9 p.m. daily ("}<A href="https://www.fraserhealth.ca/health-topics-a-to-z/home-and-community-care/home-support-services">Fraser Health</A>{")"}</>],
              ["Vancouver Coastal Health", "Vancouver", <>{"604-263-7377 ("}<A href="https://bc.211.ca/result/home-and-community-care-vancouver-pender-community-health-centre-9493765">BC211</A>{")"}</>],
              ["Vancouver Coastal Health", "North Shore", <>{"604-983-6700 ("}<A href="https://kb.pathwaysbc.ca/programs/4495">Pathways</A>{")"}</>],
              ["Vancouver Coastal Health", "Richmond, Sea to Sky, Sunshine Coast and other areas", <>{"See the VCH Home and Community Care Access Line listing ("}<A href="https://www.healthlinkbc.ca/find-care/find-health-services/program/home-and-community-care-access-line-vancouver-coastal">HealthLink BC</A>{")"}</>],
              ["Interior Health", "Okanagan, Kootenays, Thompson, Cariboo", <>{"1-800-707-8550 ("}<A href="https://fraser-northwest.pathwaysbc.ca/programs/4508">Pathways</A>{")"}</>],
              ["Island Health", "Vancouver Island", <>{"South 1-888-533-2273; Central 1-877-734-4101; North 1-866-928-4988 ("}<A href="https://www.islandhealth.ca/home-community-care">Island Health</A>{")"}</>],
              ["Northern Health", "Northern BC", "Call 8-1-1 or see northernhealth.ca for the local office"],
            ]}
          />
          <p className="text-base text-gray-700">
            {"To confirm which health authority serves a given address, call 8-1-1 (HealthLink BC)."}
          </p>

          <InfoTable
            headers={["Service", "What you pay", "Figures in effect"]}
            rows={[
              ["Home support (personal care at home)", "Daily rate = \"remaining annual income\" × 0.00138889, never more than the actual cost. Capped at $300/month if you or your spouse has earned income. No charge if you receive GIS, the Allowance or Allowance for the Survivor", "Formula effective January 1, 2026"],
              ["Choice in Supports for Independent Living (CSIL)", "Health authority pays you an hourly amount to hire your own workers; same client rate as home support. For adults with high physical care needs who can direct care (or have a representative)", "$40.52/hr from July 1, 2026; $41.73/hr from April 1, 2027"],
              ["Adult day program", "Up to $10/day for supplies, transport and meals", "Since 2012"],
              ["Respite or short stay in a care home", "$49.57/day", "January 1, 2026"],
              ["Subsidized assisted living", "70% of after-tax income; minimum $1,253.80/month (single), $1,909.80 (couple); maximum based on local market rent and service costs", "January 1, 2026"],
              ["Long-term care", "80% of after-tax income (lower formula under $19,500/year); minimum $1,507.70/month, maximum $4,142.60/month", "January 1, 2026"],
            ]}
          />
          <p className="text-base leading-relaxed text-gray-700">
            {"Rates for assisted living and long-term care are reset each January 1. Current figures are published in the "}
            <A href="https://www2.gov.bc.ca/assets/gov/health-safety/home-community-care/accountability/hcc-policy-manual/hccpm_chapter_7.pdf">
              {"Home and Community Care Policy Manual, chapter 7"}
            </A>
            {"."}
          </p>
          <Points
            items={[
              {
                label: "Hardship:",
                text: <>{"a temporary rate reduction is available if paying would leave you unable to cover food, rent or mortgage, heat or prescribed medication ("}<A href="https://www2.gov.bc.ca/gov/content/health/accessing-health-care/home-community-care/care-options-and-cost/home-support">BC home support</A>{")."}</>,
              },
              {
                label: "Waitlists:",
                text: "subsidized home support hours and care home beds are limited, and many families combine subsidized hours with privately funded care.",
              },
            ]}
          />
        </Section>

        {/* ── Federal tax credits ── */}
        <Section
          id="federal-tax"
          title="Federal tax credits"
          lead="The Disability Tax Credit (DTC) is often required to access other benefits and should be applied for first. Federal non-refundable credits reduce tax at the lowest federal rate (14% from 2026). They benefit only those who owe tax, although several may be transferred to a supporting family member."
        >
          <InfoTable
            headers={["Credit", "2027 amount", "2026 amount", "Who can use it"]}
            rows={[
              ["Disability amount (DTC)", "$10,610", "$10,341", "Person with a severe and prolonged impairment certified on Form T2201; unused amount can transfer to a spouse or supporting relative"],
              ["Canada caregiver amount, infirm dependant 18+", "up to $9,001", "up to $8,773", "Family member supporting a dependent parent, grandparent or other relative; reduced when the dependant's net income is over $21,136 (2027)"],
              ["Canada caregiver amount, infirm spouse or eligible dependant", "$2,812", "$2,740", "Added to the spouse or eligible dependant amount"],
              ["Medical expense credit threshold", "expenses above the lesser of 3% of net income or $2,966", "$2,890", "May be claimed for yourself, your spouse or a dependent relative"],
              ["Refundable medical expense supplement", "up to $1,574", "up to $1,534", "Low-income workers with earnings of at least $4,595 (2027)"],
              ["Age amount", "$9,448 (reduced above $47,639 net income)", "$9,208", "Individuals aged 65 or older"],
              ["Home accessibility credit (HATC)", "up to $20,000 of renovations a year", "same", "Homes of people 65+ or DTC-eligible: ramps, grab bars, walk-in showers"],
            ]}
          />
          <SourceNote>
            {"Source: "}
            <A href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html">CRA indexation table, 2027 column</A>
            {"; "}
            <A href="https://www.canada.ca/line-31285">line 31285</A>
            {"."}
          </SourceNote>

          <p className="text-base leading-relaxed text-gray-700">
            <strong className="text-[#1D2D44]">{"Disability Tax Credit:"}</strong>{" "}
            {"Form T2201 may be submitted online or on paper, with Part B certified by a medical practitioner ("}
            <A href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/segments/tax-credits-deductions-persons-disabilities/disability-tax-credit/how-apply-dtc.html">how to apply</A>
            {"). CRA may be asked to reassess up to 10 prior years. Use the current version of Form T2201. Federal law limits the fee that companies may charge to file a DTC request to $100 or less per request."}
          </p>

          <div>
            <p className="mb-3 text-base font-semibold text-[#1D2D44]">
              {"Paying for care as a medical expense ("}
              <A href="https://www.canada.ca/en/revenue-agency/services/forms-publications/publications/rc4065/medical-expenses.html">CRA Medical Expenses guide</A>
              {"):"}
            </p>
            <Points
              items={[
                { label: "Part-time attendant care with the DTC:", text: "the disability amount may be claimed together with up to $10,000 of attendant wages ($20,000 in the year of death)." },
                { label: "Full-time attendant at home:", text: "either the full cost or the disability amount may be claimed, but not both; Form T2201 or a practitioner's certification is required." },
                { label: "Nursing home (full-time care):", text: "regular fees are generally eligible; however, the disability amount may then not be claimed for that person, except where only the wage portion is claimed with the DTC using a breakdown provided by the home." },
                { label: "Retirement home:", text: "only the wage portion for eligible services (such as nursing, housekeeping and meals) may be claimed, and only if the resident has the DTC; request a detailed breakdown from the home." },
                { label: "The attendant", text: "must be 18 or older and may not be the person's spouse; receipts from an individual must show the attendant's SIN." },
              ]}
            />
          </div>

          <p className="text-base leading-relaxed text-gray-700">
            <strong className="text-[#1D2D44]">{"Change from 2026:"}</strong>{" "}
            {"a renovation cost claimed as a medical expense can no longer also be claimed under the home accessibility credit (Budget 2025 Implementation Act)."}
          </p>
          <p className="text-base leading-relaxed text-gray-700">
            <strong className="text-[#1D2D44]">{"Proposed, not yet law:"}</strong>{" "}
            {"Budget 2026 (November 2026) proposes simpler documentation for the medical expense credit and an optional $1,000 flat claim for the home accessibility credit, starting with the 2026 tax year. Confirm the status of these measures before filing ("}
            <A href="https://www.investmentexecutive.com/news/economy/budget-2026/budget-2026s-slew-of-simplified-tax-credit-options/">Investment Executive</A>
            {")."}
          </p>
        </Section>

        {/* ── BC tax credits ── */}
        <Section
          id="bc-tax"
          title="BC tax credits and home renovation help"
          lead={<>{"BC's own tax credits stay at their 2026 amounts for 2027: Budget 2026 paused indexation of BC brackets and non-refundable credits for the 2027 to 2030 tax years ("}<A href="https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/credits/basic">BC basic credits</A>{"). BC credits are worth 5.60% of the amount (the lowest BC rate from 2026)."}</>}
        >
          <InfoTable
            headers={["BC credit", "Amount for 2026 and 2027", "Notes"]}
            rows={[
              ["Disability amount", "$9,913", "Requires an approved federal DTC"],
              ["Caregiver amount", "$5,784", "Reduced when the dependant's income exceeds $19,572"],
              ["Age amount (65+)", "$5,927", "Reduced when income exceeds $44,119"],
              ["Medical expenses", "Expenses above the lesser of 3% of net income or $2,748", "BC threshold differs from the federal one"],
              ["Pension income amount", "$1,000", "Not indexed"],
              ["Home renovation tax credit for seniors and persons with disabilities", "10% of up to $10,000 of eligible work (max $1,000 a year), refundable", <>{"For people 65+ or DTC-eligible, and family members living with them; can be claimed even if the same costs are claimed as medical expenses ("}<A href="https://www2.gov.bc.ca/gov/content/taxes/income-taxes/personal/credits/seniors-renovation">BC renovation credit</A>{")"}</>],
            ]}
          />
          <Points
            items={[
              {
                label: "BC Rebate for Accessible Home Adaptations (BC RAHA):",
                text: <>{"rebates of up to $20,000 per home for low-income seniors and people with disabilities, for grab bars, handrails and similar changes; homeowners, renters and landlords may qualify. Run through BC Housing ("}<A href="https://www2.gov.bc.ca/gov/content/family-social-supports/seniors/housing/home-improvement-assistance-programs">BC seniors housing programs</A>{")."}</>,
              },
              {
                label: "Watch for changes in 2027:",
                text: "a new BC government took office on November 20, 2026, after the October 24, 2026 election. Its platform included commitments on income tax and seniors' programs. Review current BC tax guidance before filing 2027 returns.",
              },
            ]}
          />
        </Section>

        {/* ── Income benefits ── */}
        <Section
          id="income"
          title="Income benefits"
          lead="Every senior should file a tax return each year. GIS, the BC Senior's Supplement and most credits are based on it, and GIS recipients pay no client rate for subsidized home support."
        >
          <InfoTable
            headers={["Benefit", "Maximum monthly amount", "Who it is for"]}
            rows={[
              ["Old Age Security (OAS), 65 to 74", "$762.50 (Oct to Dec 2026); rises 0.4% for Jan to Mar 2027", "Most Canadians 65+; repaid gradually above $97,801 net income (2027 threshold)"],
              ["OAS, 75 and over", "$838.75 (Oct to Dec 2026); rises 0.4% for Jan to Mar 2027", "Same"],
              ["Guaranteed Income Supplement (GIS), single", "$1,138.90 (Oct to Dec 2026)", "Low-income OAS recipients; single income under $23,112"],
              ["GIS, spouse receives full OAS", "$685.56 (Oct to Dec 2026)", "Couple income under $30,528"],
              ["Allowance (60 to 64)", "$1,448.06 (Oct to Dec 2026)", "Low-income spouse of a GIS recipient"],
              ["Allowance for the Survivor (60 to 64)", "$1,726.18 (Oct to Dec 2026)", "Low-income widowed person"],
              ["BC Senior's Supplement", "up to $99.30 single, $220.50 couple", "Automatic top-up for BC GIS or Allowance recipients"],
              ["CPP retirement pension at 65", "$1,507.65 (2026 maximum); the average pension is considerably lower", "Based on contributions"],
              ["CPP disability benefit", "$1,741.20 (2026 maximum)", "Under 65 and unable to work"],
              ["Canada Disability Benefit", "$204.20 (July 2026 to June 2027)", "Ages 18 to 64 with an approved DTC; income-tested"],
            ]}
          />
          <SourceNote>
            {"Sources: "}
            <A href="https://www.canada.ca/en/services/benefits/publicpensions/old-age-security/payments.html">OAS payment amounts</A>
            {", "}
            <A href="https://www.canada.ca/en/services/benefits/publicpensions/cpp/payment-amounts.html">CPP amounts</A>
            {", "}
            <A href="https://www.canada.ca/en/services/benefits/disability/canada-disability-benefit/amount">Canada Disability Benefit</A>
            {", "}
            <A href="https://www2.gov.bc.ca/gov/content/family-social-supports/seniors/financial-legal-matters/income-security-programs/seniors-supplement">{"BC Senior's Supplement"}</A>
            {", "}
            <A href="https://www.canada.ca/en/revenue-agency/services/tax/individuals/frequently-asked-questions-individuals/adjustment-personal-income-tax-benefit-amounts.html">CRA 2027 indexation</A>
            {"."}
          </SourceNote>
          <Points
            items={[
              { label: "Quarterly adjustments:", text: "Service Canada adjusts OAS and GIS quarterly and publishes CPP maximums each January. Refer to the links above for current figures." },
              { label: "When a spouse moves into care:", text: "couples living apart for health reasons may each be assessed as single for GIS purposes, which often increases the benefit. Service Canada should be notified." },
              { label: "Canada Groceries and Essentials Benefit", text: "(formerly the GST/HST credit): paid quarterly to low-income tax filers; amounts increased by 25% from July 2026. Refer to the CRA website for current amounts." },
            ]}
          />
        </Section>

        {/* ── Veterans ── */}
        <Section
          id="veterans"
          title="Veterans"
          lead="If the person (or their late spouse) served in the Canadian Armed Forces, the RCMP or in wartime, contact Veterans Affairs Canada (VAC) at 1-866-522-2122 before paying privately. VAC may fund care from a provider of the family's choice."
        >
          <InfoTable
            headers={["Veterans Independence Program (VIP) service", "2026 maximum"]}
            rows={[
              ["Home care services combined (housekeeping, personal care, grounds, nutrition, health and support)", "$13,779.63 per year"],
              ["Grounds maintenance", "$1,922.72 per year"],
              ["Meals (access to nutrition)", "$11.14 per meal"],
              ["Transportation", "$1,922.72 per year"],
              ["Home adaptations to the principal residence", "$7,883.78"],
              ["Survivors and primary caregivers (housekeeping and grounds only)", "$3,722.07 per year"],
            ]}
          />
          <SourceNote>
            {"Source: "}
            <A href="https://public.cdn.cloud.veterans.gc.ca/pdf/resources/rates/vip-max-rates-table-2026.pdf">VAC VIP maximum rates, effective January 1, 2026</A>
            {". VAC adjusts rates each January."}
          </SourceNote>
          <Points
            items={[
              { label: "Free choice of provider:", text: <>{"VIP funds services from a provider of the recipient's choosing; regulated health services must be delivered by a provider regulated in BC ("}<A href="https://veterans.gc.ca/en/housing-and-home-life/help-home/veterans-independence-program">VAC</A>{")."}</> },
              { label: "Nursing foot care:", text: <>{"VAC funds nursing foot care, subject to pre-approval, under its Treatment Benefits program ("}<A href="https://veterans.gc.ca/en/node/721344">VAC nursing services policy</A>{")."}</> },
              { label: "Other VAC help:", text: "Attendance Allowance for personal care needs, and funding toward intermediate or chronic long-term care for eligible veterans." },
            ]}
          />
        </Section>

        {/* ── Insurance ── */}
        <Section
          id="insurance"
          title="Insurance and other payers"
          lead="Before paying privately, determine whether another party is already responsible for the cost. Families frequently overlook existing policies and programs."
        >
          <Points
            items={[
              { label: "Car crash injuries (ICBC):", text: <>{"under Enhanced Care, ICBC funds homemaking and attendant care for people injured in a crash. Approved Recovery Network providers bill ICBC directly at $39/hour for homemaking and $43/hour for attendant care ("}<A href="https://www.partners.icbc.com/health-services/providers/personal-care-assistance-providers">ICBC</A>{")."}</> },
              { label: "Work injuries (WorkSafeBC):", text: <>{"covers care, including foot care nursing, for accepted claims ("}<A href="https://www.worksafebc.com/en/health-care-providers/rehabilitation/foot-care-services">WorkSafeBC</A>{")."}</> },
              { label: "Palliative care at home:", text: <>{"BC Palliative Care Benefits covers approved medications and supplies, and there is no charge for home support for people enrolled; a doctor or nurse practitioner registers the patient ("}<A href="https://www2.gov.bc.ca/gov/content/health/accessing-health-care/home-community-care/care-options-and-cost/end-of-life-care">BC end-of-life care</A>{")."}</> },
              { label: "Workplace and retiree health plans:", text: "many extended health plans reimburse private nursing, foot care, physiotherapy, equipment or home care with a physician's note. Review the parent's retiree plan as well as family members' own plans." },
              { label: "Private long-term care insurance and critical illness policies:", text: "review older policies, as well as insurance attached to bank accounts or credit cards. Long-term care policies typically pay a fixed daily or monthly amount once the insured person requires assistance with daily activities." },
              { label: "EI caregiving benefits for working family members:", text: <>{"up to 15 weeks for a critically ill adult and up to 26 weeks of compassionate care for end-of-life care, at 55% of earnings to a weekly maximum ($749 for claims from late December 2026). Weeks can be shared among family members ("}<A href="https://www.canada.ca/en/services/benefits/ei/family-caregiver-adults.html">EI caregiving benefits</A>{")."}</> },
            ]}
          />
          <p className="text-base leading-relaxed text-gray-700">
            {"Where an insurer reimburses part of a cost, only the unreimbursed portion may be claimed as a medical expense."}
          </p>
        </Section>

        {/* ── Using the home ── */}
        <Section
          id="home"
          title="Using the home"
          lead="For many families, the home is the largest asset. Lower-cost options should be considered first: the home owner grant, then property tax deferment, then a line of credit, with a reverse mortgage or sale considered only after the options have been compared."
        >
          <div className="rounded-xl border border-[#C79A2B]/40 bg-[#FBF7EC] p-4 text-base leading-relaxed text-gray-700">
            <strong className="text-[#1D2D44]">{"Disclosure:"}</strong>{" "}
            {"the author is a mortgage broker and may be compensated by a lender for arranging a mortgage, line of credit or reverse mortgage. Compare offers and obtain independent advice."}
          </div>

          <InfoTable
            headers={["Option", "Key facts for 2027", "Best when"]}
            rows={[
              ["Home owner grant", "Seniors 65+, veterans and people with disabilities in Metro Vancouver and the Fraser Valley receive up to $845 off property tax; the regular grant is $570 (all of BC from January 1, 2027). 2026 threshold: homes assessed at $2,075,000 or less receive the full grant. Applications are due each year by December 31", "In all cases; there is no cost"],
              ["Low income grant supplement", "For seniors whose home is over the threshold and whose household net income is $32,000 or less; usually $845", "High-value home, low income"],
              ["Property tax deferment (regular program)", "Age 55+, surviving spouse or person with disabilities; 25% minimum equity. Taxes deferred for 2026 onward accrue compound interest at prime plus 2%, compounded monthly (simple interest at prime minus 2% for 2025 and earlier). $60 first application fee, $10 per renewal", "Cash flow is tight and the family plans to keep the home"],
              ["Home equity line of credit (HELOC)", "Lower rate than a reverse mortgage, but needs income to qualify and monthly interest payments", "Someone has steady income to carry the payments"],
              ["Reverse mortgage", "Age 55+ (everyone on title), principal residence; up to about 55% of value with HomeEquity Bank (CHIP) and up to 59% with Equitable Bank in some urban areas. No payments until sale or move; interest compounds; set-up fees roughly $995 to $1,795 plus appraisal and legal", "No one can carry payments and the person wants to stay home for years"],
              ["Selling or renting part of the home", "Sale of a principal residence is usually tax-free; a suite can add rental income", "Care needs will soon require a move"],
            ]}
          />
          <SourceNote>
            {"Sources: "}
            <A href="https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/home-owner-grant">BC home owner grant</A>
            {", "}
            <A href="https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/home-owner-grant/senior/low-income">low income supplement</A>
            {", "}
            <A href="https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/tax-deferment-interest-fees">tax deferment interest</A>
            {", "}
            <A href="https://www2.gov.bc.ca/gov/content/taxes/property-taxes/annual-property-tax/property-tax-deferment-program/eligibility">deferment eligibility</A>
            {", "}
            <A href="https://www.canada.ca/en/financial-consumer-agency/services/mortgages/reverse-mortgages.html">FCAC on reverse mortgages</A>
            {", "}
            <A href="https://www.equitablebank.ca/reverse-mortgage">Equitable Bank</A>
            {"."}
          </SourceNote>
          <Points
            items={[
              { label: "Deferment may change in 2027:", text: "the new BC government committed during the 2026 election to reversing the 2026 interest changes. Confirm the current rules before renewing (1-888-355-2700)." },
              { label: "Reverse mortgages and benefits:", text: "money from a reverse mortgage does not affect OAS or GIS, according to the Financial Consumer Agency of Canada." },
              { label: "Compare total cost:", text: "a reverse mortgage can consume a substantial share of home equity over 10 to 15 years. Obtain a written projection, involve the family, and expect the lender to require independent legal advice." },
              { label: "Grant threshold:", text: "the province announces the home owner grant threshold each January." },
            ]}
          />
        </Section>

        {/* ── Legal planning ── */}
        <Section
          id="legal"
          title="Legal planning"
          lead="Legal authority should be established while the person still has capacity. If a person with dementia loses capacity first, the family may need to apply to court for guardianship before anyone can manage their finances or home."
        >
          <Points
            items={[
              { label: "Enduring power of attorney", text: "(Power of Attorney Act): names someone to manage financial and legal affairs, including after the person loses capacity. Needed to apply for benefits, deal with banks, or arrange a reverse mortgage or sale on the person's behalf." },
              { label: "Representation agreement", text: "(Representation Agreement Act): names someone to make health and personal care decisions. A section 7 agreement covers routine finances and health care and can often be made even when capacity is reduced; a section 9 agreement gives broader powers and needs full capacity." },
              { label: "Advance directive and advance care plan:", text: "written instructions regarding medical treatment, to be shared with the person's physician and family." },
              { label: "Register the documents", text: "with the Nidus Personal Planning Registry so that hospitals and financial institutions can locate them: 604-408-7414, nidus.ca." },
              { label: "Free help:", text: <>{"Seniors First BC offers free legal advice to eligible low-income adults 55+, including help preparing powers of attorney and representation agreements; it holds clinics at the Newton Seniors Centre in Surrey ("}<A href="https://seniorsfirstbc.ca/get-help/">Seniors First BC</A>{")."}</> },
              { label: "Financial abuse:", text: <>{"if money is going missing or an older adult is being pressured, contact the Seniors Abuse and Information Line (SAIL): 604-437-1940 or 1-866-437-1940, 8 a.m. to 8 p.m. weekdays and 10 a.m. to 5:30 p.m. weekends ("}<A href="https://seniorsfirstbc.ca/?p=66">SAIL</A>{"). In an emergency, call 911."}</> },
            ]}
          />
          <p className="text-base leading-relaxed text-gray-700">
            {"A lawyer or notary should confirm the appropriate documents for your circumstances."}
          </p>
        </Section>

        {/* ── Contact ── */}
        <section className="my-4 rounded-2xl bg-[#1D2D44] p-6 text-center lg:p-10">
          <h2 className="mb-3 text-2xl font-bold text-white lg:text-3xl">
            {"Questions about using your home to fund care?"}
          </h2>
          <p className="mx-auto mb-6 max-w-2xl text-base leading-relaxed text-gray-200">
            {"Call or email to arrange a free, no-obligation consultation. If borrowing is not the right solution for your family, I will say so."}
          </p>
          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={phoneHref}
              className="flex h-12 w-full max-w-[340px] items-center justify-center gap-2 rounded-xl bg-[#C79A2B] px-6 text-base font-semibold text-white shadow-md hover:bg-[#D4AF37] sm:w-auto"
            >
              <Phone aria-hidden="true" className="h-5 w-5" />
              {phoneDisplay}
            </a>
            <a
              href={`mailto:${email}`}
              className="flex h-12 w-full max-w-[340px] items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 text-base font-semibold text-white hover:bg-white/20 sm:w-auto"
            >
              <Mail aria-hidden="true" className="h-5 w-5" />
              {email}
            </a>
          </div>
          <Link
            href="/"
            className="mt-6 inline-flex items-center text-sm font-semibold text-[#E6C86A] hover:text-white"
          >
            {"Back to home"}
            <ArrowRight aria-hidden="true" className="ml-1.5 h-4 w-4" />
          </Link>
        </section>

        {/* ── Sources ── */}
        <Section id="sources" title="Sources">
          <p className="text-sm text-gray-500">{`All pages checked as of ${lastUpdated}.`}</p>
          <ul className="grid gap-2 text-sm sm:grid-cols-2">
            {sources.map((s) => (
              <li key={s.href}>
                <A href={s.href}>{s.label}</A>
              </li>
            ))}
          </ul>
        </Section>
      </main>

      <Footer />
    </div>
  )
}
