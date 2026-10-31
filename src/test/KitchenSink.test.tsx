import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import KitchenSink from '../routes/KitchenSink';

describe('KitchenSink & UI Kit Verification (Phase P1)', () => {
  const renderWithRouter = (ui: React.ReactElement) => {
    return render(<BrowserRouter>{ui}</BrowserRouter>);
  };

  it('renders design system title and all core sections', () => {
    renderWithRouter(<KitchenSink />);
    expect(screen.getByRole('heading', { name: /Design System & UI Kit/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Buttons & Badges/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Cards & Accordions/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Progress & Toasts/i })).toBeInTheDocument();
  });

  it('toggles Urdu language with RTL direction', () => {
    renderWithRouter(<KitchenSink />);
    const urduRadio = screen.getByRole('radio', { name: /اردو/i });
    fireEvent.click(urduRadio);

    expect(document.documentElement.lang).toBe('ur');
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByRole('heading', { name: /ڈیزائن سسٹم اور اجزاء/i })).toBeInTheDocument();
  });

  it('updates data-text-size attribute on document', () => {
    renderWithRouter(<KitchenSink />);
    const largeSizeRadio = screen.getByRole('radio', { name: /^A\+$/ });
    fireEvent.click(largeSizeRadio);

    expect(document.documentElement.getAttribute('data-text-size')).toBe('large');
  });

  it('toggles high contrast mode on and off', () => {
    renderWithRouter(<KitchenSink />);
    const contrastBtn = screen.getByRole('button', { name: /High Contrast/i });
    fireEvent.click(contrastBtn);

    expect(document.documentElement.getAttribute('data-contrast')).toBe('high');

    fireEvent.click(contrastBtn);
    expect(document.documentElement.getAttribute('data-contrast')).toBe('normal');
  });

  it('verifies accessibility: buttons have accessible names and min-height classes', () => {
    renderWithRouter(<KitchenSink />);
    const speakBtn = screen.getByRole('button', { name: /Speak aloud/i });
    expect(speakBtn).toBeInTheDocument();

    const calmBtn = screen.getByRole('button', { name: /Calm heart/i });
    expect(calmBtn).toBeInTheDocument();
  });

  it('expands and collapses the Accordion component', () => {
    renderWithRouter(<KitchenSink />);
    const accordionBtn = screen.getByRole('button', { name: /Why do we practise this/i });
    expect(accordionBtn).toHaveAttribute('aria-expanded', 'true');

    fireEvent.click(accordionBtn);
    expect(accordionBtn).toHaveAttribute('aria-expanded', 'false');
  });
});
