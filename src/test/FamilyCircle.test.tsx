import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import {
  encodeShareCard,
  decodeShareCard,
  ShareCardPayload,
  StuckCardPayload,
} from '../utils/shareCard';
import { generateIcsFile } from '../utils/ics';
import TogetherSuggestion from '../components/family/TogetherSuggestion';
import Circle from '../routes/Circle';

describe('Family Circle & Share Card Engine', () => {
  it('correctly encodes and decodes a Progress ShareCardPayload', () => {
    const payload: ShareCardPayload = {
      v: 1,
      name: 'Mrs. Nasreen',
      lang: 'en',
      date: '2026-10-31',
      m: [
        { id: 'chatly-join-call', b: 2, a: 5, s: ['unmute-mic'], d: 'Today' },
        { id: 'bank-send-money', b: 1, a: 4, s: [], d: 'Today' },
      ],
    };

    const encoded = encodeShareCard(payload);
    expect(encoded).toBeTruthy();
    expect(typeof encoded).toBe('string');

    const result = decodeShareCard(encoded);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.name).toBe('Mrs. Nasreen');
      expect(result.data.v).toBe(1);
      if (!('t' in result.data)) {
        expect(result.data.m).toHaveLength(2);
        expect(result.data.m[0].a).toBe(5);
      }
    }
  });

  it('correctly encodes and decodes a StuckCardPayload', () => {
    const payload: StuckCardPayload = {
      v: 1,
      t: 'stuck',
      name: 'Nasreen',
      app: 'WhatsApp',
      step: 'Mic was muted',
      note: 'Areeba said she cannot hear me',
      date: '2026-10-31',
    };

    const encoded = encodeShareCard(payload);
    const result = decodeShareCard(encoded);

    expect(result.success).toBe(true);
    if (result.success && 't' in result.data) {
      expect(result.data.t).toBe('stuck');
      expect(result.data.name).toBe('Nasreen');
      expect(result.data.app).toBe('WhatsApp');
      expect(result.data.note).toBe('Areeba said she cannot hear me');
    }
  });

  it('gracefully fails on corrupt or tampered payloads', () => {
    const invalidResult = decodeShareCard('INVALID_GARBAGE_PAYLOAD');
    expect(invalidResult.success).toBe(false);
  });

  it('renders empathetic prompt in TogetherSuggestion', () => {
    render(
      <TogetherSuggestion
        missionId="chatly-join-call"
        learnerName="Mrs. Nasreen"
        lang="en"
      />
    );

    expect(screen.getByText(/Have a short video call with Mrs. Nasreen/i)).toBeInTheDocument();
    expect(screen.getByText(/Resist taking the phone/i)).toBeInTheDocument();
  });

  it('generates an ICS calendar invite file without crashing', () => {
    const createObjectURLMock = vi.fn().mockReturnValue('blob:mock-url');
    const revokeObjectURLMock = vi.fn();
    window.URL.createObjectURL = createObjectURLMock;
    window.URL.revokeObjectURL = revokeObjectURLMock;

    expect(() => {
      generateIcsFile({
        title: 'Video call practice with Mrs. Nasreen',
        description: 'Mrs. Nasreen just practised joining a call on Mashq!',
        startDate: new Date('2026-11-01T16:00:00Z'),
        durationMinutes: 15,
      });
    }).not.toThrow();

    expect(createObjectURLMock).toHaveBeenCalled();
  });

  it('renders Circle route in demo view when no query parameter is provided', () => {
    render(
      <MemoryRouter initialEntries={['/circle']}>
        <Circle />
      </MemoryRouter>
    );

    expect(screen.getByText(/Family Helper Demo View/i)).toBeInTheDocument();
    expect(screen.getByText(/Celebrate Mrs. Nasreen's Digital Steps!/i)).toBeInTheDocument();
    expect(screen.getByText(/3 Golden Rules for Family Tech Helpers/i)).toBeInTheDocument();
  });
});
