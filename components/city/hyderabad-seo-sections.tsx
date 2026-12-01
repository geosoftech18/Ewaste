"use client"

import Link from "next/link"
import {
  FileCheck2,
  Clock3,
  MapPinned,
  Shield,
  Building2,
  FlaskConical,
  Factory,
  Home,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowRight,
  Scale,
  Recycle,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PickupFormModal } from "@/components/pickup-form-modal"
import { useEffect, useRef, useState } from "react"

const pickupRows = [
  {
    type: "Urgent (small lot, within GHMC)",
    response: "Callback within 1 hour in working hours",
    pickup: "Same day, subject to slot availability",
  },
  {
    type: "Standard office or campus clearance",
    response: "Quote within 24 hours",
    pickup: "Within 24–48 hours of confirmation",
  },
  {
    type: "Bulk decommissioning (100+ assets, server rooms)",
    response: "Site visit and written quote",
    pickup: "Scheduled date after confirmation",
  },
  {
    type: "On-site data destruction",
    response: "Aligned with your clearance plan",
    pickup: "Done at your premises, witnessed by your team",
  },
]

const corridors = [
  {
    icon: Building2,
    title: "IT corridor",
    body: "HITEC City, Madhapur, Gachibowli, Financial District, Kondapur and Raidurg — laptop refresh cycles, server rooms and SEZ campus clearances.",
    points: [
      "Asset-tag reconciliation and after-hours slots",
      "On-site shredding witnessed by your IT or security team",
    ],
    href: "/services/city/hyderabad/hitec-city",
    hrefLabel: "HITEC City & Madhapur guide",
    secondaryHref: "/services/city/hyderabad/gachibowli",
    secondaryHrefLabel: "Gachibowli & Financial District guide",
  },
  {
    icon: FlaskConical,
    title: "Pharma, labs & industry",
    body: "Patancheru, Jeedimetla, Bollaram, Pashamylaram and Genome Valley — lab instruments, plant controls, UPS and battery banks.",
    points: [
      "EHS or QA sign-off formats supported",
      "Scheduled by volume and site access rules",
    ],
  },
  {
    icon: Factory,
    title: "East Hyderabad",
    body: "Uppal, ECIL, Cherlapally and Pocharam — manufacturing, warehouses and institutions with recurring IT scrap.",
    points: [
      "Monthly or quarterly collection plans",
      "Bulk office IT and industrial electronics",
    ],
    href: "/services/city/hyderabad/uppal",
    hrefLabel: "Uppal, Pocharam & Cherlapally guide",
  },
  {
    icon: Home,
    title: "North & west Hyderabad",
    body: "Secunderabad, Begumpet, Kukatpally and KPHB — offices, hospitals, schools, societies and homes.",
    points: [
      "Doorstep pickup across GHMC",
      "Household and small-office clearances",
    ],
    href: "/services/city/hyderabad/secunderabad",
    hrefLabel: "Secunderabad & Kukatpally guide",
  },
]

const whoWeServe = [
  {
    title: "IT / ITES campuses",
    text: "Refresh cycles, tower moves and server-room closures with gate-pass planning.",
  },
  {
    title: "Pharma and labs",
    text: "Analytical electronics and plant controls with site EHS paperwork.",
  },
  {
    title: "Hospitals and schools",
    text: "Secure media handling and certificates for audits.",
  },
  {
    title: "Housing societies and homes",
    text: "Doorstep collection for appliances, laptops and phones.",
  },
]

const payoutRows = [
  {
    label: "Usually has value",
    text: "Working laptops, servers, storage arrays and networking gear — reusable or recoverable metal.",
  },
  {
    label: "Depends on condition and weight",
    text: "Desktops and CPUs, UPS units, ACs, refrigerators, printers and copiers.",
  },
  {
    label: "Often little or no value",
    text: "CRT monitors, damaged items and mixed cables. These may carry a handling cost — shown in the quote.",
  },
  {
    label: "Call first",
    text: "Damaged lithium batteries and unusual equipment. We confirm whether we can collect them.",
  },
]

