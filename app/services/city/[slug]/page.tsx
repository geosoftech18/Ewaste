import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { WhyChooseUs } from "@/components/why-choose-us"
import { HyderabadWhyChooseUs } from "@/components/city/hyderabad-why-choose-us"
import { CTA } from "@/components/city/cta"
import { Hero } from "@/components/city/hero"
import { Services } from "@/components/city/services"
import { WorkingProcess } from "@/components/city/working-process"
import { EnvironmentalImpact } from "@/components/city/environmental-impact"
import { ImpactCalculator } from "@/components/city/impact-calculator"
import { Certifications } from "@/components/city/certifications"
import FAQ from "@/components/service/FAQ"
import { RequestPickup } from "@/components/city/request-pickup"
import { ServiceCities } from "@/components/city/service-cities"
import { TestimonialsSection } from "@/components/testimonials-section"
import { ScrapTypesSection } from "@/components/scrap-types-section"
import {
  getCityData,
  getAllCitySlugs,
  getCityBridgeParagraphHtml,
  getCityFaqs,
  getCityServicesBlurbHtml,
  getLinkedCityServices,
  type CityData,
} from '@/lib/city-data';
import { SITE_URL, absoluteUrl } from '@/lib/seo';
import { getCitySeoKeywords, getDefaultCityMetaDescription, getDefaultCityMetaTitle } from '@/lib/seo-keywords';
import { BreadcrumbJsonLd, canonicalMetadata } from '@/components/seo/breadcrumb-json-ld';
import { SellProductsCarousel } from "@/components/bangalore-landing-page/SellProductsCarousel"
import {
  electronicsGadgets,
  largeAppliances,
  smallAppliances,
} from "@/data/sell-products";
import { ContentFreshness } from "@/components/seo/content-freshness";
import { ComparisonGuidesTeaser } from "@/components/seo/comparison-guides-teaser";
import { AuthorityResources } from "@/components/seo/authority-resources";
import { HyderabadSeoSections } from "@/components/city/hyderabad-seo-sections";
import { HyderabadLocationsServed } from "@/components/city/hyderabad-locations-served";
import { BangaloreSeoSections } from "@/components/city/bangalore-seo-sections";
import { MumbaiSeoSections } from "@/components/city/mumbai-seo-sections";
import { PuneSeoSections } from "@/components/city/pune-seo-sections";
import { ChennaiSeoSections } from "@/components/city/chennai-seo-sections";
import { DelhiSeoSections } from "@/components/city/delhi-seo-sections";
import { KolkataSeoSections } from "@/components/city/kolkata-seo-sections";
import { CoimbatoreSeoSections } from "@/components/city/coimbatore-seo-sections";
import { VisakhapatnamSeoSections } from "@/components/city/visakhapatnam-seo-sections";
import { WarangalSeoSections } from "@/components/city/warangal-seo-sections";
import { NizamabadSeoSections } from "@/components/city/nizamabad-seo-sections";
export async function generateStaticParams() {
  return getAllCitySlugs().map((slug) => ({
    slug: slug,
  }));
}

/** Unknown city slugs must 404 (avoid soft/empty URLs that hurt indexing). */
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const city = getCityData(params.slug);

  if (!city) {
    return {
      title: 'City Not Found | SP Recycling',
      robots: { index: false, follow: false },
    };
  }

  const seoTitle =
    city.metaTitle ?? getDefaultCityMetaTitle(city.name);

  const metaDescription =
    city.metaDescription ?? getDefaultCityMetaDescription(city.name);

  const pageUrl = absoluteUrl(`/services/city/${city.slug}`);
  const imageUrl = absoluteUrl(city.heroImage);
  // SEO plans: omit meta keywords for rebuilt city pages (Google ignores them).
  const keywords =
    city.slug === 'hyderabad' ||
    city.slug === 'warangal' ||
    city.slug === 'nizamabad'
      ? undefined
      : city.keywords ?? getCitySeoKeywords(city.name);

  return {
    title: seoTitle,
    description: metaDescription,
    ...(keywords ? { keywords } : {}),
    ...canonicalMetadata(`/services/city/${city.slug}`),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: seoTitle,
      description: metaDescription,
      url: pageUrl,
      siteName: 'SP Recycling',
      images: [
        {
          url: imageUrl,
          alt: `E-waste recycling services in ${city.name}`,
        },
      ],
      locale: 'en_IN',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: seoTitle,
      description: metaDescription,
      images: [imageUrl],
    },
  };
}

