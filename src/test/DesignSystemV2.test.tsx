import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { useStore } from '../store/useStore';
import AppShell from '../components/layout/AppShell';
import ConfidenceRing from '../components/ui/ConfidenceRing';
import { PhoneMockup, VideoCallHero, ShieldSafety } from '../components/illustrations';

describe('Design System v2 & Responsive Shell (Phase N1)', () => {
  it('toggles Night Mode and updates data-theme attribute on document root', () => {
    const store = useStore.getState();
    expect(store.settings.theme).toBe('day');

    store.setTheme('night');
    expect(useStore.getState().settings.theme).toBe('night');
    expect(document.documentElement.getAttribute('data-theme')).toBe('night');

    store.setTheme('day');
    expect(document.documentElement.getAttribute('data-theme')).toBe('day');
  });

  it('toggles Senior Mode and updates data-senior-mode attribute on document root', () => {
    const store = useStore.getState();
    expect(store.settings.seniorMode).toBeFalsy();

    store.setSeniorMode(true);
    expect(useStore.getState().settings.seniorMode).toBe(true);
    expect(document.documentElement.getAttribute('data-senior-mode')).toBe('true');

    store.setSeniorMode(false);
    expect(document.documentElement.getAttribute('data-senior-mode')).toBe('false');
  });

  it('toggles Left-Handed Mode and updates data-left-handed attribute', () => {
    const store = useStore.getState();
    expect(store.settings.leftHanded).toBeFalsy();

    store.setLeftHanded(true);
    expect(useStore.getState().settings.leftHanded).toBe(true);
    expect(document.documentElement.getAttribute('data-left-handed')).toBe('true');

    store.setLeftHanded(false);
    expect(document.documentElement.getAttribute('data-left-handed')).toBe('false');
  });

  it('renders ConfidenceRing with correct percentage label', () => {
    render(<ConfidenceRing value={67} label="Comfortable" />);
    expect(screen.getByText('67%')).toBeInTheDocument();
    expect(screen.getByText('Comfortable')).toBeInTheDocument();
  });

  it('renders original SVG illustrations without crashing', () => {
    const { container: c1 } = render(<PhoneMockup size={80} />);
    expect(c1.querySelector('svg')).toBeInTheDocument();

    const { container: c2 } = render(<VideoCallHero size={80} />);
    expect(c2.querySelector('svg')).toBeInTheDocument();

    const { container: c3 } = render(<ShieldSafety size={80} />);
    expect(c3.querySelector('svg')).toBeInTheDocument();
  });

  it('renders responsive AppShell with desktop sidebar and mobile navigation bar', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppShell>
          <div data-testid="test-content">Mashq Content</div>
        </AppShell>
      </MemoryRouter>
    );

    expect(screen.getByTestId('test-content')).toBeInTheDocument();
    // Desktop main navigation is rendered in the DOM with aria-label
    expect(screen.getByLabelText(/Main navigation|مرکزی نیویگیشن/i)).toBeInTheDocument();
    // Mobile navigation bar is rendered in the DOM with aria-label
    expect(screen.getByLabelText(/Mobile navigation bar|موبائل نیویگیشن بار/i)).toBeInTheDocument();
  });

  it('shows Senior Mode simplified 3 navigation options when senior mode is enabled', () => {
    const store = useStore.getState();
    store.setSeniorMode(true);

    render(
      <MemoryRouter initialEntries={['/']}>
        <AppShell>
          <div>Senior Content</div>
        </AppShell>
      </MemoryRouter>
    );

    // In Senior mode, "Senior Mode Active" status banner is rendered in desktop sidebar
    expect(screen.getByText(/Senior Mode Active|آسان بزرگ موڈ فعال ہے/i)).toBeInTheDocument();

    // Reset store
    store.setSeniorMode(false);
  });
});
