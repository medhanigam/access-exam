import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { EXAM_DURATION_MS, questions } from '../data/exam.ts'
import type { ExamSnapshot } from '../types.ts'
import { ExamContext } from './exam-context.ts'
import { liveAnnouncement } from './format.ts'
import { clearSnapshot, loadSnapshot, saveSnapshot } from './storage.ts'

export function ExamProvider({ children }: { children: ReactNode }) {
  const [snapshot, setSnapshot] = useState<ExamSnapshot | null>(() => loadSnapshot())
  const [now, setNow] = useState(() => Date.now())
  const snapshotRef = useRef(snapshot)

  useEffect(() => {
    snapshotRef.current = snapshot
  }, [snapshot])

  useEffect(() => {
    if (snapshot) saveSnapshot(snapshot)
    else clearSnapshot()
  }, [snapshot])

  const examRunning = Boolean(snapshot?.startedAt && !snapshot.submittedAt)

  useEffect(() => {
    if (!examRunning) return

    const tick = () => {
      const current = snapshotRef.current
      const timestamp = Date.now()
      setNow(timestamp)
      if (!current?.startedAt || current.submittedAt) return
      if (EXAM_DURATION_MS - (timestamp - current.startedAt) > 0) return
      setSnapshot((prev) => {
        if (!prev || prev.submittedAt) return prev
        return { ...prev, submittedAt: timestamp, expired: true }
      })
    }

    const timeoutId = window.setTimeout(tick, 0)
    const intervalId = window.setInterval(tick, 1000)
    const onVisible = () => {
      if (document.visibilityState === 'visible') tick()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => {
      window.clearTimeout(timeoutId)
      window.clearInterval(intervalId)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [examRunning])

  const remainingMs = snapshot?.startedAt
    ? Math.max(0, EXAM_DURATION_MS - (now - snapshot.startedAt))
    : EXAM_DURATION_MS

  const signIn = useCallback((studentId: string) => {
    setSnapshot({
      studentId: studentId.trim(),
      answers: {},
      startedAt: null,
      submittedAt: null,
      expired: false,
    })
  }, [])

  const beginExam = useCallback(() => {
    const startedAt = Date.now()
    setNow(startedAt)
    setSnapshot((prev) => {
      if (!prev || prev.startedAt || prev.submittedAt) return prev
      return { ...prev, startedAt }
    })
  }, [])

  const setAnswer = useCallback((questionId: string, choiceId: string) => {
    const question = questions.find((item) => item.id === questionId)
    if (!question || !question.choices.some((choice) => choice.id === choiceId)) return
    setSnapshot((prev) => {
      if (!prev || prev.submittedAt) return prev
      if (prev.answers[questionId] === choiceId) return prev
      return { ...prev, answers: { ...prev.answers, [questionId]: choiceId } }
    })
  }, [])

  const submitExam = useCallback((expired: boolean) => {
    setSnapshot((prev) => {
      if (!prev || prev.submittedAt) return prev
      return { ...prev, submittedAt: Date.now(), expired }
    })
  }, [])

  const signOut = useCallback(() => {
    setSnapshot(null)
  }, [])

  return (
    <ExamContext.Provider
      value={{
        snapshot,
        remainingMs,
        announcement: liveAnnouncement(remainingMs, Boolean(snapshot?.startedAt), Boolean(snapshot?.submittedAt)),
        signIn,
        beginExam,
        setAnswer,
        submitExam,
        signOut,
      }}
    >
      {children}
    </ExamContext.Provider>
  )
}
