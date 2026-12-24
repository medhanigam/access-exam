import type { Question } from '../types.ts'

export const EXAM_TITLE = 'Digital Literacy Sample Paper'
export const EXAM_DURATION_MS = 15 * 60 * 1000

export const questions: Question[] = [
  {
    id: 'q1',
    prompt: 'What does HTML stand for?',
    choices: [
      { id: 'a', text: 'HyperText Markup Language' },
      { id: 'b', text: 'High Transfer Machine Language' },
      { id: 'c', text: 'Home Tool Markup Level' },
      { id: 'd', text: 'Hyperlink and Text Management Language' },
    ],
  },
  {
    id: 'q2',
    prompt: 'Which key usually moves keyboard focus to the next item on a web page?',
    choices: [
      { id: 'a', text: 'Tab' },
      { id: 'b', text: 'Escape' },
      { id: 'c', text: 'Caps Lock' },
      { id: 'd', text: 'Print Screen' },
    ],
  },
  {
    id: 'q3',
    prompt: 'Which description best fits a screen reader?',
    choices: [
      { id: 'a', text: 'Software that reads on-screen content as speech or braille' },
      { id: 'b', text: 'A tool that only increases the brightness of a monitor' },
      { id: 'c', text: 'A program that blocks the keyboard' },
      { id: 'd', text: 'A service that automatically translates every page into another language' },
    ],
  },
  {
    id: 'q4',
    prompt: 'Which password practice is the safest?',
    choices: [
      { id: 'a', text: 'Use a long passphrase and do not reuse it on other sites' },
      { id: 'b', text: 'Use your student ID as the password' },
      { id: 'c', text: 'Share the password with a classmate so they can help you sign in' },
      { id: 'd', text: 'Write the password on a note stuck to the screen' },
    ],
  },
  {
    id: 'q5',
    prompt: 'What should you do before you submit an online exam?',
    choices: [
      { id: 'a', text: 'Review your answers and look for questions you skipped' },
      { id: 'b', text: 'Close the browser as soon as you finish the last question' },
      { id: 'c', text: 'Refresh the page until the timer disappears' },
      { id: 'd', text: 'Ask someone else to choose the remaining answers' },
    ],
  },
]

export function choiceLetter(index: number): string {
  return String.fromCharCode(65 + index)
}

export function formatAnswer(question: Question, choiceId: string | undefined): string | null {
  if (!choiceId) return null
  const index = question.choices.findIndex((choice) => choice.id === choiceId)
  if (index < 0) return null
  return `${choiceLetter(index)}. ${question.choices[index].text}`
}

export function answeredCount(answers: Record<string, string>): number {
  return questions.filter((question) => Boolean(answers[question.id])).length
}
