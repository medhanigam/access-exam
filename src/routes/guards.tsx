import type { ReactNode } from 'react'
import { Navigate } from 'react-router-dom'
import { useExam } from '../exam/exam-context.ts'

export function RequireSession({ children }: { children: ReactNode }) {
  const { snapshot } = useExam()
  if (!snapshot) return <Navigate to="/" replace />
  if (snapshot.submittedAt) return <Navigate to="/confirmation" replace />
  return children
}

export function RequireActiveExam({ children }: { children: ReactNode }) {
  const { snapshot } = useExam()
  if (!snapshot) return <Navigate to="/" replace />
  if (snapshot.submittedAt) return <Navigate to="/confirmation" replace />
  if (!snapshot.startedAt) return <Navigate to="/instructions" replace />
  return children
}
