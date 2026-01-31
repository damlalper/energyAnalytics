'use client';

import { Row, Col, Card, Skeleton } from 'antd';

export default function DashboardSkeleton() {
  return (
    <div style={{ padding: '32px' }}>
      {/* Stats Cards Skeleton */}
      <Row gutter={[24, 24]} style={{ marginBottom: '32px' }}>
        {[1, 2, 3, 4].map((i) => (
          <Col xs={24} sm={12} lg={6} key={i}>
            <Card>
              <Skeleton active paragraph={{ rows: 2 }} />
            </Card>
          </Col>
        ))}
      </Row>

      {/* Charts Skeleton */}
      <Row gutter={[24, 24]}>
        <Col xs={24} lg={12}>
          <Card>
            <Skeleton.Node active style={{ width: '100%', height: '400px' }}>
              <div style={{ width: '100%', height: '400px' }} />
            </Skeleton.Node>
          </Card>
        </Col>
        <Col xs={24} lg={12}>
          <Card>
            <Skeleton.Node active style={{ width: '100%', height: '400px' }}>
              <div style={{ width: '100%', height: '400px' }} />
            </Skeleton.Node>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
