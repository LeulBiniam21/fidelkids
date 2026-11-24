// Client-side service for Addis AI (Amharic AI, Voice TTS, and Translation)

export interface TTSResponse {
  success: boolean;
  audioUrl?: string;
  durationSeconds?: number;
  voiceName?: string;
  error?: string;
}

export interface TranslateResponse {
  success: boolean;
  translatedText?: string;
  sourceLanguage?: string;
  targetLanguage?: string;
  error?: string;
}

export interface ChatResponse {
  success: boolean;
  reply?: string;
  error?: string;
}

let currentAudio: HTMLAudioElement | null = null;

/**
 * Generate native Amharic speech using Addis AI voice models and immediately play it.
 */
export async function playNativeAmharicVoice(
  text: string,
  voiceId: string = 'am-hamen'
): Promise<string | null> {
  try {
    // Stop any previously playing audio clip
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
    }

    const res = await fetch('/api/ai/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, voiceId, language: 'am' }),
    });

    const data: TTSResponse = await res.json();
    if (data.success && data.audioUrl) {
      currentAudio = new Audio(data.audioUrl);
      await currentAudio.play();
      return data.audioUrl;
    } else {
      console.warn('TTS API error:', data.error);
      return null;
    }
  } catch (err) {
    console.error('Failed to play native voice:', err);
    return null;
  }
}

/**
 * Translate between English and Amharic using Addis AI translation engine.
 */
export async function translateText(
  text: string,
  from: 'en' | 'am' = 'en',
  to: 'en' | 'am' = 'am'
): Promise<string> {
  try {
    const res = await fetch('/api/ai/translate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text, from, to }),
    });

    const data: TranslateResponse = await res.json();
    if (data.success && data.translatedText) {
      return data.translatedText;
    } else {
      throw new Error(data.error || 'Translation failed');
    }
  } catch (err: any) {
    console.error('Translation error:', err);
    throw err;
  }
}

/**
 * Ask Anbessa the Mascot AI (powered by Addis-Aleph model) for educational help or Amharic explanations.
 */
export async function chatWithAmharicAI(prompt: string): Promise<string> {
  try {
    const res = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt }),
    });

    const data: ChatResponse = await res.json();
    if (data.success && data.reply) {
      return data.reply;
    } else {
      throw new Error(data.error || 'AI response failed');
    }
  } catch (err: any) {
    console.error('Chat AI error:', err);
    throw err;
  }
}
