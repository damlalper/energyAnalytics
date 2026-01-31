'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Result, Button } from 'antd';
import { ReloadOutlined } from '@ant-design/icons';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      error,
      errorInfo: null,
    };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);

    this.setState({
      error,
      errorInfo,
    });

    // Here you can log to an error reporting service
    // Example: logErrorToService(error, errorInfo);
  }

  handleReset = () => {
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          minHeight: '400px',
          padding: '48px 24px',
        }}>
          <Result
            status="error"
            title="Something went wrong"
            subTitle="We're sorry for the inconvenience. Please try refreshing the page or contact support if the problem persists."
            extra={[
              <Button
                type="primary"
                key="reload"
                icon={<ReloadOutlined />}
                onClick={() => window.location.reload()}
              >
                Reload Page
              </Button>,
              <Button key="reset" onClick={this.handleReset}>
                Try Again
              </Button>,
            ]}
          >
            {process.env.NODE_ENV === 'development' && this.state.error && (
              <div style={{
                textAlign: 'left',
                marginTop: '24px',
                padding: '16px',
                background: '#f5f5f5',
                borderRadius: '8px',
                maxWidth: '600px',
              }}>
                <h4 style={{ marginTop: 0 }}>Error Details (Development Only):</h4>
                <p style={{ color: '#d32f2f', fontFamily: 'monospace', fontSize: '12px' }}>
                  {this.state.error.toString()}
                </p>
                {this.state.errorInfo && (
                  <details style={{ whiteSpace: 'pre-wrap', fontSize: '11px', marginTop: '8px' }}>
                    <summary style={{ cursor: 'pointer', marginBottom: '8px' }}>Stack Trace</summary>
                    {this.state.errorInfo.componentStack}
                  </details>
                )}
              </div>
            )}
          </Result>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
