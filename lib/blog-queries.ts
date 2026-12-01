import dbConnect from "@/lib/mongodb"
import Blog from "@/lib/models/blog"

export type BlogCard = {
  _id: string
  title: string
  excerpt: string
  tags: string[]
  status: "published" | "draft"
  featuredImage: string | null
  slug: string
  createdAt: string
  metaTitle?: string
  metaDescription?: string
  updatedAt?: string
}

/**
 * Resolve a list-card image URL without embedding huge base64 in JSON.
 * External/path URLs pass through; data-URI images use the image API.
 */
export function toListFeaturedImage(
  id: string,
  src?: string | null
): string | null {
  if (!src) return null
  if (
    src.startsWith("http://") ||
    src.startsWith("https://") ||
    src.startsWith("/")
  ) {
    return src
  }
  if (src.startsWith("data:")) {
    return `/api/blog/${id}/image`
  }
  return null
}

/**
 * Build a list thumbnail from a tiny Mongo projection (never loads full base64).
 * - data: → image API route
 * - http(s)/path → short URL hint from aggregation
 */
export function toListFeaturedImageFromHint(
  id: string,
  imagePrefix: string | null | undefined,
  imageUrlHint: string | null | undefined
): string | null {
  if (!imagePrefix) return null
  if (imagePrefix.startsWith("data:")) {
    return `/api/blog/${id}/image`
  }
  if (
    imageUrlHint &&
    (imageUrlHint.startsWith("http://") ||
      imageUrlHint.startsWith("https://") ||
      imageUrlHint.startsWith("/"))
  ) {
    return imageUrlHint
  }
  return null
}

/** Aggregation projection: detect image type without shipping megabyte base64 blobs. */
const LIST_IMAGE_PROJECTION = {
  imagePrefix: {
    $cond: [
      {
        $or: [
          { $eq: ["$featuredImage", null] },
          { $eq: ["$featuredImage", ""] },
        ],
      },
      null,
      { $substrBytes: ["$featuredImage", 0, 12] },
    ],
  },
  // Only keep a short URL prefix when the value is an http(s) or absolute path — not data:
  imageUrlHint: {
    $cond: [
      {
        $and: [
          { $ne: ["$featuredImage", null] },
          { $ne: ["$featuredImage", ""] },
          {
            $not: [
              {
                $eq: [
                  { $substrBytes: [{ $ifNull: ["$featuredImage", ""] }, 0, 5] },
                  "data:",
                ],
              },
            ],
          },
        ],
      },
      { $substrBytes: ["$featuredImage", 0, 2048] },
      null,
    ],
  },
} as const

let indexesEnsured = false

async function ensureBlogIndexes() {
  if (indexesEnsured) return
  try {
    await Blog.createIndexes()
    indexesEnsured = true
  } catch {
    // Index creation can fail on restricted Atlas roles; queries still work.
  }
}

type ListQueryOptions = {
  status?: string
  search?: string | null
  includeMeta?: boolean
  limit?: number
}

/**
 * Lean blog cards for listings — never pulls HTML content or full base64 images.
 */
export async function getBlogListCards(
  options: ListQueryOptions = {}
): Promise<BlogCard[]> {
  await dbConnect()
  await ensureBlogIndexes()

  const match: Record<string, unknown> = {}
  if (options.status && options.status !== "all") {
    match.status = options.status
  }
  if (options.search) {
    match.$or = [
      { title: { $regex: options.search, $options: "i" } },
      { excerpt: { $regex: options.search, $options: "i" } },
      { tags: { $regex: options.search, $options: "i" } },
    ]
  }

  const project: Record<string, unknown> = {
    title: 1,
    excerpt: 1,
    tags: 1,
    status: 1,
    slug: 1,
    createdAt: 1,
    ...LIST_IMAGE_PROJECTION,
  }
  if (options.includeMeta) {
    project.metaTitle = 1
    project.metaDescription = 1
    project.updatedAt = 1
  }

  const pipeline: Record<string, unknown>[] = [
    { $match: match },
    { $project: project },
    { $sort: { createdAt: -1 } },
  ]

  if (options.limit && options.limit > 0) {
    pipeline.push({ $limit: options.limit })
  }

  const blogs = await Blog.aggregate(pipeline)

  return blogs.map((blog) => ({
    _id: String(blog._id),
    title: blog.title,
    excerpt: blog.excerpt || "",
    tags: blog.tags || [],
    status: blog.status as BlogCard["status"],
    featuredImage: toListFeaturedImageFromHint(
      String(blog._id),
      blog.imagePrefix as string | null,
      blog.imageUrlHint as string | null
    ),
    slug: blog.slug,
    createdAt:
      blog.createdAt instanceof Date
        ? blog.createdAt.toISOString()
        : String(blog.createdAt),
    ...(options.includeMeta
      ? {
          metaTitle: blog.metaTitle,
          metaDescription: blog.metaDescription,
          updatedAt:
            blog.updatedAt instanceof Date
              ? blog.updatedAt.toISOString()
              : blog.updatedAt
                ? String(blog.updatedAt)
                : undefined,
        }
      : {}),
  }))
}

/**
 * Lean published cards for the public blog index.
 */
export async function getPublishedBlogCards(): Promise<BlogCard[]> {
  return getBlogListCards({ status: "published" })
}
