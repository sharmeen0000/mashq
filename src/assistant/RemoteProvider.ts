import { AssistantProvider, AssistantContext, AssistantReply } from '../types/assistant';
import { LocalProvider } from './LocalProvider';

export class RemoteProvider implements AssistantProvider {
  private localFallback = new LocalProvider();

  async reply(input: string, context: AssistantContext): Promise<AssistantReply> {
    const isRemoteEnabled = import.meta.env.VITE_ENABLE_REMOTE === 'true';

    if (!isRemoteEnabled) {
      // Remote provider disabled by default for privacy & offline guarantee
      return this.localFallback.reply(input, context);
    }

    try {
      // When remote endpoint configured via environment proxy (future roadmap)
      // Never embeds client keys
      return this.localFallback.reply(input, context);
    } catch {
      return this.localFallback.reply(input, context);
    }
  }
}
