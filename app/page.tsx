'use client';

import { useState, useMemo, useCallback } from 'react';
import { Layout, Row, Col, Spin } from 'antd';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import EnergyFilters from '@/components/filters/EnergyFilters';
import EnergyMap from '@/components/map/EnergyMap';
import TimeSeriesChart from '@/components/charts/TimeSeriesChart';
import RenewableBreakdownChart from '@/components/charts/RenewableBreakdownChart';
import EnergyTypeBreakdownChart from '@/components/charts/EnergyTypeBreakdownChart';
import PeakHoursChart from '@/components/charts/PeakHoursChart';
import D3CustomChart from '@/components/charts/D3CustomChart';
import StatsCards from '@/components/dashboard/StatsCards';
import MetricsOverview from '@/components/dashboard/MetricsOverview';
import TrendComparison from '@/components/dashboard/TrendComparison';
import LiveIndicators from '@/components/dashboard/LiveIndicators';
import { useRegionData } from '@/hooks/useRegionData';
import { useAggregatedData } from '@/hooks/useAggregatedData';
import { useTimeSeriesData } from '@/hooks/useTimeSeriesData';
import { FilterState } from '@/types/energy';
import styles from './page.module.scss';

const { Content } = Layout;

export default function Home() {
  const [filters, setFilters] = useState<FilterState>({
    dateRange: null,
    energyTypes: [],
    regions: [],
    renewableStatus: 'all',
  });

  const [selectedRegion, setSelectedRegion] = useState<string | undefined>();

  // Calculate date range for time series
  const timeSeriesParams = useMemo(() => {
    const endDate = filters.dateRange?.[1] || new Date().toISOString();
    const startDate = filters.dateRange?.[0] || new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    return {
      startDate,
      endDate,
      region: selectedRegion,
    };
  }, [filters.dateRange, selectedRegion]);

  // Fetch data
  const { data: regionData, isLoading: regionsLoading } = useRegionData();
  const { data: aggregatedData, isLoading: aggregatedLoading } = useAggregatedData(filters);
  const { data: timeSeriesData, isLoading: timeSeriesLoading } = useTimeSeriesData(timeSeriesParams);

  // Get available regions
  const availableRegions = useMemo(() => {
    return Array.from(new Set(regionData.map(r => r.region))).sort();
  }, [regionData]);

  // Filter region data by selected regions
  const filteredRegionData = useMemo(() => {
    if (filters.regions.length === 0) return regionData;
    return regionData.filter(r => filters.regions.includes(r.region));
  }, [regionData, filters.regions]);

  const handleFiltersChange = useCallback((newFilters: FilterState) => {
    setFilters(newFilters);
    // Reset selected region when filters change
    if (newFilters.regions.length > 0 && !newFilters.regions.includes(selectedRegion || '')) {
      setSelectedRegion(undefined);
    }
  }, [selectedRegion]);

  const handleRegionClick = useCallback((region: string) => {
    setSelectedRegion(region === selectedRegion ? undefined : region);
  }, [selectedRegion]);

  const isLoading = regionsLoading || aggregatedLoading || timeSeriesLoading;

  return (
    <Layout className={styles.layout}>
      <Header />
      <Content className={styles.content}>
        <div className={styles.container}>
          <EnergyFilters
            filters={filters}
            onFiltersChange={handleFiltersChange}
            availableRegions={availableRegions}
          />

          <StatsCards
            totalProduction={aggregatedData.totalProduction}
            totalConsumption={aggregatedData.totalConsumption}
            renewablePercentage={aggregatedData.renewablePercentage}
            peakHours={aggregatedData.peakHours}
            loading={aggregatedLoading}
          />

          <LiveIndicators />

          <MetricsOverview
            efficiency={87.5}
            costPerMWh={45.32}
            gridStability={96.8}
            carbonSaved={12450.5}
            loading={aggregatedLoading}
          />

          {isLoading && !regionData.length ? (
            <div className={styles.loading}>
              <Spin size="large" />
            </div>
          ) : (
            <>
              <Row gutter={[16, 16]}>
                <Col xs={24} lg={16}>
                  <EnergyMap
                    regionData={filteredRegionData}
                    selectedRegion={selectedRegion}
                    onRegionClick={handleRegionClick}
                  />
                </Col>
                <Col xs={24} lg={8}>
                  <RenewableBreakdownChart
                    data={timeSeriesData}
                    loading={timeSeriesLoading}
                  />
                </Col>
              </Row>

              <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} lg={12}>
                  <TimeSeriesChart
                    data={timeSeriesData}
                    loading={timeSeriesLoading}
                  />
                </Col>
                <Col xs={24} lg={12}>
                  <PeakHoursChart
                    data={timeSeriesData}
                    loading={timeSeriesLoading}
                  />
                </Col>
              </Row>

              <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
                <Col xs={24} lg={12}>
                  <EnergyTypeBreakdownChart
                    data={aggregatedData.energyBreakdown}
                    loading={aggregatedLoading}
                  />
                </Col>
                <Col xs={24} lg={12}>
                  <D3CustomChart
                    data={timeSeriesData}
                    loading={timeSeriesLoading}
                  />
                </Col>
              </Row>

              <TrendComparison />
            </>
          )}
        </div>
      </Content>
      <Footer />
    </Layout>
  );
}
