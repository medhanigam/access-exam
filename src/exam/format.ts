export function formatClock(ms: number): string {
  const totalSeconds = Math.floor(Math.max(0, ms) / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
}

export function formatSpokenTime(ms: number): string {
  const totalSeconds = Math.floor(Math.max(0, ms) / 1000)
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  const minuteLabel = minutes === 1 ? 'minute' : 'minutes'
  const secondLabel = seconds === 1 ? 'second' : 'seconds'
  return `${minutes} ${minuteLabel} and ${seconds} ${secondLabel}`
}

export function formatDuration(ms: number): string {
  const minutes = Math.round(ms / 60000)
  const label = minutes === 1 ? 'minute' : 'minutes'
  return `${minutes} ${label}`
}

export function formatTimestamp(ms: number): string {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: 'full',
    timeStyle: 'short',
  }).format(new Date(ms))
}

export function liveAnnouncement(ms: number, started: boolean, submitted: boolean): string {
  if (!started || submitted) return ''
  if (ms <= 0) return 'Time is up. Your exam has been submitted.'
  if (ms <= 60_000) return 'Less than 1 minute remains.'
  if (ms <= 5 * 60_000) return 'Less than 5 minutes remain.'
  return ''
}

export function timeStatus(ms: number): string {
  if (ms <= 60_000) return 'Less than 1 minute remains.'
  if (ms <= 5 * 60_000) return 'Less than 5 minutes remain.'
  return ''
}