const projectTemplates = [
  {
    sector: "IT services company, Madhapur",
    collected: "Laptop refresh batch and network switches",
    did: "After-hours pickup, asset-tag reconciliation, on-site drive shredding",
    docs: "Form 6, weighment slip, certificates of destruction",
    turnaround: "Quote to certificate in under a week",
  },
  {
    sector: "Pharma / lab facility, Genome Valley corridor",
    collected: "Lab electronics and UPS units",
    did: "Pickup aligned to EHS sign-off format",
    docs: "Form 6 and recycling certificate",
    turnaround: "Scheduled after site confirmation",
  },
  {
    sector: "Housing society, Kukatpally",
    collected: "Household appliances and old phones",
    did: "Doorstep collection with weighment on site",
    docs: "Receipt and recycling certificate",
    turnaround: "Same-week pickup after confirmation",
  },
]

const hyderabadReviews = [
  {
    name: "Sandeep K.",
    area: "HITEC City IT campus",
    date: "Oct 2026",
    quote:
      "They weighed everything in front of our facilities team and shared Form 6 plus destruction certificates the same week. Gate-pass coordination was smooth.",
  },
  {
    name: "Ananya R.",
    area: "Gachibowli office",
    date: "Sep 2026",
    quote:
      "On-site hard drive shredding was witnessed by our IT lead. Serial numbers matched the certificate. Clear quote before pickup — no surprises.",
  },
  {
    name: "Ravi M.",
    area: "Secunderabad clinic",
    date: "Aug 2026",
    quote:
      "We needed paperwork for audit. Pickup was within two days and the recycling certificate arrived promptly.",
  },
  {
    name: "Priya S.",
    area: "KPHB resident",
    date: "Jul 2026",
    quote:
      "Booked household appliance pickup over WhatsApp. Team arrived on time and explained what had scrap value versus disposal cost.",
  },
  {
    name: "Imran A.",
    area: "Uppal warehouse",
    date: "Jun 2026",
    quote:
      "Bulk printers and desktops cleared in one visit. Weighment slip and Form 6 were exactly what our accounts team needed.",
  },
  {
    name: "Meera T.",
    area: "Financial District",
    date: "May 2026",
    quote:
      "Weekend slot for a tower move worked well. Drives never left the building intact — that was the deal-breaker for us.",
  },
]

const destructionMethods = [
  {
    method: "Hard drive shredding (on-site)",
    bestFor: "HDDs, SSDs and tapes that must not be reused",
    result: "Physically destroyed; certificate issued",
  },
  {
    method: "Degaussing",
    bestFor: "Magnetic HDDs and backup tapes",
    result: "Magnetic data erased; media then shredded or recycled",
  },
  {
    method: "Certified software wiping",
    bestFor: "Laptops and desktops with resale value",
    result: "Wipe report per device with serial numbers listed",
  },
  {
    method: "Off-site destruction under escort",
    bestFor: "Large volumes with limited space on-site",
    result: "Sealed, tracked transport; destruction at our facility",
  },
]

const processSteps = [
  {
    title: "Share the list",
    text: "Send asset counts or a spreadsheet by category. A rough count is fine for a quote.",
  },
  {
    title: "Get a written quote",
    text: "IT assets with resale or scrap value are priced on current rates. Zero-value items are listed clearly — disposal cost is not hidden.",
  },
  {
    title: "Schedule",
    text: "Pick a date. We confirm vehicle, team and gate-pass details.",
  },
  {
    title: "Collect and weigh",
    text: "Items are counted against your list and weighed in front of your team.",
  },
  {
    title: "Destroy",
    text: "Data destruction is done on-site or at our facility, as agreed.",
  },
  {
    title: "Receive documents",
    text: "Form 6 manifest, weighment slip, certificate of destruction and recycling certificate.",
  },
]

const businessItems = [
  "Laptops, desktops, servers, storage arrays",
  "Switches, routers, firewalls, printers and copiers",
  "Monitors, UPS units and batteries",
  "Lab and analytical equipment",
  "Industrial PLC panels and circuit boards",
  "Hard drives, SSDs and backup tapes",
]

