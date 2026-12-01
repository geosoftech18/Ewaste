import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/lib/mongodb'
import { getMongoConnectionHint } from '@/lib/mongodb-errors'
import Blog from '@/lib/models/blog'
import { getBlogListCards } from '@/lib/blog-queries'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status') || 'published'
    const search = searchParams.get('search')
    // includeImages=1 kept for backward compat but always returns lite image URLs
    // (never embeds base64) so admin/public lists stay fast.
    const includeMeta =
      searchParams.get('includeImages') === '1' ||
      searchParams.get('includeMeta') === '1'
    const limitParam = Number(searchParams.get('limit') || '0')
    const limit =
      Number.isFinite(limitParam) && limitParam > 0
        ? Math.min(Math.floor(limitParam), 50)
        : 0

    const data = await getBlogListCards({
      status,
      search,
      includeMeta,
      limit: limit > 0 ? limit : undefined,
    })

    const response = NextResponse.json({
      success: true,
      data,
    })

    // Short CDN/browser cache for the public published list only
    if (status === 'published' && !search && !includeMeta) {
      response.headers.set(
        'Cache-Control',
        'public, s-maxage=120, stale-while-revalidate=600'
      )
    } else {
      response.headers.set('Cache-Control', 'no-store')
    }

    return response
  } catch (error: unknown) {
    console.error('Error fetching blogs:', error)
    const hint = getMongoConnectionHint(error)
    return NextResponse.json(
      {
        success: false,
        error: hint ?? (error instanceof Error ? error.message : 'Failed to fetch blogs'),
      },
      { status: hint ? 503 : 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect()

    const body = await request.json()
    const { title, content, excerpt, metaTitle, metaDescription, tags, featuredImage, status } =
      body

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: 'Title and content are required' },
        { status: 400 }
      )
    }

    const blog = new Blog({
      title,
      content,
      excerpt,
      metaTitle:
        typeof metaTitle === 'string' && metaTitle.trim() ? metaTitle.trim() : undefined,
      metaDescription:
        typeof metaDescription === 'string' && metaDescription.trim()
          ? metaDescription.trim()
          : undefined,
      tags: tags || [],
      featuredImage,
      status: status || 'draft',
    })

    await blog.save()

    return NextResponse.json({
      success: true,
      data: blog,
      message: 'Blog created successfully',
    })
  } catch (error: any) {
    console.error('Error creating blog:', error)
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to create blog' },
      { status: 500 }
    )
  }
}
