'use client';

import { Layout } from 'antd';
import { ThunderboltOutlined } from '@ant-design/icons';
import styles from './Header.module.scss';

const { Header: AntHeader } = Layout;

export default function Header() {
  return (
    <AntHeader className={styles.header}>
      <div className={styles.logo}>
        <ThunderboltOutlined className={styles.logoIcon} />
        <span className={styles.logoText}>GridPulse</span>
      </div>
      <div className={styles.tagline}>
        Energy Analytics & Geospatial Dashboard
      </div>
    </AntHeader>
  );
}
