'use client';

import { useMemo } from 'react';
import { Column } from '@ant-design/charts';
import { Card, Spin } from 'antd';
import { EnergyBreakdown } from '@/types/energy';
import { useChartTheme } from '@/hooks/useChartTheme';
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
  const { textPrimary, textSecondary, borderColor } = useChartTheme();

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
        fill: textPrimary,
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
          fill: textSecondary,
        },
        autoRotate: false,
        autoHide: true,
      },
      line: {
        style: {
          stroke: borderColor,
        },
      },
      tickLine: {
        style: {
          stroke: borderColor,
        },
      },
    },
    yAxis: {
      label: {
        style: {
          fill: textSecondary,
        },
        formatter: (text: string) => `${parseFloat(text).toLocaleString()} MWh`,
      },
      line: {
        style: {
          stroke: borderColor,
        },
      },
      tickLine: {
        style: {
          stroke: borderColor,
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
  }), [chartData, textPrimary, textSecondary, borderColor]);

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
