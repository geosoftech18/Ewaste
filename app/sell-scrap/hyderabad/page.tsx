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
  title: "Sell Scrap in Hyderabad | Indicative Rates & Doorstep Pickup",
  description:
    "Indicative scrap rates for ACs, fridges, laptops, phones and appliances in Hyderabad. Book doorstep pickup with SP Recycling.",
  ...canonicalMetadata("/sell-scrap/hyderabad"),
}

/**
 * Consumer rates destination linked from the Hyderabad city SEO page.
 * Keeps price-card intent off /services/city/hyderabad per the SEO action plan.
 */
export default function SellScrapHyderabadPage() {
  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbJsonLd pathname="/sell-scrap/hyderabad" />
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-teal-50 pt-16 pb-10 sm:pt-24">
        <BreadcrumbNav variant="dark" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
          <p className="text-sm font-semibold text-emerald-700 mb-3">Hyderabad · Consumer rates</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Indicative scrap rates in Hyderabad
          </h1>
          <p className="mt-4 text-muted-foreground leading-relaxed">
            Sell old appliances, gadgets and electronics with doorstep pickup. For authorized
            corporate e-waste recycling, Form 6 manifests and on-site data destruction, use the{" "}
            <Link
              href="/services/city/hyderabad"
              className="font-semibold text-primary underline underline-offset-4"
            >
              Hyderabad e-waste recycling
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <SellProductsCarousel
        title="Turn Large Appliances into Cash"
        subtitle="Sell old ACs, fridges, washing machines and more in Hyderabad at fixed scrap rates."
        products={largeAppliances}
        cityName="Hyderabad"
      />
      <SellProductsCarousel
        title="Cash for Small Home Appliances"
        subtitle="Book a pickup for mixers, geysers, fans, chimneys and other household gadgets in Hyderabad."
        products={smallAppliances}
        cityName="Hyderabad"
      />
      <SellProductsCarousel
        title="Sell Old Electronics & Gadgets"
        subtitle="Get instant quotes for laptops, mobiles, tablets, CPUs, printers and more in Hyderabad."
        products={electronicsGadgets}
        cityName="Hyderabad"
      />
      <ScrapTypesSection cityName="Hyderabad" />
    </main>
  )
}
