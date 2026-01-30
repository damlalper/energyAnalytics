// GraphQL API endpoint

import { NextRequest, NextResponse } from 'next/server';
import { generateEnergyData, generateRegionSummaries, generateTimeSeriesData } from '@/lib/data/generator';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { query, variables } = body;
    
    // Simple GraphQL resolver (for demo purposes)
    if (query.includes('GetAggregatedEnergyData')) {
      const startDate = variables?.startDate 
        ? new Date(variables.startDate) 
        : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      
      const endDate = variables?.endDate 
        ? new Date(variables.endDate) 
        : new Date();
      
      let data = generateEnergyData(startDate, endDate, 100000);
      
      if (variables?.energyTypes?.length > 0) {
        data = data.filter(d => variables.energyTypes.includes(d.energyType));
      }
      
      if (variables?.regions?.length > 0) {
        data = data.filter(d => variables.regions.includes(d.region));
      }
      
      if (variables?.renewableStatus) {
        data = data.filter(d => d.renewableStatus === variables.renewableStatus);
      }
      
      const totalProduction = data.reduce((sum, d) => sum + d.production, 0);
      const totalConsumption = data.reduce((sum, d) => sum + d.consumption, 0);
      const renewableProduction = data
        .filter(d => d.renewableStatus === 'renewable')
        .reduce((sum, d) => sum + d.production, 0);
      const nonRenewableProduction = totalProduction - renewableProduction;
      const peakHours = data.filter(d => d.peakHour).length;
      
      const energyBreakdown: Record<string, { production: number; consumption: number; percentage: number }> = {};
      const types = ['solar', 'wind', 'hydro', 'nuclear', 'coal', 'natural_gas', 'oil'];
      
      types.forEach(type => {
        const typeData = data.filter(d => d.energyType === type);
        const production = typeData.reduce((sum, d) => sum + d.production, 0);
        const consumption = typeData.reduce((sum, d) => sum + d.consumption, 0);
        energyBreakdown[type] = {
          production: Math.round(production * 100) / 100,
          consumption: Math.round(consumption * 100) / 100,
          percentage: totalProduction > 0 ? Math.round((production / totalProduction) * 10000) / 100 : 0,
        };
      });
      
      return NextResponse.json({
        data: {
          aggregatedEnergyData: {
            totalProduction: Math.round(totalProduction * 100) / 100,
            totalConsumption: Math.round(totalConsumption * 100) / 100,
            renewableProduction: Math.round(renewableProduction * 100) / 100,
            nonRenewableProduction: Math.round(nonRenewableProduction * 100) / 100,
            renewablePercentage: totalProduction > 0 
              ? Math.round((renewableProduction / totalProduction) * 10000) / 100 
              : 0,
            peakHours,
            energyBreakdown: Object.entries(energyBreakdown).map(([energyType, data]) => ({
              energyType,
              ...data,
            })),
          },
        },
      });
    }
    
    if (query.includes('GetRegionEnergySummary')) {
      const region = variables?.region;
      const startDate = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
      const endDate = new Date();
      
      const data = generateEnergyData(startDate, endDate, 50000)
        .filter(d => d.region === region);
      
      const summaries = generateRegionSummaries(data);
      const summary = summaries.find(s => s.region === region);
      
      if (!summary) {
        return NextResponse.json({
          errors: [{ message: 'Region not found' }],
        }, { status: 404 });
      }
      
      return NextResponse.json({
        data: {
          regionEnergySummary: {
            ...summary,
            energyBreakdown: Object.entries(summary.energyBreakdown).map(([energyType, production]) => ({
              energyType,
              production: Math.round(production * 100) / 100,
              consumption: 0, // Simplified
              percentage: summary.totalProduction > 0 
                ? Math.round((production / summary.totalProduction) * 10000) / 100 
                : 0,
            })),
          },
        },
      });
    }
    
    if (query.includes('GetTimeSeriesAggregation')) {
      const startDate = variables?.startDate ? new Date(variables.startDate) : new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
      const endDate = variables?.endDate ? new Date(variables.endDate) : new Date();
      const interval = variables?.interval || 'hour';
      
      const intervalHours = interval === 'day' ? 24 : interval === 'week' ? 168 : 1;
      const data = generateTimeSeriesData(startDate, endDate, intervalHours);
      
      return NextResponse.json({
        data: {
          timeSeriesAggregation: data,
        },
      });
    }
    
    return NextResponse.json({
      errors: [{ message: 'Unknown query' }],
    }, { status: 400 });
  } catch (error) {
    console.error('GraphQL error:', error);
    return NextResponse.json({
      errors: [{ message: 'Internal server error' }],
    }, { status: 500 });
  }
}
