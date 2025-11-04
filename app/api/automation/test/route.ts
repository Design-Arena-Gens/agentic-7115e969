import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { sourceUrl } = await request.json();

    if (!sourceUrl) {
      return NextResponse.json({ error: 'Source URL required' }, { status: 400 });
    }

    // Simulate fetching products from source
    // In production, this would actually fetch from the URL
    const mockCount = Math.floor(Math.random() * 50) + 10;

    return NextResponse.json({
      success: true,
      count: mockCount,
      message: `${mockCount} products found at source`,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Test run failed' }, { status: 500 });
  }
}
