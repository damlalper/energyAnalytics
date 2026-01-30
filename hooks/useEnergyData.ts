// Custom hook for fetching energy data with SWR

import useSWR from 'swr';
import { EnergyDataPoint, FilterState } from '@/types/energy';
import { restAPI } from '@/lib/api/rest';

export function useEnergyData(filters: Partial<FilterState> = {}) {
  const { data, error, isLoading, mutate } = useSWR<EnergyDataPoint[]>(
    ['energy-data', filters],
    () => restAPI.fetchEnergyData(filters),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    }
  );

  return {
    data: data || [],
    error,
    isLoading,
    mutate,
  };
}
