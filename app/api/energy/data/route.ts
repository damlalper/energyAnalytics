// REST API endpoint for energy data

import { NextRequest, NextResponse } from 'next/server';
import { generateEnergyData } from '@/lib/data/generator';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    
    const startDate = searchParams.get('startDate') 
      ? new Date(searchParams.get('startDate')!) 
      : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000); // Default: 30 days ago
    
    const endDate = searchParams.get('endDate') 
      ? new Date(searchParams.get('endDate')!) 
      : new Date(); // Default: now
    
    const energyTypes = searchParams.get('energyTypes')?.split(',') || [];
    const regions = searchParams.get('regions')?.split(',') || [];
    const renewableStatus = searchParams.get('renewableStatus');
    
    // Generate synthetic data
    let data = generateEnergyData(startDate, endDate, 100000);
    
    // Apply filters
    if (energyTypes.length > 0) {
      data = data.filter(d => energyTypes.includes(d.energyType));
    }
    
    if (regions.length > 0) {
      data = data.filter(d => regions.includes(d.region));
    }
    
    if (renewableStatus && renewableStatus !== 'all') {
      data = data.filter(d => d.renewableStatus === renewableStatus);
    }
    
    // Limit response size for performance
    const limit = parseInt(searchParams.get('limit') || '10000');
    const limitedData = data.slice(0, limit);
    
    return NextResponse.json(limitedData);
  } catch (error) {
    console.error('Error generating energy data:', error);
    return NextResponse.json(
      { error: 'Failed to generate energy data' },
      { status: 500 }
    );
  }
}
