import { useState } from 'react'
import { formatClock, formatSpokenTime, timeStatus } from '../exam/format.ts'

interface ExamTimerProps {
  remainingMs: number
  announcement: string
}

export function ExamTimer({ remainingMs, announcement }: ExamTimerProps) {
  const [request, setRequest] = useState({ id: 0, text: '' })
  const status = timeStatus(remainingMs)

  function hearTime() {
    const statusText = status ? ` ${status}` : ''
    setRequest((current) => ({
      id: current.id + 1,
      text: `Time remaining ${formatSpokenTime(remainingMs)}.${statusText}`,
    }))
  }

  return (
    <div className="timer" role="group" aria-label="Exam timer">
      <p className="timer-display" aria-hidden="true">
        <span className="timer-label">Time remaining</span>
        <span className="timer-clock">{formatClock(remainingMs)}</span>
        {status ? <span className="timer-status">{status}</span> : null}
      </p>
      <button type="button" className="button secondary" onClick={hearTime}>
        Hear time remaining
      </button>
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        <span key={request.id}>{request.text}</span>
      </div>
      <div className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </div>
  )
}
