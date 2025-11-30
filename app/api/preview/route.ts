import { NextRequest, NextResponse } from 'next/server';
import { generateRow } from '@/lib/dataGenerators';

export async function POST(request: NextRequest) {
  try {
    const { columns, count = 10 } = await request.json();

    if (!columns || !Array.isArray(columns) || columns.length === 0) {
      return NextResponse.json({ error: 'Invalid columns configuration' }, { status: 400 });
    }

    const preview: any[] = [];
    const rowCount = Math.min(count, 10);
    for (let i = 0; i < rowCount; i++) {
      preview.push(generateRow(columns, i));
    }

    return NextResponse.json(preview);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Failed to generate preview' }, { status: 500 });
  }
}


