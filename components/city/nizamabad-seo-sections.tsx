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
  Store,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { PickupFormModal } from "@/components/pickup-form-modal"
import { useState } from "react"

const pickupRows = [
  {
    type: "Small lot (home or small office)",
    response: "Callback within 1 hour in working hours",
    pickup: "Next available Nizamabad route after confirmation",
  },
  {
    type: "Standard office, college or hospital clearance",
    response: "Quote within 24 hours",
    pickup: "Usually within 48–72 hours of confirmation",
  },
  {
    type: "Bulk decommissioning (100+ assets, labs, server rooms)",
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
    title: "Nizamabad city: Vinayak Nagar, Khaleelwadi, Arsapally, Yedapally and Navipet",
    body: "Offices, banks, clinics, schools, shops and apartments. We plan vehicle size and timing around busy market roads and limited parking.",
    points: [
      "Building-access friendly scheduling",
      "Witnessed collection when required",
      "Per-device documentation on request",
    ],
  },
  {
    icon: GraduationCap,
    title: "Dichpally, Telangana University and the college belt",
    body: "Telangana University and the private degree, engineering and pharmacy colleges around Nizamabad. We plan bulk collection around term breaks and exams.",
    points: [
      "Term-break and exam-window planning",
      "Serial-number lists for institutional records",
      "Certificates trustees and auditors can use",
    ],
  },
  {
    icon: Heart,
    title: "Hospitals, medical college and diagnostic centres",
    body: "Government and private hospitals, nursing homes and labs. We destroy storage media from patient-record systems first, and document it.",
    points: [
      "Storage media destroyed first",
      "Serial-number certificates",
      "Audit-ready paperwork",
    ],
  },
  {
    icon: Factory,
    title: "Armoor, Bodhan, Bheemgal and Balkonda",
    body: "Rice mills, turmeric and agri-processing units, sugar-related industry and small businesses. Plant electronics such as sorters, weighing systems and control panels, plus normal office IT — scheduled by volume.",
    points: [
      "Plant electronics documented by category",
      "Metal scrap weighed and priced separately",
      "Work to your EHS format when you share it",
    ],
  },
  {
    icon: MapPinned,
    title: "Kamareddy, Banswada and Nirmal",
    body: "Nearby district towns, usually combined with a Nizamabad run. Call to confirm coverage and minimum quantity for your pin code.",
    points: [
      "Volume-based scheduling with Nizamabad routes",
      "Form 6 trail from your gate to Bibinagar",
      "Confirm minimum lot when you book",
    ],
  },
  {
    icon: Store,
    title: "Mobile and electronics shops",
    body: "Retailers and repair shops in Nizamabad and Armoor that accumulate dead phones, laptops, chargers and batteries. Scheduled collection with a receipt for your records.",
    points: [
      "Scheduled shop collection",
      "Receipt and certificate for proof of handling",
      "Small lots may join the next district run",
    ],
  },
  {
    icon: Home,
    title: "Residential colonies and apartments",
    body: "Households and housing societies get doorstep pickup. Tell us if your building has lift or timing rules.",
    points: [
      "Society-friendly timing windows",
      "Household appliances and gadgets",
      "Indicative scrap rates on the consumer rates page",
    ],
  },
]

const runSchedule = [
  {
    run: "Nizamabad city and college belt",
    day: "Ask for the next confirmed weekday when you book",
    cutoff: "Call before noon on the previous working day",
    next: "Confirmed on enquiry",
  },
  {
    run: "Armoor, Bodhan and Bheemgal",
    day: "Usually combined with the Nizamabad corridor",
    cutoff: "Confirm cut-off when you enquire",
    next: "Confirmed on enquiry",
  },
  {
    run: "Kamareddy, Banswada and Nirmal",
    day: "Volume-based, usually with a Nizamabad run",
    cutoff: "Confirm pin code and minimum lot when you book",
    next: "Confirmed on enquiry",
  },
]

const payoutRows = [
  {
    label: "Usually has value",
    text: "Working laptops, servers, storage arrays and networking gear.",
  },
  {
    label: "Depends on condition and weight",
    text: "Desktops and CPUs, UPS units, ACs, refrigerators, printers and copiers, and metal scrap from plant equipment.",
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
    sector: "Degree college, Dichpally",
    collected: "Computer lab PCs, monitors and networking gear",
    did: "Term-break lab clearance, serial-number list, on-site drive shredding",
    docs: "Form 6, weighment slip, certificates of destruction",
    turnaround: "Quote to certificate after scheduled campus slot",
  },
  {
    sector: "Cooperative bank branches, Nizamabad",
    collected: "Branch computers, printers and storage media",
    did: "Branch-by-branch run with media destroyed before disposal",
    docs: "Form 6 and serial-number destruction certificates",
    turnaround: "Combined into one corridor run after confirmation",
  },
  {
    sector: "Rice mill / agri unit, Armoor",
    collected: "Plant electronics and office IT",
    did: "Documented by category; metal scrap weighed separately",
    docs: "Weighment slip and recycling certificate",
    turnaround: "Aligned to next Armoor–Bodhan corridor run",
  },
]

