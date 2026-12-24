export interface Choice {
  id: string
  text: string
}

export interface Question {
  id: string
  prompt: string
  choices: Choice[]
}

export interface ExamSnapshot {
  studentId: string
  answers: Record<string, string>
  startedAt: number | null
  submittedAt: number | null
  expired: boolean
}
