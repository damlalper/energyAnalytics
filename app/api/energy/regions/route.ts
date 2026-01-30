// REST API endpoint for region summaries

import { NextRequest, NextResponse } from 'next/server';
import { generateEnergyData, generateRegionSummaries } from '@/lib/data/generator';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const startDate = searchParams.get('startDate') 
      ? new Date(searchParams.get('startDate')!) 
      : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    
    const endDate = searchParams.get('endDate') 
      ? new Date(searchParams.get('endDate')!) 
      : new Date();
    
    // Generate data and summaries
    const data = generateEnergyData(startDate, endDate, 50000);
    const summaries = generateRegionSummaries(data);
    
    return NextResponse.json(summaries);
  } catch (error) {
    console.error('Error generating region summaries:', error);
    return NextResponse.json(
      { error: 'Failed to generate region summaries' },
      { status: 500 }
    );
  }
}
