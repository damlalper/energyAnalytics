// Synthetic data generator for GridPulse

import { EnergyDataPoint, RegionEnergySummary, EnergyType, TimeSeriesData } from '@/types/energy';

const ENERGY_TYPES: EnergyType[] = ['solar', 'wind', 'hydro', 'nuclear', 'coal', 'natural_gas', 'oil'];
const RENEWABLE_TYPES: EnergyType[] = ['solar', 'wind', 'hydro'];
const US_STATES = [
  { code: 'CA', name: 'California', lat: 36.7783, lon: -119.4179 },
  { code: 'TX', name: 'Texas', lat: 31.9686, lon: -99.9018 },
  { code: 'FL', name: 'Florida', lat: 27.7663, lon: -81.6868 },
  { code: 'NY', name: 'New York', lat: 42.1657, lon: -74.9481 },
  { code: 'PA', name: 'Pennsylvania', lat: 40.5908, lon: -77.2098 },
  { code: 'IL', name: 'Illinois', lat: 40.3495, lon: -88.9861 },
  { code: 'OH', name: 'Ohio', lat: 40.3888, lon: -82.7649 },
  { code: 'GA', name: 'Georgia', lat: 33.0406, lon: -83.6431 },
  { code: 'NC', name: 'North Carolina', lat: 35.5397, lon: -79.8431 },
  { code: 'MI', name: 'Michigan', lat: 43.3266, lon: -84.5361 },
];

function randomBetween(min: number, max: number): number {
  return Math.random() * (max - min) + min;
}

function randomChoice<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)];
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function isPeakHour(hour: number): boolean {
  // Peak hours: 8-10 AM and 6-8 PM
  return (hour >= 8 && hour < 10) || (hour >= 18 && hour < 20);
}

export function generateEnergyData(
  startDate: Date,
  endDate: Date,
  count: number = 100000
): EnergyDataPoint[] {
  const data: EnergyDataPoint[] = [];
  const timeDiff = endDate.getTime() - startDate.getTime();
  
  for (let i = 0; i < count; i++) {
    const state = randomChoice(US_STATES);
    const energyType = randomChoice(ENERGY_TYPES);
    const renewableStatus = RENEWABLE_TYPES.includes(energyType) ? 'renewable' : 'non_renewable';
    
    // Random timestamp within range
    const timestamp = new Date(startDate.getTime() + Math.random() * timeDiff);
    const hour = timestamp.getHours();
    
    // Production varies by energy type and time
    let baseProduction = 0;
    switch (energyType) {
      case 'solar':
        baseProduction = hour >= 6 && hour < 20 ? randomBetween(50, 200) : randomBetween(0, 10);
        break;
      case 'wind':
        baseProduction = randomBetween(30, 150);
        break;
      case 'hydro':
        baseProduction = randomBetween(40, 120);
        break;
      case 'nuclear':
        baseProduction = randomBetween(80, 150);
        break;
      case 'coal':
        baseProduction = randomBetween(60, 140);
        break;
      case 'natural_gas':
        baseProduction = randomBetween(70, 160);
        break;
      case 'oil':
        baseProduction = randomBetween(20, 80);
        break;
    }
    
    // Consumption is higher during peak hours
    const consumptionMultiplier = isPeakHour(hour) ? randomBetween(1.3, 1.8) : randomBetween(0.7, 1.2);
    const consumption = baseProduction * consumptionMultiplier;
    
    // Add some regional variation
    const regionalMultiplier = randomBetween(0.8, 1.2);
    
    data.push({
      id: `energy-${i}-${timestamp.getTime()}`,
      timestamp: timestamp.toISOString(),
      region: state.code,
      state: state.name,
      county: `County ${Math.floor(Math.random() * 50) + 1}`,
      latitude: state.lat + randomBetween(-2, 2),
      longitude: state.lon + randomBetween(-2, 2),
      energyType,
      renewableStatus,
      production: Math.round(baseProduction * regionalMultiplier * 100) / 100,
      consumption: Math.round(consumption * regionalMultiplier * 100) / 100,
      peakHour: isPeakHour(hour),
    });
  }
  
  return data;
}

export function generateRegionSummaries(data: EnergyDataPoint[]): RegionEnergySummary[] {
  const regionMap = new Map<string, {
    state: string;
    production: number;
    consumption: number;
    renewable: number;
    peakHours: number;
    breakdown: Record<EnergyType, number>;
    coordinates: { latitude: number; longitude: number };
  }>();
  
  data.forEach(point => {
    if (!regionMap.has(point.region)) {
      const state = US_STATES.find(s => s.code === point.region);
      regionMap.set(point.region, {
        state: point.state,
        production: 0,
        consumption: 0,
        renewable: 0,
        peakHours: 0,
        breakdown: {
          solar: 0,
          wind: 0,
          hydro: 0,
          nuclear: 0,
          coal: 0,
          natural_gas: 0,
          oil: 0,
        },
        coordinates: {
          latitude: state?.lat || point.latitude,
          longitude: state?.lon || point.longitude,
        },
      });
    }
    
    const region = regionMap.get(point.region)!;
    region.production += point.production;
    region.consumption += point.consumption;
    
    if (point.renewableStatus === 'renewable') {
      region.renewable += point.production;
    }
    
    if (point.peakHour) {
      region.peakHours += 1;
    }
    
    region.breakdown[point.energyType] += point.production;
  });
  
  return Array.from(regionMap.entries()).map(([region, data]) => ({
    region,
    state: data.state,
    totalProduction: Math.round(data.production * 100) / 100,
    totalConsumption: Math.round(data.consumption * 100) / 100,
    renewablePercentage: data.production > 0 
      ? Math.round((data.renewable / data.production) * 10000) / 100 
      : 0,
    peakHours: data.peakHours,
    energyBreakdown: data.breakdown,
    coordinates: data.coordinates,
  }));
}

export function generateTimeSeriesData(
  startDate: Date,
  endDate: Date,
  intervalHours: number = 1
): TimeSeriesData[] {
  const data: TimeSeriesData[] = [];
  const current = new Date(startDate);
  
  while (current <= endDate) {
    const hour = current.getHours();
    const isPeak = isPeakHour(hour);
    
    // Base values with daily patterns
    const baseProduction = isPeak ? randomBetween(1000, 2000) : randomBetween(500, 1200);
    const baseConsumption = isPeak ? randomBetween(1200, 2200) : randomBetween(600, 1100);
    
    // Renewable percentage varies by time (more solar during day)
    const renewableRatio = hour >= 6 && hour < 20 ? randomBetween(0.35, 0.55) : randomBetween(0.20, 0.35);
    const renewable = baseProduction * renewableRatio;
    const nonRenewable = baseProduction * (1 - renewableRatio);
    
    data.push({
      timestamp: current.toISOString(),
      production: Math.round(baseProduction * 100) / 100,
      consumption: Math.round(baseConsumption * 100) / 100,
      renewable: Math.round(renewable * 100) / 100,
      nonRenewable: Math.round(nonRenewable * 100) / 100,
    });
    
    current.setHours(current.getHours() + intervalHours);
  }
  
  return data;
}
