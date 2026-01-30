// GraphQL API abstraction layer

import { EnergyDataPoint, RegionEnergySummary, FilterState } from '@/types/energy';

const GRAPHQL_URL = process.env.NEXT_PUBLIC_GRAPHQL_URL || '/api/graphql';

export class GraphQLAPI {
  private endpoint: string;

  constructor(endpoint: string = GRAPHQL_URL) {
    this.endpoint = endpoint;
  }

  private async query<T>(query: string, variables?: Record<string, any>): Promise<T> {
    const response = await fetch(this.endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query,
        variables,
      }),
    });

    if (!response.ok) {
      throw new Error(`GraphQL API error: ${response.statusText}`);
    }

    const result = await response.json();

    if (result.errors) {
      throw new Error(`GraphQL errors: ${JSON.stringify(result.errors)}`);
    }

    return result.data;
  }

  async getAggregatedEnergyData(filters: Partial<FilterState> = {}): Promise<{
    aggregatedEnergyData: {
      totalProduction: number;
      totalConsumption: number;
      renewableProduction: number;
      nonRenewableProduction: number;
      renewablePercentage: number;
      peakHours: number;
      energyBreakdown: Array<{
        energyType: string;
        production: number;
        consumption: number;
        percentage: number;
      }>;
    };
  }> {
    const query = `
      query GetAggregatedEnergyData(
        $startDate: String
        $endDate: String
        $energyTypes: [String!]
        $regions: [String!]
        $renewableStatus: String
      ) {
        aggregatedEnergyData(
          startDate: $startDate
          endDate: $endDate
          energyTypes: $energyTypes
          regions: $regions
          renewableStatus: $renewableStatus
        ) {
          totalProduction
          totalConsumption
          renewableProduction
          nonRenewableProduction
          renewablePercentage
          peakHours
          energyBreakdown {
            energyType
            production
            consumption
            percentage
          }
        }
      }
    `;

    return this.query<{
      aggregatedEnergyData: {
        totalProduction: number;
        totalConsumption: number;
        renewableProduction: number;
        nonRenewableProduction: number;
        renewablePercentage: number;
        peakHours: number;
        energyBreakdown: Array<{
          energyType: string;
          production: number;
          consumption: number;
          percentage: number;
        }>;
      };
    }>(query, {
      startDate: filters.dateRange?.[0],
      endDate: filters.dateRange?.[1],
      energyTypes: filters.energyTypes,
      regions: filters.regions,
      renewableStatus: filters.renewableStatus !== 'all' ? filters.renewableStatus : undefined,
    });
  }

  async getRegionEnergySummary(region: string) {
    const query = `
      query GetRegionEnergySummary($region: String!) {
        regionEnergySummary(region: $region) {
          region
          state
          totalProduction
          totalConsumption
          renewablePercentage
          peakHours
          energyBreakdown {
            energyType
            production
            consumption
            percentage
          }
          coordinates {
            latitude
            longitude
          }
        }
      }
    `;

    return this.query(query, { region });
  }

  async getTimeSeriesAggregation(
    startDate: string,
    endDate: string,
    interval: 'hour' | 'day' | 'week' = 'hour',
    region?: string
  ) {
    const query = `
      query GetTimeSeriesAggregation(
        $startDate: String!
        $endDate: String!
        $interval: String!
        $region: String
      ) {
        timeSeriesAggregation(
          startDate: $startDate
          endDate: $endDate
          interval: $interval
          region: $region
        ) {
          timestamp
          production
          consumption
          renewable
          nonRenewable
        }
      }
    `;

    return this.query(query, {
      startDate,
      endDate,
      interval,
      region,
    });
  }
}

export const graphQLAPI = new GraphQLAPI();
