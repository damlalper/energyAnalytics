'use client';

import { useMemo } from 'react';
import { Area } from '@ant-design/charts';
import { Card, Spin } from 'antd';
import { TimeSeriesData } from '@/types/energy';
import { useChartTheme } from '@/hooks/useChartTheme';
import styles from './Charts.module.scss';

interface PeakHoursChartProps {
  data: TimeSeriesData[];
  loading?: boolean;
  title?: string;
}

export default function PeakHoursChart({
  data,
  loading = false,
  title = 'Peak Hours Analysis',
}: PeakHoursChartProps) {
  const { textPrimary, textSecondary, borderColor } = useChartTheme();

  const chartData = useMemo(() => {
    return data.map(point => {
      const date = new Date(point.timestamp);
      const hour = date.getHours();
      const isPeak = (hour >= 8 && hour < 10) || (hour >= 18 && hour < 20);
      
      return {
        timestamp: point.timestamp,
        hour: `${hour}:00`,
        consumption: point.consumption,
        production: point.production,
        isPeak: isPeak ? 'Peak Hours' : 'Off-Peak Hours',
      };
    });
  }, [data]);

  const config = useMemo(() => ({
    data: chartData,
    xField: 'timestamp',
    yField: 'consumption',
    seriesField: 'isPeak',
    smooth: true,
    areaStyle: {
      fillOpacity: 0.6,
    },
    color: ['#ff6b35', '#00ff88'],
    xAxis: {
      type: 'time' as const,
      label: {
        style: {
          fill: textSecondary,
        },
        formatter: (text: string) => {
          const date = new Date(text);
          return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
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
        name: datum.isPeak,
        value: `${datum.consumption.toLocaleString()} MWh`,
      }),
    },
    animation: {
      appear: {
        animation: 'path-in',
        duration: 1000,
      },
    },
  }), [chartData, textPrimary, textSecondary, borderColor]);

  return (
    <Card title={title} className={styles.chartCard}>
      {loading ? (
        <div className={styles.loading}>
          <Spin size="large" />
        </div>
      ) : (
        <Area {...config} />
      )}
    </Card>
  );
}
