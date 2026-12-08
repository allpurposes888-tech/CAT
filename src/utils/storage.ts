import type { ExamHistoryEntry, ExamSession } from '../types/skd';
import { validateBackupPayload } from './skdScoring';

const ACTIVE_SESSION_KEY = 'cat_skd_active_session_v1';
const HISTORY_KEY = 'cat_skd_history_v1';
const SEEN_QUESTIONS_KEY = 'cat_skd_seen_question_ids_v1';

export function loadSeenQuestionIds(): string[] {
  try {
    const raw = localStorage.getItem(SEEN_QUESTIONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return Array.from(new Set(parsed.filter((item): item is string => typeof item === 'string')));
  } catch {
    return [];
  }
}

export function saveSeenQuestionIds(ids: string[]): void {
  try {
    const unique = Array.from(new Set(ids));
    localStorage.setItem(SEEN_QUESTIONS_KEY, JSON.stringify(unique));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function clearSeenQuestionIds(): void {
  try {
    localStorage.removeItem(SEEN_QUESTIONS_KEY);
  } catch {
    // Ignore storage errors
  }
}

export function loadActiveSession(): ExamSession | null {
  try {
    const raw = localStorage.getItem(ACTIVE_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ExamSession;
    if (!parsed || typeof parsed.id !== 'string' || !Array.isArray(parsed.questions)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function saveActiveSession(session: ExamSession | null): void {
  try {
    if (!session) {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
      return;
    }
    localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadExamHistory(): ExamHistoryEntry[] {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    const validated = validateBackupPayload(parsed);
    return validated ?? [];
  } catch {
    return [];
  }
}

export function saveExamHistory(history: ExamHistoryEntry[]): void {
  try {
    localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function exportHistoryToJson(history: ExamHistoryEntry[]): void {
  const payload = {
    app: 'CAT SKD Privat',
    exportedAt: new Date().toISOString(),
    history,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const datePart = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `cat-skd-backup-${datePart}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
