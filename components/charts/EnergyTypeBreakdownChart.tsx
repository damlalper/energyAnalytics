'use client';

import { useMemo } from 'react';
import { Column } from '@ant-design/charts';
import { Card, Spin } from 'antd';
import { EnergyBreakdown } from '@/types/energy';
import styles from './Charts.module.scss';

interface EnergyTypeBreakdownChartProps {
  data: EnergyBreakdown[];
  loading?: boolean;
  title?: string;
}

export default function EnergyTypeBreakdownChart({
  data,
  loading = false,
  title = 'Energy Production by Type',
}: EnergyTypeBreakdownChartProps) {
  const chartData = useMemo(() => {
    return data.map(item => ({
      type: item.energyType.replace('_', ' ').replace(/\b\w/g, (l) => l.toUpperCase()),
      production: item.production,
      percentage: item.percentage,
    }));
  }, [data]);

  const config = useMemo(() => ({
    data: chartData,
    xField: 'type',
    yField: 'production',
    columnWidthRatio: 0.6,
    color: ({ type }: { type: string }) => {
      const colors: Record<string, string> = {
        'Solar': '#ffd700',
        'Wind': '#00d4ff',
        'Hydro': '#00ff88',
        'Nuclear': '#9d4edd',
        'Coal': '#6c757d',
        'Natural Gas': '#ff6b35',
        'Oil': '#ff9500',
      };
      return colors[type] || '#00d4ff';
    },
    label: {
      position: 'top' as const,
      style: {
        fill: 'rgba(0, 0, 0, 0.85)',
        fontSize: 12,
      },
      formatter: (datum: any) => {
        if (!datum || datum.production === undefined) return '';
        return `${datum.production.toLocaleString()} MWh`;
      },
    },
    xAxis: {
      label: {
        style: {
          fill: 'rgba(0, 0, 0, 0.65)',
        },
        autoRotate: false,
        autoHide: true,
      },
      line: {
        style: {
          stroke: 'rgba(0, 0, 0, 0.15)',
        },
      },
      tickLine: {
        style: {
          stroke: 'rgba(0, 0, 0, 0.15)',
        },
      },
    },
    yAxis: {
      label: {
        style: {
          fill: 'rgba(0, 0, 0, 0.65)',
        },
        formatter: (text: string) => `${parseFloat(text).toLocaleString()} MWh`,
      },
      line: {
        style: {
          stroke: 'rgba(0, 0, 0, 0.15)',
        },
      },
      tickLine: {
        style: {
          stroke: 'rgba(0, 0, 0, 0.15)',
        },
      },
    },
    tooltip: {
      formatter: (datum: any) => {
        if (!datum || !datum.type) return { name: '', value: '' };
        return {
          name: datum.type,
          value: `${(datum.production || 0).toLocaleString()} MWh (${datum.percentage || '0'}%)`,
        };
      },
    },
    animation: {
      appear: {
        animation: 'scale-in-y',
        duration: 1000,
      },
    },
  }), [chartData]);

  if (loading || !data || data.length === 0) {
    return (
      <Card title={title} className={styles.chartCard}>
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      </Card>
    );
  }

  return (
    <Card title={title} className={styles.chartCard}>
      <Column {...config} />
    </Card>
  );
}
