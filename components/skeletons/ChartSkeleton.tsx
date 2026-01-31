'use client';

import { Card, Skeleton } from 'antd';
import styles from '../charts/Charts.module.scss';

interface ChartSkeletonProps {
  title?: string;
  height?: number;
}

export default function ChartSkeleton({ title = 'Loading...', height = 400 }: ChartSkeletonProps) {
  return (
    <Card title={title} className={styles.chartCard}>
      <Skeleton.Node active style={{ width: '100%', height: `${height}px` }}>
        <div style={{
          width: '100%',
          height: `${height}px`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          <Skeleton.Button active size="large" block />
        </div>
      </Skeleton.Node>
    </Card>
  );
}
