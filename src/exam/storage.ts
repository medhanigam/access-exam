import { questions } from '../data/exam.ts'
import type { ExamSnapshot } from '../types.ts'

const STORAGE_KEY = 'access-exam.v1'

export function loadSnapshot(): ExamSnapshot | null {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return sanitizeSnapshot(JSON.parse(raw))
  } catch {
    return null
  }
}

export function saveSnapshot(snapshot: ExamSnapshot): void {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot))
  } catch {
    // The attempt still works in memory if session storage is blocked.
  }
}

export function clearSnapshot(): void {
  try {
    sessionStorage.removeItem(STORAGE_KEY)
  } catch {
    // Nothing further to clear.
  }
}

function sanitizeSnapshot(value: unknown): ExamSnapshot | null {
  if (!value || typeof value !== 'object') return null
  const record = value as Partial<ExamSnapshot>
  if (typeof record.studentId !== 'string') return null
  const studentId = record.studentId.trim()
  if (studentId.length < 3) return null

  const answers: Record<string, string> = {}
  if (record.answers && typeof record.answers === 'object') {
    const stored = record.answers as Record<string, unknown>
    for (const question of questions) {
      const choiceId = stored[question.id]
      if (typeof choiceId === 'string' && question.choices.some((choice) => choice.id === choiceId)) {
        answers[question.id] = choiceId
      }
    }
  }

  return {
    studentId,
    answers,
    startedAt: typeof record.startedAt === 'number' ? record.startedAt : null,
    submittedAt: typeof record.submittedAt === 'number' ? record.submittedAt : null,
    expired: Boolean(record.expired),
  }
}
