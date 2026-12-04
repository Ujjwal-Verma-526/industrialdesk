import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarClock, Printer } from 'lucide-react'
import { TOPICS, UNITS, getTopic } from '../content'
import { DEADLINE, buildPlan, type Segment, type SegmentKind } from '../lib/planner'
import { useStore } from '../lib/store'

const KEY = 'industrial-desk:planner'

interface Saved {
  start: string
  sleepFrom: string
  sleepTo: string
  units: string[]
}

const pad = (n: number) => String(n).padStart(2, '0')
const toLocalInput = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
const hhmm = (d: Date) => d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).replace('am', 'AM').replace('pm', 'PM')
const dayLabel = (d: Date) => d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
const toMinutes = (v: string) => {
  const [h, m] = v.split(':').map(Number)
  return (h || 0) * 60 + (m || 0)
}
const fmtDur = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`)

function defaults(): Saved {
  const now = new Date()
  now.setMinutes(Math.ceil(now.getMinutes() / 5) * 5, 0, 0)
  const saved = localStorage.getItem(KEY)
  if (saved) {
    try {
      const s = JSON.parse(saved) as Saved
      return { ...s, start: toLocalInput(now) }
    } catch {
      /* fall through to defaults */
    }
  }
  return { start: toLocalInput(now), sleepFrom: '02:00', sleepTo: '07:00', units: [] }
}

const KIND_STYLE: Record<SegmentKind, string> = {
  study: 'border-l-cool bg-surface',
  practice: 'border-l-heat bg-heat-soft/40',
  final: 'border-l-ok bg-ok-soft/50',
  meal: 'border-l-rule-strong bg-sunken text-muted',
  sleep: 'border-l-rule-strong bg-sunken text-muted',
}

export function Planner() {
  const [form, setForm] = useState<Saved>(defaults)
  const [generated, setGenerated] = useState(false)
  const topicState = useStore((s) => s.topics)
  const completedTopics = useMemo(() => TOPICS.filter((t) => topicState[t.id]?.status === 'completed').map((t) => t.id), [topicState])

  const plan = useMemo(() => {
    if (!generated) return null
    return buildPlan({
      start: new Date(form.start),
      deadline: DEADLINE,
      sleepFrom: toMinutes(form.sleepFrom),
      sleepTo: toMinutes(form.sleepTo),
      completedUnits: form.units,
      completedTopics,
    })
  }, [generated, form, completedTopics])

  const update = (patch: Partial<Saved>) => {
    const next = { ...form, ...patch }
    setForm(next)
    localStorage.setItem(KEY, JSON.stringify(next))
  }
  const toggleUnit = (id: string) => update({ units: form.units.includes(id) ? form.units.filter((u) => u !== id) : [...form.units, id] })

  const byDay = new Map<string, Segment[]>()
  plan?.segments.forEach((s) => {
    const k = dayLabel(s.start)
    byDay.set(k, [...(byDay.get(k) ?? []), s])
  })

  const field = 'rounded-md border border-rule bg-paper px-2.5 py-1.5 text-sm text-ink'
  return (
    <section id="planner" aria-labelledby="plan-h" className="mb-12 scroll-mt-4 print:mb-0">
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h2 id="plan-h" className="flex items-center gap-2 text-[13px] font-semibold uppercase tracking-[0.1em] text-ink-2">
          <CalendarClock size={15} aria-hidden /> Study planner · exam 6 Dec, 10:00 AM
        </h2>
        <span className="text-xs text-muted">Plans up to 9:30 AM on 6 Dec, highest-priority topics first.</span>
      </div>
      <div className="rounded-xl border border-rule bg-surface p-4">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <label className="text-xs text-muted">
            Starting now (date and time)
            <input type="datetime-local" value={form.start} onChange={(e) => update({ start: e.target.value })} className={`${field} mt-1 block w-full`} />
          </label>
          <label className="text-xs text-muted">
            Sleep from
            <input type="time" value={form.sleepFrom} onChange={(e) => update({ sleepFrom: e.target.value })} className={`${field} mt-1 block w-full`} />
          </label>
          <label className="text-xs text-muted">
            Wake up at
            <input type="time" value={form.sleepTo} onChange={(e) => update({ sleepTo: e.target.value })} className={`${field} mt-1 block w-full`} />
          </label>
          <div className="text-xs text-muted">
            Units already completed: <span className="num text-ink">{form.units.length}</span>
            <div className="mt-1 flex flex-wrap gap-1.5">
              {UNITS.map((u) => {
                const on = form.units.includes(u.id)
                return (
                  <button
                    key={u.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleUnit(u.id)}
                    title={u.title}
                    className={`num rounded-md border px-2 py-1 text-xs ${on ? 'border-ok bg-ok-soft text-ok' : 'border-rule text-ink-2 hover:border-rule-strong'}`}
                  >
                    U{u.number}
                  </button>
                )
              })}
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" onClick={() => setGenerated(true)} className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-paper hover:opacity-90">
            {generated ? 'Rebuild timetable' : 'Build my timetable'}
          </button>
          {generated && (
            <button type="button" onClick={() => window.print()} className="inline-flex items-center gap-1.5 rounded-lg border border-rule px-3 py-2 text-sm text-ink-2 hover:border-rule-strong">
              <Printer size={14} aria-hidden /> Print
            </button>
          )}
          <span className="text-xs text-muted">Topics you mark Completed are also left out. Lunch 1:00 PM and dinner 8:00 PM are blocked for 45 min.</span>
        </div>

        {plan?.error && <p className="mt-4 text-sm text-heat">{plan.error}</p>}
        {plan && !plan.error && (
          <div className="mt-5">
            <p className="mb-4 text-sm text-ink-2">
              <span className="num text-ink">{fmtDur(plan.freeMinutes)}</span> of free time before the deadline.{' '}
              <span className="num text-ink">{plan.covered.length}</span> topics scheduled
              {plan.skipped.length > 0 && (
                <>
                  ; <span className="num text-ink">{plan.skipped.length}</span> lowest-priority topics did not fit (skim their key points):{' '}
                  {plan.skipped.map((id) => getTopic(id)?.title).join(' · ')}
                </>
              )}
              . Take 10 minutes off after every 50 of study.
            </p>
            <div className="space-y-5">
              {[...byDay.entries()].map(([day, segs]) => (
                <div key={day}>
                  <h3 className="mb-2 text-sm font-semibold text-ink">{day}</h3>
                  <ul className="space-y-1.5">
                    {segs.map((s, i) => {
                      const mins = Math.round((s.end.getTime() - s.start.getTime()) / 60000)
                      return (
                        <li key={i} className={`grid grid-cols-[150px_1fr_auto] items-center gap-3 rounded-md border border-rule border-l-4 px-3 py-2 text-sm ${KIND_STYLE[s.kind]}`}>
                          <span className="num text-xs text-ink-2">
                            {hhmm(s.start)} – {hhmm(s.end)}
                          </span>
                          <span className="min-w-0">
                            {s.topicId ? (
                              <Link to={`/topic/${s.topicId}`} className="text-ink hover:underline">
                                {s.label}
                              </Link>
                            ) : (
                              <span className={s.kind === 'meal' || s.kind === 'sleep' ? '' : 'font-medium text-ink'}>{s.label}</span>
                            )}
                            {s.note && <span className="block text-xs text-muted">{s.note}</span>}
                          </span>
                          <span className="num text-xs text-muted">{fmtDur(mins)}</span>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
