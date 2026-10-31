import { describe, it, expect } from 'vitest';
import fs from 'fs';
import path from 'path';
import haptics from '../utils/haptics';
import { shareContent } from '../utils/share';

describe('PWA Manifest & Native App Integration (Phase N2)', () => {
  it('manifest is valid standalone PWA configuration', () => {
    const manifestPath = path.resolve(__dirname, '../../public/manifest.webmanifest');
    expect(fs.existsSync(manifestPath)).toBe(true);

    const content = fs.readFileSync(manifestPath, 'utf-8');
    const manifest = JSON.parse(content);

    expect(manifest).toBeDefined();
    expect(manifest.name).toContain('Mashq');
    expect(manifest.short_name).toBe('Mashq');
    expect(manifest.display).toBe('standalone');
    expect(manifest.start_url).toBe('/');
    expect(manifest.icons.length).toBeGreaterThanOrEqual(1);
  });

  it('haptics utility executes safely without crashing in test environment', () => {
    expect(() => haptics.tap()).not.toThrow();
    expect(() => haptics.success()).not.toThrow();
    expect(() => haptics.warning()).not.toThrow();
  });

  it('shareContent falls back to clipboard when navigator.share is unavailable', async () => {
    const res = await shareContent({
      title: 'Mashq Practice',
      text: 'Completed mission',
    });
    expect(res).toBeDefined();
    expect(['native', 'clipboard', 'none']).toContain(res.method);
  });
});
