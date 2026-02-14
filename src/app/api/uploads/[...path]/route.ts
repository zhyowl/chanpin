import { NextRequest, NextResponse } from 'next/server'
import { readFile } from 'fs/promises'
import path from 'path'
import { existsSync } from 'fs'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path: filePaths } = await params
    const filename = filePaths.join('/')

    // Security check: prevent directory traversal
    if (filename.includes('..') || filename.includes('\\')) {
      return NextResponse.json(
        { error: 'Invalid filename' },
        { status: 400 }
      )
    }

    // Determine upload directory path
    // In production with standalone mode, use the project root uploads folder
    const uploadDir = path.join(process.cwd(), 'uploads')

    // Fallback to public/uploads if root uploads doesn't exist
    const publicUploadDir = path.join(process.cwd(), 'public', 'uploads')

    const filepath = existsSync(uploadDir)
      ? path.join(uploadDir, filename)
      : path.join(publicUploadDir, filename)

    // Check if file exists
    if (!existsSync(filepath)) {
      return NextResponse.json(
        { error: 'File not found' },
        { status: 404 }
      )
    }

    // Read file
    const file = await readFile(filepath)

    // Determine content type
    const ext = path.extname(filename).toLowerCase()
    const contentTypes: Record<string, string> = {
      '.jpg': 'image/jpeg',
      '.jpeg': 'image/jpeg',
      '.png': 'image/png',
      '.gif': 'image/gif',
      '.webp': 'image/webp',
      '.bmp': 'image/bmp',
      '.svg': 'image/svg+xml'
    }

    const contentType = contentTypes[ext] || 'application/octet-stream'

    // Return file with proper headers
    return new NextResponse(file, {
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    })
  } catch (error) {
    console.error('Failed to serve file:', error)
    return NextResponse.json(
      { error: 'Failed to serve file' },
      { status: 500 }
    )
  }
}
