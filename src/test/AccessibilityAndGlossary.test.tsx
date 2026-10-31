import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Glossary from '../routes/Glossary';
import CheatCards from '../routes/CheatCards';
import { glossaryTerms } from '../data/glossary';

describe('Accessibility, Glossary & Cheat Cards (Phase P9)', () => {
  it('contains at least 10 core digital glossary terms with analogies in English and Urdu', () => {
    expect(glossaryTerms.length).toBeGreaterThanOrEqual(10);
    const otp = glossaryTerms.find((t) => t.id === 'otp');
    expect(otp).toBeDefined();
    expect(otp?.term.en).toContain('OTP');
    expect(otp?.analogy.en).toContain('disposable');
    expect(otp?.term.ur).toContain('او ٹی پی');
  });

  it('renders Glossary route and filters by search query', () => {
    render(
      <MemoryRouter>
        <Glossary />
      </MemoryRouter>
    );

    expect(screen.getByText(/Plain Language Digital Glossary/i)).toBeInTheDocument();
    expect(screen.getByText(/OTP \(One-Time Password\)/i)).toBeInTheDocument();

    const searchInput = screen.getByPlaceholderText(/Search words/i);
    fireEvent.change(searchInput, { target: { value: 'Browser' } });

    expect(screen.getByText(/Browser \(Chrome, Safari\)/i)).toBeInTheDocument();
    expect(screen.queryByText(/OTP \(One-Time Password\)/i)).not.toBeInTheDocument();
  });

  it('renders CheatCards route with print button and 3 rules to remember', () => {
    render(
      <MemoryRouter>
        <CheatCards />
      </MemoryRouter>
    );

    expect(screen.getByText(/Printable Bedside Cheat Sheet/i)).toBeInTheDocument();
    expect(screen.getByText(/3 Rules to Remember:/i)).toBeInTheDocument();
    expect(screen.getByText(/Print This Card/i)).toBeInTheDocument();
  });

  it('preserves skip to main content link for keyboard accessibility', () => {
    render(
      <MemoryRouter>
        <Glossary />
      </MemoryRouter>
    );

    const skipLink = screen.getByText(/Skip to main content/i);
    expect(skipLink).toBeInTheDocument();
    expect(skipLink.getAttribute('href')).toBe('#main-content');
  });
});
