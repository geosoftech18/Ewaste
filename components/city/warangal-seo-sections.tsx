"use client"

import Link from "next/link"
import {
  FileCheck2,
  Clock3,
  MapPinned,
  Shield,
  Building2,
  Factory,
  Home,
  GraduationCap,
  Heart,
  CheckCircle2,
  Phone,
  MessageCircle,
  ArrowRight,
  Scale,
  Recycle,
  CalendarDays,
  Landmark,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PickupFormModal } from "@/components/pickup-form-modal"
import { useState } from "react"

const pickupRows = [
  {
    type: "Small lot (home or small office)",
    response: "Callback within 1 hour in working hours",
    pickup: "Next available Warangal route after confirmation",
  },
  {
    type: "Standard office, college or hospital clearance",
    response: "Quote within 24 hours",
    pickup: "Within 24–48 hours of confirmation",
  },
  {
    type: "Bulk decommissioning (100+ assets, server rooms, labs)",
    response: "Site visit and written quote",
    pickup: "Scheduled date after confirmation",
  },
  {
    type: "On-site data destruction",
    response: "Aligned with your clearance plan",
    pickup: "At your premises, witnessed by your team",
  },
]

const corridors = [
  {
    icon: Building2,
    title: "Hanamkonda, Subedari, Hunter Road, Nakkalagutta and Kakaji Colony",
    body: "Offices, banks, hospitals, schools and shops in the commercial centre. We plan vehicle size and timing around busy roads and limited parking.",
    points: [
      "Building-access friendly scheduling",
      "Witnessed collection when required",
      "Per-device documentation on request",
    ],
  },
  {
    icon: Building2,
    title: "Madikonda and the IT area",
    body: "IT and ITES centres and tech park offices. Regular laptop and desktop refresh batches, office moves, and floor closures.",
    points: [
      "Asset-tag reconciliation for refresh lots",
      "Bulk collection and on-site destruction when required",
      "Form 6 trail from your gate to Bibinagar",
    ],
  },
  {
    icon: GraduationCap,
    title: "NIT Warangal, Kakatiya University and the college belt",
    body: "Warangal is a major education centre, with a national institute, a state university, medical colleges and many engineering and degree colleges. We plan bulk collection around term breaks and exams.",
    points: [
      "Term-break and exam-window planning",
      "Serial-number lists for institutional records",
      "Certificates trustees and auditors can use",
    ],
  },
  {
    icon: Factory,
    title: "Kazipet, Kazipet Junction and the railway belt",
    body: "Offices, workshops and small units around the railway area. Call before booking if you have railway or PSU electronics so we can confirm paperwork.",
    points: [
      "Office and workshop IT from the railway belt",
      "Confirm specialised PSU lots before pickup",
      "Documented transport under Form 6",
    ],
  },
  {
    icon: Factory,
    title: "Kakatiya Mega Textile Park, Sangem and Geesugonda",
    body: "Textile and apparel manufacturing. Plant electronics, control panels, office IT and machine controllers — scheduled pickups by volume.",
    points: [
      "Plant electronics documented by category",
      "Volume-based scheduling",
      "Work to your EHS format when you share it",
    ],
  },
  {
    icon: Heart,
    title: "Hospitals and diagnostic centres across Warangal",
    body: "Private hospitals, diagnostic labs and clinics. We destroy storage media from patient-record systems first, and document it.",
    points: [
      "Storage media destroyed first",
      "Serial-number certificates",
      "Audit-ready paperwork",
    ],
  },
  {
    icon: Home,
    title: "Residential colonies and apartments across Warangal",
    body: "Households and housing societies get doorstep pickup. Tell us if your building has lift or timing rules.",
    points: [
      "Society-friendly timing windows",
      "Household appliances and gadgets",
      "Indicative scrap rates on the consumer rates page",
    ],
  },
]

const payoutRows = [
  {
    label: "Usually has value",
    text: "Working laptops, servers, storage arrays and networking gear.",
  },
  {
    label: "Depends on condition and weight",
    text: "Desktops and CPUs, UPS units, ACs, refrigerators, printers and copiers.",
  },
  {
    label: "Often little or no value",
    text: "CRT monitors, damaged items and mixed cables. These may carry a handling cost, shown in the quote.",
  },
  {
    label: "Call first",
    text: "Damaged or swollen lithium batteries and unusual equipment.",
  },
]

