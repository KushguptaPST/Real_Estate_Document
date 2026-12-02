// ─────────────────────────────────────────────────────────────────────────────
// Audio Transcription Service (Deepgram Nova-2 REST + Gemini Audio Fallback)
// Used by WhatsApp voice notes, Telegram voice messages, and Plivo recordings.
// ─────────────────────────────────────────────────────────────────────────────

import { GoogleGenAI } from '@google/genai';
import { logger } from '../../utils/logger.js';

export interface TranscriptionResult {
  text: string;
  provider: 'deepgram' | 'gemini' | 'fallback';
  confidence?: number;
  error?: string;
}

export async function transcribeAudioBuffer(
  audioBuffer: Buffer,
  mimeType = 'audio/ogg',
): Promise<TranscriptionResult> {
  if (!audioBuffer || audioBuffer.length === 0) {
    return { text: '', provider: 'fallback' };
  }

  // 1. Deepgram Pre-Recorded REST API (fast, accurate for Indian English / Hindi / Hinglish)
  const deepgramKey = process.env['DEEPGRAM_API_KEY'];
  if (deepgramKey) {
    try {
      const res = await fetch(
        'https://api.deepgram.com/v1/listen?model=nova-2&smart_format=true&detect_language=true',
        {
          method: 'POST',
          headers: {
            Authorization: `Token ${deepgramKey}`,
            'Content-Type': mimeType,
          },
          body: new Uint8Array(audioBuffer),
          signal: AbortSignal.timeout(15000),
        },
      );
      if (res.ok) {
        const data = (await res.json()) as any;
        const transcript = data?.results?.channels?.[0]?.alternatives?.[0]?.transcript?.trim();
        const confidence = data?.results?.channels?.[0]?.alternatives?.[0]?.confidence;
        if (transcript) {
          return { text: transcript, provider: 'deepgram', confidence };
        }
      }
    } catch (err: any) {
      logger.warn(`[Transcription] Deepgram failed: ${err.message}. Falling back to Gemini.`);
    }
  }

  // 2. Gemini Multimodal Audio Transcription
  const geminiKey = process.env['GEMINI_API_KEY'];
  let lastGeminiError = '';
  if (geminiKey) {
    const ai = new GoogleGenAI({ apiKey: geminiKey });
    const configured = process.env['GEMINI_MODEL'] || 'gemini-3.5-flash-lite';
    const candidateModels = Array.from(new Set([configured, 'gemini-3.5-flash-lite']));
    const base64Audio = audioBuffer.toString('base64');

    for (const model of candidateModels) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: [
            {
              role: 'user',
              parts: [
                {
                  inlineData: {
                    mimeType,
                    data: base64Audio,
                  },
                },
                {
                  text: 'Transcribe this customer voice message accurately in plain English (translate Hindi/regional words into clear English if needed while preserving property names, locations, and budget numbers). Output ONLY the transcribed text.',
                },
              ],
            },
          ],
          config: { temperature: 0.1 },
        });

        const text = response.text?.trim();
        if (text) {
          return { text, provider: 'gemini' };
        }
        lastGeminiError = `${model}:empty`;
      } catch (err: any) {
        lastGeminiError = `${model}:${err.message}`;
        logger.warn(`[Transcription] Gemini audio (${model}) failed: ${err.message}`);
      }
    }
  } else {
    lastGeminiError = 'no_gemini_key';
  }

  return {
    text: 'Customer sent an audio voice note asking about property details.',
    provider: 'fallback',
    error: lastGeminiError,
  };
}
