'use client';

import { Layout, Button, Space } from 'antd';
import { ThunderboltOutlined, BulbOutlined, BulbFilled } from '@ant-design/icons';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './Header.module.scss';

const { Header: AntHeader } = Layout;

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <AntHeader className={styles.header}>
      <div className={styles.logo}>
        <ThunderboltOutlined className={styles.logoIcon} />
        <span className={styles.logoText}>GridPulse</span>
      </div>
      <Space size="large" className={styles.actions}>
        <div className={styles.tagline}>
          Energy Analytics & Geospatial Dashboard
        </div>
        <Button
          type="text"
          icon={theme === 'dark' ? <BulbFilled /> : <BulbOutlined />}
          onClick={toggleTheme}
          className={styles.themeToggle}
          size="large"
        />
      </Space>
    </AntHeader>
  );
}