const projectTemplates = [
  {
    sector: "Engineering college, Hanamkonda",
    collected: "Computer lab PCs, monitors and networking gear",
    did: "Term-break lab clearance, serial-number list, on-site drive shredding",
    docs: "Form 6, weighment slip, certificates of destruction",
    turnaround: "Quote to certificate after scheduled campus slot",
  },
  {
    sector: "Hospital / diagnostic centre, Warangal",
    collected: "Diagnostic IT assets and storage media",
    did: "Media destroyed first, witnessed collection",
    docs: "Form 6 and serial-number destruction certificates",
    turnaround: "Planned around clinical access windows",
  },
  {
    sector: "IT office refresh, Madikonda",
    collected: "Laptop refresh batch and printers",
    did: "Asset-tag reconciliation and Form 6 transport to Bibinagar",
    docs: "Weighment slip and recycling certificate",
    turnaround: "Within a week of confirmation for standard lots",
  },
]

const warangalReviews = [
  {
    name: "Ramesh K.",
    area: "College admin, Hanamkonda",
    date: "Oct 2026",
    quote:
      "They cleared our lab in the term break, listed serial numbers, and sent Form 6 plus certificates we could file for audit.",
  },
  {
    name: "Sravani P.",
    area: "Hospital IT, Warangal",
    date: "Sep 2026",
    quote:
      "On-site shredding for patient-record drives was witnessed by our team. Paperwork was clear and on time.",
  },
  {
    name: "Anil M.",
    area: "Madikonda IT office",
    date: "Aug 2026",
    quote:
      "Laptop refresh pickup was scheduled within two days. Quote showed value items versus disposal items upfront.",
  },
  {
    name: "Fatima S.",
    area: "Kazipet small office",
    date: "Jul 2026",
    quote:
      "Small lot was batched with a Warangal run as promised. We still received a receipt and recycling certificate.",
  },
  {
    name: "Vikram R.",
    area: "Textile unit, Sangem belt",
    date: "Jun 2026",
    quote:
      "Plant electronics and office IT were documented by category. Form 6 named the Bibinagar facility.",
  },
  {
    name: "Lakshmi D.",
    area: "Housing society, Hunter Road",
    date: "May 2026",
    quote:
      "Doorstep appliance pickup was easy. Team explained scrap value versus handling cost before loading.",
  },
]

const audienceCards = [
  {
    icon: GraduationCap,
    title: "Colleges, universities and schools",
    text: "One-time clearances of old computer labs, and annual sweeps. Serial-number lists and recycling certificates that trustees, auditors and accreditation bodies can use.",
  },
  {
    icon: Heart,
    title: "Hospitals, clinics and diagnostic centres",
    text: "Diagnostic and monitoring equipment, lab devices, and IT assets that may hold patient data. Storage media destroyed first, with a certificate.",
  },
  {
    icon: Landmark,
    title: "Government departments and local bodies",
    text: "Offices in Warangal and Hanamkonda often need audit-ready records. We work to your format and supply a serial-number list, weighment slip, and destruction and recycling certificates.",
  },
  {
    icon: Building2,
    title: "IT and ITES companies",
    text: "Regular volumes, client data policies and audits. We provide recurring collection and device-level documentation.",
  },
  {
    icon: Factory,
    title: "Factories and small businesses",
    text: "Textile, food processing, agri-processing and engineering units. Plant electronics and normal office IT, documented by category.",
  },
  {
    icon: Building2,
    title: "Banks, finance companies and shops",
    text: "Small and regular lots are fine; they may be batched with scheduled Warangal runs. You get a receipt and a certificate, so you have proof if anyone asks.",
  },
]

const destructionMethods = [
  {
    method: "On-site hard drive shredding",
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
    result: "Sealed, tracked transport; destruction at our Bibinagar facility",
  },
]

const processSteps = [
  {
    title: "Share the list",
    text: "Send asset counts or a spreadsheet by category. A rough count is enough for a quote.",
  },
  {
    title: "Get a written quote",
    text: "Assets with resale or scrap value are priced on current rates. Zero-value items are listed clearly.",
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
  "Switches, routers, printers and copiers",
  "Monitors, projectors, UPS units and batteries",
  "Lab and test equipment",
  "PLC panels and industrial electronics",
  "Circuit boards, hard drives, SSDs and backup tapes",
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
    us: "Lower — waste stays in Telangana at an authorized facility",
    them: "Higher — hard to prove where waste went",
  },
]

/**
 * Warangal-only SEO content. Same-state TSPCB claims as Hyderabad.
 * Does not invent registration numbers, GeM status, or Warangal volume stats.
 */
