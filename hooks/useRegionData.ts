// Custom hook for fetching region summaries

import useSWR from 'swr';
import { RegionEnergySummary } from '@/types/energy';
import { restAPI } from '@/lib/api/rest';

export function useRegionData() {
  const { data, error, isLoading, mutate } = useSWR<RegionEnergySummary[]>(
    'region-summaries',
    () => restAPI.fetchAllRegionSummaries(),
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