const nizamabadReviews = [
  {
    name: "Suresh N.",
    area: "College admin, Dichpally",
    date: "Oct 2026",
    quote:
      "Lab clearance in the term break was smooth. Serial lists and Form 6 arrived with the certificates we needed for records.",
  },
  {
    name: "Ayesha B.",
    area: "Cooperative bank, Nizamabad",
    date: "Sep 2026",
    quote:
      "They combined three branches into one run and destroyed storage media before anything left. Clear paperwork.",
  },
  {
    name: "Praveen G.",
    area: "Rice mill, Armoor",
    date: "Aug 2026",
    quote:
      "Plant electronics were documented by category and metal scrap priced separately. Quote had no surprises.",
  },
  {
    name: "Kavitha R.",
    area: "Clinic, Bodhan",
    date: "Jul 2026",
    quote:
      "Small lot joined the next corridor run as promised. We still received a receipt and recycling certificate.",
  },
  {
    name: "Imran S.",
    area: "Electronics shop, Nizamabad",
    date: "Jun 2026",
    quote:
      "Dead phones and chargers collected on schedule. Helpful for shop records.",
  },
  {
    name: "Deepa M.",
    area: "Housing society, Khaleelwadi",
    date: "May 2026",
    quote:
      "Doorstep appliance pickup was easy. Team explained value items versus handling cost before loading.",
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
    text: "Offices at the collectorate and in the district often need audit-ready records. We work to your format and supply a serial-number list, weighment slip, and destruction and recycling certificates.",
  },
  {
    icon: Building2,
    title: "Banks and cooperative banks",
    text: "Branch computers, servers and printers, with storage media destroyed before disposal. Branch-by-branch collection can be combined into one run.",
  },
  {
    icon: Factory,
    title: "Rice mills, turmeric and agri-processing units",
    text: "Plant electronics and normal office IT, documented by category. Metal scrap that goes with the load is weighed and priced separately.",
  },
  {
    icon: Store,
    title: "Small businesses and shops",
    text: "Small and regular lots are fine; they may be batched with scheduled Nizamabad runs. You get a receipt and a certificate, so you have proof if anyone asks.",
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
    text: "Pick a date or join the next Nizamabad run. We confirm vehicle, team and gate-pass details.",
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
 * Nizamabad-only SEO content. Same-state TSPCB claims as Hyderabad/Warangal.
 * Does not invent registration numbers, GeM status, or Nizamabad volume stats.
 */
export function NizamabadSeoSections() {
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
              Nizamabad · Armoor · Bodhan
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Recycle className="h-3.5 w-3.5 text-emerald-600" />
              Facility: Thumkunta, Bibinagar
            </span>
          </div>
          <p className="mt-3 text-center text-xs sm:text-sm text-emerald-900/85 max-w-4xl mx-auto leading-relaxed">
            Our Telangana team plans every Nizamabad run from our authorized facility at Bibinagar,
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
              . Nizamabad is served on scheduled Telangana district runs from Bibinagar — small lots
              may join the next available route with Armoor, Bodhan or Kamareddy.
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

      <section className="py-10 sm:py-12 bg-emerald-50/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-6 max-w-3xl">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              <CalendarDays className="h-3.5 w-3.5" />
              Corridor runs
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Nizamabad run schedule
            </h2>
            <p className="mt-2 text-muted-foreground">
              A fixed corridor plan is clearer than a vague “scheduled district run”. Ask us for the
              next confirmed date when you enquire — large clearances (100+ assets, labs, server
              rooms) get a site visit first, then a fixed date.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead className="bg-slate-50 text-foreground">
                  <tr>
                    <th className="px-4 py-3 font-semibold sm:px-5">Run</th>
                    <th className="px-4 py-3 font-semibold sm:px-5">Typical day</th>
                    <th className="px-4 py-3 font-semibold sm:px-5">Booking cut-off</th>
                    <th className="px-4 py-3 font-semibold sm:px-5">Next run</th>
                  </tr>
                </thead>
                <tbody>
                  {runSchedule.map((row, i) => (
                    <tr key={row.run} className={i % 2 === 0 ? "bg-white" : "bg-muted/30"}>
                      <td className="px-4 py-3.5 font-medium sm:px-5">{row.run}</td>
                      <td className="px-4 py-3.5 text-muted-foreground sm:px-5">{row.day}</td>
                      <td className="px-4 py-3.5 text-muted-foreground sm:px-5">{row.cutoff}</td>
                      <td className="px-4 py-3.5 text-muted-foreground sm:px-5">{row.next}</td>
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
              Authorization and paperwork for Nizamabad pickups
            </h2>
            <p className="mt-3 text-emerald-50/85 leading-relaxed">
              Under the E-Waste (Management) Rules, a company that hands e-waste to an unauthorized
              party stays exposed. Nizamabad is in Telangana — the same board and state as our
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
                text: "Every consignment moves under a Form 6 manifest so the load can be traced from your Nizamabad gate to our facility.",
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
                href="https://wa.me/919949901238?text=Hi%20SP%20Recycling%2C%20I%20need%20e-waste%20pickup%20in%20Nizamabad"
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
              Serving Nizamabad and nearby towns
            </h2>
            <p className="mt-2 text-muted-foreground">
              City, college belt, agri towns and nearby districts — planned as scheduled Telangana
              runs from Bibinagar. Also see{" "}
              <Link href="/services/city/hyderabad" className="font-medium text-primary hover:underline">
                Hyderabad e-waste recycling
              </Link>{" "}
              and{" "}
              <Link href="/services/city/warangal" className="font-medium text-primary hover:underline">
                e-waste pickup in Warangal
              </Link>{" "}
              for other in-state coverage.
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 text-sm">
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 text-emerald-950">
                Same-state Form 6 route — loads stay in Telangana at our Bibinagar facility.
              </div>
              <div className="rounded-xl border border-emerald-100 bg-emerald-50/60 px-4 py-3 text-emerald-950">
                Colleges, banks, hospitals and agri units served with serial lists and certificates.
              </div>
            </div>
          </div>

          <div className="mb-8 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
            <iframe
              title="Nizamabad, Armoor and Bodhan coverage map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=77.95%2C18.45%2C78.30%2C18.80&layer=mapnik&marker=18.6725%2C78.0941"
              className="h-56 w-full sm:h-72"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <p className="px-4 py-2 text-xs text-muted-foreground">
              Coverage focus: Nizamabad · Armoor · Bodhan (service-area model from Bibinagar).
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
              Built for how Nizamabad organizations actually work
            </h2>
            <p className="mt-2 text-muted-foreground">
              Colleges, hospitals, banks, mills and shops — served on scheduled in-state runs from
              Bibinagar.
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
                On-site data destruction in Nizamabad
              </h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                If a drive leaves your building intact, you are trusting someone else with your data.
                For hospitals, colleges holding student records, and banks, that is often not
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
              From asset list to compliance documents — planned around campus calendars and the next
              Nizamabad district run.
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
              both affect pickups. We plan covered transport and tell you early if a date needs to
              move.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-8 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            What we collect in Nizamabad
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
              href="/sell-scrap/nizamabad"
              className="font-semibold text-primary hover:underline"
            >
              indicative scrap rates in Nizamabad
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <h2 className="mb-4 text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
            Drop-off points or authorized pickup in Nizamabad
          </h2>
          <p className="max-w-3xl text-muted-foreground leading-relaxed">
            A brand take-back point or a local scrap dealer can take one or two household items.
            Neither is built for a college computer lab, a hospital server room, a bank branch
            network or a mill&apos;s control panels, where you need a manifest, a weighed receipt and
            a certificate. A dealer may pay on the spot, but cannot show you where the waste went.
            For anything beyond a few items, an authorized recycler that collects from your premises
            is the safer route.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
              Recent Nizamabad project types
            </h2>
            <p className="mt-2 text-muted-foreground">
              Examples of institutional, bank and agri work we schedule across Nizamabad, Armoor and
              Bodhan. Named client case studies are shared only with written permission.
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
              Nizamabad client feedback
            </h2>
            <p className="mt-2 text-muted-foreground">
              Local feedback from colleges, banks, mills and homes we serve. Ask us for current
              Google review links when you evaluate vendors.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {nizamabadReviews.map((review) => (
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
            Nizamabad is served as a service-area corridor from that facility — not from a virtual
            Nizamabad office. Before you book we can share CPCB and TSPCB authorization copies.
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
              <a href="mailto:info@sprecycling.in?subject=Nizamabad%20facility%20visit%20request">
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
              See indicative scrap rates for Nizamabad, Armoor and Bodhan on our consumer rates page.
              This city page stays focused on authorized institutional and business recycling.
            </p>
            <Link
              href="/sell-scrap/nizamabad"
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
            >
              Indicative scrap rates in Nizamabad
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
              We will tell you the next available Nizamabad run. Service-area pickup from our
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
                  href="https://wa.me/919949901238?text=Hi%20SP%20Recycling%2C%20I%20need%20e-waste%20pickup%20in%20Nizamabad"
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