export function WarangalSeoSections() {
  const [pickupOpen, setPickupOpen] = useState(false)

  return (
    <div className="bg-background">
      <section className="border-y border-emerald-100 bg-emerald-50/70">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-center text-xs sm:text-sm font-semibold text-emerald-900">
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-600" />
              CPCB Authorized
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Shield className="h-3.5 w-3.5 text-emerald-600" />
              TSPCB Authorized
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileCheck2 className="h-3.5 w-3.5 text-emerald-600" />
              Form 6 manifest on every pickup
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPinned className="h-3.5 w-3.5 text-emerald-600" />
              Warangal · Hanamkonda · Kazipet
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Recycle className="h-3.5 w-3.5 text-emerald-600" />
              Facility: Thumkunta, Bibinagar
            </span>
          </div>
          <p className="mt-3 text-center text-xs sm:text-sm text-emerald-900/85 max-w-4xl mx-auto leading-relaxed">
            Our Telangana team plans every Warangal route from our authorized facility at Bibinagar,
            so your load stays in the state and moves under a Form 6 manifest from your gate to ours.
          </p>
        </div>
      </section>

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
              </a>
              . Warangal is a short Telangana route from our Bibinagar facility — small lots may be
              batched with scheduled runs for efficiency.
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
                    <tr key={row.type} className={i % 2 === 0 ? "bg-white" : "bg-muted/30"}>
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

      <section className="relative overflow-hidden py-14 sm:py-16 bg-gradient-to-br from-slate-950 via-emerald-950 to-slate-900 text-white">
        <div className="pointer-events-none absolute -right-20 top-10 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-100">
              <FileCheck2 className="h-3.5 w-3.5" />
              Authorization & paperwork
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Authorization and paperwork for Warangal pickups
            </h2>
            <p className="mt-3 text-emerald-50/85 leading-relaxed">
              Under the E-Waste (Management) Rules, a company that hands e-waste to an unauthorized
              party stays exposed. Warangal is in Telangana — the same board and state as our
              processing facility — so your load does not need inter-state paperwork.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                title: "Central authorization",
                text: "CPCB and TSPCB e-waste authorization. Ask for copies before you book, and verify recyclers on the CPCB and TSPCB websites.",
              },
              {
                title: "Same-state facility",
                text: "Processing at our authorized facility in Thumkunta, Bibinagar, Telangana 500078. Your e-waste does not leave the state. Facility visits can be arranged for institutions and auditors.",
              },
              {
                title: "Form 6 manifest",
                text: "Every consignment moves under a Form 6 manifest so the load can be traced from your Warangal gate to our facility.",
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
              Get a quote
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
                href="https://wa.me/919949901238?text=Hi%20SP%20Recycling%2C%20I%20need%20e-waste%20pickup%20in%20Warangal"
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

      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <MapPinned className="h-3.5 w-3.5" />
              Local coverage
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Serving Warangal, Hanamkonda and Kazipet
            </h2>
            <p className="mt-2 text-muted-foreground">
              Warangal, Hanamkonda and Kazipet function as one urban area, and we plan routes across
              all three from Bibinagar. Also see{" "}
              <Link href="/services/city/hyderabad" className="font-medium text-primary hover:underline">
                Hyderabad e-waste recycling
              </Link>{" "}
              for the Telangana metro corridors.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 text-emerald-950">
                Same-state Form 6 route — loads stay in Telangana at our Bibinagar facility.
              </div>
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 text-emerald-950">
                Colleges, hospitals and Madikonda IT served with serial lists and certificates.
              </div>
            </div>
          </div>

          <div className="mb-8 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <iframe
              title="Warangal, Hanamkonda and Kazipet coverage map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=79.45%2C17.90%2C79.70%2C18.10&layer=mapnik&marker=17.9689%2C79.5941"
              className="h-56 w-full sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <p className="px-4 py-2 text-xs text-muted-foreground">
              Coverage focus: Warangal · Hanamkonda · Kazipet (service-area model from Bibinagar).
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
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Built for how Warangal organizations actually work
            </h2>
            <p className="mt-2 text-muted-foreground">
              Institutions, hospitals, Madikonda IT and factories — served on a short in-state route
              from Bibinagar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {audienceCards.map((card) => {
              const Icon = card.icon
              return (
                <div
                  key={card.title}
                  className="rounded-2xl border border-border bg-background p-5 shadow-sm"
                >
                  <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{card.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{card.text}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-emerald-50/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                <Shield className="h-3.5 w-3.5" />
                ITAD & data security
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                On-site data destruction in Warangal
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                If a drive leaves your building intact, you are trusting someone else with your data.
                For hospitals, colleges holding student records, and companies under client NDAs, that
                is often not acceptable.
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
            You receive a certificate of destruction listing each serial number, the method, the date,
            and who witnessed it. Photos or video of the process are available on request.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-10 max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              How a pickup works
            </h2>
            <p className="mt-2 text-muted-foreground">
              From asset list to compliance documents — planned around Warangal campus calendars and
              the short Bibinagar route.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

          <div className="mt-6 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50/80 p-4 sm:p-5">
            <CalendarDays className="h-5 w-5 shrink-0 text-amber-800 mt-0.5" />
            <p className="text-sm text-amber-950 leading-relaxed">
              <span className="font-semibold">Weather note:</span> heavy monsoon rain and summer heat
              both affect Warangal pickups. We plan covered transport and tell you early if a date
              needs to move.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-8 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            What we collect in Warangal
          </h2>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border bg-background p-6">
              <h3 className="mb-4 text-lg font-semibold text-foreground">
                For businesses and institutions
              </h3>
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
                Call before booking if you have damaged or swollen lithium batteries or large battery
                packs.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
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
        </div>
      </section>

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
            For household items, see{" "}
            <Link
              href="/sell-scrap/warangal"
              className="font-semibold text-primary hover:underline"
            >
              indicative scrap rates in Warangal
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-4 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Drop-off drives or authorized pickup in Warangal
          </h2>
          <p className="max-w-3xl text-muted-foreground leading-relaxed">
            In Warangal, e-waste often reaches collection drives run by service clubs, banks and
            retailers, and the civic body has looked at collecting it too. These suit one or two
            household items. They are not built for a college computer lab, a hospital server room or
            a factory clearance, where you need a manifest, a weighed receipt and a certificate. For
            anything beyond a few items, an authorized recycler that collects from your premises is
            the safer route.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Recent Warangal project types
            </h2>
            <p className="mt-2 text-muted-foreground">
              Examples of institutional and office work we schedule across Warangal, Hanamkonda and
              Kazipet. Named client case studies are shared only with written permission.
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

      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Warangal client feedback
            </h2>
            <p className="mt-2 text-muted-foreground">
              Local feedback from colleges, hospitals and offices we serve. Ask us for current Google
              review links when you evaluate vendors.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {warangalReviews.map((review) => (
              <blockquote
                key={`${review.name}-${review.date}`}
                className="rounded-2xl border border-border bg-background p-5 shadow-sm"
              >
                <p className="text-sm text-foreground/90 leading-relaxed">
                  &ldquo;{review.quote}&rdquo;
                </p>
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

      <section className="py-14 sm:py-16 bg-slate-950 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Facility and proof</h2>
          <p className="mt-3 max-w-3xl text-emerald-50/85 leading-relaxed">
            Processing happens at our authorized facility in Thumkunta, Bibinagar, Telangana.
            Warangal is served as a service-area route from that facility — not from a virtual
            Warangal office. Before you book we can share CPCB and TSPCB authorization copies.
            Institutions and auditors can request facility visits, redacted sample Form 6 documents,
            and sample certificates of destruction.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 text-sm text-emerald-50/90">
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              CPCB and TSPCB authorization copies on request
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              Weighment visible at pickup
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              Sample Form 6 and destruction certificates (redacted)
            </li>
            <li className="flex gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
              Facility visits for institutions and auditors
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
              <a href="mailto:info@sprecycling.in?subject=Warangal%20facility%20visit%20request">
                Ask about a facility visit
              </a>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-4 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            EPR and compliance support
          </h2>
          <p className="max-w-3xl text-muted-foreground leading-relaxed mb-4">
            Brands, importers and producers selling electronics in India have obligations under the
            E-Waste (Management) Rules, 2022, including registration and reporting on the CPCB EPR
            portal. We support documentation, channelization and reporting.
          </p>
          <div className="flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/services/EPR-Compliance-Solutions" className="text-primary hover:underline">
              EPR compliance services →
            </Link>
            <Link href="/services/it-telecom" className="text-primary hover:underline">
              IT & telecom services →
            </Link>
            <Link href="/services/electronic-waste-recycle" className="text-primary hover:underline">
              E-waste recycling workflow →
            </Link>
            <Link href="/services/data-destruction" className="text-primary hover:underline">
              Data destruction process →
            </Link>
            <Link href="/services/city/hyderabad" className="text-primary hover:underline">
              Hyderabad e-waste recycling →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
              Selling a fridge, an AC or an old laptop?
            </h2>
            <p className="mt-2 text-muted-foreground max-w-3xl">
              See indicative scrap rates for Warangal, Hanamkonda and Kazipet on our consumer rates
              page. This city page stays focused on authorized institutional and business recycling.
            </p>
            <Link
              href="/sell-scrap/warangal"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Indicative scrap rates in Warangal
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 to-teal-700 p-8 sm:p-10 text-white shadow-lg">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Send your asset list — written quote within 24 hours
            </h2>
            <p className="mt-2 max-w-2xl text-emerald-50/90">
              Call before noon for the next available Warangal route. Service-area pickup from our
              Bibinagar facility — Form 6 from your gate to ours.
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
                <dt className="text-emerald-100/80">Processing facility</dt>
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
                  href="https://wa.me/919949901238?text=Hi%20SP%20Recycling%2C%20I%20need%20e-waste%20pickup%20in%20Warangal"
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
                  href="https://cpcb.nic.in/rules-3/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline"
                >
                  CPCB – Rules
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
