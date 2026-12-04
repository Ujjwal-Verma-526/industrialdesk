import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 5 · Reliability & maintenance (Kumar Ch. 12, pp. 236–268)
 * ========================================================================== */

export const topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'u5-reliability-basics',
    unitId: 'u5',
    title: 'Reliability, failure rate and the bathtub curve',
    summary: 'Definition of reliability, R(t) = e^(−λt), failure patterns (bathtub curve), MTBF, MTTF and failure rate.',
    syllabusPhrases: ['Reliability, availability and maintainability', 'determination of MTBF and MTTR'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 12, section: '§12.1–12.3', pages: '236–241' }],
    sections: [
      {
        id: 'definition',
        title: 'Reliability defined (§12.1)',
        body: md`> [!DEF] Reliability
> The **probability** that an item or system will remain functioning under **stated operating and environmental conditions** for a **specified period of time**. Quantitatively, reliability is the probability of success.

Four key elements: it is a **probability**, it concerns **intended function**, it is for a **specified time**, and it applies under **stated conditions**.

**Predicted reliability** is estimated from component reliabilities; **assessed reliability** comes from tests.

**Failure rate** $\lambda(t) = -\dfrac{1}{R}\dfrac{dR}{dt}$. For a **constant failure rate**: $R(t) = e^{-\lambda t}$, $F(t) = 1 - e^{-\lambda t}$.

**Objectives of reliability engineering**: apply engineering knowledge to prevent or reduce failures; find and correct causes of failures that occur; cope with failures whose causes are not corrected; estimate the reliability of new designs and analyse reliability data.`,
      },
      {
        id: 'bathtub',
        title: 'Failure pattern: the bathtub curve (§12.3)',
        body: md`The failure rate of a population of identical items against time has three phases:

| Phase | Failure rate | Cause | Model |
|---|---|---|---|
| **Early failures** (infant mortality, debugging) | Decreasing | Poor assembly, damaged in shipment, weak parts | Negative exponential / decreasing Weibull |
| **Useful life** (chance failures) | **Constant** | Random events | Exponential (CFR), Poisson |
| **Wear-out** | Increasing | Ageing, fatigue, wear | Normal, Weibull ($\beta > 1$) |

> [!NOTE]
> Burn-in testing removes early failures; preventive maintenance and replacement before wear-out keep the item in the flat region.

**MTTF** (mean time to failure, for non-repairable items) $=\displaystyle\int_0^\infty R(t)\,dt = \dfrac{1}{\lambda}$ for CFR. For a **repairable** item the same quantity is the **MTBF** (mean time between failures).

$$\text{MTBF} = \frac{\text{Operating time}}{\text{Number of failures}} = \frac{\text{Total time} - \text{Non-operating time}}{\text{Number of failures}}$$

**Memoryless property** of the exponential: the chance of surviving the next hour does not depend on age; no wear-out in this phase.

![Bath-tub failure curve: initial phase, chance failure, wear-out (Kumar Fig. 12-4).](diagram:bathtub)`,
      },
    ],
    keyPoints: [
      'Reliability = probability of satisfactory function for a specified time under stated conditions.',
      'CFR model: R(t) = e^(−λt); MTBF (or MTTF) = 1/λ.',
      'Bathtub: decreasing (early), constant (useful life), increasing (wear-out).',
      'MTBF = operating time / number of failures.',
    ],
    misconceptions: ['MTBF is not the time the item is guaranteed to last: at t = MTBF a CFR item has only e⁻¹ = 37% reliability.'],
    flashcards: [
      { id: 'fc-u5-rb1', front: 'Reliability definition', back: 'Probability that an item functions under stated conditions for a specified period of time.' },
      { id: 'fc-u5-rb2', front: 'Three phases of the bathtub curve', back: 'Early failures (decreasing rate), chance failures (constant), wear-out (increasing).' },
      { id: 'fc-u5-rb3', front: 'MTBF and MTTF', back: 'MTBF for repairable items, MTTF for non-repairable; both = 1/λ in the constant-failure-rate model.' },
      { id: 'fc-u5-rb4', front: 'R(t) for constant failure rate', back: 'R(t) = e^(−λt)' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u5-models',
    unitId: 'u5',
    title: 'Reliability models: exponential, Weibull and normal',
    summary: 'Which distribution describes which failure pattern, with R(t) for each.',
    syllabusPhrases: ['distribution of failure and repair times', 'reliability models'],
    coverage: 'full',
    refs: [{ chapter: 12, section: '§12.4', pages: '242–248' }],
    sections: [
      {
        id: 'models',
        title: 'The three models (§12.4)',
        body: md`| Model | $R(t)$ | Failure rate | Use |
|---|---|---|---|
| **Exponential (CFR)** | $e^{-\lambda t}$ | Constant | Chance failures, most electronic components; memoryless; MTTF $=1/\lambda$ |
| **Weibull** | $\exp\!\left[-(t/\eta)^{\beta}\right]$ ($\eta$ characteristic life, $\beta$ shape) | $\beta<1$ decreasing, $\beta=1$ constant, $\beta>1$ increasing | Flexible: covers all three bathtub phases; mechanical parts that wear |
| **Normal** | $1-\Phi\!\left(\dfrac{t-\mu}{\sigma}\right)$ | Increasing | Wear-out of mechanical components from gradual wear and tear |

**Repair times** are commonly modelled as exponential too: maintainability $M(t) = 1-e^{-\mu t}$ and $\text{MTTR} = 1/\mu$.`,
      },
    ],
    keyPoints: [
      'Exponential = constant failure rate; Weibull = any (shape β); normal = wear-out.',
      'Weibull shape β: <1 early failures, =1 constant, >1 wear-out.',
    ],
    flashcards: [
      { id: 'fc-u5-md1', front: 'Which distribution models gradual wear?', back: 'Normal (or Weibull with β > 1).' },
      { id: 'fc-u5-md2', front: 'Weibull shape parameter β = 1 means', back: 'Constant failure rate: the exponential model.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u5-system-reliability',
    unitId: 'u5',
    title: 'System reliability: series, parallel and redundancy',
    summary: 'Reliability of series, parallel and mixed systems, and ways to improve system reliability.',
    syllabusPhrases: ['system reliability determination'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 12, section: '§12.5–12.6', pages: '248–256' }],
    sections: [
      {
        id: 'series',
        title: 'Series systems (§12.5.1)',
        body: md`All components must work. For independent components:
$$R_s = R_1R_2\cdots R_n = \prod R_i,\qquad \lambda_s = \sum\lambda_i,\qquad \text{MTTF}_s = \frac{1}{\sum\lambda_i}$$
**System reliability is lower than the weakest component**, and falls as $n$ grows: 10 components of 0.90 give $0.9^{10} = 0.349$. So reducing the **number of components in series** is a better remedy than making each one slightly better.`,
      },
      {
        id: 'parallel',
        title: 'Parallel systems (§12.5.2)',
        body: md`The system works if **at least one** component works (redundancy):
$$R_p = 1-(1-R_1)(1-R_2)\cdots(1-R_n)$$
For identical CFR components: $R_p = 1-(1-e^{-\lambda t})^n$ and $\text{MTTF} = \dfrac1\lambda\left(1+\dfrac12+\dfrac13+\cdots+\dfrac1n\right)$. **System reliability is higher than the best component.**

**Mixed**: reduce each parallel block to one equivalent reliability, then multiply the series.

> [!EXAM] Method for a mixed network
> Work from the inside out: replace every parallel group by $1-\prod(1-R_i)$, replace every series group by $\prod R_i$, until one number is left.`,
      },
      {
        id: 'improve',
        title: 'Improving reliability (§12.6–12.8)',
        body: md`**Redundancy** (parallel components):
- **Active** (hot) redundancy: redundant units carry the same load from the start.
- **Warm** (standby) redundancy: redundant units carry a lower load until a unit fails.
- **Cold** (passive) standby: redundant units carry no load until needed.

**Other ways**: fewer components (simpler design), better components and materials, **derating** (use below rated stress), **design guidelines** (standardise, margin of safety), **failure modes and effects analysis**, burn-in and **reliability testing** (component stress testing, integration stress testing, accelerated life testing), and good maintenance.`,
      },
    ],
    keyPoints: [
      'Series: R = ΠRᵢ, λ = ΣλᵢMTTF = 1/Σλᵢ. Parallel: R = 1 − Π(1 − Rᵢ).',
      'Series reliability < weakest component; parallel > best component.',
      'Redundancy types: active, warm, cold standby.',
      'Mixed: collapse parallel groups first, then multiply the series.',
    ],
    flashcards: [
      { id: 'fc-u5-sr1', front: 'Series system reliability', back: 'R = R₁R₂…Rₙ; failure rates add.' },
      { id: 'fc-u5-sr2', front: 'Parallel system reliability', back: 'R = 1 − (1 − R₁)(1 − R₂)…(1 − Rₙ)' },
      { id: 'fc-u5-sr3', front: 'Active vs warm vs cold redundancy', back: 'Active: full load from start. Warm: reduced load until a failure. Cold: no load until needed.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u5-maintainability-availability',
    unitId: 'u5',
    title: 'Maintainability, availability and MTTR',
    summary: 'Maintainability, MTTR, availability, serviceability and how MTBF and MTTR are improved.',
    syllabusPhrases: ['availability and maintainability', 'determination of MTBF and MTTR'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 12, section: '§12.9–12.13', pages: '257–264' }],
    sections: [
      {
        id: 'maintainability',
        title: 'Maintainability and MTTR (§12.9)',
        body: md`> [!DEF] Maintainability
> The ability of an item, under stated conditions of use, to be **retained in or restored to** a state in which it can perform its required function, when maintenance is performed with prescribed procedures and resources. It is the **probability that a failed item is restored within a given time**, $M(t)=P(T\le t)$, expressed through **MTTR**.

$$\text{MTTR} = \frac{\text{Total repair time}}{\text{Number of repairs}}$$

Design factors: accessibility, standardisation and interchangeability, modularity, simple diagnosis, fewer special tools, human-factor (ergonomic) design. **Benefits**: lower downtime and maintenance cost, higher availability.`,
      },
      {
        id: 'availability',
        title: 'Availability (§12.12)',
        body: md`> [!DEF] Availability
> The probability that a system is **available for use** at a given time. It combines reliability and maintainability.

$$A = \frac{\text{MTBF}}{\text{MTBF}+\text{MTTR}} = \frac{\text{Uptime}}{\text{Uptime}+\text{Downtime}}$$

Variants: point, average, mission (interval) and steady-state availability. High reliability (large MTBF) and high maintainability (small MTTR) both raise availability.

**Serviceability**: how often the system needs servicing, how easy and how quick it is. Subcomponents: diagnosability, maintainability, repairability.`,
      },
      {
        id: 'improve',
        title: 'How can MTBF and MTTR be improved? (Nov/Dec 2025 Q3b)',
        supplementary: true,
        body: md`> [!SUPP]
> Assembled from Kumar's reliability and maintainability sections.

**Improve MTBF (fail less often)**: better design and materials, **derating**, fewer parts, redundancy, **burn-in and stress testing** to remove weak units, **preventive and predictive maintenance** (lubrication, inspection, condition monitoring), **TPM** and operator care, good housekeeping and 5S, training, correct operating conditions, root-cause analysis (FMEA) of past failures.

**Improve (reduce) MTTR (repair faster)**: design for maintainability (accessibility, modular and quick-change parts, standard fasteners), **diagnostic aids** and condition monitoring, **spares and tools on hand**, trained and multi-skilled maintenance crew, written procedures and checklists, good maintenance records and planning, and a computerised maintenance system.`,
      },
    ],
    keyPoints: [
      'MTBF = operating time / failures. MTTR = total repair time / repairs.',
      'Availability A = MTBF/(MTBF + MTTR).',
      'Improve MTBF through design, redundancy, preventive/predictive maintenance; reduce MTTR through modular design, diagnosis, spares, training.',
    ],
    flashcards: [
      { id: 'fc-u5-ma1', front: 'Availability formula', back: 'A = MTBF / (MTBF + MTTR)' },
      { id: 'fc-u5-ma2', front: 'Maintainability measured by', back: 'MTTR (mean time to repair); M(t) = probability of repair within time t.' },
      { id: 'fc-u5-ma3', front: 'Three ways to reduce MTTR', back: 'Modular/accessible design, diagnostic aids and spares on hand, trained crew and procedures.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u5-maintenance-management',
    unitId: 'u5',
    title: 'Maintenance management and maintenance planning',
    summary: 'Objectives of maintenance, breakdown, preventive, predictive and total productive maintenance, and the cost trade-off.',
    syllabusPhrases: ['Maintenance management and its objectives', 'Various types of Maintenance Planning'],
    coverage: 'partial',
    coverageNote: 'Kumar covers TPM goals, maintenance cost trade-off (§12.11) and the types in MCQs 14–15 only. The objectives and types are written from standard practice and are supplementary.',
    refs: [{ chapter: 12, section: '§12.10–12.11', pages: '260–261' }],
    sections: [
      {
        id: 'objectives',
        title: 'Objectives of maintenance management',
        supplementary: true,
        body: md`> [!SUPP]
> Standard answer; Kumar discusses only the cost trade-off and TPM.

1. Keep machines and equipment **available and reliable** (maximise uptime).
2. Reduce **breakdowns and unplanned downtime**.
3. Extend **equipment life** and delay replacement.
4. Keep **product quality** and process capability.
5. Ensure **safety** of men and machines.
6. Minimise **total cost** (maintenance + downtime).
7. Control **spares inventory** and maintenance records.`,
      },
      {
        id: 'types',
        title: 'Types of maintenance',
        body: md`| Type | Idea | When it fits |
|---|---|---|
| **Breakdown (corrective)** | Repair only after failure | Cost of failure is **less** than the cost of maintenance; non-critical items (MCQ 15) |
| **Preventive** | Inspect, service and replace on a **schedule** (time or usage) | Wear-out failures; critical equipment |
| **Predictive (condition-based)** | Replace on **prediction of failure** from monitoring (vibration, temperature, oil analysis) (MCQ 14) | Expensive items where condition can be measured |
| **Total productive maintenance (TPM)** | Everyone, including operators, maintains the equipment | Goals: maintain and improve equipment capacity, extend life, use support from all areas, employee input, teams for continuous improvement |

**Cost trade-off (§12.11)**: downtime costs usually exceed preventive-maintenance costs up to an **optimum level**; beyond it more preventive maintenance is not economic and waiting for breakdowns is cheaper. Good maintenance records help estimate breakdown and repair-time distributions.

**Maintenance planning** includes: scheduling preventive jobs, planned shutdowns, spares planning, work orders, job priority, and records.`,
      },
    ],
    keyPoints: [
      'Types: breakdown, preventive, predictive (condition-based), TPM.',
      'Breakdown maintenance is used when failure cost < maintenance cost.',
      'There is an optimum level of preventive maintenance: cost of downtime vs cost of maintenance.',
    ],
    flashcards: [
      { id: 'fc-u5-mm1', front: 'Preventive vs predictive maintenance', back: 'Preventive: on a fixed schedule. Predictive: when monitoring predicts failure.' },
      { id: 'fc-u5-mm2', front: 'When is breakdown maintenance appropriate?', back: 'When the cost of failure is less than the cost of maintenance.' },
      { id: 'fc-u5-mm3', front: 'Goals of TPM', back: 'Maintain and improve equipment capacity, extend life, use support of all areas, employee input, teams for continuous improvement.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u5-housekeeping-5s',
    unitId: 'u5',
    title: 'Housekeeping and the 5S methodology',
    summary: 'Seiri, Seiton, Seiso, Seiketsu, Shitsuke: sort, set in order, shine, standardise, sustain.',
    syllabusPhrases: ['House Keeping, 5S concepts'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 12, section: '§12.14', pages: '264–265' }],
    sections: [
      {
        id: '5s',
        title: '5S (§12.14)',
        body: md`**Housekeeping** keeps the workplace clean, orderly and safe; it reduces accidents, search time and breakdowns and raises morale and productivity.

| Japanese | English | Meaning (Kumar) |
|---|---|---|
| **Seiri** | **Sort** | Remove what is not needed: unneeded equipment, tools, furniture, inventory, safety hazards, items blocking aisles |
| **Seiton** | **Set in order** | A place for everything and everything in its place; return items after use; mark aisles, workstations and locations |
| **Seiso** | **Shine** | Keep the workplace and equipment clean: floors, walls, equipment, signs; cleaning materials within reach |
| **Seiketsu** | **Standardise** | Make 5S routine: visible information, standards, checklists; any item locatable within 30 seconds |
| **Shitsuke** | **Sustain** (self-discipline) | Training, daily 5S inspections, personal discipline so the habit lasts |

**Benefits**: safer workplace, less waste and searching, easier maintenance (defects such as leaks show up in a clean machine), better quality and morale. 5S is the foundation of TPM, lean and TQM.`,
      },
    ],
    keyPoints: [
      '5S = Seiri (sort), Seiton (set in order), Seiso (shine), Seiketsu (standardise), Shitsuke (sustain).',
      'Standardise: any item can be found in 30 seconds. Sustain = self-discipline.',
    ],
    flashcards: [
      { id: 'fc-u5-5s1', front: 'The 5S in order', back: 'Seiri (sort), Seiton (set in order), Seiso (shine), Seiketsu (standardise), Shitsuke (sustain).' },
      { id: 'fc-u5-5s2', front: 'Seiton means', back: 'Arrange items in proper order: a place for everything and everything in its place.' },
      { id: 'fc-u5-5s3', front: 'Shitsuke means', back: 'Self-discipline: making 5S a lasting habit.' },
    ],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u5-mtbf-2025',
    topicId: 'u5-maintainability-availability',
    title: 'MTBF, MTTR and availability (Nov/Dec 2025 Q3c)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`A manufacturing machine operates for a total of 100 hours over a specific period. During this time it experiences 2 failures. The repair times are 3 hours (failure 1) and 2 hours (failure 2). Calculate the mean time between failure and the mean time to repair. Also interpret the results.`,
    given: ['Operating time = 100 h', '2 failures', 'Repair times 3 h and 2 h'],
    find: ['MTBF', 'MTTR', 'Interpretation (availability)'],
    approach: md`$\text{MTBF} = \dfrac{\text{operating time}}{\text{number of failures}}$, $\text{MTTR} = \dfrac{\sum\text{repair times}}{\text{number of repairs}}$, $A = \dfrac{\text{MTBF}}{\text{MTBF}+\text{MTTR}}$.`,
    steps: [
      { label: 'MTBF', work: md`$\text{MTBF} = 100/2 = 50$ h` },
      { label: 'MTTR', work: md`$\text{MTTR} = (3+2)/2 = 2.5$ h` },
      { label: 'Availability', work: md`$A = \dfrac{50}{50+2.5} = 0.952 = 95.2\%$` },
      { label: 'Failure rate', work: md`$\lambda = 1/\text{MTBF} = 0.02$ per hour; $R(10\text{ h}) = e^{-0.2} = 0.82$` },
    ],
    answer: md`MTBF = **50 h**, MTTR = **2.5 h**, availability ≈ **95.2%**.\n\n**Interpretation**: on average the machine runs 50 h between breakdowns and takes 2.5 h to restore, so it is available about 95% of the time. To raise availability, increase MTBF (preventive maintenance, better design) or cut MTTR (spares, diagnosis, modular design).`,
    concept: 'Availability combines reliability (MTBF) and maintainability (MTTR).',
    observations: ['Taking "100 hours" as the operating (up) time is the standard reading. If 100 h is the total calendar period, up time is 95 h, so MTBF = 47.5 h and A = 95%. State the reading you use.'],
    checkNote: 'Recomputed independently.',
  },
  {
    id: 'ex-12-6',
    topicId: 'u5-system-reliability',
    title: 'Two CFR components in parallel',
    source: { kind: 'textbook', ref: 'Example 12.6 (i)', page: 251 },
    difficulty: 1,
    statement: md`Two CFR components in parallel, each with an MTTF of 900 h. Find the system reliability at 90 h.`,
    given: ['MTTF = 900 h → λ = 1/900 per h', 't = 90 h'],
    find: ['System reliability'],
    approach: md`Component $R = e^{-\lambda t}$; parallel $R_s = 1-(1-R)^2$.`,
    steps: [
      { label: 'Component', work: md`$R = e^{-90/900} = e^{-0.1} = 0.9048$` },
      { label: 'Parallel', work: md`$R_s = 1-(1-0.9048)^2 = 1-0.00906 = 0.9909$` },
    ],
    answer: md`$R_s \approx 0.9909$.`,
    concept: 'Redundancy raises reliability above that of either component alone.',
  },
  {
    id: 'ex-u5-mixed',
    topicId: 'u5-system-reliability',
    title: 'Series and parallel mixed system',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`A system has component A (R = 0.95) in series with a parallel pair B and C (R = 0.80 each), in series with component D (R = 0.90). Find the system reliability.`,
    given: ['$R_A = 0.95$, $R_B = R_C = 0.80$, $R_D = 0.90$'],
    find: ['Rs'],
    approach: md`Collapse the parallel pair, then multiply the series.`,
    steps: [
      { label: 'Parallel block B||C', work: md`$1-(1-0.80)^2 = 1-0.04 = 0.96$` },
      { label: 'Series', work: md`$R_s = 0.95\times0.96\times0.90 = 0.8208$` },
    ],
    answer: md`$R_s \approx 0.821$.`,
    concept: 'Mixed network: parallel groups first, then series.',
  },
  {
    id: 'ex-12-13',
    topicId: 'u5-maintainability-availability',
    title: 'Availability of a plant',
    source: { kind: 'textbook', ref: 'Example 12.13', page: 262 },
    difficulty: 2,
    statement: md`A plant runs two 8-hour shifts a day (16 h). Each shift has 2 h of planned downtime. The machine stops on average 110 min a day for set-up and 75 min for breakdowns and repairs. Find the availability.`,
    given: ['Plant time 16 h; planned downtime 2 × 2 h'],
    find: ['Availability'],
    approach: md`Availability $=$ actual running time / planned running time.`,
    steps: [
      { label: 'Planned running time', work: md`$16 - 4 = 12$ h $= 720$ min` },
      { label: 'Actual running time', work: md`$720-(110+75) = 535$ min` },
      { label: 'Availability', work: md`$535/720 = 0.743$` },
    ],
    answer: md`Availability $\approx 74.3\%$.`,
    concept: 'Availability excludes planned downtime and counts set-up and repairs as losses.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u5-1', topicId: 'u5-models', type: 'mcq', difficulty: 1,
    prompt: md`The exponential distribution is used for`,
    options: ['decreasing failure rate', 'increasing failure rate', 'constant failure rate', 'none of these'],
    answer: 2, source: { kind: 'textbook', ref: 'MCQ 5', page: 266 },
    solution: md`The exponential (CFR) model has constant failure rate $\lambda$, with $R = e^{-\lambda t}$.`,
  },
  {
    id: 'q-u5-2', topicId: 'u5-system-reliability', type: 'mcq', difficulty: 2,
    prompt: md`A system of 10 components, each of reliability 0.90, in series has an overall reliability of about`,
    options: ['0.95', '0.75', '0.55', '0.35'],
    answer: 3, source: { kind: 'textbook', ref: 'MCQ 9', page: 266 },
    solution: md`$0.9^{10} = 0.349 \approx 0.35$. Series reliability drops quickly with the number of components.`,
  },
  {
    id: 'q-u5-3', topicId: 'u5-system-reliability', type: 'mcq', difficulty: 1,
    prompt: md`In a parallel system the system fails when`,
    options: ['any one component fails', 'all components fail', 'half of them fail', 'the first fails twice'],
    answer: 1, source: { kind: 'generated' },
    solution: md`Parallel (redundant): the system works while at least one component works, so fails only when all fail.`,
  },
  {
    id: 'q-u5-4', topicId: 'u5-maintainability-availability', type: 'mcq', difficulty: 1,
    prompt: md`Availability is`,
    options: ['MTBF / MTTR', 'MTBF / (MTBF + MTTR)', 'MTTR / (MTBF + MTTR)', 'MTBF × MTTR'],
    answer: 1, source: { kind: 'textbook', ref: '§12.12', page: 261 },
    solution: md`$A = \dfrac{\text{MTBF}}{\text{MTBF}+\text{MTTR}}$, the fraction of time the system is up.`,
  },
  {
    id: 'q-u5-5', topicId: 'u5-maintenance-management', type: 'mcq', difficulty: 1,
    prompt: md`Under predictive maintenance`,
    options: ['components are changed periodically', 'components are changed after failure', 'components are changed based on prediction of failure', 'none of these'],
    answer: 2, source: { kind: 'textbook', ref: 'MCQ 14', page: 267 },
    solution: md`Predictive (condition-based) maintenance acts when monitoring predicts an impending failure.`,
  },
  {
    id: 'q-u5-6', topicId: 'u5-housekeeping-5s', type: 'mcq', difficulty: 1,
    prompt: md`In 5S, "Seiso" means`,
    options: ['sort', 'set in order', 'shine (clean)', 'sustain'],
    answer: 2, source: { kind: 'textbook', ref: '§12.14', page: 265 },
    solution: md`Seiri sort, Seiton set in order, Seiso shine (keep clean), Seiketsu standardise, Shitsuke sustain.`,
  },
  {
    id: 'q-u5-7', topicId: 'u5-housekeeping-5s', type: 'short', difficulty: 1,
    prompt: md`What is the 5S methodology? (Nov/Dec 2025 Q3a, 3 marks)`,
    source: { kind: 'generated' },
    solution: md`5S is a Japanese housekeeping method that organises the workplace for safety, efficiency and quality. Its five steps:

1. **Seiri (sort)**: remove unneeded items, tools, inventory and hazards.
2. **Seiton (set in order)**: a place for everything and everything in its place; mark locations.
3. **Seiso (shine)**: clean the workplace and equipment; cleaning exposes defects.
4. **Seiketsu (standardise)**: make the first three routine with standards and checklists; any item found in 30 s.
5. **Shitsuke (sustain)**: self-discipline, training and daily inspection.

Benefits: less search time and waste, safer workplace, fewer breakdowns, better quality and morale.`,
  },
  {
    id: 'q-u5-8', topicId: 'u5-maintainability-availability', type: 'short', difficulty: 2,
    prompt: md`How can MTBF and MTTR be improved? (Nov/Dec 2025 Q3b, 3 marks)`,
    source: { kind: 'generated' },
    solution: md`**Increase MTBF**: better design, materials and derating; fewer series components; redundancy; burn-in and stress testing; preventive and predictive maintenance; TPM and operator care; 5S; FMEA and root-cause correction of failures.

**Reduce MTTR**: design for maintainability (accessibility, modular and standard parts); diagnostic and condition-monitoring aids; spares and tools at hand; trained crew; written procedures; good records and maintenance planning.

Both raise availability $A = \text{MTBF}/(\text{MTBF}+\text{MTTR})$.`,
  },
  {
    id: 'q-u5-9', topicId: 'u5-reliability-basics', type: 'long', difficulty: 2,
    prompt: md`Explain the bathtub curve used for failure patterns.`,
    source: { kind: 'textbook', ref: '§12.3', page: 239 },
    solution: md`The bathtub curve plots the failure rate of a population of identical items against time. It has three phases:

1. **Early failures (debugging/infant mortality)**: decreasing failure rate; assembly errors, shipping damage, weak parts; negative exponential pattern. Reduced by burn-in and quality control.
2. **Useful life (chance failures)**: **constant** failure rate; random events; exponential/Poisson; $R = e^{-\lambda t}$, MTBF $=1/\lambda$.
3. **Wear-out**: increasing failure rate due to ageing and wear; normal distribution. Prevented by preventive replacement.`,
  },
  {
    id: 'q-u5-10', topicId: 'u5-reliability-basics', type: 'short', difficulty: 2,
    prompt: md`Write a short note on reliability, availability and maintainability. (Nov/Dec 2025 Q6(iv), 2 marks)`,
    source: { kind: 'generated' },
    solution: md`**Reliability** is the probability that an item performs its function under stated conditions for a specified time, $R(t)=e^{-\lambda t}$, measured by MTBF. **Maintainability** is the probability that a failed item is restored within a given time, measured by MTTR. **Availability** is the probability the item is up when needed, $A = \text{MTBF}/(\text{MTBF}+\text{MTTR})$: it depends on both, so it rises with higher reliability and better maintainability.`,
  },
  {
    id: 'q-u5-11', topicId: 'u5-system-reliability', type: 'numerical', difficulty: 2,
    prompt: md`Three components of reliability 0.9, 0.8 and 0.7 are connected (a) in series and (b) in parallel. Find the system reliability.`,
    source: { kind: 'generated' },
    solution: md`(a) Series: $0.9\times0.8\times0.7 = $ **0.504**.

(b) Parallel: $1-(0.1)(0.2)(0.3) = 1-0.006 = $ **0.994**.`,
  },
  {
    id: 'q-u5-12', topicId: 'u5-maintenance-management', type: 'conceptual', difficulty: 2,
    prompt: md`Compare breakdown, preventive and predictive maintenance.`,
    source: { kind: 'generated' },
    solution: md`**Breakdown**: repair after failure; no planning cost but high downtime risk; for non-critical items where failure cost is less than the cost of maintenance. **Preventive**: scheduled inspection and replacement; lowers failures and extends life but may replace good parts early. **Predictive**: act on condition monitoring (vibration, temperature, oil), so parts are used to the end of useful life; needs instruments and skill.`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u5-rt', topicId: 'u5-reliability-basics', name: 'Reliability, constant failure rate',
    latex: md`R(t) = e^{-\lambda t},\qquad \text{MTBF} = \frac{1}{\lambda}`,
    vars: [{ sym: md`\lambda`, meaning: 'failure rate', unit: 'per hour' }, { sym: md`t`, meaning: 'operating time', unit: 'h' }],
    conditions: 'Useful-life phase, constant failure rate.', meaning: 'Probability of surviving to time t.', important: true,
    ref: { chapter: 12, section: '§12.1', pages: '236' },
  },
  {
    id: 'f-u5-mtbf', topicId: 'u5-maintainability-availability', name: 'MTBF and MTTR',
    latex: md`\text{MTBF} = \frac{\text{Operating time}}{\text{No. of failures}},\qquad \text{MTTR} = \frac{\text{Total repair time}}{\text{No. of repairs}}`,
    vars: [], conditions: 'Repairable item.', meaning: 'Average run time between failures and average repair time.', important: true,
    ref: { chapter: 12, section: '§12.3, §12.9', pages: '239, 258' },
  },
  {
    id: 'f-u5-avail', topicId: 'u5-maintainability-availability', name: 'Availability',
    latex: md`A = \frac{\text{MTBF}}{\text{MTBF}+\text{MTTR}}`,
    vars: [], conditions: 'Steady state.', meaning: 'Fraction of time the system is available.', important: true,
    ref: { chapter: 12, section: '§12.12', pages: '261' },
  },
  {
    id: 'f-u5-series', topicId: 'u5-system-reliability', name: 'Series system',
    latex: md`R_s = \prod_{i=1}^{n}R_i,\qquad \lambda_s = \sum_{i=1}^{n}\lambda_i`,
    vars: [{ sym: md`R_i`, meaning: 'reliability of component i', unit: '' }], conditions: 'Independent components, all must work.', meaning: 'Series reliability is below the weakest component.', important: true,
    ref: { chapter: 12, section: '§12.5.1', pages: '249' },
  },
  {
    id: 'f-u5-parallel', topicId: 'u5-system-reliability', name: 'Parallel system',
    latex: md`R_p = 1-\prod_{i=1}^{n}(1-R_i)`,
    vars: [{ sym: md`R_i`, meaning: 'reliability of component i', unit: '' }], conditions: 'Independent components, one suffices.', meaning: 'Redundancy raises reliability above the best component.', important: true,
    ref: { chapter: 12, section: '§12.5.2', pages: '250' },
  },
  {
    id: 'f-u5-maint', topicId: 'u5-reliability-basics', name: 'Maintainability (exponential repair)',
    latex: md`M(t) = 1-e^{-\mu t},\qquad \text{MTTR}=\frac{1}{\mu}`,
    vars: [{ sym: md`\mu`, meaning: 'repair rate', unit: 'per hour' }], conditions: 'Exponential repair times.', meaning: 'Probability a failed item is restored within time t.',
    ref: { chapter: 12, section: '§12.9', pages: '258' },
  },
]
