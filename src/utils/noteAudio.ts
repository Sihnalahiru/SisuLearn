import type { StudyNoteContent } from '../types';

export type NoteSectionKey = 'intro' | 'keypoints' | 'memory' | 'model' | 'exam';

export interface NoteSpeechSegment {
  key: NoteSectionKey;
  labelSi: string;
  labelEn: string;
  text: string;
  lang: 'si-LK' | 'en-GB';
}

const AUTO_PLAY_KEY = 'sisulearn_notes_autoplay_v1';

export function getNoteAutoPlayPref(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    const val = window.localStorage.getItem(AUTO_PLAY_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function setNoteAutoPlayPref(enabled: boolean): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(AUTO_PLAY_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage quota errors
  }
}

export function getNoteAudioMp3Url(noteId: string): string {
  return `/audio/notes/${noteId}.mp3`;
}

export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/→/g, ', ')
    .replace(/↑/g, ' වැඩි වේ ')
    .replace(/↓/g, ' අඩු වේ ')
    .replace(/[✓•·|]/g, ', ')
    .replace(/\n+/g, '. ')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

export function buildNoteSpeechSegments(note: StudyNoteContent): NoteSpeechSegment[] {
  const isBilingual = note.languageMode === 'bilingual';
  const segments: NoteSpeechSegment[] = [
    {
      key: 'intro',
      labelSi: '01. සරල උදාහරණය',
      labelEn: '01. Story Intro',
      text: cleanTextForSpeech(
        isBilingual
          ? `${note.titleSi}. ${note.storyIntro}`
          : `${note.titleSi}. ${note.storyIntro}`
      ),
      lang: 'si-LK',
    },
    {
      key: 'keypoints',
      labelSi: '02. ප්‍රධාන කරුණු',
      labelEn: '02. Key Points',
      text: cleanTextForSpeech(
        isBilingual
          ? `Key points. ${note.keyPoints.join('. ')}`
          : `ප්‍රධාන කරුණු. ${note.keyPoints.join('. ')}`
      ),
      lang: isBilingual ? 'en-GB' : 'si-LK',
    },
    {
      key: 'memory',
      labelSi: '03. මතක තබා ගැනීමේ රහස',
      labelEn: '03. Memory Trick',
      text: cleanTextForSpeech(note.memoryTrick),
      lang: isBilingual ? 'en-GB' : 'si-LK',
    },
    {
      key: 'model',
      labelSi: '04. ආදර්ශ පිළිතුර',
      labelEn: '04. Model Answer',
      text: cleanTextForSpeech(`${note.modelAnswerTitle}. ${note.modelAnswerBody}`),
      lang: 'si-LK',
    },
    {
      key: 'exam',
      labelSi: '05. විභාග ඉඟිය',
      labelEn: '05. Exam Tip',
      text: cleanTextForSpeech(note.examTip),
      lang: isBilingual ? 'en-GB' : 'si-LK',
    },
  ];
  return segments.filter((seg) => seg.text.length > 0);
}

export function findPreferredVoice(
  voices: SpeechSynthesisVoice[],
  lang: 'si-LK' | 'en-GB'
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;

  if (lang === 'si-LK') {
    const siVoices = voices.filter(
      (v) => v.lang.toLowerCase().startsWith('si') || v.name.toLowerCase().includes('sinhala')
    );
    if (!siVoices.length) return null;
    const female = siVoices.find((v) =>
      /thilini|female|woman|google|sonia/i.test(v.name)
    );
    return female || siVoices[0];
  }

  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en-gb'));
  if (enVoices.length) {
    const female = enVoices.find((v) =>
      /sonia|libby|female|serena|kate|google/i.test(v.name)
    );
    return female || enVoices[0];
  }
  return voices.find((v) => v.lang.toLowerCase().startsWith('en')) || null;
}

export function hasLocalSinhalaVoice(): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  const voices = window.speechSynthesis.getVoices();
  return voices.some(
    (v) => v.lang.toLowerCase().startsWith('si') || v.name.toLowerCase().includes('sinhala')
  );
}
