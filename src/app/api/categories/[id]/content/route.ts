import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const category = await db.category.findUnique({
      where: { id },
      include: {
        content: true
      }
    })

    if (!category) {
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      )
    }

    return NextResponse.json(category)
  } catch (error) {
    console.error('Failed to fetch content:', error)
    return NextResponse.json(
      { error: 'Failed to fetch content' },
      { status: 500 }
    )
  }
}

export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    console.log('POST /api/categories/[id]/content - Category ID:', id)

    const body = await request.json()
    const { blocks } = body

    console.log('Content blocks to save:', blocks?.substring(0, 100) + '...')

    // Check if category exists
    const category = await db.category.findUnique({
      where: { id }
    })

    if (!category) {
      console.error('Category not found:', id)
      return NextResponse.json(
        { error: 'Category not found' },
        { status: 404 }
      )
    }

    console.log('Category found:', category.name)

    // Check if content exists
    const existingContent = await db.content.findUnique({
      where: { categoryId: id }
    })

    let content

    if (existingContent) {
      // Update existing content
      console.log('Updating existing content:', existingContent.id)
      content = await db.content.update({
        where: { categoryId: id },
        data: { blocks }
      })
    } else {
      // Create new content
      console.log('Creating new content for category:', id)
      content = await db.content.create({
        data: {
          categoryId: id,
          blocks
        }
      })
    }

    console.log('Content saved successfully:', content.id)
    return NextResponse.json(content)
  } catch (error) {
    console.error('Failed to save content:', error)
    return NextResponse.json(
      { error: 'Failed to save content' },
      { status: 500 }
    )
  }
}
