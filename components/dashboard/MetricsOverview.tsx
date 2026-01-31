'use client';

import { Card, Row, Col, Progress, Statistic, Tag } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined, ThunderboltOutlined, DollarOutlined } from '@ant-design/icons';
import styles from './MetricsOverview.module.scss';

interface MetricsOverviewProps {
  efficiency: number;
  costPerMWh: number;
  gridStability: number;
  carbonSaved: number;
  loading?: boolean;
}

export default function MetricsOverview({
  efficiency,
  costPerMWh,
  gridStability,
  carbonSaved,
  loading = false,
}: MetricsOverviewProps) {
  const getEfficiencyColor = (value: number) => {
    if (value >= 85) return '#52c41a';
    if (value >= 70) return '#faad14';
    return '#ff4d4f';
  };

  const getStabilityStatus = (value: number) => {
    if (value >= 95) return { color: 'success', text: 'Excellent' };
    if (value >= 85) return { color: 'warning', text: 'Good' };
    return { color: 'error', text: 'Needs Attention' };
  };

  return (
    <div className={styles.metricsContainer}>
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <ThunderboltOutlined className={styles.icon} style={{ color: '#1890ff' }} />
              <span>Efficiency</span>
            </div>
            <Progress
              type="circle"
              percent={efficiency}
              strokeColor={getEfficiencyColor(efficiency)}
              format={(percent) => `${percent}%`}
              size={100}
            />
            <div className={styles.cardFooter}>
              <ArrowUpOutlined style={{ color: '#52c41a' }} />
              <span>+2.5% from last month</span>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <DollarOutlined className={styles.icon} style={{ color: '#52c41a' }} />
              <span>Cost Efficiency</span>
            </div>
            <Statistic
              value={costPerMWh}
              precision={2}
              prefix="$"
              suffix="/ MWh"
              styles={{ content: { fontSize: '28px', fontWeight: 700 } }}
            />
            <div className={styles.cardFooter}>
              <ArrowDownOutlined style={{ color: '#52c41a' }} />
              <span>-5.2% reduction</span>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <ThunderboltOutlined className={styles.icon} style={{ color: '#faad14' }} />
              <span>Grid Stability</span>
            </div>
            <Progress
              type="dashboard"
              percent={gridStability}
              strokeColor={{
                '0%': '#108ee9',
                '100%': '#87d068',
              }}
              format={(percent) => `${percent}%`}
            />
            <div className={styles.cardFooter}>
              <Tag color={getStabilityStatus(gridStability).color}>
                {getStabilityStatus(gridStability).text}
              </Tag>
            </div>
          </Card>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <Card className={styles.metricCard}>
            <div className={styles.cardHeader}>
              <span className={styles.icon} style={{ fontSize: '24px' }}>🌱</span>
              <span>Carbon Saved</span>
            </div>
            <Statistic
              value={carbonSaved}
              precision={1}
              suffix="tons CO₂"
              styles={{ content: { fontSize: '28px', fontWeight: 700, color: '#52c41a' } }}
            />
            <div className={styles.cardFooter}>
              <ArrowUpOutlined style={{ color: '#52c41a' }} />
              <span>+12.3% this quarter</span>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
