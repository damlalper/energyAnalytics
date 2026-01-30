// REST API abstraction layer

import { EnergyDataPoint, RegionEnergySummary, FilterState } from '@/types/energy';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

export class RestAPI {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  async fetchEnergyData(filters: Partial<FilterState> = {}): Promise<EnergyDataPoint[]> {
    const params = new URLSearchParams();
    
    if (filters.dateRange) {
      params.append('startDate', filters.dateRange[0]);
      params.append('endDate', filters.dateRange[1]);
    }
    
    if (filters.energyTypes && filters.energyTypes.length > 0) {
      params.append('energyTypes', filters.energyTypes.join(','));
    }
    
    if (filters.regions && filters.regions.length > 0) {
      params.append('regions', filters.regions.join(','));
    }
    
    if (filters.renewableStatus && filters.renewableStatus !== 'all') {
      params.append('renewableStatus', filters.renewableStatus);
    }

    const response = await fetch(`${this.baseUrl}/energy/data?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error(`REST API error: ${response.statusText}`);
    }
    
    return response.json();
  }

  async fetchRegionSummary(region: string): Promise<RegionEnergySummary> {
    const response = await fetch(`${this.baseUrl}/energy/regions/${region}`);
    
    if (!response.ok) {
      throw new Error(`REST API error: ${response.statusText}`);
    }
    
    return response.json();
  }

  async fetchAllRegionSummaries(): Promise<RegionEnergySummary[]> {
    const response = await fetch(`${this.baseUrl}/energy/regions`);
    
    if (!response.ok) {
      throw new Error(`REST API error: ${response.statusText}`);
    }
    
    return response.json();
  }

  async fetchTimeSeriesData(
    startDate: string,
    endDate: string,
    region?: string
  ): Promise<{ timestamp: string; production: number; consumption: number; renewable: number; nonRenewable: number }[]> {
    const params = new URLSearchParams({
      startDate,
      endDate,
    });
    
    if (region) {
      params.append('region', region);
    }

    const response = await fetch(`${this.baseUrl}/energy/timeseries?${params.toString()}`);
    
    if (!response.ok) {
      throw new Error(`REST API error: ${response.statusText}`);
    }
    
    return response.json();
  }
}

export const restAPI = new RestAPI();
