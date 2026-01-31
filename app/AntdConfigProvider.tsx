'use client';

import { ReactNode } from 'react';
import { ConfigProvider } from 'antd';
import { useTheme } from '@/contexts/ThemeContext';

export default function AntdConfigProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme();

  const lightTheme = {
    token: {
      colorPrimary: '#0066ff',
      borderRadius: 12,
      colorBgContainer: '#ffffff',
      colorText: 'rgba(0, 0, 0, 0.88)',
      colorTextSecondary: 'rgba(0, 0, 0, 0.65)',
      colorBorder: 'rgba(0, 0, 0, 0.15)',
      colorBorderSecondary: 'rgba(0, 0, 0, 0.1)',
      colorBgElevated: '#ffffff',
    },
    components: {
      Card: {
        colorBgContainer: '#ffffff',
        colorBorderSecondary: 'rgba(0, 0, 0, 0.1)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
      },
      Select: {
        colorBgContainer: '#ffffff',
        colorBorder: 'rgba(0, 0, 0, 0.15)',
        colorText: 'rgba(0, 0, 0, 0.88)',
      },
      DatePicker: {
        colorBgContainer: '#ffffff',
        colorBorder: 'rgba(0, 0, 0, 0.15)',
        colorText: 'rgba(0, 0, 0, 0.88)',
      },
      Button: {
        borderRadius: 8,
      },
    },
  };

  const darkTheme = {
    token: {
      colorPrimary: '#4d94ff',
      borderRadius: 12,
      colorBgContainer: '#141824',
      colorText: 'rgba(255, 255, 255, 0.92)',
      colorTextSecondary: 'rgba(255, 255, 255, 0.70)',
      colorBorder: 'rgba(255, 255, 255, 0.15)',
      colorBorderSecondary: 'rgba(255, 255, 255, 0.12)',
      colorBgElevated: '#1a2332',
    },
    components: {
      Card: {
        colorBgContainer: '#141824',
        colorBorderSecondary: 'rgba(255, 255, 255, 0.12)',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)',
      },
      Select: {
        colorBgContainer: '#141824',
        colorBorder: 'rgba(255, 255, 255, 0.15)',
        colorText: 'rgba(255, 255, 255, 0.92)',
      },
      DatePicker: {
        colorBgContainer: '#141824',
        colorBorder: 'rgba(255, 255, 255, 0.15)',
        colorText: 'rgba(255, 255, 255, 0.92)',
      },
      Button: {
        borderRadius: 8,
      },
    },
  };

  return (
    <ConfigProvider theme={theme === 'light' ? lightTheme : darkTheme}>
      {children}
    </ConfigProvider>
  );
}
