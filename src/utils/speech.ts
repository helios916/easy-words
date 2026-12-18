import { ALL_ACTIVE_WORDS } from '../data';
import { AccentType } from '../types/vocab';

function normalizeLookupKey(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

const LOCAL_WORD_SLUGS = new Map<string, string>();
for (const w of ALL_ACTIVE_WORDS) {
  LOCAL_WORD_SLUGS.set(normalizeLookupKey(w.word), w.id);
  LOCAL_WORD_SLUGS.set(normalizeLookupKey(w.id), w.id);
}

let currentAudio: HTMLAudioElement | null = null;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let pendingSpeakTimer: number | null = null;
let cachedVoices: SpeechSynthesisVoice[] = [];

function refreshVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return [];
  }
  cachedVoices = window.speechSynthesis.getVoices();
  return cachedVoices;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

function pickVoice(accent: AccentType): SpeechSynthesisVoice | undefined {
  const voices = cachedVoices.length > 0 ? cachedVoices : refreshVoices();
  if (voices.length === 0) return undefined;

  const exact = voices.find(
    (v) => v.lang.toLowerCase() === accent.toLowerCase() && v.localService
  );
  if (exact) return exact;

  const langMatch = voices.find((v) => v.lang.toLowerCase() === accent.toLowerCase());
  if (langMatch) return langMatch;

  const prefix = accent.split('-')[0].toLowerCase();
  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix));
}

export function isSpeechSupported(): boolean {
  return (
    typeof window !== 'undefined' &&
    (typeof Audio !== 'undefined' || 'speechSynthesis' in window)
  );
}

function stopLocalAudio(): void {
  if (currentAudio) {
    try {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio.currentTime = 0;
    } catch {
      // ignore
    }
    currentAudio = null;
  }
}

function speakWithSpeechSynthesis(
  text: string,
  accent: AccentType,
  rate: number
): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  try {
    const synth = window.speechSynthesis;
    const wasBusy = synth.speaking || synth.pending;
    if (wasBusy) {
      synth.cancel();
    }
    synth.resume?.();

    const runSpeak = () => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = accent;
      utterance.rate = rate;
      utterance.pitch = 1.02;

      const voice = pickVoice(accent);
      if (voice) {
        utterance.voice = voice;
      }

      activeUtterance = utterance;
      utterance.onend = () => {
        if (activeUtterance === utterance) activeUtterance = null;
      };
      utterance.onerror = () => {
        if (activeUtterance === utterance) activeUtterance = null;
      };

      synth.speak(utterance);
    };

    if (wasBusy) {
      pendingSpeakTimer = window.setTimeout(() => {
        pendingSpeakTimer = null;
        runSpeak();
      }, 25);
    } else {
      runSpeak();
    }
  } catch {
    // Gracefully ignore browser speech restrictions
  }
}

function playAudioUrl(
  url: string,
  rate: number,
  onFallback: () => void
): void {
  if (typeof Audio === 'undefined') {
    onFallback();
    return;
  }

  let settled = false;
  const fallbackOnce = () => {
    if (settled) return;
    settled = true;
    onFallback();
  };

  try {
    const audio = new Audio(url);
    audio.playbackRate = rate;
    currentAudio = audio;

    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
    };
    audio.onerror = () => {
      if (currentAudio === audio) currentAudio = null;
      fallbackOnce();
    };

    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        if (currentAudio === audio) currentAudio = null;
        fallbackOnce();
      });
    }
  } catch {
    fallbackOnce();
  }
}

export function stopSpeaking(): void {
  if (pendingSpeakTimer !== null) {
    window.clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
  stopLocalAudio();

  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      activeUtterance = null;
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // ignore
    }
  }
}

export function speakText(
  text: string,
  accent: AccentType = 'en-US',
  rate = 0.95
): void {
  const cleaned = text.trim();
  if (!cleaned) return;

  stopSpeaking();

  const normalized = normalizeLookupKey(cleaned);
  const localSlug =
    LOCAL_WORD_SLUGS.get(normalized) ??
    LOCAL_WORD_SLUGS.get(normalized.replace(/\s+/g, '-'));

  const playRemoteOrTts = () => {
    const youdaoType = accent === 'en-GB' ? 1 : 2;
    const remoteUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(
      cleaned
    )}&type=${youdaoType}`;

    playAudioUrl(remoteUrl, rate, () => {
      speakWithSpeechSynthesis(cleaned, accent, rate);
    });
  };

  if (localSlug) {
    const dir = accent === 'en-GB' ? 'uk' : 'us';
    const localUrl = `/audio/${dir}/${localSlug}.m4a`;
    playAudioUrl(localUrl, rate, playRemoteOrTts);
    return;
  }

  playRemoteOrTts();
}
