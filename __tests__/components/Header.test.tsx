import { render, screen, fireEvent } from '@testing-library/react';
import Header from '@/components/layout/Header';
import { ThemeProvider } from '@/contexts/ThemeContext';

describe('Header Component', () => {
  it('should render GridPulse logo', () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

    expect(screen.getByText('GridPulse')).toBeInTheDocument();
  });

  it('should render tagline', () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

    expect(screen.getByText('Energy Analytics Dashboard')).toBeInTheDocument();
  });

  it('should have theme toggle button', () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

    const themeButton = screen.getByRole('button');
    expect(themeButton).toBeInTheDocument();
  });

  it('should toggle theme when button is clicked', () => {
    render(
      <ThemeProvider>
        <Header />
      </ThemeProvider>
    );

    const themeButton = screen.getByRole('button');

    // Initial state should be light (default)
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');

    // Click to toggle
    fireEvent.click(themeButton);

    // Should change to dark
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });
});
