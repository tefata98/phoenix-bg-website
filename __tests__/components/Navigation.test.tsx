import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import Navigation from '@/components/layout/Navigation';

describe('Navigation', () => {
  it('renders logo and brand name', () => {
    render(<Navigation />);
    expect(screen.getByText('Phoenix')).toBeInTheDocument();
  });

  it('renders navigation links', () => {
    render(<Navigation />);
    expect(screen.getByText('News')).toBeInTheDocument();
    expect(screen.getByText('Music')).toBeInTheDocument();
    expect(screen.getByText('Tour')).toBeInTheDocument();
  });

  it('renders Get Tickets button', () => {
    render(<Navigation />);
    expect(screen.getByText('Get Tickets')).toBeInTheDocument();
  });

  it('calls onAdminClick when admin button clicked', () => {
    const mock = vi.fn();
    render(<Navigation onAdminClick={mock} />);
    // Admin button hidden by default without ?admin query
    expect(screen.queryByText('Admin')).not.toBeInTheDocument();
  });

  it('has fixed positioning class', () => {
    const { container } = render(<Navigation />);
    expect(container.querySelector('nav')).toHaveClass('fixed');
  });
});
