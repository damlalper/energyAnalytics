// Custom hook for fetching aggregated data via GraphQL

import { useMemo } from 'react';
import useSWR from 'swr';
import { FilterState, EnergyBreakdown, EnergyType } from '@/types/energy';
import { graphQLAPI } from '@/lib/api/graphql';

interface AggregatedEnergyData {
  totalProduction: number;
  totalConsumption: number;
  renewableProduction: number;
  nonRenewableProduction: number;
  renewablePercentage: number;
  peakHours: number;
  energyBreakdown: EnergyBreakdown[];
}

export function useAggregatedData(filters: Partial<FilterState> = {}) {
  const { data, error, isLoading, mutate } = useSWR<AggregatedEnergyData>(
    ['aggregated-data', filters],
    async () => {
      const result = await graphQLAPI.getAggregatedEnergyData(filters);
      const aggregated = result.aggregatedEnergyData;
      
      // Transform energyBreakdown to ensure proper types
      return {
        ...aggregated,
        energyBreakdown: aggregated.energyBreakdown.map(item => ({
          ...item,
          energyType: item.energyType as EnergyType,
        })),
      };
    },
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  const energyBreakdown = useMemo<EnergyBreakdown[]>(() => {
    if (!data?.energyBreakdown) return [];
    return data.energyBreakdown;
  }, [data]);

  return {
    data: data || {
      totalProduction: 0,
      totalConsumption: 0,
      renewableProduction: 0,
      nonRenewableProduction: 0,
      renewablePercentage: 0,
      peakHours: 0,
      energyBreakdown: [],
    },
    energyBreakdown,
    error,
    isLoading,
    mutate,
  };
}
