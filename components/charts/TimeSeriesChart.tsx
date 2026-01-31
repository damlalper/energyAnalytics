'use client';

import { useMemo } from 'react';
import { Line } from '@ant-design/charts';
import { Card, Spin } from 'antd';
import { TimeSeriesData } from '@/types/energy';
import { useChartTheme } from '@/hooks/useChartTheme';
import styles from './Charts.module.scss';

interface TimeSeriesChartProps {
  data: TimeSeriesData[];
  loading?: boolean;
  title?: string;
}

export default function TimeSeriesChart({
  data,
  loading = false,
  title = 'Energy Production & Consumption Over Time',
}: TimeSeriesChartProps) {
  const { textPrimary, borderColor } = useChartTheme();

  const chartData = useMemo(() => {
    return data.flatMap(point => [
      {
        timestamp: point.timestamp,
        value: point.production,
        category: 'Production',
      },
      {
        timestamp: point.timestamp,
        value: point.consumption,
        category: 'Consumption',
      },
    ]);
  }, [data]);

  const config = useMemo(() => ({
    data: chartData,
    xField: 'timestamp',
    yField: 'value',
    seriesField: 'category',
    smooth: true,
    point: {
      size: 3,
      shape: 'circle',
    },
    color: ['#00d4ff', '#ff6b35'],
    xAxis: {
      type: 'time' as const,
      label: {
        style: {
          fill: textPrimary,
        },
        formatter: (text: string) => {
          const date = new Date(text);
          return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        },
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
          fill: textPrimary,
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
    legend: {
      position: 'top' as const,
      itemName: {
        style: {
          fill: textPrimary,
        },
      },
    },
    tooltip: {
      formatter: (datum: any) => ({
        name: datum.category,
        value: `${datum.value.toLocaleString()} MWh`,
      }),
    },
    animation: {
      appear: {
        animation: 'path-in',
        duration: 1000,
      },
    },
  }), [chartData, textPrimary, borderColor]);

  return (
    <Card title={title} className={styles.chartCard}>
      {loading ? (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      ) : (
        <Line {...config} />
      )}
    </Card>
  );
}
