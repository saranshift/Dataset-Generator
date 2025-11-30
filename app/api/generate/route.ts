import { NextRequest, NextResponse } from 'next/server';
import { generateRow } from '@/lib/dataGenerators';

export async function POST(request: NextRequest) {
  try {
    const { columns, recordCount, format } = await request.json();

    if (!columns || !Array.isArray(columns) || columns.length === 0) {
      return NextResponse.json({ error: 'Invalid columns configuration' }, { status: 400 });
    }

    if (!recordCount || recordCount < 5 || recordCount > 10000000) {
      return NextResponse.json({ error: 'Record count must be between 5 and 10,000,000' }, { status: 400 });
    }

    // Generate data
    const data: any[] = [];
    const batchSize = 10000; // Process in batches to avoid memory issues
    
    for (let i = 0; i < recordCount; i += batchSize) {
      const batch: any[] = [];
      const end = Math.min(i + batchSize, recordCount);
      
      for (let j = i; j < end; j++) {
        batch.push(generateRow(columns, j));
      }
      
      data.push(...batch);
    }

    if (format === 'json') {
      return NextResponse.json(data, {
        headers: {
          'Content-Type': 'application/json',
          'Content-Disposition': `attachment; filename="dataset.json"`,
        },
      });
    } else {
      // CSV format
      const headers = columns.map(col => col.name).join(',');
      const rows = data.map(row => 
        columns.map(col => {
          const value = row[col.name];
          // Escape commas and quotes in CSV
          if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
            return `"${value.replace(/"/g, '""')}"`;
          }
          return value;
        }).join(',')
      );
      
      const csv = [headers, ...rows].join('\n');
      
      return new NextResponse(csv, {
        headers: {
          'Content-Type': 'text/csv',
          'Content-Disposition': `attachment; filename="dataset.csv"`,
        },
      });
    }
  } catch (error: any) {
    console.error('Generation error:', error);
    return NextResponse.json({ error: error.message || 'Failed to generate dataset' }, { status: 500 });
  }
}



