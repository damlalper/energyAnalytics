'use client';

import { Layout, Row, Col, Space } from 'antd';
import { useState, useEffect } from 'react';
import {
  GithubOutlined,
  LinkedinOutlined,
  TwitterOutlined,
  ThunderboltOutlined,
  HeartFilled,
} from '@ant-design/icons';
import styles from './Footer.module.scss';

const { Footer: AntFooter } = Layout;

export default function Footer() {
  const [mounted, setMounted] = useState(false);
  const [currentYear, setCurrentYear] = useState(2026);

  useEffect(() => {
    setMounted(true);
    setCurrentYear(new Date().getFullYear());
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <AntFooter className={styles.footer}>
      <div className={styles.container}>
        <Row gutter={[32, 32]}>
          <Col xs={24} md={8}>
            <div className={styles.brand}>
              <div className={styles.logo}>
                <ThunderboltOutlined className={styles.logoIcon} />
                <span className={styles.logoText}>GridPulse</span>
              </div>
              <p className={styles.description}>
                Big Data & Analytics SaaS platform for the U.S. energy market.
                Empowering sustainable energy decisions through data-driven insights.
              </p>
            </div>
          </Col>

          <Col xs={12} sm={8} md={5}>
            <div className={styles.section}>
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#analytics">Analytics</a></li>
                <li><a href="#pricing">Pricing</a></li>
                <li><a href="#api">API</a></li>
              </ul>
            </div>
          </Col>

          <Col xs={12} sm={8} md={5}>
            <div className={styles.section}>
              <h4>Company</h4>
              <ul>
                <li><a href="#about">About Us</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#careers">Careers</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
          </Col>

          <Col xs={24} sm={8} md={6}>
            <div className={styles.section}>
              <h4>Connect</h4>
              <Space size="large" className={styles.social}>
                <a href="https://github.com" target="_blank" rel="noopener noreferrer">
                  <GithubOutlined />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
                  <LinkedinOutlined />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
                  <TwitterOutlined />
                </a>
              </Space>
            </div>
          </Col>
        </Row>

        <div className={styles.bottom}>
          <div className={styles.copyright}>
            © {currentYear} GridPulse. All rights reserved.
          </div>
          <div className={styles.madeWith}>
            Made with <HeartFilled className={styles.heart} /> for sustainable energy
          </div>
        </div>
      </div>
    </AntFooter>
  );
}
