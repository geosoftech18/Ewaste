import { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'
import { getAllServiceSlugs } from '@/lib/service-data'
import { getAllCities } from '@/lib/city-data'
import { getAllEPRServiceSlugs } from '@/lib/epr-service-data'
import { comparisonGuides } from '@/data/comparisons'
import { getAllHyderabadAreaSlugs } from '@/data/hyderabad-areas'

/** Refresh sitemap periodically so newly published blogs appear without a full redeploy. */
export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL
  const now = new Date()

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: now,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/compare`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/resources`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/landing-page`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/social-impact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/audit-request`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/terms-and-conditions`,
      lastModified: new Date('2026-11-04T00:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/privacy-policy`,
      lastModified: new Date('2026-11-04T00:00:00Z'),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${baseUrl}/services/city`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/sell-scrap/hyderabad`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sell-scrap/warangal`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/sell-scrap/nizamabad`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.75,
    },
    {
      url: `${baseUrl}/services/EPR-compliance`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/e-waste-recycling-hyderabad`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
  ]

  // Fetch published blog posts from MongoDB (isolated so DB failures never drop other URLs)
  let blogPosts: MetadataRoute.Sitemap = []
  try {
    const [{ default: dbConnect }, { default: Blog }] = await Promise.all([
      import('@/lib/mongodb'),
      import('@/lib/models/blog'),
    ])
    await dbConnect()
    const blogs = await Blog.find({ status: 'published', slug: { $exists: true, $ne: '' } })
      .select('slug updatedAt createdAt')
      .lean()
      .exec()

    blogs.sort(
      (a, b) =>
        new Date(b.updatedAt || b.createdAt || 0).getTime() -
        new Date(a.updatedAt || a.createdAt || 0).getTime()
    )

    const seen = new Set<string>()
    blogPosts = blogs.flatMap((blog) => {
      const slug = typeof blog.slug === 'string' ? blog.slug.trim() : ''
      if (!slug || seen.has(slug)) return []
      seen.add(slug)
      const lastModified = blog.updatedAt
        ? new Date(blog.updatedAt)
        : blog.createdAt
          ? new Date(blog.createdAt)
          : now
      return [
        {
          url: `${baseUrl}/blog/${slug}`,
          lastModified,
          changeFrequency: 'weekly' as const,
          priority: 0.7,
        },
      ]
    })
  } catch (error) {
    console.error('Error fetching blog posts for sitemap:', error)
  }

  const servicePages: MetadataRoute.Sitemap = getAllServiceSlugs().map((slug) => ({
    url: `${baseUrl}/services/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  // City landing pages — keep discoverable for Google
  const cityPages: MetadataRoute.Sitemap = getAllCities().map((city) => ({
    url: `${baseUrl}/services/city/${city.slug}`,
    lastModified: city.lastReviewed ? new Date(`${city.lastReviewed}T00:00:00Z`) : now,
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }))

  const hyderabadAreaPages: MetadataRoute.Sitemap = getAllHyderabadAreaSlugs().map(
    (area) => ({
      url: `${baseUrl}/services/city/hyderabad/${area}`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })
  )

  const comparisonPages: MetadataRoute.Sitemap = comparisonGuides.map((guide) => ({
    url: `${baseUrl}/compare/${guide.slug}`,
    lastModified: new Date(`${guide.lastReviewed}T00:00:00Z`),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }))

  const eprServicePages: MetadataRoute.Sitemap = getAllEPRServiceSlugs().map((slug) => ({
    url: `${baseUrl}/services/EPR-compliance/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.8,
  }))

  return [
    ...staticPages,
    ...blogPosts,
    ...servicePages,
    ...cityPages,
    ...hyderabadAreaPages,
    ...comparisonPages,
    ...eprServicePages,
  ]
}
