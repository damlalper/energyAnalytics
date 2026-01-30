'use client';

import { Card, Row, Col, Statistic } from 'antd';
import { ThunderboltOutlined, RiseOutlined, FallOutlined, EnvironmentOutlined } from '@ant-design/icons';
import { useMemo } from 'react';
import styles from './StatsCards.module.scss';

interface StatsCardsProps {
  totalProduction: number;
  totalConsumption: number;
  renewablePercentage: number;
  peakHours: number;
  loading?: boolean;
}

export default function StatsCards({
  totalProduction,
  totalConsumption,
  renewablePercentage,
  peakHours,
  loading = false,
}: StatsCardsProps) {
  const stats = useMemo(() => [
    {
      title: 'Total Production',
      value: totalProduction,
      suffix: ' MWh',
      prefix: <ThunderboltOutlined />,
      contentStyle: { color: '#1890ff' },
    },
    {
      title: 'Total Consumption',
      value: totalConsumption,
      suffix: ' MWh',
      prefix: <RiseOutlined />,
      contentStyle: { color: '#52c41a' },
    },
    {
      title: 'Renewable Energy',
      value: renewablePercentage,
      suffix: '%',
      prefix: <EnvironmentOutlined />,
      contentStyle: { color: '#52c41a' },
    },
    {
      title: 'Peak Hours',
      value: peakHours,
      suffix: ' hours',
      prefix: <FallOutlined />,
      contentStyle: { color: '#ff4d4f' },
    },
  ], [totalProduction, totalConsumption, renewablePercentage, peakHours]);

  return (
    <Row gutter={[16, 16]} className={styles.statsRow}>
      {stats.map((stat, index) => (
        <Col xs={24} sm={12} lg={6} key={index}>
          <Card>
            <Statistic
              title={stat.title}
              value={stat.value}
              suffix={stat.suffix}
              prefix={stat.prefix}
              styles={{ content: stat.contentStyle }}
              loading={loading}
              formatter={(value) => {
                if (typeof value === 'number') {
                  return value.toLocaleString('en-US', {
                    maximumFractionDigits: 2,
                  });
                }
                return value;
              }}
            />
          </Card>
        </Col>
      ))}
    </Row>
  );
}
