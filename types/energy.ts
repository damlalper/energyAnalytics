// Energy data types for GridPulse

export type EnergyType = 
  | 'solar'
  | 'wind'
  | 'hydro'
  | 'nuclear'
  | 'coal'
  | 'natural_gas'
  | 'oil';

export type RenewableStatus = 'renewable' | 'non_renewable';

export interface EnergyDataPoint {
  id: string;
  timestamp: string; // ISO 8601 format
  region: string; // State or county code
  state: string;
  county?: string;
  latitude: number;
  longitude: number;
  energyType: EnergyType;
  renewableStatus: RenewableStatus;
  production: number; // MWh
  consumption: number; // MWh
  peakHour: boolean;
}

export interface RegionEnergySummary {
  region: string;
  state: string;
  totalProduction: number;
  totalConsumption: number;
  renewablePercentage: number;
  peakHours: number;
  energyBreakdown: Record<EnergyType, number>;
  coordinates: {
    latitude: number;
    longitude: number;
  };
}

export interface TimeSeriesData {
  timestamp: string;
  production: number;
  consumption: number;
  renewable: number;
  nonRenewable: number;
}

export interface EnergyBreakdown {
  energyType: EnergyType;
  production: number;
  consumption: number;
  percentage: number;
}

export interface FilterState {
  dateRange: [string, string] | null;
  energyTypes: EnergyType[];
  regions: string[];
  renewableStatus: RenewableStatus | 'all';
}
