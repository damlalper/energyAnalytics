'use client';

import { useMemo } from 'react';
import { Pie } from '@ant-design/charts';
import { Card, Spin } from 'antd';
import { TimeSeriesData } from '@/types/energy';
import { useChartTheme } from '@/hooks/useChartTheme';
import styles from './Charts.module.scss';

interface RenewableBreakdownChartProps {
  data: TimeSeriesData[];
  loading?: boolean;
  title?: string;
}

export default function RenewableBreakdownChart({
  data,
  loading = false,
  title = 'Renewable vs Non-Renewable Energy',
}: RenewableBreakdownChartProps) {
  const { textPrimary } = useChartTheme();

  const chartData = useMemo(() => {
    const totalRenewable = data.reduce((sum, d) => sum + d.renewable, 0);
    const totalNonRenewable = data.reduce((sum, d) => sum + d.nonRenewable, 0);
    const total = totalRenewable + totalNonRenewable;

    return [
      {
        type: 'Renewable',
        value: totalRenewable,
        percentage: total > 0 ? ((totalRenewable / total) * 100).toFixed(1) : '0',
      },
      {
        type: 'Non-Renewable',
        value: totalNonRenewable,
        percentage: total > 0 ? ((totalNonRenewable / total) * 100).toFixed(1) : '0',
      },
    ];
  }, [data]);

  const config = useMemo(() => ({
    data: chartData,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    label: false,
    legend: {
      position: 'bottom' as const,
      itemName: {
        style: {
          fill: textPrimary,
        },
      },
    },
    color: ['#00ff88', '#ff6b35'],
    tooltip: {
      formatter: (datum: any) => {
        if (!datum || !datum.type) return { name: '', value: '' };
        return {
          name: datum.type,
          value: `${(datum.value || 0).toLocaleString()} MWh (${datum.percentage || '0'}%)`,
        };
      },
    },
    statistic: {
      title: false,
      content: {
        style: {
          whiteSpace: 'pre-wrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        },
        content: 'Total\nEnergy',
      },
    },
    animation: {
      appear: {
        animation: 'scale-in',
        duration: 1000,
      },
    },
  }), [chartData, textPrimary]);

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
      <Pie {...config} />
    </Card>
  );
}