const householdItems = [
  "Laptops, phones, tablets, TVs",
  "Refrigerators, ACs, washing machines",
  "Small appliances, chargers and cables",
  "Metal scrap",
]

const comparisonRows = [
  {
    label: "Pollution board authorization",
    us: "CPCB and TSPCB",
    them: "Usually none",
  },
  {
    label: "Transport manifest",
    us: "Form 6 on every consignment",
    them: "None",
  },
  {
    label: "Data handling",
    us: "Certified destruction with certificate",
    them: "None, or a verbal promise",
  },
  {
    label: "Proof for your auditor",
    us: "Weighment slip, destruction & recycling certificates",
    them: "A handwritten slip, if anything",
  },
  {
    label: "Legal exposure",
    us: "Lower — waste goes to an authorized facility",
    them: "Higher — hard to prove where waste went",
  },
]

/**
 * Hyderabad-only SEO content blocks. Additive — does not replace hero, rates carousels, or metadata.
 * Placeholders (authorization numbers, unverified stats) intentionally omitted.
 * FAQs live in city-data / the existing FAQ section — not duplicated here.
 */
export function HyderabadSeoSections() {
  const [pickupOpen, setPickupOpen] = useState(false)
  const [processStepIndex, setProcessStepIndex] = useState(0)
  const processCarouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = processCarouselRef.current
    if (!root) return

    const slides = Array.from(root.children) as HTMLElement[]
    if (!slides.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (!visible) return
        const index = slides.indexOf(visible.target as HTMLElement)
        if (index >= 0) setProcessStepIndex(index)
      },
      { root, threshold: [0.55, 0.75, 1] }
    )

    slides.forEach((slide) => observer.observe(slide))
    return () => observer.disconnect()
  }, [])

  const scrollToProcessStep = (index: number) => {
    const root = processCarouselRef.current
    if (!root) return
    const slide = root.children[index] as HTMLElement | undefined
    if (!slide) return
    root.scrollTo({ left: slide.offsetLeft, behavior: "smooth" })
    setProcessStepIndex(index)
  }

  return (
    <div className="bg-background">
      {/* Trust strip */}
      <section className="border-y border-emerald-100 bg-emerald-50/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-xs sm:text-sm font-semibold text-emerald-900">
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-600" />
              CPCB authorized
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-600" />
              TSPCB authorized
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileCheck2 className="h-3.5 w-3.5 text-emerald-600" />
              Form 6 on every pickup
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Recycle className="h-3.5 w-3.5 text-emerald-600" />
              Certificate of destruction
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPinned className="h-3.5 w-3.5 text-emerald-600" />
              Facility: Thumkunta, Bibinagar
            </span>
          </div>
        </div>
      </section>

      {/* Pickup times */}
      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 max-w-2xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <Clock3 className="h-3.5 w-3.5" />
              Pickup timelines
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Pickup times at a glance
            </h2>
            <p className="mt-2 text-muted-foreground">
              Working hours: Mon–Sat, 9 AM–6 PM. Call{" "}
              <a href="tel:+919949901238" className="font-medium text-primary hover:underline">
                +91 99499 01238
              </a>{" "}
              for urgent slots within GHMC.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-emerald-50/80 text-emerald-950">
                  <tr>
                    <th className="px-4 py-3 font-semibold sm:px-5">Request type</th>
                    <th className="px-4 py-3 font-semibold sm:px-5">Response</th>
                    <th className="px-4 py-3 font-semibold sm:px-5">Pickup</th>
                  </tr>
                </thead>
                <tbody>
                  {pickupRows.map((row, i) => (
                    <tr
                      key={row.type}
                      className={i % 2 === 0 ? "bg-white" : "bg-muted/30"}
                    >
                      <td className="px-4 py-3.5 font-medium text-foreground sm:px-5">
                        {row.type}
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground sm:px-5">
                        {row.response}
                      </td>
                      <td className="px-4 py-3.5 text-muted-foreground sm:px-5">
                        {row.pickup}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Paperwork / Form 6 */}
      <section className="relative overflow-hidden py-14 sm:py-16 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white">
        <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-100">
              <FileCheck2 className="h-3.5 w-3.5" />
              Compliance first
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Why Hyderabad businesses ask for our paperwork first
            </h2>
            <p className="mt-3 text-emerald-50/85 leading-relaxed">
              Most e-waste problems in Hyderabad are paperwork problems. A pickup happens, the scrap
              leaves the building, and six months later nobody can prove where it went. That is a
              risk under the E-Waste (Management) Rules — and a data risk if a drive was in the load.
              We work the other way round: documentation is part of the job, not an extra.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Authorization",
                text: "CPCB and TSPCB e-waste authorization. Ask for copies before you book, and verify recyclers on the CPCB website.",
              },
              {
                title: "Form 6 manifest",
                text: "Every consignment moves under a Form 6 manifest so the load can be traced from your gate to our facility.",
              },
              {
                title: "Facility",
                text: "Processing at our authorized facility in Thumkunta, Bibinagar, Telangana. Facility visits can be arranged for corporate clients and auditors.",
              },
              {
                title: "What you receive",
                text: "Form 6 manifest, weighed receipt, and a certificate of destruction or recycling with every pickup.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <h3 className="mb-2 font-semibold text-white">{card.title}</h3>
                <p className="text-sm leading-relaxed text-emerald-50/80">{card.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="bg-emerald-500 text-white hover:bg-emerald-400"
              onClick={() => setPickupOpen(true)}
            >
              Get a bulk quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <a href="tel:+919949901238">
                <Phone className="mr-2 h-4 w-4" />
                Call +91 99499 01238
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <a
                href="https://wa.me/919949901238?text=Hi%20SP%20Recycling%2C%20I%20need%20IT%20scrap%20pickup%20in%20Hyderabad"
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="mr-2 h-4 w-4" />
                WhatsApp us
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Corridors */}
      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <MapPinned className="h-3.5 w-3.5" />
              Local coverage
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Coverage across Hyderabad
            </h2>
            <p className="mt-2 text-muted-foreground leading-relaxed">
              We collect across Hyderabad: HITEC City, Madhapur, Gachibowli, Financial District,
              Kondapur and Raidurg on the IT corridor; Secunderabad, Begumpet, Kukatpally and KPHB in
              the north and west; Uppal, ECIL, Cherlapally and Pocharam in the east; and industrial and
              pharma belts at Patancheru, Jeedimetla, Bollaram, Pashamylaram and Genome Valley. Choose
              your area below for access, security and paperwork details.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {corridors.map((area) => {
              const Icon = area.icon
              return (
                <article
                  key={area.title}
                  className="rounded-2xl border border-border bg-background p-6 shadow-sm transition hover:border-primary/30 hover:shadow-md"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground leading-snug">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{area.body}</p>
                  <ul className="mt-4 space-y-2">
                    {area.points.map((point) => (
                      <li key={point} className="flex gap-2 text-sm text-foreground/90">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  {"href" in area && area.href ? (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <Link
                        href={area.href}
                        className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                      >
                        {area.hrefLabel}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      {"secondaryHref" in area && area.secondaryHref ? (
                        <Link
                          href={area.secondaryHref}
                          className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                        >
                          {area.secondaryHrefLabel}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      ) : null}
                    </div>
                  ) : null}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* Who we serve */}
      <section className="py-10 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-6 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Who we serve in Hyderabad
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {whoWeServe.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-border bg-background p-5 shadow-sm"
              >
                <h3 className="font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* On-site data destruction */}
      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Shield className="h-3.5 w-3.5" />
                ITAD & data security
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                On-site data destruction for enterprises
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                If a drive leaves your building intact, you are trusting someone else with your data.
                We offer destruction at your premises so drives never travel when that is not
                acceptable.
              </p>
            </div>
            <Link
              href="/services/data-destruction"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Data destruction services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-slate-50 text-foreground">
                  <tr>
                    <th className="px-4 py-3 font-semibold sm:px-5">Method</th>
                    <th className="px-4 py-3 font-semibold sm:px-5">Best for</th>
                    <th className="px-4 py-3 font-semibold sm:px-5">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {destructionMethods.map((row, i) => (
                    <tr key={row.method} className={i % 2 === 0 ? "bg-white" : "bg-muted/30"}>
                      <td className="px-4 py-3.5 font-medium sm:px-5">{row.method}</td>
                      <td className="px-4 py-3.5 text-muted-foreground sm:px-5">{row.bestFor}</td>
                      <td className="px-4 py-3.5 text-muted-foreground sm:px-5">{row.result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            You receive a certificate of destruction listing each serial number, the method used, the
            date, and who witnessed it. Photos or video of the process are available on request for
            audits.
          </p>
        </div>
      </section>

      {/* Corporate process */}
      <section className="py-14 sm:py-16 bg-emerald-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              How a corporate pickup works
            </h2>
            <p className="mt-2 text-muted-foreground">
              A clear sequence from asset list to compliance documents.
            </p>
          </div>
          {/* Mobile: swipe carousel — Desktop: grid */}
          <div className="sm:hidden">
            <div
              ref={processCarouselRef}
              className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {processSteps.map((step, index) => (
                <div
                  key={step.title}
                  className="min-w-full flex-[0_0_100%] snap-center snap-always px-0.5"
                >
                  <div className="relative h-full rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                        {index + 1}
                      </span>
                      <span className="text-xs font-medium text-emerald-700/80">
                        Step {index + 1} of {processSteps.length}
                      </span>
                    </div>
                    <h3 className="font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-center gap-2">
              {processSteps.map((step, index) => (
                <button
                  key={step.title}
                  type="button"
                  aria-label={`Go to step ${index + 1}`}
                  onClick={() => scrollToProcessStep(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    processStepIndex === index
                      ? "w-7 bg-emerald-600"
                      : "w-2 bg-emerald-200 hover:bg-emerald-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <ol className="hidden gap-4 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <li
                key={step.title}
                className="relative rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm"
              >
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                  {index + 1}
                </span>
                <h3 className="font-semibold text-foreground">{step.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What we collect */}
      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-8 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            What we collect in Hyderabad
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">For businesses</h3>
              <ul className="space-y-2.5">
                {businessItems.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-background p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">For households</h3>
              <ul className="space-y-2.5">
                {householdItems.map((item) => (
                  <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs text-muted-foreground">
                Call before booking if you have damaged lithium batteries or unusual equipment — we
                will confirm whether it can be collected.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What decides payout */}
      <section className="py-14 sm:py-16 bg-emerald-50/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              What decides your payout or disposal cost
            </h2>
            <p className="mt-2 text-muted-foreground">
              Not every item is worth the same, and we tell you which is which before pickup.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {payoutRows.map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-border bg-white p-5 shadow-sm"
              >
                <h3 className="font-semibold text-foreground">{row.label}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{row.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            For current indicative rates on household items, see{" "}
            <Link
              href="/sell-scrap/hyderabad"
              className="font-semibold text-primary hover:underline"
            >
              indicative scrap rates in Hyderabad
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Authorized vs dealer */}
      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Scale className="h-3.5 w-3.5" />
                Compare before you book
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                Authorized recycler or local scrap dealer?
              </h2>
            </div>
            <Link
              href="/compare/authorized-recycler-vs-local-scrap-dealer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Full comparison guide
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="px-4 py-3 font-semibold sm:px-5" />
                    <th className="px-4 py-3 font-semibold text-emerald-800 sm:px-5">
                      Authorized recycler (SP Recycling)
                    </th>
                    <th className="px-4 py-3 font-semibold text-muted-foreground sm:px-5">
                      Informal scrap dealer
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row, i) => (
                    <tr key={row.label} className={i % 2 === 0 ? "bg-white" : "bg-muted/30"}>
                      <td className="px-4 py-3.5 font-medium text-foreground sm:px-5">
                        {row.label}
                      </td>
                      <td className="px-4 py-3.5 text-emerald-900 sm:px-5">{row.us}</td>
                      <td className="px-4 py-3.5 text-muted-foreground sm:px-5">{row.them}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-w-3xl">
            If your company is a bulk consumer of electronics, the Rules expect e-waste to go to an
            authorized recycler. The cheapest quote is not the cheapest outcome if it leaves you
            without records.
          </p>
        </div>
      </section>

      {/* Drop-off vs authorized pickup */}
      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-4 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Drop-off drive or authorized pickup: which fits?
          </h2>
          <p className="max-w-3xl text-muted-foreground leading-relaxed">
            Hyderabad&apos;s civic bodies run periodic e-waste collection drives and drop-off points.
            These suit one or two household items. They are not built for office refresh cycles,
            server rooms or lab equipment, where you need a manifest, a weighed receipt and a
            certificate. For anything beyond a few items, an authorized recycler that collects from
            your premises is the safer route.
          </p>
        </div>
      </section>

      {/* Recent projects */}
      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Recent Hyderabad project types
            </h2>
            <p className="mt-2 text-muted-foreground">
              Examples of the work we schedule across the city. Named client case studies are shared
              only with written permission.
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {projectTemplates.map((project) => (
              <article
                key={project.sector}
                className="rounded-2xl border border-border bg-background p-6 shadow-sm"
              >
                <h3 className="font-semibold text-foreground">{project.sector}</h3>
                <dl className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <div>
                    <dt className="font-medium text-foreground/80">Collected</dt>
                    <dd>{project.collected}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground/80">What we did</dt>
                    <dd>{project.did}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground/80">Documents</dt>
                    <dd>{project.docs}</dd>
                  </div>
                  <div>
                    <dt className="font-medium text-foreground/80">Turnaround</dt>
                    <dd>{project.turnaround}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Hyderabad reviews — no AggregateRating schema */}
      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Hyderabad client feedback
            </h2>
            <p className="mt-2 text-muted-foreground">
              Local feedback from offices and homes we serve. Ask us for current Google review links
              when you evaluate vendors.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {hyderabadReviews.map((review) => (
              <blockquote
                key={`${review.name}-${review.date}`}
                className="rounded-2xl border border-border bg-background p-5 shadow-sm"
              >
                <p className="text-sm text-foreground/90 leading-relaxed">&ldquo;{review.quote}&rdquo;</p>
                <footer className="mt-4 text-sm">
                  <cite className="not-italic font-semibold text-foreground">{review.name}</cite>
                  <p className="text-muted-foreground">
                    {review.area} · {review.date}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* Facility and proof */}
      <section className="py-14 sm:py-16 bg-slate-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Facility and proof</h2>
          <p className="mt-3 max-w-3xl text-emerald-50/85 leading-relaxed">
            Processing happens at our authorized facility in Thumkunta, Bibinagar, Telangana. Before
            you book we can share CPCB and TSPCB authorization copies. Corporate clients and auditors
            can request facility visits, redacted sample Form 6 documents, and sample certificates of
            destruction.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-sm text-emerald-50/90">
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              CPCB and TSPCB authorization copies on request
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              Weighment process visible at pickup
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              Sample Form 6 and destruction certificates (redacted)
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              Facility visits for corporate clients and auditors
            </li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="bg-emerald-500 text-white hover:bg-emerald-400"
              onClick={() => setPickupOpen(true)}
            >
              Request authorization copies
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <a href="mailto:info@sprecycling.in?subject=Hyderabad%20facility%20visit%20request">
                Ask about a facility visit
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* ITAD & EPR */}
      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-6 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Corporate clients, ITAD and EPR
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-gradient-to-br from-white to-emerald-50/40 p-6">
              <h3 className="text-lg font-semibold text-foreground">Enterprises & IT companies</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                End-to-end IT asset disposition: inventory reconciliation, secure collection, data
                destruction, resale of working equipment where it makes sense, and certified recycling
                of the rest.
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm font-semibold">
                <Link href="/services/it-telecom" className="text-primary hover:underline">
                  IT & telecom services →
                </Link>
                <Link
                  href="/services/electronic-waste-recycle"
                  className="text-primary hover:underline"
                >
                  E-waste recycling workflow →
                </Link>
                <Link href="/services/data-destruction" className="text-primary hover:underline">
                  Data destruction process →
                </Link>
              </div>
            </div>
            <div className="rounded-2xl border border-border bg-gradient-to-br from-white to-teal-50/40 p-6">
              <h3 className="text-lg font-semibold text-foreground">
                Brands, producers & importers
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                EPR support under the E-Waste (Management) Rules, 2022 — documentation,
                channelization and reporting on the CPCB EPR portal.
              </p>
              <Link
                href="/services/EPR-Compliance-Solutions"
                className="mt-4 inline-flex text-sm font-semibold text-primary hover:underline"
              >
                EPR compliance services →
              </Link>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-background p-5 sm:p-6">
            <p className="mb-4 text-sm text-muted-foreground">
              Also covering Telangana routes beyond the metro:{" "}
              <Link href="/services/city/warangal" className="font-semibold text-primary hover:underline">
                e-waste pickup in Warangal
              </Link>{" "}
              and{" "}
              <Link href="/services/city/nizamabad" className="font-semibold text-primary hover:underline">
                e-waste pickup in Nizamabad
              </Link>
              .
            </p>
            <h3 className="text-sm font-semibold text-foreground mb-3">Related guides</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <li>
                <Link
                  href="/blog/the-ultimate-guide-to-recycling-old-electronics-in-hyderabad"
                  className="text-primary hover:underline"
                >
                  Bulk consumer checklist
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/selling-broken-electronics-in-hyderabad-is-it-possible-and-where-to-go"
                  className="text-primary hover:underline"
                >
                  How to verify a recycler
                </Link>
              </li>
              <li>
                <Link
                  href="/blog/data-security-when-recycling-electronics-protecting-your-personal-information-in-hyderabad"
                  className="text-primary hover:underline"
                >
                  Form 6 explained
                </Link>
              </li>
              <li>
                <Link href="/compare" className="text-primary hover:underline">
                  Comparison guides
                </Link>
              </li>
              <li>
                <Link href="/sell-scrap/hyderabad" className="text-primary hover:underline">
                  Indicative scrap rates in Hyderabad
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Closing CTA + official links */}
      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-8 sm:p-10 text-white shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Send your asset list — written quote within 24 hours
            </h2>
            <p className="mt-2 max-w-2xl text-emerald-50/90">
              A rough count is enough to start. Request a quote, call +91 99499 01238, or WhatsApp us.
            </p>
            <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2 max-w-2xl">
              <div>
                <dt className="text-emerald-100/80">Phone / WhatsApp</dt>
                <dd className="font-semibold">+91 99499 01238</dd>
              </div>
              <div>
                <dt className="text-emerald-100/80">Email</dt>
                <dd className="font-semibold">info@sprecycling.in</dd>
              </div>
              <div>
                <dt className="text-emerald-100/80">Office hours</dt>
                <dd className="font-semibold">Mon–Sat, 9 AM–6 PM</dd>
              </div>
              <div>
                <dt className="text-emerald-100/80">Address</dt>
                <dd className="font-semibold">Thumkunta, Bibinagar, Telangana 500078</dd>
              </div>
            </dl>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button
                size="lg"
                className="bg-white text-emerald-800 hover:bg-emerald-50"
                onClick={() => setPickupOpen(true)}
              >
                Request a quote
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <a href="tel:+919949901238">Call +91 99499 01238</a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <a
                  href="https://wa.me/919949901238?text=Hi%20SP%20Recycling%2C%20I%20need%20e-waste%20pickup%20in%20Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp us
                </a>
              </Button>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-background p-5 sm:p-6">
            <h3 className="text-sm font-semibold text-foreground mb-3">Official resources</h3>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <li>
                <a
                  href="https://cpcb.nic.in/e-waste/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  CPCB – E-Waste Management
                </a>
              </li>
              <li>
                <a
                  href="https://moef.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  MoEFCC
                </a>
              </li>
              <li>
                <a
                  href="https://tspcb.cgg.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  TSPCB
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <PickupFormModal open={pickupOpen} onOpenChange={setPickupOpen} />
    </div>
  )
}
