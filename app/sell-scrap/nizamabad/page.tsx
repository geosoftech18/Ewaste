import type { Metadata } from "next"
import Link from "next/link"
import { SellProductsCarousel } from "@/components/bangalore-landing-page/SellProductsCarousel"
import { ScrapTypesSection } from "@/components/scrap-types-section"
import { BreadcrumbJsonLd, canonicalMetadata } from "@/components/seo/breadcrumb-json-ld"
import { BreadcrumbNav } from "@/components/seo/breadcrumb-nav"
import {
  electronicsGadgets,
  largeAppliances,
  smallAppliances,
} from "@/data/sell-products"

export const metadata: Metadata = {
  title: "Sell Scrap in Nizamabad | Indicative Rates & Doorstep Pickup",
  description:
    "Indicative scrap rates for ACs, fridges, laptops, phones and appliances in Nizamabad, Armoor and Bodhan. Book doorstep pickup with SP Recycling.",
  ...canonicalMetadata("/sell-scrap/nizamabad"),
}

/**
 * Consumer rates destination linked from the Nizamabad city SEO page.
 * Keeps price-card intent off /services/city/nizamabad per the SEO action plan.
 */
export default function SellScrapNizamabadPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbJsonLd pathname="/sell-scrap/nizamabad" />
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 pt-16 pb-10 sm:pt-24">
        <BreadcrumbNav variant="dark" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <p className="text-sm font-semibold text-emerald-700 mb-3">
            Nizamabad · Armoor · Bodhan · Consumer rates
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Indicative scrap rates in Nizamabad
          </h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Sell old appliances, gadgets and electronics with doorstep pickup. For authorized
            college, hospital, bank and agri e-waste recycling with Form 6 manifests and data
            destruction, use the{" "}
            <Link
              href="/services/city/nizamabad"
              className="font-semibold text-primary underline underline-offset-4"
            >
              Nizamabad e-waste recycling
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <SellProductsCarousel
        title="Turn Large Appliances into Cash"
        subtitle="Sell old ACs, fridges, washing machines and more in Nizamabad at fixed scrap rates."
        products={largeAppliances}
        cityName="Nizamabad"
      />
      <SellProductsCarousel
        title="Cash for Small Home Appliances"
        subtitle="Book a pickup for mixers, geysers, fans, chimneys and other household gadgets in Nizamabad."
        products={smallAppliances}
        cityName="Nizamabad"
      />
      <SellProductsCarousel
        title="Sell Old Electronics & Gadgets"
        subtitle="Get instant quotes for laptops, mobiles, tablets, CPUs, printers and more in Nizamabad."
        products={electronicsGadgets}
        cityName="Nizamabad"
      />
      <ScrapTypesSection cityName="Nizamabad" />
    </main>
  )
}
