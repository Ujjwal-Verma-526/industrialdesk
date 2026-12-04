import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 3 · Production planning & control (Kumar Ch. 10 pp. 189–199, §1.3 pp. 4–8, §17.2 pp. 396–405)
 * ========================================================================== */

export const topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'u3-production-types',
    unitId: 'u3',
    title: 'Types and characteristics of production systems',
    summary: 'Job, batch, mass and continuous production: volume, variety, layout, labour and inventory, with advantages and limits. Covered in Unit 1; here as a revision card.',
    syllabusPhrases: ['Types and characteristics of production systems'],
    coverage: 'full',
    refs: [{ chapter: 1, section: '§1.3', pages: '4–8' }],
    sections: [
      {
        id: 'summary',
        title: 'Four types at a glance (§1.3)',
        body: md`Full notes are in Unit 1, **Production systems and their classification**. The table to learn:

| | Job shop | Batch | Mass | Continuous |
|---|---|---|---|---|
| Output | Small quantity, large variety, to order | Limited quantity, regular intervals, to stock | Very large volume of discrete items | One product, 24 h a day |
| Layout | Process | Process | Product (line) | Rigid, fixed sequence |
| Machines | General purpose | General and semi-automatic | Special purpose | Dedicated plant |
| Labour | Multi-skilled | Multi-skilled | Semi-skilled | Limited skill |
| WIP inventory | High | High | Low | Very low |
| Planning | Complicated, flexible | Difficult (odd sizes) | Simple | Routine |
| Flexibility | Highest | Good | Low | None |

Discrete systems change the set-up regularly; continuous systems do not.`,
      },
    ],
    keyPoints: [
      'Volume up, variety down: job → batch → mass → continuous.',
      'Job shop and batch use process layout; mass uses product layout; continuous is rigid.',
      'Planning difficulty is highest in job shop and batch, routine in continuous.',
    ],
    flashcards: [
      { id: 'fc-u3-pt1', front: 'Which production systems use a process layout?', back: 'Job shop and batch production.' },
      { id: 'fc-u3-pt2', front: 'Planning and control in a job shop vs continuous', back: 'Job shop: complicated and flexible, no fixed schedules. Continuous: routine.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u3-ppc-intro',
    unitId: 'u3',
    title: 'PPC: objectives, functions and phases',
    summary: 'What production planning and control is, its objectives, preplanning/planning/control phases and the functions in each.',
    syllabusPhrases: ['Objective and functions of Production, Planning & Control'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 10, section: '§10.1–10.4', pages: '189–197' }],
    sections: [
      {
        id: 'what',
        title: 'What PPC does (§10.1)',
        body: md`**PPC** coordinates all manufacturing activities so that the **required quantity of the right quality is made at the right time by the cheapest method**. Broadly it consists of **planning, routing and dispatching**.

- **Planning** is the preparation activity: it sets objectives, goals and standards from the resources available.
- **Control** is the post-operation function: actual performance is compared with the standard and deviations are analysed and corrected.

The aim of production control: right quality, right quantity, right time, by the best and least expensive methods.`,
      },
      {
        id: 'objectives',
        title: 'Objectives (§10.2)',
        body: md`Use resources effectively; ensure a steady flow of production; estimate resources; ensure optimum inventory; coordinate departments; minimise wastage of raw material; improve labour productivity; help capture the market; provide a better work environment; facilitate quality improvement; improve consumer satisfaction; reduce production cost.`,
      },
      {
        id: 'phases',
        title: 'Phases and functions (§10.3)',
        body: md`| Phase | When | Functions |
|---|---|---|
| **Preplanning** | before production | Forecasting, order writing, product design, volume decision, make-or-buy decision. Decides **what** will be made and **how** |
| **Planning** | just before production | Process planning and **routing**, material planning and control, tool control, **estimating**, **loading**, **scheduling**. Decides **where and when** |
| **Control** | during production | **Dispatching**, expediting (follow-up, progressing), inspection, **replanning**, corrective action |

**Make-or-buy**: make inside if resources exist; buy if the purchase cost is lower, the vendor holds the patent, or the vendor can meet quality, quantity, price and delivery needs.

**Factors affecting PPC (§10.4)**: use of computers (CAD/CAM, CAPP, ASRS), seasonal demand, test marketing, design changes, rejection and replacement, and others.`,
      },
    ],
    keyPoints: [
      'PPC = planning + routing + dispatching to get the right product, quality, quantity and time at least cost.',
      'Three phases: preplanning (forecasting, order writing, product design), planning (routing, loading, scheduling), control (dispatching, expediting, replanning).',
      'Planning = what/where/when is decided before; control = comparing actual to standard during.',
    ],
    misconceptions: ['Loading and scheduling belong to the planning phase; dispatching is the first function of the control phase.'],
    flashcards: [
      { id: 'fc-u3-pi1', front: 'Three phases of PPC', back: 'Preplanning, planning, control.' },
      { id: 'fc-u3-pi2', front: 'Functions in the planning phase', back: 'Process planning and routing, material planning, tool control, estimating, loading, scheduling.' },
      { id: 'fc-u3-pi3', front: 'Functions in the control phase', back: 'Dispatching, expediting (follow-up), inspection, replanning.' },
      { id: 'fc-u3-pi4', front: 'Preplanning functions', back: 'Forecasting, order writing, product design, volume and make-or-buy decisions.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u3-routing-scheduling',
    unitId: 'u3',
    title: 'Routing, loading, scheduling and dispatching',
    summary: 'Routing and the route sheet, estimating, loading (Gantt load chart), forward and backward scheduling, master schedule, dispatching and its documents, expediting, replanning.',
    syllabusPhrases: ['Routing', 'Scheduling and Operations scheduling, production scheduling', 'Loading, Dispatching and its sheets'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 10, section: '§10.3', pages: '191–196' }],
    sections: [
      {
        id: 'routing',
        title: 'Routing and the route sheet',
        body: md`**Routing** establishes the **path and sequence of operations** and the machines and people needed, aiming for the **best and cheapest sequence**, strictly followed.

> [!DEF] Route sheet
> A document giving the information and instructions for converting raw material into finished product: each operation, its sequence and the path of the job.

**A route sheet carries**: operations and sequence; machines or equipment; set-up time and operation time; tools, jigs and fixtures; detailed drawings; design specifications; raw-material specification; operating parameters; inspection procedure and gauges; packing and handling instructions.

**Estimating** works out the quantities and cost of raw material, labour and machine time needed.`,
      },
      {
        id: 'loading',
        title: 'Loading',
        body: md`**Loading** assigns specific jobs to specific machines or work centres, so that each is loaded to its **optimum productive capacity** without overload or idleness. It answers "which machine gets which job", using the capacity of the centre and the load of the job (time from the route sheet).

The **Gantt load chart** shows each work centre as a row against days: processing time, unscheduled time, and centre not available (breakdown, maintenance). It reveals which machines are busy and which are free.

> [!NOTE]
> Loading looks at **capacity** (how much work a centre can take). Scheduling looks at **time** (when each job starts and ends).`,
      },
      {
        id: 'scheduling',
        title: 'Scheduling',
        body: md`**Scheduling** says **when an activity will start and when it will finish**. It works out the time for each operation and for the whole routed series, and gives job **priorities**. It is not independent: it depends on plant facilities, skilled personnel, and materials and purchased parts.

| | Forward scheduling | Backward scheduling |
|---|---|---|
| Starts from | When the requirements are known | The **due date** |
| Method | Schedule the first operation first | Schedule the final operation first, work backwards |
| Weakness | May miss due dates, excess work-in-process | Resources may not be available |

**Master schedule**: weekly or monthly breakdown of production requirements for each product over a period; the running record of total requirements, which lets the manager shift production between products.

**Kinds of schedule**: master schedule → shop (production) schedule → operation schedule for each machine.`,
      },
      {
        id: 'dispatching',
        title: 'Dispatching, expediting and replanning',
        body: md`**Dispatching** is the **execution** of the plan: releasing orders and instructions to start production according to the route sheets and schedule charts.

**Dispatch documents (the "sheets")**: work order or job order, route sheet, move ticket (material movement), tool requisition and material requisition, job card (time and cost record), inspection ticket. *(The book lists the route sheet and schedule charts; the full document list is standard practice.)*

**Expediting / follow-up / progressing** makes sure work follows the plan and delivery dates are met: status reporting, removing bottlenecks, controlling deviations, coordinating purchase, stores, tool room and maintenance, and modifying plans.

**Inspection and replanning**: inspection compares output with the standard; any gap leads to **replanning**: revising routes, loads and schedules, because market, method or plant conditions change.

> [!EXAM] Dispatching vs loading
> Loading decides which job goes to which machine (planning phase). Dispatching releases the order to the shop floor to begin work (control phase).`,
      },
    ],
    keyPoints: [
      'Routing = path and sequence of operations; the route sheet records operations, machines, set-up and operation times, tools, drawings, inspection.',
      'Loading = assigning jobs to machines up to capacity (Gantt load chart). Scheduling = when each job starts and ends.',
      'Forward scheduling: from the start; backward scheduling: from the due date.',
      'Dispatching = releasing orders per route sheets and schedules. Expediting = follow-up. Replanning = revising routes, loads and schedules.',
    ],
    misconceptions: ['Loading is not scheduling: loading matches jobs to capacity, scheduling fixes start and finish times.'],
    flashcards: [
      { id: 'fc-u3-rs1', front: 'Define loading', back: 'Assigning specific jobs to machines or work centres up to their capacity.' },
      { id: 'fc-u3-rs2', front: 'Define scheduling', back: 'Fixing when each activity starts and finishes, with job priorities.' },
      { id: 'fc-u3-rs3', front: 'Forward vs backward scheduling', back: 'Forward starts when requirements are known; backward starts from the due date and works back.' },
      { id: 'fc-u3-rs4', front: 'What does a route sheet contain?', back: 'Operations and sequence, machines, set-up and operation times, tools, drawings, specifications, inspection and packing instructions.' },
      { id: 'fc-u3-rs5', front: 'Dispatching', back: 'Releasing orders and instructions to start production according to route sheets and schedule charts.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u3-gantt',
    unitId: 'u3',
    title: 'Gantt charts and scheduling tools',
    summary: 'The Gantt load chart and Gantt scheduling chart with their symbols; other scheduling tools and priority rules.',
    syllabusPhrases: ['scheduling tools and techniques', 'Gantt charts'],
    coverage: 'partial',
    coverageNote: 'The Gantt load and scheduling charts are in §10.3 (pp. 194–195). Priority dispatching rules (FCFS, SPT, EDD…) and other tools are standard practice, not in Kumar, and are supplementary.',
    refs: [{ chapter: 10, section: '§10.3', pages: '194–195' }],
    sections: [
      {
        id: 'gantt',
        title: 'Gantt chart (Gantt, 1913)',
        body: md`A bar chart with **time on the horizontal axis** and jobs or machines on the vertical axis.

- **Gantt load chart**: rows are work centres (lathe, milling, drilling, shaper), columns are days; shows processing, unscheduled time and centre-not-available periods. Used for **loading**.
- **Gantt scheduling (progress) chart**: rows are jobs; symbols show **start of an activity**, **end of an activity**, **scheduled activity time allowed**, **actual work progress**, **non-production time (such as maintenance)**, and the **"now" line** where the chart is reviewed. Used to compare plan and progress.

**Uses**: schedule and track jobs, spot idle machines and overloads, review progress and update the schedule. **Limitations**: does not show dependencies between jobs (that is what network techniques like PERT/CPM do) and becomes crowded for large jobs.

![Gantt load chart: work centres against days, showing which job occupies each (Kumar Fig. 10-4).](diagram:gantt-load)

![Gantt scheduling chart: planned and actual progress against the Now line (Kumar Fig. 10-5).](diagram:gantt-schedule)`,
      },
      {
        id: 'tools',
        title: 'Other tools and priority rules (supplementary)',
        supplementary: true,
        body: md`> [!SUPP]
> Not in Kumar; standard job-shop practice.

**Priority (dispatching) rules** for choosing the next job at a machine: **FCFS** (first come first served), **SPT** (shortest processing time, minimises average flow time), **EDD** (earliest due date, minimises maximum lateness), **critical ratio** (time to due date ÷ work remaining; below 1 means behind).

**Techniques**: Gantt charts, Johnson's rule for two machines (next topic), network analysis (CPM/PERT) for projects, MRP for dependent-demand items, line-of-balance charts.`,
      },
    ],
    keyPoints: [
      'Gantt chart: time on the horizontal axis; load chart for machine loading, scheduling chart for plan versus progress.',
      'Symbols: start, end, scheduled time, actual progress, non-production time, review point.',
      'Priority rules (supplementary): FCFS, SPT, EDD, critical ratio.',
    ],
    flashcards: [
      { id: 'fc-u3-g1', front: 'Gantt load chart vs scheduling chart', back: 'Load chart: work centres against days to see capacity use. Scheduling chart: jobs against time to compare plan with progress.' },
      { id: 'fc-u3-g2', front: 'Which priority rule minimises average flow time?', back: 'SPT, shortest processing time first.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u3-sequencing',
    unitId: 'u3',
    title: "Sequencing and Johnson's rule",
    summary: "Sequencing n jobs on two machines with Johnson's rule (with tie rules), the n-job m-machine conversion, makespan and idle time.",
    syllabusPhrases: ['job shop scheduling problems, sequencing problems'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 17, section: '§17.2', pages: '396–401' }],
    sections: [
      {
        id: 'two-machine',
        title: "Johnson's rule: n jobs, 2 machines (§17.2.1)",
        body: md`**Sequencing** is deciding the order in which jobs are processed on the machines; its objective is to **minimise machine idle time** (and so the total elapsed time). Every job goes through **M1 then M2**.

> [!DEF] Johnson's rule
> 1. List the processing times of each job on M1 and M2.
> 2. Find the **smallest time** in the whole list.
> 3. If it is on **M1**, put that job **as early as possible (first free place at the left)**. If it is on **M2**, put it **as late as possible (last free place at the right)**.
> 4. Remove that job and repeat on the remaining jobs.

**Ties** (Kumar): smallest on M1 for job k and on M2 for job r → k first, r last. Tie only among M1 times → place the job with the smaller total first. Tie only among M2 times → place the job with the smaller total last, the larger just before it. Identical jobs → any order.

**Timing**: M1 runs continuously. A job starts on M2 when both M2 is free and the job has left M1:
$$\text{start}_{M2} = \max(\text{finish}_{M1},\ \text{finish of previous job on } M2)$$
Total elapsed time = finish of the last job on M2. **Idle time on M1** = total elapsed − sum of M1 times. **Idle time on M2** = total elapsed − sum of M2 times.

**Lower bound**: elapsed time $\ge \min(\text{M1 times}) + \sum \text{M2 times}$, and $\ge \sum\text{M1 times} + \min(\text{M2 times})$; Johnson's sequence is optimal.`,
      },
      {
        id: 'n-machines',
        title: 'n jobs, m machines (§17.2.1)',
        body: md`Convert to two **fictitious machines**:

- **Machine X** = sum of times on machines 1 to $m-1$
- **Machine Y** = sum of times on machines 2 to $m$

then apply Johnson's rule to X and Y. (For 3 machines: X = M1+M2, Y = M2+M3.) Then compute actual times through all $m$ machines.

> [!WARN] Condition
> The conversion gives the optimal answer only if the **minimum time on M1 ≥ the maximum time on every middle machine, or the minimum time on the last machine ≥ the maximum on every middle machine**. Check it before using the method; state it in the answer.`,
      },
    ],
    keyPoints: [
      "Johnson's rule: smallest time on M1 → place first; smallest on M2 → place last; remove and repeat.",
      'Elapsed time = finish of the last job on M2. Idle time = elapsed − sum of that machine\'s times.',
      'n jobs, m machines: X = M1..M(m−1), Y = M2..Mm, then Johnson; check the condition.',
      'Ties: M1-only tie → smaller total first; M2-only tie → smaller total last.',
    ],
    misconceptions: ['Idle time on M2 is not only the initial wait: any gap where M2 waits for the next job also counts. Always draw the in/out table.'],
    flashcards: [
      { id: 'fc-u3-sq1', front: "Johnson's rule in one line", back: 'Take the smallest time: if it is on M1 put that job first, if on M2 put it last; remove it and repeat.' },
      { id: 'fc-u3-sq2', front: 'Objective of sequencing', back: 'Minimise machine idle time and so total elapsed time.' },
      { id: 'fc-u3-sq3', front: 'n jobs, m machines: how to reduce to 2', back: 'X = sum of machines 1 to m−1; Y = sum of machines 2 to m.' },
      { id: 'fc-u3-sq4', front: 'M1 idle time', back: 'Total elapsed time minus the sum of M1 processing times.' },
    ],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u3-johnson-2025',
    topicId: 'u3-sequencing',
    title: 'Six jobs on two machines (Nov/Dec 2025 Q5b)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`Six jobs go first over machine I and then over machine II. The order of completion of jobs has no significance. Machine times in hours: J1 (2, 6), J2 (4, 7), J3 (9, 4), J4 (6, 3), J5 (7, 3), J6 (4, 11) as (M I, M II). Find the sequence that minimises total elapsed time, and the idle time of Machine I and Machine II.`,
    given: ['M I: 2, 4, 9, 6, 7, 4', 'M II: 6, 7, 4, 3, 3, 11'],
    find: ['Optimal sequence', 'Total elapsed time', 'Idle time on M I and M II'],
    approach: md`Johnson's rule, then an in/out table.`,
    steps: [
      { label: 'Smallest time: 2 (J1, M I)', work: md`Place J1 first: **J1 _ _ _ _ _**` },
      { label: 'Next smallest: 3 on M II for both J4 and J5 (tie on M II)', work: md`Place the one with the smaller total last (J4: 6+3 = 9 against J5: 7+3 = 10), J5 just before: **J1 _ _ _ J5 J4**` },
      { label: 'Remaining J2 (4,7), J3 (9,4), J6 (4,11)', work: md`Smallest is 4: J2 and J6 on M I (tie, both go left, J2 first as its total is smaller: 11 vs 15), J3 on M II goes last of the rest: **J1 J2 J6 J3 J5 J4**` },
      { label: 'In/out table (hours)', work: md`M I: J1 0–2, J2 2–6, J6 6–10, J3 10–19, J5 19–26, J4 26–32.\n\nM II: J1 2–8, J2 8–15, J6 15–26, J3 26–30, J5 30–33, J4 33–36.` },
      { label: 'Idle time', work: md`Total elapsed $=36$ h. M I idle $= 36-32 = 4$ h (after finishing J4). M II idle $= 2$ h (waiting for J1 at the start); it never waits after that.` },
    ],
    answer: md`Sequence **J1 – J2 – J6 – J3 – J5 – J4** (J6 and J2 may be swapped; both give 36 h). Total elapsed time **36 h**; idle time **M I = 4 h, M II = 2 h**.`,
    concept: "Johnson's rule gives the minimum makespan. Check: $\\sum M_{II} + \\min M_I = 34 + 2 = 36$, the lower bound, so 36 h is optimal.",
    observations: ['The question prints the machine times in a table whose columns J1–J6 line up as above in the photo. Any tie-break gives the same 36 h.'],
    checkNote: 'Recomputed independently (both tie orders for J2/J6 and J4/J5 give 36 h).',
  },
  {
    id: 'ex-17-4',
    topicId: 'u3-sequencing',
    title: 'Four jobs on five machines',
    source: { kind: 'textbook', ref: 'Example 17.4', page: 400 },
    difficulty: 3,
    statement: md`Four jobs on five machines (hours): A (8, 6, 3, 4, 10), B (7, 7, 5, 6, 11), C (6, 5, 6, 7, 9), D (9, 4, 4, 3, 7). Sequence them with Johnson's rule.`,
    given: ['n = 4 jobs, m = 5 machines'],
    find: ['Sequence', 'Total time'],
    approach: md`Make X = M1+M2+M3+M4 and Y = M2+M3+M4+M5, then apply Johnson's rule.`,
    steps: [
      { label: 'Fictitious machines', work: md`A (21, 23), B (25, 29), C (24, 27), D (20, 18).` },
      { label: 'Johnson', work: md`Smallest is 18 (D on Y): D last. Then 21 (A on X): A first. Then 24 (C on X): C next. B fills the gap: **A – C – B – D**.` },
      { label: 'Check condition', work: md`Min on last machine = 7 (job D); max of any middle machine = 7. So $\min M_5 \ge \max$ middle: the conversion is valid.` },
      { label: 'Timing through all five machines', work: md`In the book's table the last job leaves M5 at **59 h**.` },
    ],
    answer: md`Sequence A – C – B – D, total time 59 h.`,
    concept: 'A multi-machine problem reduced to two fictitious machines.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u3-1', topicId: 'u3-gantt', type: 'mcq', difficulty: 1,
    prompt: md`Gantt chart is used for`,
    options: ['forecasting', 'production schedule', 'inventory control', 'routing'],
    answer: 1, source: { kind: 'textbook', ref: 'MCQ 1', page: 197 },
    solution: md`The Gantt chart shows planned and actual progress of jobs against time: a scheduling tool.`,
  },
  {
    id: 'q-u3-2', topicId: 'u3-routing-scheduling', type: 'mcq', difficulty: 1,
    prompt: md`Loading is the process of`,
    options: ['calculating the workload on the machine', 'assigning specific jobs to the machines', 'balancing the load on the machines', 'none of these'],
    answer: 1, source: { kind: 'textbook', ref: 'MCQ 6', page: 197 },
    solution: md`Loading assigns specific jobs to machines or work centres, within their capacity.`,
  },
  {
    id: 'q-u3-3', topicId: 'u3-routing-scheduling', type: 'mcq', difficulty: 1,
    prompt: md`In manufacturing management, "dispatching" describes`,
    options: ['dispatch of sales order', 'dispatch of factory mail', 'dispatch of work order through the shop floor', 'none of these'],
    answer: 2, source: { kind: 'textbook', ref: 'MCQ 5', page: 197 },
    solution: md`Dispatching releases orders and instructions to start work in accordance with route sheets and schedules.`,
  },
  {
    id: 'q-u3-4', topicId: 'u3-ppc-intro', type: 'mcq', difficulty: 1,
    prompt: md`Which of the following is NOT a part of preproduction planning?`,
    options: ['Forecasting', 'Make-or-buy decision', 'Loading', 'Product design'],
    answer: 2, source: { kind: 'textbook', ref: 'MCQ 13', page: 198 },
    solution: md`Loading belongs to the planning phase, after preplanning (forecasting, order writing, product design, make-or-buy).`,
  },
  {
    id: 'q-u3-5', topicId: 'u3-sequencing', type: 'mcq', difficulty: 2,
    prompt: md`For n jobs on m machines, Johnson's method converts the machines into`,
    options: ['1 group', '2 groups', '3 groups', 'm groups'],
    answer: 1, source: { kind: 'textbook', ref: 'MCQ 11', page: 403 },
    solution: md`Two fictitious machines: X (M1 to M(m−1)) and Y (M2 to Mm).`,
  },
  {
    id: 'q-u3-6', topicId: 'u3-routing-scheduling', type: 'short', difficulty: 1,
    prompt: md`What do you mean by loading and scheduling in production planning? (Nov/Dec 2025 Q5a, 2 marks)`,
    source: { kind: 'generated' },
    solution: md`**Loading**: assigning specific jobs to machines or work centres so that each is loaded to its productive capacity, without overload or idle time; shown on a Gantt load chart.

**Scheduling**: fixing **when** each operation starts and ends so jobs finish by their due dates, giving each job a priority; it depends on plant facilities, skilled people and materials. Forward scheduling starts from the release date, backward scheduling from the due date.`,
  },
  {
    id: 'q-u3-7', topicId: 'u3-ppc-intro', type: 'long', difficulty: 2,
    prompt: md`Explain the functions and objectives of production planning and control.`,
    source: { kind: 'textbook', ref: '§10.1–10.3', page: 189 },
    solution: md`**PPC** coordinates manufacturing so that the right quantity of the right quality is made at the right time at least cost.

**Objectives**: use resources effectively; steady flow of production; estimate resources; optimum inventory; coordinate departments; minimise wastage; improve labour productivity; capture the market; better working environment; improve quality; customer satisfaction; reduce cost.

**Functions by phase**: *Preplanning*: forecasting, order writing, product design, volume and make-or-buy decisions. *Planning*: process planning and routing, material planning, tool control, estimating, loading, scheduling. *Control*: dispatching, expediting, inspection, replanning.`,
  },
  {
    id: 'q-u3-8', topicId: 'u3-routing-scheduling', type: 'short', difficulty: 1,
    prompt: md`What is a route sheet? List the information it contains.`,
    source: { kind: 'textbook', ref: '§10.3', page: 193 },
    solution: md`A route sheet is a document giving the information and instructions for converting raw material into finished product, defining each operation and the path of the job.

It contains: operations and sequence; machines or equipment; set-up and operation times; tools, jigs and fixtures; drawings of parts and assemblies; design specifications; raw-material specification; operating parameters; inspection procedure and gauges; packing and handling instructions.`,
  },
  {
    id: 'q-u3-9', topicId: 'u3-gantt', type: 'long', difficulty: 2,
    prompt: md`What is scheduling? Use a Gantt chart to explain it.`,
    source: { kind: 'textbook', ref: '§10.3', page: 194 },
    solution: md`Scheduling gives the start and finish time of every activity and the priorities of jobs, within the limits of plant facilities, skills and materials.

A **Gantt scheduling chart** has jobs down the side and days across the top. For each job a bar shows the **scheduled activity time allowed**, bracket symbols mark the **start** and **end**, a thick line shows **actual progress**, a hatched bar shows **non-production time** (maintenance), and a vertical **"now" line** marks the review date. Comparing the progress line with the "now" line shows whether the job is ahead or behind. A **Gantt load chart** instead shows work centres against days to see which machines are busy, free or unavailable.`,
  },
  {
    id: 'q-u3-10', topicId: 'u3-sequencing', type: 'numerical', difficulty: 2,
    prompt: md`Three jobs on two machines, times (M1, M2): A (4, 5), B (3, 2), C (6, 7). Find the sequence and total elapsed time using Johnson's rule.`,
    source: { kind: 'generated' },
    solution: md`Smallest time 2 is B on M2, so B is last. Then 4 is A on M1, so A first. C is in the middle: **A – C – B**.

M1: A 0–4, C 4–10, B 10–13. M2: A 4–9, C 10–17, B 17–19.

Total elapsed time $=19$ h. M1 idle $=19-13 = 6$ h; M2 idle $= 4 + 1 = 5$ h.`,
  },
  {
    id: 'q-u3-11', topicId: 'u3-routing-scheduling', type: 'conceptual', difficulty: 1,
    prompt: md`Distinguish dispatching from loading.`,
    source: { kind: 'textbook', ref: '§10.3', page: 195 },
    solution: md`**Loading** (planning phase) assigns jobs to machines according to capacity. **Dispatching** (control phase) releases the work order, route sheet and instructions to the shop floor so work begins as planned.`,
  },
  {
    id: 'q-u3-12', topicId: 'u3-ppc-intro', type: 'conceptual', difficulty: 1,
    prompt: md`Distinguish planning from control in production management.`,
    source: { kind: 'textbook', ref: '§10.1', page: 189 },
    solution: md`Planning is the **preparation** activity done before production: it sets objectives, standards and the resources to use. Control is the **post-operation** function: actual performance is compared with the standard, deviations are analysed and corrective action or replanning follows. Without standards from planning, control cannot work.`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u3-m2start', topicId: 'u3-sequencing', name: 'Start time on machine 2',
    latex: md`S_{2,i} = \max\left(F_{1,i},\ F_{2,i-1}\right)`,
    vars: [{ sym: md`F_{1,i}`, meaning: 'finish of job i on M1', unit: 'h' }, { sym: md`F_{2,i-1}`, meaning: 'finish of previous job on M2', unit: 'h' }],
    conditions: 'Every job visits M1 then M2.', meaning: 'A job waits for M2 to be free, or M2 waits for the job.', important: true,
    ref: { chapter: 17, section: '§17.2.1', pages: '399' },
  },
  {
    id: 'f-u3-idle', topicId: 'u3-sequencing', name: 'Machine idle time',
    latex: md`I_k = T_{\text{total}} - \sum_i t_{ik}`,
    vars: [{ sym: md`T_{\text{total}}`, meaning: 'total elapsed time (finish of last job on last machine)', unit: 'h' }, { sym: md`t_{ik}`, meaning: 'time of job i on machine k', unit: 'h' }],
    conditions: 'Elapsed time measured from the first job entering M1.', meaning: 'Idle time on machine k.', important: true,
    ref: { chapter: 17, section: '§17.2.1', pages: '399' },
  },
  {
    id: 'f-u3-lb', topicId: 'u3-sequencing', name: 'Lower bound on elapsed time (two machines)',
    latex: md`T \ge \min_i t_{i1} + \sum_i t_{i2}\quad\text{and}\quad T \ge \sum_i t_{i1} + \min_i t_{i2}`,
    vars: [], conditions: 'Two machines, no passing.', meaning: "If Johnson's sequence reaches the larger bound it is optimal. A quick check on your answer.",
  },
  {
    id: 'f-u3-xy', topicId: 'u3-sequencing', name: 'Fictitious machines X and Y',
    latex: md`X_i = \sum_{k=1}^{m-1} t_{ik},\qquad Y_i = \sum_{k=2}^{m} t_{ik}`,
    vars: [{ sym: md`m`, meaning: 'number of machines', unit: '' }],
    conditions: 'Valid when min M1 ≥ max middle or min Mm ≥ max middle.', meaning: 'Reduces n-job m-machine to n-job 2-machine.',
    ref: { chapter: 17, section: '§17.2.1', pages: '400' },
  },
]