function CityJsonLd({ city, faqs }: { city: CityData; faqs: CityData['faqs'] }) {
  const pageUrl = absoluteUrl(`/services/city/${city.slug}`);
  const imageUrl = absoluteUrl(city.heroImage);
  const description =
    city.metaDescription ??
    `Professional e-waste recycling in ${city.name}. Same-day pickup, certified data destruction, cash for electronics.`;

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: city.metaTitle ?? city.title,
        description,
        inLanguage: 'en-IN',
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: imageUrl,
        },
        isPartOf: {
          '@type': 'WebSite',
          name: 'SP Recycling',
          url: SITE_URL,
        },
        about: {
          '@id': `${pageUrl}#service`,
        },
      },
      {
        '@type': 'Service',
        '@id': `${pageUrl}#service`,
        name: `E-Waste Recycling in ${city.name}`,
        description,
        url: pageUrl,
        image: imageUrl,
        serviceType: 'E-Waste Recycling',
        areaServed:
          city.slug === 'warangal'
            ? [
                { '@type': 'City', name: 'Warangal' },
                { '@type': 'City', name: 'Hanamkonda' },
                { '@type': 'City', name: 'Kazipet' },
              ]
            : city.slug === 'nizamabad'
              ? [
                  { '@type': 'City', name: 'Nizamabad' },
                  { '@type': 'City', name: 'Armoor' },
                  { '@type': 'City', name: 'Bodhan' },
                ]
              : {
                  '@type': 'City',
                  name: city.name,
                },
        provider: {
          '@type': 'Organization',
          name: 'SP Recycling',
          url: SITE_URL,
          telephone: '+919949901238',
          email: 'siliconplanetrecycling@gmail.com',
          ...(city.slug === 'hyderabad' ||
          city.slug === 'warangal' ||
          city.slug === 'nizamabad'
            ? {
                address: {
                  '@type': 'PostalAddress',
                  streetAddress: 'Thumkunta',
                  addressLocality: 'Bibinagar',
                  addressRegion: 'Telangana',
                  postalCode: '500078',
                  addressCountry: 'IN',
                },
              }
            : {}),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      // BreadcrumbList is emitted via <BreadcrumbJsonLd /> below.
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export default function CityPage({ params }: { params: { slug: string } }) {
  const city = getCityData(params.slug);

  if (!city) {
    notFound();
  }

  const isHyderabad = city.slug === "hyderabad";
  const isWarangal = city.slug === "warangal";
  const isNizamabad = city.slug === "nizamabad";
  // Rebuilt SEO city pages: hide shared template bottom that clashes with local content.
  const isSeoRebuiltCity = isHyderabad || isWarangal || isNizamabad;
  const bridgeParagraphHtml = getCityBridgeParagraphHtml(city);
  const cityFaqs = getCityFaqs(city);
  const servicesBlurbHtml = getCityServicesBlurbHtml(city);
  const linkedServices = getLinkedCityServices(city);

  return (
    <main className="min-h-screen bg-background">
      <BreadcrumbJsonLd pathname={`/services/city/${city.slug}`} />
      <CityJsonLd city={city} faqs={cityFaqs} />
      <Hero
        cityName={city.name}
        heroTitle={city.heroTitle ?? city.title}
        cityDescription={city.description}
        cityDescriptionHtml={city.descriptionHtml}
        heroSubdescription={city.heroSubdescription}
        heroImage={city.heroImage}
        stats={city.stats}
        trustBadge={isSeoRebuiltCity ? "CPCB & TSPCB Authorized" : undefined}
        showStats={!isSeoRebuiltCity}
        primaryCtaLabel={isSeoRebuiltCity ? "Get a quote" : undefined}
        secondaryCtaHref={isSeoRebuiltCity ? "tel:+919949901238" : undefined}
        secondaryCtaLabel={isSeoRebuiltCity ? "Call +91 99499 01238" : undefined}
      />

      {/* Consumer scrap-rate cards moved off rebuilt SEO city pages */}
      {!isSeoRebuiltCity ? (
        <>
          <SellProductsCarousel
            title="Turn Large Appliances into Cash"
            subtitle={`Sell old ACs, fridges, washing machines and more in ${city.name} at fixed scrap rates.`}
            products={largeAppliances}
            cityName={city.name}
          />
          <SellProductsCarousel
            title="Cash for Small Home Appliances"
            subtitle={`Book a pickup for mixers, geysers, fans, chimneys and other household gadgets in ${city.name}.`}
            products={smallAppliances}
            cityName={city.name}
          />
          <SellProductsCarousel
            title="Sell Old Electronics & Gadgets"
            subtitle={`Get instant quotes for laptops, mobiles, tablets, CPUs, printers and more in ${city.name}.`}
            products={electronicsGadgets}
            cityName={city.name}
          />
          <ScrapTypesSection cityName={city.name} />
        </>
      ) : null}

      {isHyderabad ? <HyderabadLocationsServed /> : null}
      {isHyderabad ? <HyderabadSeoSections /> : null}
      {city.slug === "bangalore" ? <BangaloreSeoSections /> : null}
      {city.slug === "mumbai" ? <MumbaiSeoSections /> : null}
      {city.slug === "pune" ? <PuneSeoSections /> : null}
      {city.slug === "chennai" ? <ChennaiSeoSections /> : null}
      {city.slug === "delhi" ? <DelhiSeoSections /> : null}
      {city.slug === "kolkata" ? <KolkataSeoSections /> : null}
      {city.slug === "coimbatore" ? <CoimbatoreSeoSections /> : null}
      {city.slug === "visakhapatnam" ? <VisakhapatnamSeoSections /> : null}
      {isWarangal ? <WarangalSeoSections /> : null}
      {isNizamabad ? <NizamabadSeoSections /> : null}
      <section className="px-4 sm:px-6 lg:px-8 pb-4 mt-2">
        <p
          className="mx-auto max-w-3xl text-center text-sm sm:text-base text-muted-foreground leading-relaxed [&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-primary/85"
          dangerouslySetInnerHTML={{ __html: bridgeParagraphHtml }}
        />
      </section>
      <ComparisonGuidesTeaser />
      {!isSeoRebuiltCity ? (
        <Services
          cityName={city.name}
          services={linkedServices}
          servicesBlurb={city.servicesBlurb}
          servicesBlurbHtml={servicesBlurbHtml}
        />
      ) : null}
      {!isSeoRebuiltCity ? <EnvironmentalImpact /> : null}
      {isHyderabad ? (
        <HyderabadWhyChooseUs />
      ) : !isWarangal && !isNizamabad ? (
        <WhyChooseUs />
      ) : null}
      {!isSeoRebuiltCity ? <WorkingProcess /> : null}
      {!isSeoRebuiltCity ? <TestimonialsSection /> : null}
      {!isSeoRebuiltCity ? <ImpactCalculator cityName={city.name} /> : null}
      {!isSeoRebuiltCity ? <Certifications /> : null}
      <FAQ faqs={cityFaqs} />
      {/* Rebuilt SEO sections already include official resources — avoid duplicate block */}
      {!isWarangal && !isNizamabad ? <AuthorityResources compact /> : null}
      {city.lastReviewed ? (
        <div className="px-4 sm:px-6 lg:px-8 pb-6">
          <ContentFreshness lastReviewed={city.lastReviewed} className="mx-auto max-w-3xl" />
        </div>
      ) : null}
      <RequestPickup cityName={city.name} />
      {!isSeoRebuiltCity ? <ServiceCities /> : null}
      <CTA />
    </main>
  )
}
