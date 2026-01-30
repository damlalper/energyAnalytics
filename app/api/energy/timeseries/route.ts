// REST API endpoint for time series data

import { NextRequest, NextResponse } from 'next/server';
import { generateTimeSeriesData } from '@/lib/data/generator';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const startDate = searchParams.get('startDate') 
      ? new Date(searchParams.get('startDate')!) 
      : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000); // Default: 7 days ago
    
    const endDate = searchParams.get('endDate') 
      ? new Date(searchParams.get('endDate')!) 
      : new Date();
    
    const intervalHours = parseInt(searchParams.get('intervalHours') || '1');
    const region = searchParams.get('region'); // Can be used for filtering in future
    
    // Generate time series data
    const data = generateTimeSeriesData(startDate, endDate, intervalHours);
    
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error generating time series data:', error);
    return NextResponse.json(
      { error: 'Failed to generate time series data' },
      { status: 500 }
    );
  }
}
