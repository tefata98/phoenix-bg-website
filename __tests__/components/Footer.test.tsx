import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import Footer from '@/components/layout/Footer';

describe('Footer', () => {
  it('renders tagline', () => {
    render(<Footer />);
    expect(screen.getByText('From the')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Footer />);
    expect(screen.getByText('News')).toBeInTheDocument();
    expect(screen.getByText('Discography')).toBeInTheDocument();
    expect(screen.getByText('Booking')).toBeInTheDocument();
  });

  it('renders mailing list form', () => {
    render(<Footer />);
    expect(screen.getByPlaceholderText('your@email.com')).toBeInTheDocument();
    expect(screen.getByText('Sign up')).toBeInTheDocument();
  });

  it('shows success state after submit', () => {
    render(<Footer />);
    const input = screen.getByPlaceholderText('your@email.com');
    const button = screen.getByText('Sign up');

    fireEvent.change(input, { target: { value: 'test@example.com' } });
    fireEvent.click(button);

    expect(screen.getByText('✓ in')).toBeInTheDocument();
  });

  it('renders copyright', () => {
    render(<Footer />);
    expect(screen.getByText(/© 2026 Phoenix BG/)).toBeInTheDocument();
  });

  it('renders social links', () => {
    render(<Footer />);
    expect(screen.getByText('Instagram')).toBeInTheDocument();
    expect(screen.getByText('YouTube')).toBeInTheDocument();
  });
});
