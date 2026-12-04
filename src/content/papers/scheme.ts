import type { CO } from '../types'

/**
 * Header defaults and course outcomes for ME207 Industrial Engineering.
 *
 * Unlike ME205, the ME207 papers have no common marking scheme: Nov 2024 is "equal marks,
 * seven questions" and Nov 2025 is "attempt any four of six, ten marks each". Every paper
 * therefore declares its own `format` (see types.ts), and `npm run validate` checks that each
 * paper adds up to its printed maximum.
 */
export const PAPER_HEADER = {
  semester: 'Third Semester',
  programme: 'B.Tech.',
  exam: 'End Term Examination',
  course: 'ME207 Industrial Engineering',
  time: '3 Hours',
  maxMarks: 40,
  note: ['All questions carry equal marks.', 'Assume suitable missing data, if any.'],
}

/**
 * The six course outcomes printed in the ME207 syllabus. The papers do not tag questions with
 * them, so these are shown for reference only.
 */
export const CO_LABEL: Record<CO, string> = {
  'CO-1': 'Identify, formulate and solve complex engineering problems by applying principles of engineering, science and mathematics',
  'CO-2': 'Describe the role and responsibilities of management and the organizational structures',
  'CO-3': 'Explain the leadership qualities and the concept of plant layout',
  'CO-4': 'Elucidate different quality control techniques',
  'CO-5': 'Explain various operations management techniques',
  'CO-6': 'Solve operations management and project management problems',
}
