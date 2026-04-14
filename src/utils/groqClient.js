import { SYSTEM_PROMPT } from './systemPrompt';

/** Stream a chat response from our Vercel Backend (/api/chat) */
export async function streamChatResponse({ messages, onChunk, onDone, onError }) {
  // Build messages list: system + conversation history
  const groqMessages = [
    { role: 'system', content: SYSTEM_PROMPT },
    ...messages.map((m) => ({ role: m.role, content: m.content })),
  ];

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages: groqMessages }),
    });

    if (!response.ok) {
      throw new Error(`Server responded with ${response.status}`);
    }

    if (!response.body) {
      throw new Error('No response body');
    }

    const reader = response.body.getReader();
    const decoder = new TextEncoder().encoding === 'utf-8' ? new TextDecoder() : new TextDecoder('utf-8');

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      if (chunk) onChunk?.(chunk);
    }

    onDone?.();
  } catch (err) {
    console.error('[Concierge API]', err);
    onError?.(err?.message ?? 'Communication error. Please try again.');
  }
}
