import { Link } from 'react-router-dom'
import { ArrowRight, FileText, Repeat, Star, Target } from 'lucide-react'
import { FLASHCARDS, QUESTIONS, TOPICS, TOTAL_HOURS, UNITS, getTopic, topicsOfUnit } from '../content'
import { PAPERS, paperScore } from '../content/papers'
import { OFFICIAL, shortLabel, topicFrequencies } from '../content/papers/analysis'
import { isCardDue, isWeak, useStore, type TopicStatus } from '../lib/store'
import { Planner } from '../components/Planner'
import { FlowGlyph, STATUS_META, StatusGlyph } from '../components/ui'

function unitStats(unitId: string, statuses: Record<string, { status: TopicStatus } | undefined>) {
  const ts = topicsOfUnit(unitId)
  const by = (st: TopicStatus) => ts.filter((t) => (statuses[t.id]?.status ?? 'not-started') === st).length
  return { total: ts.length, completed: by('completed'), learning: by('learning'), revision: by('revision') }
}

/** Exam priority: how often each unit and topic appeared in the official papers, and how many marks it carried. */
function PriorityPanel({ statuses }: { statuses: Record<string, { status: TopicStatus } | undefined> }) {
  const freq = topicFrequencies()
  const papers = OFFICIAL
  const unitRows = UNITS.map((u) => {
    const fs = freq.filter((f) => f.unitId === u.id)
    const marks = papers.map((p) => fs.reduce((a, f) => a + (f.marksByPaper[p.id] ?? 0), 0))
    const topicsHit = fs.filter((f) => f.papers > 0).length
    return { u, marks, topicsHit, topics: fs.length, total: marks.reduce((a, b) => a + b, 0) }
  })
  const maxMark = Math.max(1, ...unitRows.flatMap((r) => r.marks))
  const ranked = freq
    .filter((f) => f.papers > 0)
    .sort((a, b) => b.papers - a.papers || b.totalMarks - a.totalMarks)
  const never = freq.filter((f) => f.papers === 0)
  const tier = (n: number) => (n === papers.length ? { label: 'Both papers', cls: 'bg-heat-soft text-heat' } : { label: `${n} of ${papers.length}`, cls: 'bg-cool-soft text-cool' })
  return (
    <section aria-labelledby="prio-h" className="mb-12">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 id="prio-h" className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
          Exam priority · what came in the {papers.length} official papers
        </h2>
        <span className="text-xs text-muted">Marks are those printed on the parts, before the choice of questions.</span>
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="rounded-xl border border-rule bg-surface p-4">
          <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
            {papers.map((p, i) => (
              <span key={p.id} className="inline-flex items-center gap-1.5">
                <span className={`inline-block h-2 w-3 rounded-sm ${i === 0 ? 'bg-cool' : 'bg-heat'}`} />
                {shortLabel(p)}
              </span>
            ))}
          </div>
          <ul className="space-y-3">
            {unitRows.map((r) => (
              <li key={r.u.id}>
                <div className="mb-1 flex items-baseline justify-between gap-2 text-[13px]">
                  <span className="truncate text-ink">
                    <span className="num text-muted">U{r.u.id.slice(1)}</span> {r.u.title}
                  </span>
                  <span className="num shrink-0 text-[11px] text-muted">
                    {r.topicsHit}/{r.topics} topics asked
                  </span>
                </div>
                {papers.map((p, i) => (
                  <div key={p.id} className="flex items-center gap-2">
                    <div className="h-2 flex-1 overflow-hidden rounded-sm bg-sunken">
                      <div className={`h-full ${i === 0 ? 'bg-cool' : 'bg-heat'}`} style={{ width: `${(r.marks[i] / maxMark) * 100}%` }} />
                    </div>
                    <span className="num w-9 shrink-0 text-right text-[11px] text-ink-2">{r.marks[i] ? Math.round(r.marks[i] * 10) / 10 : '0'}</span>
                  </div>
                ))}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-rule bg-surface">
          <ol className="max-h-[430px] divide-y divide-rule overflow-y-auto">
            {ranked.map((f) => {
              const t = tier(f.papers)
              return (
                <li key={f.topicId}>
                  <Link to={`/topic/${f.topicId}`} className="flex items-center gap-3 px-4 py-2 hover:bg-paper">
                    <StatusGlyph status={statuses[f.topicId]?.status ?? 'not-started'} size={15} />
                    <span className="min-w-0 flex-1 truncate text-[13.5px] text-ink">{f.title}</span>
                    <span className={`num shrink-0 rounded px-1.5 py-0.5 text-[10.5px] font-medium ${t.cls}`}>{t.label}</span>
                    <span className="num w-[68px] shrink-0 whitespace-nowrap text-right text-[11px] text-muted">{Math.round(f.totalMarks * 10) / 10} marks</span>
                  </Link>
                </li>
              )
            })}
          </ol>
          <p className="border-t border-rule px-4 py-2.5 text-xs text-muted">
            Never asked in either paper ({never.length}): {never.map((f) => f.title).join(' · ')}. Not asked yet is not the same as safe: the syllabus lists them.
          </p>
        </div>
      </div>
    </section>
  )
}

export function Dashboard() {
  const s = useStore((x) => x)
  const done = TOPICS.filter((t) => s.topics[t.id]?.status === 'completed').length
  const started = TOPICS.filter((t) => (s.topics[t.id]?.status ?? 'not-started') !== 'not-started').length
  const now = Date.now()
  const dueCards = FLASHCARDS.filter((c) => isCardDue(s.cards[c.id], now)).length
  const weak = QUESTIONS.filter((q) => isWeak(s.attempts[q.id])).length
  const attempted = QUESTIONS.filter((q) => (s.attempts[q.id]?.tries ?? 0) > 0).length
  const revisionTopics = TOPICS.filter((t) => s.topics[t.id]?.status === 'revision' || s.topics[t.id]?.difficult)
  const recent = s.recent.map((r) => getTopic(r.topicId)).filter((t): t is NonNullable<typeof t> => !!t).slice(0, 4)
  const nextUp = TOPICS.find((t) => (s.topics[t.id]?.status ?? 'not-started') === 'not-started')
  const highlighted = TOPICS.filter((t) => t.highlighted)
  const highlightedDone = highlighted.filter((t) => s.topics[t.id]?.status === 'completed').length
  const lastQuiz = s.quizzes[0]
  const marked = PAPERS.filter((p) => paperScore(p, s.paperMarks).marked > 0)
  const paperLine =
    marked.length > 0
      ? `${marked.length} of ${PAPERS.length} papers self-marked · open the papers`
      : `${PAPERS.length} end-term papers, answers and marking · sit one`

  return (
    <div>
      <section className="mb-10 grid gap-8 border-b border-rule pb-10 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
        <div>
          <div className="num mb-3 text-[11px] uppercase tracking-[0.14em] text-muted">ME207 Industrial Engineering · {UNITS.length - 1} syllabus units + 1 extra · {TOTAL_HOURS} hours</div>
          <h1 className="max-w-2xl text-[32px] font-semibold leading-[1.1] tracking-[-0.02em] text-ink sm:text-[40px]">
            {done === TOPICS.length ? 'Every unit covered.' : started === 0 ? 'Start with Unit 1, productivity.' : 'Pick up where you left off.'}
          </h1>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-2">
            Each topic below is mapped to your syllabus and to Kumar’s chapter and page. Anything the book does not cover is written in and labelled
            supplementary. The Papers section has the real November 2024 and Nov/Dec 2025 papers with model answers written to the marks.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {recent[0] ? (
              <Link to={`/topic/${recent[0].id}`} className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-paper hover:opacity-90">
                Continue: {recent[0].title} <ArrowRight size={15} aria-hidden />
              </Link>
            ) : (
              nextUp && (
                <Link to={`/topic/${nextUp.id}`} className="inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-sm font-medium text-paper hover:opacity-90">
                  Begin: {nextUp.title} <ArrowRight size={15} aria-hidden />
                </Link>
              )
            )}
            <Link to="/syllabus" className="inline-flex items-center gap-2 rounded-lg border border-rule bg-surface px-4 py-2.5 text-sm font-medium text-ink hover:border-rule-strong">
              Open the syllabus map
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <div className="relative">
            <FlowGlyph progress={done / TOPICS.length} tone="ok" size={112} animate />
          </div>
          <dl className="space-y-1.5 text-sm">
            <div className="flex items-baseline gap-2">
              <dt className="num w-14 text-right text-xl font-semibold text-ink">
                {done}/{TOPICS.length}
              </dt>
              <dd className="text-muted">topics completed</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="num w-14 text-right text-xl font-semibold text-ink">{attempted}</dt>
              <dd className="text-muted">of {QUESTIONS.length} questions tried</dd>
            </div>
            <div className="flex items-baseline gap-2">
              <dt className="num w-14 text-right text-xl font-semibold text-heat">{dueCards}</dt>
              <dd className="text-muted">flashcards due</dd>
            </div>
          </dl>
        </div>
      </section>

      <section aria-labelledby="units-h" className="mb-12">
        <h2 id="units-h" className="mb-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
          Units
        </h2>
        <ol className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-rule bg-rule sm:grid-cols-2 lg:grid-cols-3">
          {UNITS.map((u) => {
            const st = unitStats(u.id, s.topics)
            const hl = topicsOfUnit(u.id).some((t) => t.highlighted)
            return (
              <li key={u.id} className="bg-surface">
                <Link to={`/syllabus#${u.id}`} className="group flex h-full flex-col gap-3 p-5 hover:bg-paper">
                  <div className="flex items-start justify-between gap-3">
                    <span className="num text-[11px] text-muted">
                      UNIT {u.number} · {u.hours} h
                    </span>
                    {hl && (
                      <span className="flex items-center gap-1 text-[11px] text-warn">
                        <Star size={11} fill="currentColor" aria-hidden /> in past papers
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3">
                    <FlowGlyph progress={st.completed / st.total} tone="ok" size={34} />
                    <h3 className="text-[16px] font-semibold leading-snug text-ink">{u.title}</h3>
                  </div>
                  <div className="mt-auto flex items-center gap-3 text-xs text-muted">
                    <span className="num">
                      {st.completed}/{st.total} done
                    </span>
                    {st.learning > 0 && <span className="num text-cool">{st.learning} learning</span>}
                    {st.revision > 0 && <span className="num text-heat">{st.revision} to revise</span>}
                    <ArrowRight size={13} className="ml-auto opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </div>
                </Link>
              </li>
            )
          })}
        </ol>
      </section>

      <Planner />

      <PriorityPanel statuses={s.topics} />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <section aria-labelledby="hl-h">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 id="hl-h" className="text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
              Examined in the 2024 and 2025 papers
            </h2>
            <span className="num text-xs text-muted">
              {highlightedDone}/{highlighted.length}
            </span>
          </div>
          <ul className="divide-y divide-rule rounded-xl border border-rule bg-surface">
            {highlighted.map((t) => {
              const st = s.topics[t.id]?.status ?? 'not-started'
              return (
                <li key={t.id}>
                  <Link to={`/topic/${t.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-paper">
                    <StatusGlyph status={st} />
                    <span className="min-w-0 flex-1 truncate text-[14px] text-ink">{t.title}</span>
                    <span className="num shrink-0 text-[11px] text-muted">{STATUS_META[st].label}</span>
                  </Link>
                </li>
              )
            })}
          </ul>
        </section>

        <div className="space-y-8">
          <section aria-labelledby="today-h">
            <h2 id="today-h" className="mb-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
              Today
            </h2>
            <div className="grid grid-cols-1 gap-3">
              <Link to="/revision" className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-3 hover:border-rule-strong">
                <Repeat size={17} className="text-heat" aria-hidden />
                <span className="flex-1 text-sm text-ink">
                  {dueCards > 0 ? `${dueCards} flashcards due for review` : 'No flashcards due — nice.'}
                </span>
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
              <Link to="/revision?tab=weak" className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-3 hover:border-rule-strong">
                <Target size={17} className="text-cool" aria-hidden />
                <span className="flex-1 text-sm text-ink">
                  {weak + revisionTopics.length > 0
                    ? `${weak} weak question${weak === 1 ? '' : 's'} · ${revisionTopics.length} topic${revisionTopics.length === 1 ? '' : 's'} to revise`
                    : 'No weak spots recorded yet.'}
                </span>
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
              <Link to="/papers" className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-3 hover:border-rule-strong">
                <FileText size={17} className="text-cool" aria-hidden />
                <span className="flex-1 text-sm text-ink">{paperLine}</span>
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
              <Link to="/questions?mode=quiz" className="flex items-center gap-3 rounded-xl border border-rule bg-surface px-4 py-3 hover:border-rule-strong">
                <span className="num w-[17px] text-center text-xs font-semibold text-ink">Q</span>
                <span className="flex-1 text-sm text-ink">
                  {lastQuiz ? `Last quiz: ${lastQuiz.score}/${lastQuiz.total} · take another` : 'Take a 10-question quiz'}
                </span>
                <ArrowRight size={14} className="text-muted" aria-hidden />
              </Link>
            </div>
          </section>

          {recent.length > 0 && (
            <section aria-labelledby="recent-h">
              <h2 id="recent-h" className="mb-4 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
                Recently opened
              </h2>
              <ul className="space-y-1">
                {recent.map((t) => (
                  <li key={t.id}>
                    <Link to={`/topic/${t.id}`} className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-ink-2 hover:bg-sunken hover:text-ink">
                      <StatusGlyph status={s.topics[t.id]?.status ?? 'not-started'} size={15} />
                      {t.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}
