import LZString from 'lz-string';

export interface ShareMissionPayload {
  id: string;
  b?: number; // confidenceBefore (1-5)
  a?: number; // confidenceAfter (1-5)
  s?: string[]; // steps needing support
  d?: string; // date
}

export interface ShareCardPayload {
  v: 1;
  name: string;
  lang: 'en' | 'ur';
  date: string;
  m: ShareMissionPayload[];
}

export interface StuckCardPayload {
  v: 1;
  t: 'stuck';
  name: string;
  app: string;
  step: string;
  note: string;
  date: string;
}

// Encode JSON -> lz-string -> base64url-safe
export function encodeShareCard(payload: ShareCardPayload | StuckCardPayload): string {
  try {
    const jsonStr = JSON.stringify(payload);
    return LZString.compressToEncodedURIComponent(jsonStr);
  } catch {
    return '';
  }
}

// Decode base64url-safe -> lz-string -> JSON with strict validation
export function decodeShareCard(
  encoded: string
): { success: true; data: ShareCardPayload | StuckCardPayload } | { success: false; error: string } {
  try {
    if (!encoded || encoded.length > 5000) {
      return { success: false, error: 'Payload missing or too large.' };
    }

    const jsonStr = LZString.decompressFromEncodedURIComponent(encoded);
    if (!jsonStr) {
      return { success: false, error: 'Could not decompress data.' };
    }

    const parsed = JSON.parse(jsonStr);
    if (typeof parsed !== 'object' || parsed === null || parsed.v !== 1) {
      return { success: false, error: 'Invalid card format version.' };
    }

    // Sanitize string fields
    const sanitize = (str: unknown) =>
      typeof str === 'string'
        ? str.replace(/[<>'"&]/g, (c) => `&#${c.charCodeAt(0)};`).slice(0, 200)
        : '';

    if (parsed.t === 'stuck') {
      return {
        success: true,
        data: {
          v: 1,
          t: 'stuck',
          name: sanitize(parsed.name),
          app: sanitize(parsed.app),
          step: sanitize(parsed.step),
          note: sanitize(parsed.note),
          date: sanitize(parsed.date),
        },
      };
    }

    // Progress Card
    return {
      success: true,
      data: {
        v: 1,
        name: sanitize(parsed.name),
        lang: parsed.lang === 'ur' ? 'ur' : 'en',
        date: sanitize(parsed.date),
        m: Array.isArray(parsed.m)
          ? parsed.m.slice(0, 20).map((item: Record<string, unknown>) => ({
              id: sanitize(item.id),
              b: typeof item.b === 'number' ? Math.max(1, Math.min(5, item.b)) : undefined,
              a: typeof item.a === 'number' ? Math.max(1, Math.min(5, item.a)) : undefined,
              s: Array.isArray(item.s) ? item.s.slice(0, 10).map(sanitize) : [],
              d: sanitize(item.d),
            }))
          : [],
      },
    };
  } catch {
    return { success: false, error: 'Failed to parse share card.' };
  }
}
