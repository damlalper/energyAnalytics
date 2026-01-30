import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { ConfigProvider } from "antd";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GridPulse - Energy Analytics & Geospatial Dashboard",
  description: "Big Data & Analytics SaaS platform for the U.S. energy market",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <ConfigProvider
          theme={{
            token: {
              colorPrimary: '#0066ff',
              borderRadius: 12,
              colorBgContainer: '#ffffff',
              colorText: 'rgba(0, 0, 0, 0.85)',
              colorTextSecondary: 'rgba(0, 0, 0, 0.65)',
              colorBorder: 'rgba(0, 0, 0, 0.15)',
              colorBorderSecondary: 'rgba(0, 0, 0, 0.1)',
            },
            components: {
              Card: {
                colorBgContainer: '#ffffff',
                colorBorderSecondary: 'rgba(0, 0, 0, 0.1)',
              },
              Select: {
                colorBgContainer: '#ffffff',
                colorBorder: 'rgba(0, 0, 0, 0.15)',
                colorText: 'rgba(0, 0, 0, 0.85)',
              },
              DatePicker: {
                colorBgContainer: '#ffffff',
                colorBorder: 'rgba(0, 0, 0, 0.15)',
                colorText: 'rgba(0, 0, 0, 0.85)',
              },
              Button: {
                borderRadius: 8,
              },
            },
          }}
        >
          {children}
        </ConfigProvider>
      </body>
    </html>
  );
}
