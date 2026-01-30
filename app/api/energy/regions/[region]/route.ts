// REST API endpoint for single region summary

import { NextRequest, NextResponse } from 'next/server';
import { generateEnergyData, generateRegionSummaries } from '@/lib/data/generator';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ region: string }> }
) {
  try {
    const { region } = await params;
    const searchParams = request.nextUrl.searchParams;
    
    const startDate = searchParams.get('startDate') 
      ? new Date(searchParams.get('startDate')!) 
      : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    const endDate = searchParams.get('endDate') 
      ? new Date(searchParams.get('endDate')!) 
      : new Date();
    
    // Generate data filtered by region
    const data = generateEnergyData(startDate, endDate, 50000)
      .filter(d => d.region === region);
    
    const summaries = generateRegionSummaries(data);
    const summary = summaries.find(s => s.region === region);
    
    if (!summary) {
      return NextResponse.json(
        { error: 'Region not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(summary);
  } catch (error) {
    console.error('Error generating region summary:', error);
    return NextResponse.json(
      { error: 'Failed to generate region summary' },
      { status: 500 }
    );
  }
}
