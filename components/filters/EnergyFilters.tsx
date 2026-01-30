'use client';

import { useState, useCallback, useMemo } from 'react';
import { Card, DatePicker, Select, Space, Button } from 'antd';
import { FilterOutlined, ReloadOutlined } from '@ant-design/icons';
import dayjs, { Dayjs } from 'dayjs';
import 'dayjs/locale/en';
import { FilterState, EnergyType } from '@/types/energy';
import styles from './EnergyFilters.module.scss';

dayjs.locale('en');

const { RangePicker } = DatePicker;
const { Option } = Select;

const ENERGY_TYPES: { label: string; value: EnergyType }[] = [
  { label: 'Solar', value: 'solar' },
  { label: 'Wind', value: 'wind' },
  { label: 'Hydro', value: 'hydro' },
  { label: 'Nuclear', value: 'nuclear' },
  { label: 'Coal', value: 'coal' },
  { label: 'Natural Gas', value: 'natural_gas' },
  { label: 'Oil', value: 'oil' },
];

interface EnergyFiltersProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  availableRegions?: string[];
}

export default function EnergyFilters({
  filters,
  onFiltersChange,
  availableRegions = [],
}: EnergyFiltersProps) {
  const [localFilters, setLocalFilters] = useState<FilterState>(filters);

  const handleDateRangeChange = useCallback((dates: [Dayjs | null, Dayjs | null] | null) => {
    setLocalFilters(prev => ({
      ...prev,
      dateRange: dates && dates[0] && dates[1]
        ? [dates[0].toISOString(), dates[1].toISOString()]
        : null,
    }));
  }, []);

  const handleEnergyTypesChange = useCallback((values: EnergyType[]) => {
    setLocalFilters(prev => ({
      ...prev,
      energyTypes: values,
    }));
  }, []);

  const handleRegionsChange = useCallback((values: string[]) => {
    setLocalFilters(prev => ({
      ...prev,
      regions: values,
    }));
  }, []);

  const handleRenewableStatusChange = useCallback((value: 'renewable' | 'non_renewable' | 'all') => {
    setLocalFilters(prev => ({
      ...prev,
      renewableStatus: value,
    }));
  }, []);

  const handleApply = useCallback(() => {
    onFiltersChange(localFilters);
  }, [localFilters, onFiltersChange]);

  const handleReset = useCallback(() => {
    const resetFilters: FilterState = {
      dateRange: null,
      energyTypes: [],
      regions: [],
      renewableStatus: 'all',
    };
    setLocalFilters(resetFilters);
    onFiltersChange(resetFilters);
  }, [onFiltersChange]);

  const dateRangeValue = useMemo(() => {
    if (!localFilters.dateRange) return null;
    return [dayjs(localFilters.dateRange[0]), dayjs(localFilters.dateRange[1])] as [Dayjs, Dayjs];
  }, [localFilters.dateRange]);

  return (
    <Card
      title={
        <Space>
          <FilterOutlined />
          <span>Filters</span>
        </Space>
      }
      className={styles.filtersCard}
    >
      <Space orientation="vertical" size="middle" style={{ width: '100%' }}>
        <div className={styles.filterRow}>
          <label>Date Range:</label>
          <RangePicker
            value={dateRangeValue}
            onChange={handleDateRangeChange}
            showTime
            format="YYYY-MM-DD HH:mm"
            style={{ width: '100%' }}
          />
        </div>

        <div className={styles.filterRow}>
          <label>Energy Types:</label>
          <Select
            mode="multiple"
            placeholder="Select energy types"
            value={localFilters.energyTypes}
            onChange={handleEnergyTypesChange}
            style={{ width: '100%' }}
            allowClear
          >
            {ENERGY_TYPES.map(type => (
              <Option key={type.value} value={type.value}>
                {type.label}
              </Option>
            ))}
          </Select>
        </div>

        {availableRegions.length > 0 && (
          <div className={styles.filterRow}>
            <label>Regions:</label>
            <Select
              mode="multiple"
              placeholder="Select regions"
              value={localFilters.regions}
              onChange={handleRegionsChange}
              style={{ width: '100%' }}
              allowClear
            >
              {availableRegions.map(region => (
                <Option key={region} value={region}>
                  {region}
                </Option>
              ))}
            </Select>
          </div>
        )}

        <div className={styles.filterRow}>
          <label>Renewable Status:</label>
          <Select
            value={localFilters.renewableStatus}
            onChange={handleRenewableStatusChange}
            style={{ width: '100%' }}
          >
            <Option value="all">All</Option>
            <Option value="renewable">Renewable Only</Option>
            <Option value="non_renewable">Non-Renewable Only</Option>
          </Select>
        </div>

        <Space style={{ width: '100%', justifyContent: 'flex-end' }}>
          <Button onClick={handleReset} icon={<ReloadOutlined />}>
            Reset
          </Button>
          <Button type="primary" onClick={handleApply}>
            Apply Filters
          </Button>
        </Space>
      </Space>
    </Card>
  );
}
