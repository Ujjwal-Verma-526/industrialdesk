import type { Unit } from './types'

/**
 * Units and syllabus text, transcribed from the official ME207 syllabus (source/ME207-syllabus.pdf,
 * 42 contact hours). Wording is verbatim, including the syllabus's own line break in Unit 2
 * ("principles of motion / economy").
 *
 * Unit 7 is not on the syllabus. It collects topics that the November 2024 end-term paper asked
 * outside the six units (facility location and layout, forecasting, inventory, product design,
 * learning curves, lean), so they are studied and tracked like any other topic.
 *
 * Page numbers are the PRINTED page numbers of Pravin Kumar's book (PDF page index minus 17).
 */
export const UNITS: Unit[] = [
  {
    id: 'u1',
    number: 1,
    title: 'Introduction',
    hours: 6,
    syllabus:
      'Introduction: Introduction, Definition and objectives of Industrial Engineering, Scope of Industrial Engineering, Production systems and their classifications; Productivity-Total and partial productivity, Reasons and remedy for poor productivity',
    chapterNote:
      'Chapter 1 covers all of it. The book has no section titled "scope" or "objectives" of industrial engineering, so those two are written from its definitions and the five historical phases and labelled supplementary.',
    refs: [{ chapter: 1, pages: '1–19' }],
  },
  {
    id: 'u2',
    number: 2,
    title: 'Job Analysis & Work Measurement Systems',
    hours: 8,
    syllabus:
      'Job analysis and Work Measurement Systems: Work System Design: Taylor’s scientific management, Gilbreth’s contributions; method study, micro-motion study, principles of motion economy; work measurement - stop watch time study, micro motion and memo motion, work sampling, standard data, PMTS; ergonomics; job evaluation, merit rating, incentive schemes, and wage administration; business process reengineering',
    chapterNote:
      'Chapter 11 (work study and ergonomics), with Taylor and Gilbreth in Chapter 1 (§1.2.3) and Chapter 19 (§19.2). Business process reengineering appears in Chapter 5 and §1.5.8. Standard time as a formula chain, allowances and wage-incentive formulas are only partly in the book, so the missing steps are written in as supplementary.',
    refs: [
      { chapter: 11, pages: '200–235' },
      { chapter: 19, section: '§19.2', pages: '431–435' },
      { chapter: 5, section: 'BPR (brief)', pages: '101–104' },
    ],
  },
  {
    id: 'u3',
    number: 3,
    title: 'Production Planning & Control',
    hours: 8,
    syllabus:
      'Production Planning and Control: Types and characteristics of production systems Objective and functions of Production, Planning & Control, Routing, Scheduling and Operations scheduling, production scheduling, job shop scheduling problems, sequencing problems, scheduling tools and techniques, Loading, Dispatching and its sheets & Gantt charts.',
    chapterNote:
      'Chapter 10 (PPC) for routing, scheduling, loading, dispatching and Gantt charts, §1.3 for the types of production systems, and §17.2 for sequencing and Johnson’s rule.',
    refs: [
      { chapter: 10, pages: '189–199' },
      { chapter: 1, section: '§1.3', pages: '4–8' },
      { chapter: 17, section: '§17.2', pages: '396–405' },
    ],
  },
  {
    id: 'u4',
    number: 4,
    title: 'Quality Engineering',
    hours: 6,
    syllabus:
      'Quality Engineering: Quality concept and costs; statistical quality control, Concept of specification limits, statistical control limits, process capability, Process control and control charts for both attributes and variable data. Acceptance Sampling- Single and double sampling.',
    chapterNote:
      'Chapter 22 (quality concept and costs) and Chapter 23 (statistical quality control, control charts, process capability, acceptance sampling).',
    refs: [
      { chapter: 22, pages: '496–525' },
      { chapter: 23, pages: '526–581' },
    ],
  },
  {
    id: 'u5',
    number: 5,
    title: 'Reliability & Maintenance',
    hours: 8,
    syllabus:
      'Reliability and Maintenance: Reliability, availability and maintainability; distribution of failure and repair times; determination of MTBF and MTTR, reliability models; system reliability determination; Maintenance management and its objectives, Various types of Maintenance Planning, House Keeping, 5S concepts.',
    chapterNote:
      'Chapter 12 covers the whole unit, including housekeeping and 5S (§12.14). Maintenance management objectives and types of maintenance are covered only briefly in the book, so the missing detail is supplementary.',
    refs: [{ chapter: 12, pages: '236–268' }],
  },
  {
    id: 'u6',
    number: 6,
    title: 'Material Handling',
    hours: 6,
    syllabus:
      'Material Handling: Principles, functions, and objectives of Material Handling; Selection and classification of Material Handling Equipment; Relation of material handling with plant layout',
    chapterNote: 'Chapter 9 covers the whole unit, with plant layout in Chapter 2 (§2.5).',
    refs: [
      { chapter: 9, pages: '172–188' },
      { chapter: 2, section: '§2.5', pages: '30–34' },
    ],
  },
  {
    id: 'u7',
    number: 7,
    title: 'Also examined: outside the syllabus',
    hours: 0,
    syllabus:
      'Not on the official syllabus. Collected here because the November 2024 end-term paper asked them: facility location (centroid method), plant layouts, forecasting, inventory control (EOQ, ABC), product design and life cycle, learning curves, lean manufacturing.',
    chapterNote: 'Chapters 2, 3, 6, 7 and 8 of the book. The learning curve is not in the book and is written in as supplementary.',
    refs: [
      { chapter: 2, pages: '24–50' },
      { chapter: 3, pages: '50–75' },
      { chapter: 6, pages: '108–130' },
      { chapter: 7, pages: '131–148' },
      { chapter: 8, section: '§8.4', pages: '160–166' },
    ],
  },
]

export const TOTAL_HOURS = UNITS.reduce((s, u) => s + u.hours, 0)

export const BOOK = {
  title: 'Industrial Engineering and Management',
  author: 'Pravin Kumar',
  publisher: 'Pearson Education',
  year: 2015,
  edition: '1st edition',
  short: 'Kumar',
}
