// Custom hook for fetching time series data

import useSWR from 'swr';
import { TimeSeriesData } from '@/types/energy';
import { restAPI } from '@/lib/api/rest';

interface UseTimeSeriesDataParams {
  startDate: string;
  endDate: string;
  region?: string;
}

export function useTimeSeriesData(params: UseTimeSeriesDataParams) {
  const { data, error, isLoading, mutate } = useSWR<TimeSeriesData[]>(
    ['time-series', params],
    () => restAPI.fetchTimeSeriesData(params.startDate, params.endDate, params.region),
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
