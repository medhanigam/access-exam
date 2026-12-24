import { createContext, useContext } from 'react'
import type { ExamSnapshot } from '../types.ts'

export interface ExamContextValue {
  snapshot: ExamSnapshot | null
  remainingMs: number
  announcement: string
  signIn: (studentId: string) => void
  beginExam: () => void
  setAnswer: (questionId: string, choiceId: string) => void
  submitExam: (expired: boolean) => void
  signOut: () => void
}

export const ExamContext = createContext<ExamContextValue | null>(null)

export function useExam(): ExamContextValue {
  const value = useContext(ExamContext)
  if (!value) throw new Error('useExam must be used within ExamProvider')
  return value
}
