'use client';

import { Card, Row, Col, Timeline, Badge } from 'antd';
import {
  ClockCircleOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  RiseOutlined,
  FallOutlined
} from '@ant-design/icons';
import styles from './TrendComparison.module.scss';

export default function TrendComparison() {
  const trends = [
    { label: 'Solar Energy', change: 15.3, positive: true },
    { label: 'Wind Energy', change: 8.7, positive: true },
    { label: 'Natural Gas', change: -12.5, positive: false },
    { label: 'Coal', change: -25.8, positive: false },
    { label: 'Hydroelectric', change: 3.2, positive: true },
    { label: 'Nuclear', change: -1.5, positive: false },
  ];

  const recentEvents = [
    {
      time: '2 hours ago',
      status: 'success',
      title: 'Peak Load Handled',
      description: 'Successfully managed 2,500 MWh peak demand',
    },
    {
      time: '5 hours ago',
      status: 'warning',
      title: 'Maintenance Alert',
      description: 'Scheduled maintenance for Grid Station #7',
    },
    {
      time: '1 day ago',
      status: 'success',
      title: 'Renewable Milestone',
      description: 'Renewable energy reached 45% of total production',
    },
    {
      time: '2 days ago',
      status: 'info',
      title: 'New Solar Farm',
      description: 'Connected 50 MW solar farm to the grid',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success': return 'green';
      case 'warning': return 'orange';
      case 'error': return 'red';
      default: return 'blue';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircleOutlined />;
      case 'warning': return <ExclamationCircleOutlined />;
      default: return <ClockCircleOutlined />;
    }
  };

  return (
    <Row gutter={[16, 16]} className={styles.trendContainer}>
      <Col xs={24} lg={12}>
        <Card
          title={
            <span>
              <RiseOutlined style={{ marginRight: 8 }} />
              Energy Source Trends (Monthly)
            </span>
          }
          className={styles.trendCard}
        >
          <div className={styles.trendsGrid}>
            {trends.map((trend, index) => (
              <div key={index} className={styles.trendItem}>
                <div className={styles.trendLabel}>{trend.label}</div>
                <div className={styles.trendValue}>
                  {trend.positive ? (
                    <RiseOutlined style={{ color: '#52c41a', marginRight: 4 }} />
                  ) : (
                    <FallOutlined style={{ color: '#ff4d4f', marginRight: 4 }} />
                  )}
                  <span style={{ color: trend.positive ? '#52c41a' : '#ff4d4f' }}>
                    {trend.positive ? '+' : ''}{trend.change}%
                  </span>
                </div>
                <div className={styles.trendBar}>
                  <div
                    className={styles.trendBarFill}
                    style={{
                      width: `${Math.abs(trend.change) * 3}%`,
                      background: trend.positive ? '#52c41a' : '#ff4d4f'
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </Col>

      <Col xs={24} lg={12}>
        <Card
          title={
            <span>
              <ClockCircleOutlined style={{ marginRight: 8 }} />
              Recent Activity
            </span>
          }
          className={styles.trendCard}
        >
          <Timeline
            items={recentEvents.map((event) => ({
              color: getStatusColor(event.status),
              icon: getStatusIcon(event.status),
              content: (
                <div className={styles.timelineItem}>
                  <div className={styles.timelineHeader}>
                    <strong>{event.title}</strong>
                    <Badge
                      status={event.status as any}
                      text={event.time}
                      className={styles.timeBadge}
                    />
                  </div>
                  <div className={styles.timelineDescription}>
                    {event.description}
                  </div>
                </div>
              ),
            }))}
          />
        </Card>
      </Col>
    </Row>
  );
}
