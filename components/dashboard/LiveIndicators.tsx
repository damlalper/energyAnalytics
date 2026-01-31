'use client';

import { Card, Row, Col, Tag, Space, Badge } from 'antd';
import {
  ThunderboltOutlined,
  AlertOutlined,
  SafetyOutlined,
  CloudOutlined,
  DashboardOutlined,
} from '@ant-design/icons';
import { useEffect, useState } from 'react';
import styles from './LiveIndicators.module.scss';

export default function LiveIndicators() {
  const [currentLoad, setCurrentLoad] = useState(2345);
  const [capacity, setCapacity] = useState(3200);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentLoad((prev) => Math.max(1800, Math.min(3000, prev + (Math.random() - 0.5) * 100)));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const loadPercentage = ((currentLoad / capacity) * 100).toFixed(1);
  const getLoadStatus = () => {
    const percentage = parseFloat(loadPercentage);
    if (percentage >= 85) return { color: 'red', text: 'High' };
    if (percentage >= 70) return { color: 'orange', text: 'Moderate' };
    return { color: 'green', text: 'Normal' };
  };

  const indicators = [
    {
      icon: <ThunderboltOutlined />,
      label: 'Current Load',
      value: `${currentLoad.toFixed(0)} MW`,
      status: getLoadStatus(),
      live: true,
    },
    {
      icon: <DashboardOutlined />,
      label: 'Capacity',
      value: `${capacity} MW`,
      status: { color: 'blue', text: 'Available' },
      live: false,
    },
    {
      icon: <SafetyOutlined />,
      label: 'System Health',
      value: '98.5%',
      status: { color: 'green', text: 'Excellent' },
      live: true,
    },
    {
      icon: <CloudOutlined />,
      label: 'Weather Impact',
      value: 'Low',
      status: { color: 'green', text: 'Minimal' },
      live: false,
    },
  ];

  const alerts = [
    { severity: 'info', message: 'Scheduled maintenance on Grid-7 at 02:00 AM' },
    { severity: 'success', message: 'Renewable energy contribution: 42.5%' },
    { severity: 'warning', message: 'Peak demand expected at 6 PM - 8 PM' },
  ];

  return (
    <div className={styles.indicatorsContainer}>
      <Row gutter={[16, 16]}>
        <Col xs={24} lg={16}>
          <Card
            title={
              <Space>
                <DashboardOutlined />
                <span>Live System Status</span>
                <Badge status="processing" text="Real-time" />
              </Space>
            }
            className={styles.indicatorCard}
          >
            <Row gutter={[16, 16]}>
              {indicators.map((indicator, index) => (
                <Col xs={12} sm={12} md={6} key={index}>
                  <div className={styles.indicator}>
                    <div className={styles.indicatorIcon} style={{ color: `var(--${indicator.status.color || 'primary'})` }}>
                      {indicator.icon}
                      {indicator.live && <span className={styles.liveDot} />}
                    </div>
                    <div className={styles.indicatorLabel}>{indicator.label}</div>
                    <div className={styles.indicatorValue}>{indicator.value}</div>
                    <Tag color={indicator.status.color} className={styles.statusTag}>
                      {indicator.status.text}
                    </Tag>
                  </div>
                </Col>
              ))}
            </Row>

            <div className={styles.loadBar}>
              <div className={styles.loadBarHeader}>
                <span>Grid Load</span>
                <span className={styles.loadPercentage}>{loadPercentage}%</span>
              </div>
              <div className={styles.loadBarTrack}>
                <div
                  className={styles.loadBarFill}
                  style={{
                    width: `${loadPercentage}%`,
                    background: getLoadStatus().color === 'red' ? '#ff4d4f' :
                               getLoadStatus().color === 'orange' ? '#faad14' : '#52c41a'
                  }}
                >
                  <div className={styles.loadBarPulse} />
                </div>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} lg={8}>
          <Card
            title={
              <Space>
                <AlertOutlined />
                <span>System Alerts</span>
              </Space>
            }
            className={styles.indicatorCard}
          >
            <div className={styles.alertsList}>
              {alerts.map((alert, index) => (
                <div key={index} className={styles.alertItem}>
                  <Badge
                    status={alert.severity as any}
                    className={styles.alertBadge}
                  />
                  <span className={styles.alertMessage}>{alert.message}</span>
                </div>
              ))}
            </div>

            <div className={styles.quickStats}>
              <div className={styles.quickStat}>
                <span className={styles.quickStatLabel}>Uptime</span>
                <span className={styles.quickStatValue}>99.97%</span>
              </div>
              <div className={styles.quickStat}>
                <span className={styles.quickStatLabel}>Response Time</span>
                <span className={styles.quickStatValue}>24ms</span>
              </div>
              <div className={styles.quickStat}>
                <span className={styles.quickStatLabel}>Active Nodes</span>
                <span className={styles.quickStatValue}>247</span>
              </div>
            </div>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
