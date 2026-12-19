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

const NOVELTY_VOICE_RE =
  /albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|eddy|flo|fred|good news|grandma|grandpa|hysterical|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox/i;

const PREFERRED_VOICES: Record<AccentType, string[]> = {
  'en-US': [
    'samantha',
    'ava',
    'allison',
    'susan',
    'alex',
    'nicky',
    'aaron',
    'microsoft aria',
    'microsoft jenny',
    'microsoft guy',
    'microsoft zira',
    'microsoft david',
    'google us english',
  ],
  'en-GB': [
    'daniel',
    'serena',
    'kate',
    'martha',
    'arthur',
    'oliver',
    'microsoft sonia',
    'microsoft libby',
    'microsoft ryan',
    'microsoft hazel',
    'microsoft george',
    'google uk english female',
    'google uk english male',
  ],
};

function normalizeLang(lang: string): string {
  return lang.replace(/_/g, '-').toLowerCase();
}

function scoreVoice(voice: SpeechSynthesisVoice, accent: AccentType): number {
  const voiceLang = normalizeLang(voice.lang);
  const targetLang = normalizeLang(accent);
  const nameLower = voice.name.toLowerCase();

  if (!voiceLang.startsWith('en')) return -1;

  let score = 0;

  // Prefer exact requested accent over other English locales
  if (voiceLang === targetLang) {
    score += 100;
  } else if (voiceLang.startsWith('en-')) {
    score += 20;
  }

  // Prefer local human voices (instant playback, reliable offline & in mainland China)
  if (voice.localService) {
    score += 50;
  }

  // Ranked natural voice preference list
  const prefs = PREFERRED_VOICES[accent];
  const prefIdx = prefs.findIndex((p) => nameLower.includes(p));
  if (prefIdx !== -1) {
    score += 40 + (prefs.length - prefIdx) * 2;
  }

  // Bonus for enhanced/premium/natural system voices
  if (/enhanced|premium|natural/i.test(voice.name)) {
    score += 15;
  }

  if (voice.default) {
    score += 5;
  }

  return score;
}

function pickVoice(accent: AccentType): SpeechSynthesisVoice | undefined {
  const voices = cachedVoices.length > 0 ? cachedVoices : refreshVoices();
  if (voices.length === 0) return undefined;

  const englishVoices = voices.filter((v) => normalizeLang(v.lang).startsWith('en'));
  if (englishVoices.length === 0) return undefined;

  const naturalVoices = englishVoices.filter((v) => !NOVELTY_VOICE_RE.test(v.name));
  const pool = naturalVoices.length > 0 ? naturalVoices : englishVoices;

  let best: SpeechSynthesisVoice | undefined;
  let bestScore = -1;
  for (const voice of pool) {
    const s = scoreVoice(voice, accent);
    if (s > bestScore) {
      bestScore = s;
      best = voice;
    }
  }
  return best;
}

export function getPreferredVoiceName(accent: AccentType): string | null {
  return pickVoice(accent)?.name ?? null;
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
  rate: number,
  waitAfterCancel = false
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
      utterance.pitch = 1.0;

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

    if (wasBusy || waitAfterCancel) {
      pendingSpeakTimer = window.setTimeout(() => {
        pendingSpeakTimer = null;
        runSpeak();
      }, 30);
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

export function stopSpeaking(): boolean {
  let cancelledSpeech = false;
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
        cancelledSpeech = true;
      }
    } catch {
      // ignore
    }
  }
  return cancelledSpeech;
}

export function speakText(
  text: string,
  accent: AccentType = 'en-US',
  rate = 0.95
): void {
  const cleaned = text.trim();
  if (!cleaned) return;

  const wasCancelled = stopSpeaking();

  const normalized = normalizeLookupKey(cleaned);
  const localSlug =
    LOCAL_WORD_SLUGS.get(normalized) ??
    LOCAL_WORD_SLUGS.get(normalized.replace(/\s+/g, '-'));

  const speakFallback = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      speakWithSpeechSynthesis(cleaned, accent, rate, wasCancelled);
      return;
    }
    const youdaoType = accent === 'en-GB' ? 1 : 2;
    const remoteUrl = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(
      cleaned
    )}&type=${youdaoType}`;
    playAudioUrl(remoteUrl, rate, () => {});
  };

  if (localSlug) {
    const dir = accent === 'en-GB' ? 'uk' : 'us';
    const localUrl = `/audio/${dir}/${localSlug}.m4a`;
    playAudioUrl(localUrl, rate, speakFallback);
    return;
  }

  speakWithSpeechSynthesis(cleaned, accent, rate, wasCancelled);
}
