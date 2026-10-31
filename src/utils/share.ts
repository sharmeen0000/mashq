export interface ShareDataPayload {
  title: string;
  text: string;
  url?: string;
}

export async function shareContent(data: ShareDataPayload): Promise<{ shared: boolean; method: 'native' | 'clipboard' | 'none' }> {
  if (typeof window === 'undefined') {
    return { shared: false, method: 'none' };
  }

  // Tier 1: Native Web Share API
  if ('share' in navigator) {
    try {
      await navigator.share(data);
      return { shared: true, method: 'native' };
    } catch (err) {
      if ((err as Error).name === 'AbortError') {
        return { shared: false, method: 'native' };
      }
      // Fallback to clipboard
    }
  }

  // Tier 2: Clipboard fallback
  if ('clipboard' in navigator && navigator.clipboard.writeText) {
    try {
      const copyText = `${data.title}\n${data.text}${data.url ? `\n${data.url}` : ''}`;
      await navigator.clipboard.writeText(copyText);
      return { shared: true, method: 'clipboard' };
    } catch {
      return { shared: false, method: 'none' };
    }
  }

  return { shared: false, method: 'none' };
}
