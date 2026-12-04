import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 2 · Job analysis & work measurement (Kumar Ch. 11, pp. 200–235; Ch. 19 §19.2)
 * ========================================================================== */

export const topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'u2-taylor-gilbreth',
    unitId: 'u2',
    title: "Taylor's scientific management and Gilbreth's contributions",
    summary: 'Taylor\'s four principles, differential piece rate and criticism; the Gilbreths\' motion study, 17 therbligs, process charts, and how they fit into work system design.',
    syllabusPhrases: ['Work System Design: Taylor’s scientific management, Gilbreth’s contributions'],
    coverage: 'full',
    highlighted: true,
    refs: [
      { chapter: 19, section: '§19.2.1', pages: '431–433' },
      { chapter: 1, section: '§1.2.3', pages: '2–3' },
    ],
    sections: [
      {
        id: 'taylor',
        title: "Taylor's scientific management (§19.2.1, §1.2.3)",
        body: md`F. W. Taylor (1910) is the **father of scientific management**. It is devoted to finding the "**one best way**" of doing each job by scientific method rather than rule of thumb.

> [!DEF] Taylor's four principles (as printed in Kumar)
> 1. **Develop a true science of management**, so the best method of performing each task can be determined (replaces rule of thumb).
> 2. **Scientific selection** of workers: give each worker the task for which they are best suited, and train them.
> 3. A right worker in the right job is not enough: a **system of financial incentives** is needed to motivate the worker.
> 4. **Divide the work** between managers and workers so managers plan and supervise, and workers do the task efficiently.

**Contribution to work-system design**: time study (standard time), method study, standardised tools and methods, differential piece-rate wages (Unit 2: wages), planning separated from doing, and the functional-foreman idea.

**Criticism**: a "speed-up" that put undue pressure on workers; emphasis on productivity and profit led some managers to exploit workers; unions grew and labour relations were clouded by suspicion.`,
      },
      {
        id: 'gilbreth',
        title: "Gilbreth's contributions (§19.2.1, §11.2)",
        body: md`**Frank B. Gilbreth** and **Lillian M. Gilbreth** were inspired by Taylor. Frank started from bricklaying: he observed that skilled bricklayers wasted hand and body motions, and studied how to remove them. Lillian added the **human-relations** side.

- **Motion study** and **micromotion study** (filming an operation at constant speed to analyse its fundamental elements)
- **17 basic motion elements: the therbligs** (Gilbreth spelled backwards, roughly), used to eliminate wasted motions
- **Flow process chart** (presented to ASME in 1921) and process charts as the first step to "the one best way"
- Standard method and time for tasks; **principles of motion economy** (formalised later by Barnes)
- Ergonomics link: tools, workplace and fatigue designed to fit the worker (Lillian: human side of engineering)

> [!EXAM] How Gilbreth develops Taylor (Nov 2024 Q4a)
> Taylor timed the **whole task** and fixed the best method and wages. Gilbreth broke the task into **motions (therbligs)** and removed the wasteful ones, so the method itself is improved before it is timed. Together: method study first, then time study, then standard time and incentive.`,
      },
    ],
    keyPoints: [
      'Taylor = scientific management (1910): science not rule of thumb, scientific selection and training, incentives, division of work between managers and workers.',
      "Gilbreth = motion study (1911): 17 therbligs, micromotion study, flow process chart (1921), motion economy; Lillian = human relations.",
      'Taylor timed the task; Gilbreth analysed the motions inside it.',
      'Criticism of Taylor: speed-up, exploitation, union resistance.',
    ],
    flashcards: [
      { id: 'fc-u2-tg1', front: "Taylor's four principles (short)", back: 'Science not rule of thumb; scientific selection and training; financial incentives; division of work between managers and workers.' },
      { id: 'fc-u2-tg2', front: 'How many therbligs did Gilbreth define?', back: '17 basic motion elements.' },
      { id: 'fc-u2-tg3', front: 'Taylor vs Gilbreth in one line', back: 'Taylor: best method and standard time of the whole task. Gilbreth: remove wasted motions inside the task.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u2-method-study',
    unitId: 'u2',
    title: 'Work study, method study and process charts',
    summary: 'Work study = method study + time study; the six steps of method study; factors; process-chart symbols; operation, flow, two-hand, multiple-activity and SIMO charts; flow and string diagrams, travel chart.',
    syllabusPhrases: ['method study'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 11, section: '§11.1–11.2', pages: '200–211' }],
    sections: [
      {
        id: 'work-study',
        title: 'Work study and its purpose (§11.1)',
        body: md`**Work study** is the investigation of work done in an organisation to find the most effective way of doing the job with the available resources (man, material, money, machinery) in the least time. It has two parts:

- **Method study**: the way a job is performed; simplify the job and develop a more economical way.
- **Time study** (work measurement): the time required to perform the task.

**Purposes**: standardise the method; set the standard time for wage determination; minimise unit cost (proper machine tools and process); minimise material movement and idle time by good layout; eliminate unnecessary human motions; use man, machine and material most effectively.

Method study **reduces the work content** of a job; work measurement **reduces ineffective time**. They are interrelated: to know how good a method is, you need its time.`,
      },
      {
        id: 'steps',
        title: 'Steps and factors in method study (§11.2)',
        body: md`**Steps (the SREDDI order)**: **S**elect the job → **R**ecord the facts (observation, charts) → **E**xamine them critically → **D**evelop the efficient method → **E**valuate alternatives and pick the best → **D**efine the new method (and install and maintain it).

**Objectives of method study**: improve processes and layout and working environment, reduce fatigue, minimise human motion, maximise use of man, machine and material.

**Factors considered**: motion-economy, economic, technical and human factors, operational complexity and delays. Worth studying only if the saving justifies the cost; worker participation reduces resistance.`,
      },
      {
        id: 'symbols',
        title: 'Symbols and the charts (§11.2.1–11.2.8)',
        body: md`**Five symbols**: **Operation** (circle, main process step), **Inspection** (square, quality or quantity check), **Transport** (arrow, movement of worker, material or equipment), **Delay / temporary storage** (letter D, work waiting), **Permanent storage** (inverted triangle, controlled store).

| Chart | What it shows | Notes |
|---|---|---|
| **Operation process chart** | Only operations and inspections in sequence; sketch, department, drawing no., summary | Gives overall picture; **no** distance, travel time, delays or backtracking |
| **Flow process chart** | All events: operations, inspections, transports, delays, storage | Adds **distance, time, mode of transport, interference, backtracking**; introduced by Gilbreth (1921) |
| **Two-hand process chart** | Left- and right-hand activities side by side | Micro-motion; balance both hands, reduce fatigue, train operators |
| **Multiple activity chart** | Activities of several workers or machines on a common time scale | Shows idle time; finds optimum number of men and machines. Types: one man–one machine, two men–one machine, one man–two machines, many–many |
| **SIMO chart** | Therbligs of different body parts simultaneously, vertical time scale | Cycle time, % utilisation of hands, total idle time |
| **Flow diagram** | Scaled plan of the plant with the path of the workpiece | Easy to draw; shows actual distances |
| **String diagram** | Pins for workstations, string for movement paths | No symbols; multi-colour strings for multiple products |
| **Travel chart** | Square table of moves from station to station (from–to) | Quantitative; basis for block layout in plant layout |

A-type charts show events in order irrespective of time; B-type charts show them on a time scale.

![Symbols used in method study: operation, inspection, transport, delay, storage (Kumar Fig. 11-2).](diagram:method-symbols)

![Operation process chart (Kumar Fig. 11-3).](diagram:opc)

![Flow process chart (Kumar Fig. 11-4).](diagram:fpc)

![Man-machine process chart (Kumar Fig. 11-7).](diagram:man-machine)`,
      },
    ],
    keyPoints: [
      'Work study = method study (how) + time study (how long). Method study reduces work content; time study reduces ineffective time.',
      'Method study steps: Select, Record, Examine, Develop, Evaluate, Define (install and maintain).',
      'Symbols: operation, inspection, transport, delay, storage.',
      'OPC has only operations and inspections; FPC adds transport, delay, storage with distance and time.',
      'Multiple activity chart: several subjects on one time scale, to find idle time and the right number of men and machines.',
    ],
    misconceptions: ['The operation process chart does not show distance, time or delays: only the flow process chart does.'],
    flashcards: [
      { id: 'fc-u2-ms1', front: 'Steps of method study', back: 'Select, Record, Examine, Develop, Evaluate (measure), Define.' },
      { id: 'fc-u2-ms2', front: 'Extra information in a flow process chart over an operation process chart', back: 'Distance, travel time, mode of transport, interference/delays, backtracking.' },
      { id: 'fc-u2-ms3', front: 'SIMO chart stands for', back: 'Simultaneous Motion Cycle chart: therbligs of body parts on a common time scale.' },
      { id: 'fc-u2-ms4', front: 'Purpose of a two-hand process chart', back: 'Balance hand motions, reduce fatigue and non-productive motion, train operators.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u2-micromotion-economy',
    unitId: 'u2',
    title: 'Micromotion, memo-motion, therbligs and principles of motion economy',
    summary: 'Micromotion study and its 17 therbligs, memo-motion, cycle graph and chronocycle graph; Barnes\' principles of motion economy for body, workplace and tools.',
    syllabusPhrases: ['micro-motion study', 'principles of motion economy', 'micro motion and memo motion'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 11, section: '§11.3–11.4, §11.8', pages: '211–213, 221–222' }],
    sections: [
      {
        id: 'micro',
        title: 'Micromotion study and therbligs (§11.3)',
        body: md`**Micromotion study** (Frank Gilbreth) records and analyses the timing of the fundamental elements of an operation, using motion pictures taken at constant speed, to find the best method. Each element is a **therblig**. It suits short-cycle, rapid, highly repetitive operations (garment sewing, small-parts assembly).

**Purposes**: study the nature and path of movements; find the most efficient way; train operators in motion economy; keep a permanent record of the best method; collect motion-time data (MTD) for synthetic standards.

**Therbligs (17)**: Search (Sh), Select (St), Grasp (G), Transport empty (TE), Transport loaded (TL), Hold (H), Release load (RL), Position (P), Pre-position (PP), Inspect (I), Assemble (A), Disassemble (DA), Use (U), Unavoidable delay (UD), Avoidable delay (AD), Plan (Pn), Rest (R).

> [!NOTE]
> Effective therbligs advance the work (grasp, transport, use, assemble). Ineffective ones (search, select, hold, plan, avoidable delay) are targets for removal.

![SIMO chart: left-hand and right-hand therbligs against time (Kumar Fig. 11-8).](diagram:simo)

![Standard symbols and colours for the therbligs (Kumar Fig. 11-12).](diagram:therbligs)`,
      },
      {
        id: 'memo',
        title: 'Memo-motion, cycle graph, chronocycle graph (§11.4)',
        body: md`**Memo-motion** study uses time-lapse filming at a slow rate (one frame every second or so). It is better than other methods for single-operator repetition work, groups of men or machines, team and utilisation studies, and long-cycle jobs with many interrelationships. **Micro-motion** is for short, fast cycles; **memo-motion** for long cycles and groups.

**Cycle graph**: a small bulb is fixed to the moving body part and its path is photographed (a continuous line). **Chronocycle graph**: the bulb is switched off slowly and on quickly, so the path appears as pear-shaped dots; widely spaced dots mean fast movement, close dots mean slow, so **speed and direction** are both visible.`,
      },
      {
        id: 'economy',
        title: 'Principles of motion economy (§11.8)',
        body: md`Laid down by Barnes, in three groups. Every task consists of therbligs and each consumes time, so these principles shorten the time.

**Use of the human body**
1. Both hands start and finish their motions together.
2. Hands are not idle together, except at rest.
3. Arm motions symmetrical and simultaneous.
4. Minimum movements of hands and body.
5. Straight-line movements rather than continuous curves.
6. Free-swinging motions preferred over controlled, restricted ones.
7. Rhythm: repetitive motion.
8. Minimum eye movement (search and find take least time).
9. Use momentum to help, but minimise it where muscles must overcome it.

**Arrangement of the workplace**: fixed places for tools and work; pre-position tools; deliver work by gravity feed or bins; drop delivery or automatic disposal of finished goods; adequate light, comfortable chair, convenient work height; colour contrast.

**Design of tools and equipment**: jigs, fixtures or foot devices to hold (free the hands); combine tools; load each finger to its capacity; large handles for maximum contact; levers and wheels arranged to cause least change in body position.`,
      },
    ],
    keyPoints: [
      '17 therbligs; micromotion = filming each therblig of a short repetitive cycle; memo-motion = slow time-lapse for long cycles and groups.',
      'Cycle graph = continuous bulb path; chronocycle = pulsed bulb, dots show speed.',
      'Motion economy has three groups: use of body, arrangement of workplace, design of tools.',
      'Both hands start and stop together; never idle together; symmetrical, rhythmic, straight-line motions.',
    ],
    flashcards: [
      { id: 'fc-u2-me1', front: 'Micro-motion vs memo-motion', back: 'Micro-motion: fast filming of short, rapid cycles to analyse therbligs. Memo-motion: slow time-lapse for long cycles, groups and utilisation.' },
      { id: 'fc-u2-me2', front: 'Chronocycle vs cycle graph', back: 'Cycle graph: bulb path as a line. Chronocycle: bulb pulsed so dots show speed.' },
      { id: 'fc-u2-me3', front: 'Three groups of motion-economy principles', back: 'Use of the human body, arrangement of the workplace, design of tools and equipment.' },
      { id: 'fc-u2-me4', front: 'Examples of ineffective therbligs', back: 'Search, select, hold, plan, avoidable delay (also rest and unavoidable delay).' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u2-time-study',
    unitId: 'u2',
    title: 'Stopwatch time study: rating, allowances and standard time',
    summary: 'The procedure, normal time, performance rating systems, allowances, standard time, number of readings; worked numericals in the style of the paper.',
    syllabusPhrases: ['work measurement - stop watch time study'],
    coverage: 'partial',
    coverageNote: 'Kumar gives the procedure, rating systems (§11.6) and allowances, with formulas "Normal time = Observed time × (1 + rating factor)" and "Standard time = Normal time + allowance". Components of standard time as a named list and the "rating as a percent" convention are supplementary.',
    highlighted: true,
    refs: [{ chapter: 11, section: '§11.5–11.6', pages: '213–220' }],
    sections: [
      {
        id: 'procedure',
        title: 'Procedure and objectives (§11.5)',
        body: md`**Work measurement** establishes the proper time for a job, and is also called time study. It shows up and separates ineffective time.

**Procedure**: **Select** the job → **Divide** it into elements → **Measure and record** each element time → determine the **number of observations** needed → **Rate** the operator, add allowances and calculate **standard time**.

**Objectives**: remove unnecessary activity, compare alternative methods, standardise the method and conditions, set standards for planning, costing, wages and incentives.

**Limitations**: different observers get different times; subjective (choice of average, allowances, rating); incorrect rating spoils the result; workers behave unnaturally and unions may resist.

| | Motion study | Time study |
|---|---|---|
| Purpose | Motions of workers | Time taken by workers |
| Scope | Workers only | Workers and machines |
| Procedure | Photographic | Stopwatch |`,
      },
      {
        id: 'components',
        title: 'Normal time, allowances and standard time (§11.6.1, p. 219–220)',
        body: md`$$\text{Normal time} = \text{Observed time} \times \text{Rating factor}\qquad\text{Standard time} = \text{Normal time} + \text{Allowances}$$

Kumar writes the first as $\text{OT}\times(1+\text{rating factor})$ when the Westinghouse factor is a plus-or-minus adjustment (e.g. +0.19), and as $\text{OT}\times\dfrac{\text{rating}}{100}$ when the rating is a percent (e.g. 110%). **Both are the same idea: average observed time corrected to a normal pace.**

**Allowances** (added to normal time, usually as a percent): **personal** (rest room, water; about 5% typical), **fatigue** (stress and conditions), **delay** (machine breakdown, foreman instructions; about 5%), **contingency** (a problem with the task; not more than 5%), **policy** (special situations with wage incentives), **training**, **learning**.

> [!SUPP] The components of standard time (the Nov/Dec 2025 Q1b answer)
> Observed (average) time → × rating = **normal (basic) time** → + **allowances** (personal, fatigue, delay/contingency, policy) = **standard time**. For a job with a set-up, standard time also includes **set-up time**, and for batches the set-up is spread over the batch.

> [!EXAM] Unit conversion trap
> In the 2024 problem the times are in seconds. Keep seconds throughout (55.9 s) or convert once at the end.`,
        supplementary: false,
      },
      {
        id: 'rating',
        title: 'Performance rating systems (§11.6.2–11.6.6)',
        body: md`| System | Idea |
|---|---|
| **Westinghouse** | Factors for skill, effort, conditions and consistency are looked up in a table and summed, e.g. skill C1 +0.06, effort B1 +0.10, conditions Ideal +0.06, consistency Good +0.01. Normal time = observed × (1 + sum) |
| **Synthetic (Morrow)** | $R = P/A$: ratio of PMTS (table) time to actual time for an element |
| **Objective (Mundel)** | Rate pace first: base time $B = P\times T$; then a job-difficulty adjustment $NT = B\times M$ |
| **Skill and effort (Bedaux)** | Unit **B** = standard minute (work + relaxation); an average worker earns 60 B per hour, maximum 80 B |
| **Physiological** | Link between oxygen consumption or heartbeat and physical work |

**Number of readings** for ±5% accuracy at 95% confidence:
$$N' = \left[\frac{40\sqrt{n\sum fx^2 - (\sum fx)^2}}{\sum fx}\right]^2$$
If $N' > n$ more observations are needed.`,
      },
    ],
    keyPoints: [
      'Standard time = normal time + allowances; normal time = observed (average) time × rating.',
      'Allowances: personal, fatigue, delay, contingency (max 5%), policy, training, learning.',
      'Time study procedure: select, divide into elements, measure, number of readings, rate, allowances, standard time.',
      'Rating systems: Westinghouse (skill, effort, conditions, consistency), synthetic, objective, Bedaux.',
      "Always state your assumption when the question gives no rating: take rating = 100%.",
    ],
    misconceptions: [
      'Standard time is not just the average observed time: it is rated to normal pace and then given allowances.',
      'Normal time and standard time are not the same: the allowance makes the standard longer than normal.',
    ],
    flashcards: [
      { id: 'fc-u2-ts1', front: 'Normal time', back: 'Average observed time × performance rating (pace corrected to normal).' },
      { id: 'fc-u2-ts2', front: 'Standard time', back: 'Normal time + allowances (personal, fatigue, delay, contingency, policy…).' },
      { id: 'fc-u2-ts3', front: 'Four Westinghouse factors', back: 'Skill, effort, conditions, consistency.' },
      { id: 'fc-u2-ts4', front: 'Synthetic rating formula', back: 'R = P/A: PMTS time ÷ average actual time.' },
      { id: 'fc-u2-ts5', front: 'Bedaux B unit', back: 'A standard minute of work plus relaxation; average operator 60 B/h, maximum 80 B/h.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u2-sampling-pmts',
    unitId: 'u2',
    title: 'Work sampling, PMTS and standard data',
    summary: 'Work sampling procedure, sample size, advantages and limits; predetermined motion time systems (WFS, MTM, BMTS, MOST); standard data.',
    syllabusPhrases: ['work sampling', 'standard data', 'PMTS'],
    coverage: 'partial',
    coverageNote: 'Work sampling (§11.9) and PMTS (§11.7) are covered. "Standard data" is not a heading in the book; the paragraph on it is supplementary.',
    refs: [{ chapter: 11, section: '§11.7, §11.9', pages: '220–224' }],
    sections: [
      {
        id: 'sampling',
        title: 'Work sampling (§11.9)',
        body: md`Work sampling finds the **percentage of the day a worker or machine is working or idle** by making many instantaneous observations at random (or fixed) times, instead of timing continuously.

**Types**: systematic (fixed intervals), random (random times), stratified (random times within regular blocks).

**Procedure**: identify the activities → estimate the proportion $p$ of the activity → state the desired accuracy → decide when observations are made → observe, tally and calculate.

**Number of observations**: $N = \dfrac{z^2\,p\,q}{e^2}$ with $q = 1-p$, $e$ the accuracy as a fraction (0.03 for ±3%), and $z$ for the confidence level (1.96 for 95%).

**Advantages**: measures activities that are hard to time; groups of men or machines; day-to-day variation does not matter; less tiring, no stopwatch, easy arithmetic; operators are not under direct observation.
**Limitations**: uneconomical for one machine or operator; operator may change behaviour when observed; gives an average, not information on individual activities; statistics confuse workers; needs enough, random and instantaneous observations.`,
      },
      {
        id: 'pmts',
        title: 'Predetermined motion time systems (§11.7)',
        body: md`PMTS divides manual work into **fundamental elements** and takes each element's time from a tabulated database, so the **standard time is known before the job is done** (unlike time study).

- **Work Factor System (WFS)**: time depends on body member, distance, manual control, weight or resistance.
- **Method-Time Measurement (MTM)**: method analysis plus time values for each motion.
- **Basic Motion Time Study (BMTS)**: Presgrave and Bailey, first used 1950; a basic motion is a complete movement of a body member from rest to rest.
- **MOST** (Maynard Operation Sequence Technique): released 1972; sequence-based, faster to apply.

**Uses**: setting standards for planned jobs, comparing methods on paper, rating (synthetic rating uses PMTS values).`,
      },
      {
        id: 'standard-data',
        title: 'Standard data (supplementary)',
        supplementary: true,
        body: md`> [!SUPP]
> Not in Kumar under this name.

**Standard data** is a catalogue of elemental times (for example, time to drill 10 mm hole per mm of depth, time to load a vice) built up from past stopwatch studies. A new job's standard time is the **sum of the relevant elements** plus allowances, so no new stopwatch study is needed. It is quicker and more consistent than direct timing, and is the practical way PMTS and time study are combined for a family of similar jobs.`,
      },
    ],
    keyPoints: [
      'Work sampling = random instantaneous observations to find % working/idle; N = z²pq/e².',
      'Work sampling beats a stopwatch for groups, long cycles and hard-to-time work; it cannot give individual activity times.',
      'PMTS: standard time before the job is done, from tabulated element times. WFS, MTM, BMTS, MOST.',
      'Standard data: sum of tabulated element times, built from past studies.',
    ],
    flashcards: [
      { id: 'fc-u2-sp1', front: 'Three types of sampling in work sampling', back: 'Systematic, random, stratified.' },
      { id: 'fc-u2-sp2', front: 'Number of observations in work sampling', back: 'N = z² p q / e²' },
      { id: 'fc-u2-sp3', front: 'Main difference between PMTS and time study', back: 'PMTS gives the standard time before the job is done, from table values; time study measures after.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u2-job-wages',
    unitId: 'u2',
    title: 'Job analysis, evaluation, merit rating, incentives and wages',
    summary: 'Job analysis and its objectives; job design; job evaluation and merit rating; wage and incentive plans (flat, straight piece rate, Taylor, Merrick, Halsey, Rowan, Bedaux) with numericals.',
    syllabusPhrases: ['job evaluation, merit rating, incentive schemes, and wage administration', 'Job analysis'],
    coverage: 'partial',
    coverageNote: 'Job design, evaluation, merit rating and wage plans are in §11.10–11.12 (pp. 224–229). "Job analysis" as a named topic (objectives, description, specification) is not in the book and is supplementary.',
    highlighted: true,
    refs: [{ chapter: 11, section: '§11.10–11.12', pages: '224–229' }],
    sections: [
      {
        id: 'job-analysis',
        title: 'Job analysis: objectives (supplementary)',
        supplementary: true,
        body: md`> [!SUPP]
> Not a heading in Kumar. This is the standard answer for "objectives of job analysis" (Nov/Dec 2025 Q1a).

**Job analysis** is the systematic study of a job to find its tasks, duties, responsibilities, skills required and working conditions. Its output is a **job description** (what the job is) and a **job specification** (what the person needs: education, skill, experience).

**Objectives**
1. Provide the facts for **job evaluation** and so for fair wage differentials.
2. Support **recruitment, selection and placement**: the right person for the job.
3. Identify **training** needs.
4. Support **method study and work measurement** (the work content must be known before it is timed).
5. Clarify duties and responsibilities, remove overlap, and support **job design** and organisation.
6. Help in safety, health and working-condition improvement, and in performance appraisal.`,
      },
      {
        id: 'design',
        title: 'Job design (§11.10)',
        body: md`**Job design** specifies the work activities of a person or group so that the job meets both the organisation's needs and the jobholder's. **Objectives**: set up the organisation chart, develop jobs that meet organisational and worker needs, write job descriptions, motivate people.

| Approach | Idea |
|---|---|
| **Mechanistic** | Simple, routine, repetitive, specialised tasks (assembly, packing) |
| **Motivational** | Five core dimensions: skill variety, job identity, task significance, autonomy, feedback. Job expansion by **job enrichment** (vertical: more responsibility), **job enlargement** (horizontal: more similar tasks) and **job rotation** (scheduled moves between jobs) |
| **Biological** | Ergonomics: fit the job to the worker's physiology |
| **Perceptual** | Mental demands within the worker's capability |`,
      },
      {
        id: 'evaluation',
        title: 'Job evaluation and merit rating (§11.11–11.12)',
        body: md`**Job evaluation (job rating)** assesses the **relative worth of a job**, qualitatively and quantitatively, to set wage differentials between jobs. Factors: difficulty, complexity, responsibility, education and training, working conditions and environment.

**Merit rating** rates the **man**, not the job: attendance, co-operation, dependability, caution, leadership, appearance, initiative, judgement, versatility, working knowledge. Uses: record of relative value, justify wage differences for the same job, promotion, transfer and layoff decisions, point out weaknesses for self-development.

> [!EXAM] The distinction
> Job evaluation rates the **job** (to fix the basic wage for the job). Merit rating rates the **employee** (to fix increments, promotion, bonus).`,
      },
      {
        id: 'wages',
        title: 'Wages and wage incentive plans (§11.12.1–11.12.3)',
        body: md`**Wage** is remuneration for work done. A **wage incentive** is the extra amount or facility given to motivate higher production. Differences in wages arise from skill, difficulty and risk, responsibility, availability of workers.

| Plan | Earning (R = hourly rate, T = hours, N = pieces) |
|---|---|
| **Flat day rate** | $E = R\,T$ (hardly an incentive) |
| **Straight piece rate** | $E = R\,N$ (R per piece) |
| **Piece rate with guaranteed minimum** | $E = R_1T + R_2N$ |
| **Taylor's differential piece rate** | below standard output: low rate $R_l$ per piece on all pieces; at or above standard: high rate $R_h$ on all pieces |
| **Merrick's multiple piece rate** | up to 83% of standard: $R_1$; 83% to 100%: $R_2 = 1.08R_1$; above 100%: $R_3 = 1.2R_1$ |
| **Halsey (50-50)** | $E = R\,T_a + \dfrac{R\,(T_s-T_a)}{2}$: worker gets 50% of time saved (fraction can be 33% to 75%) |
| **Rowan** | $E = R\,T_a + \dfrac{T_s-T_a}{T_s}\,R\,T_a$: bonus is the fraction saved times the time-wage |
| **Bedaux** | Points system: pays a share (75%) of time saved: $E = R\,T_a + 0.75\,R\,(T_s-T_a)$ for $T_a<T_s$ |

**Group incentives** are paid when individual performance is hard to measure.`,
      },
    ],
    keyPoints: [
      'Job analysis → job description + job specification; it feeds job evaluation, recruitment, training, method study.',
      'Job evaluation rates the JOB (relative worth, wage differentials). Merit rating rates the MAN (performance).',
      'Job enrichment = vertical; enlargement = horizontal; rotation = scheduled moves.',
      'Halsey pays half the time saved; Rowan pays (Ts−Ta)/Ts of the time wage; both guarantee the time wage.',
      "Taylor's differential rate: low rate if below standard, high rate on ALL pieces if at or above standard.",
    ],
    flashcards: [
      { id: 'fc-u2-jw1', front: 'Job evaluation vs merit rating', back: 'Job evaluation rates the job (relative worth); merit rating rates the employee (performance).' },
      { id: 'fc-u2-jw2', front: 'Halsey 50-50 formula', back: 'E = R·Ta + R(Ts − Ta)/2' },
      { id: 'fc-u2-jw3', front: 'Rowan formula', back: 'E = R·Ta + [(Ts − Ta)/Ts]·R·Ta' },
      { id: 'fc-u2-jw4', front: 'Job enlargement vs job enrichment', back: 'Enlargement: horizontal, more similar tasks. Enrichment: vertical, more responsibility and control.' },
      { id: 'fc-u2-jw5', front: "Merrick's three rates", back: 'R1 up to 83% of standard; R2 = 1.08R1 between 83% and 100%; R3 = 1.2R1 above 100%.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u2-ergonomics',
    unitId: 'u2',
    title: 'Ergonomics',
    summary: 'Definitions, areas of application, man–machine–environment system, role of ergonomics in manufacturing, and Murrell\'s checklist.',
    syllabusPhrases: ['ergonomics'],
    coverage: 'full',
    refs: [{ chapter: 11, section: '§11.13', pages: '229–231' }],
    sections: [
      {
        id: 'ergo',
        title: 'Definition, application and role in manufacturing (§11.13)',
        body: md`> [!DEF] Ergonomics
> The scientific study of the relationship between man and his work environment (Murrell, 1971). ILO: the application of human biological science with engineering science to the worker and the working environment, to give maximum satisfaction to the worker while also raising productivity. Sanders and McCormick: applying information about human behaviour, abilities and limitations to the design of tools, machines, systems, tasks, jobs and environments for safe, comfortable and efficient human use.

It is **interdisciplinary**: anatomy and physiology, psychology, industrial medicine, design engineering, architecture, personnel management.

**Areas of application**: design of machines, equipment, plants; furniture, seats, offices; working conditions and environment; measuring workload and human capacity; anthropometric data; selection and training; psychological environment.

**Man–machine–environment system**: one or more men with machines or equipment, working within constraints and an environment to turn an input into the desired output.

**Role in manufacturing** (applied to inputs, value addition and output): product design, material selection and storage, methods design, machine and equipment design, **factory layout and workplace design**, material handling, quality inspection, warehousing, performance measures, cost calculation.

**Murrell's checklist** asks: what role is man expected to play, how will the equipment fit the man, sit or stand, what information, controls, physical work and communication, what ambient conditions, mental and physical demands, maintenance needs.`,
      },
    ],
    keyPoints: [
      'Ergonomics = fitting the job, tools and environment to the human (Murrell 1971).',
      'Interdisciplinary: anatomy, physiology, psychology, engineering design.',
      'Applied to workplace, machines, tools, environment, material handling and layout.',
    ],
    flashcards: [
      { id: 'fc-u2-eg1', front: 'Ergonomics (Murrell 1971)', back: 'The scientific study of the relationship between man and his work environment.' },
      { id: 'fc-u2-eg2', front: 'Why is ergonomics interdisciplinary?', back: 'It draws on anatomy, physiology, psychology, medicine, design engineering and management.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u2-bpr',
    unitId: 'u2',
    title: 'Business process reengineering (BPR)',
    summary: 'What BPR is, how it differs from continuous improvement, its principles and steps, and its link to ERP.',
    syllabusPhrases: ['business process reengineering'],
    coverage: 'partial',
    coverageNote: 'Kumar mentions BPR only in passing: as a remedy for productivity (§1.5.8, p. 18) and in the ERP discussion (pp. 101–104, MCQ 8: "a tool used to redesign business processes to achieve dramatic improvements in critical areas such as cost, quality, service and speed"). The rest is supplementary.',
    refs: [
      { chapter: 1, section: '§1.5.8', pages: '18' },
      { chapter: 5, section: '§5.4', pages: '101–104' },
    ],
    sections: [
      {
        id: 'bpr',
        title: 'BPR (supplementary, from the definition in Kumar p. 104)',
        supplementary: true,
        body: md`> [!SUPP]
> Kumar has only the one-line definition and the productivity remedy; the principles and steps below are the standard treatment.

> [!DEF] BPR
> The fundamental rethinking and **radical redesign of business processes** to achieve **dramatic improvements** in critical measures of performance such as **cost, quality, service and speed** (Hammer and Champy; matches Kumar's MCQ definition).

Kumar's productivity list names BPR as the last resort: "total change in the process/product or strategy if the system is not working properly".

**BPR versus continuous improvement (kaizen)**: BPR starts from a clean sheet and aims at a big jump; kaizen makes small steady changes inside the existing process. Hammer's slogan: "don't automate, obliterate".

**Principles**: organise around outcomes not tasks; let those who use the output perform the process; merge information-gathering into the work; treat dispersed resources as centralised; link parallel activities instead of integrating results late; put the decision point where the work is done; capture information once at the source.

**Steps**: identify the process to redesign → understand it and its measures → redesign radically (and simulate) → implement with change management → monitor and improve.

**Link to ERP**: implementing an ERP system means reengineering existing processes to a best-practice standard (Kumar p. 102); change management is the main obstacle.

**Risks**: employee resistance, job losses, failure when only technology (not process and people) is changed.`,
      },
    ],
    keyPoints: [
      'BPR = radical redesign of processes for dramatic improvement in cost, quality, service and speed.',
      'Clean-sheet change, unlike gradual kaizen.',
      'Listed in Kumar as the drastic remedy for poor productivity; ERP implementation involves BPR.',
    ],
    flashcards: [
      { id: 'fc-u2-bp1', front: 'BPR in one line', back: 'Radical redesign of business processes to get dramatic improvements in cost, quality, service and speed.' },
      { id: 'fc-u2-bp2', front: 'BPR vs kaizen', back: 'BPR: clean-sheet, big jump. Kaizen: small continuous changes to the existing process.' },
    ],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u2-time-2024',
    topicId: 'u2-time-study',
    title: 'Stopwatch study: average cycle time and standard time (Nov 2024 Q4c)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`A stopwatch time study was conducted for a specific task, and the following times (in seconds) were recorded over five cycles: 45, 50, 47, 52 and 49 seconds. Calculate the average cycle time and determine the standard time if an allowance factor of 15% is applied.`,
    given: ['Readings 45, 50, 47, 52, 49 s', 'Allowance 15%', 'No rating given'],
    find: ['Average cycle time', 'Standard time'],
    approach: md`Average observed time; normal time $=$ observed $\times$ rating (rating not given, so take 100%); standard time $=$ normal time $\times(1+\text{allowance})$.`,
    steps: [
      { label: 'Average cycle time', work: md`$\bar t = \dfrac{45+50+47+52+49}{5} = \dfrac{243}{5} = 48.6$ s` },
      { label: 'Normal time', work: md`Rating assumed $100\%$, so normal time $= 48.6$ s.` },
      { label: 'Standard time', work: md`$ST = 48.6\times(1+0.15) = 55.89$ s $\approx 55.9$ s` },
    ],
    answer: md`Average cycle time $=48.6$ s. Standard time $\approx 55.9$ s per cycle.`,
    concept: 'Standard time = normal time + allowance. State the rating assumption.',
    observations: ['If the 15% were taken as a fraction of the standard time (not of normal time) the answer would be $48.6/0.85 = 57.2$ s. Kumar adds allowance as a multiplier on normal time ($28.52 = 23.76 \\times 1.2$), so use $\\times 1.15$ and say so.'],
    checkNote: 'Recomputed independently.',
  },
  {
    id: 'ex-u2-eff-2025',
    topicId: 'u2-time-study',
    title: "Operator's efficiency with set-up time (Nov/Dec 2025 Q1c)",
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`An operator manufactures 50 jobs in 6 hours and 30 minutes. This time includes the time for setting up his machine. Calculate the operator's efficiency. Standard time allowed for the set-up was 35 min and production time per piece is 8 min.`,
    given: ['Actual time = 6 h 30 min = 390 min', '50 jobs', 'Standard set-up 35 min', 'Standard 8 min per piece'],
    find: ['Operator efficiency'],
    approach: md`Efficiency $=\dfrac{\text{standard time allowed}}{\text{actual time taken}}\times100$. Standard time allowed = set-up + pieces × time per piece.`,
    steps: [
      { label: 'Standard time for the work done', work: md`$35 + 50\times 8 = 35 + 400 = 435$ min` },
      { label: 'Actual time taken', work: md`$6\text{ h }30\text{ min} = 390$ min` },
      { label: 'Efficiency', work: md`$\eta = \dfrac{435}{390}\times 100 = 111.5\%$` },
    ],
    answer: md`Operator efficiency $\approx 111.5\%$ (he beats the standard).`,
    concept: 'Efficiency = standard output / actual output, or standard time allowed / time taken.',
    observations: ['The question wording is garbled in the photo ("includes the time for setting his machine"). The standard reading is that 35 min is the allowed set-up time. If 35 min were instead the actual set-up, the answer would be $(400)/(390-35)=112.7\\%$; state your reading.'],
    checkNote: 'Recomputed independently: 435/390 = 1.1154.',
  },
  {
    id: 'ex-11-2',
    topicId: 'u2-time-study',
    title: 'Normal time with Westinghouse rating',
    source: { kind: 'textbook', ref: 'Example 11.2', page: 216 },
    difficulty: 2,
    statement: md`Ten observations of the time for a job (min): 0.3, 0.4, 0.7, 0.4, 0.5, 0.6, 0.5, 0.6, 0.6, 0.4. Ratings: skill Good C1, effort Excellent B1, conditions Ideal, consistency Good. Find the normal time.`,
    given: ['Mean time from the ten readings', 'C1 = +0.06, B1 = +0.10, Ideal = +0.06, Good consistency = +0.01'],
    find: ['Normal time'],
    approach: md`Add the four Westinghouse factors, then $NT = \bar t(1+\Sigma)$.`,
    steps: [
      { label: 'Average', work: md`$\bar t = 5.0/10 = 0.5$ min` },
      { label: 'Rating factor', work: md`$0.06+0.10+0.06+0.01 = 0.23$` },
      { label: 'Normal time', work: md`$NT = 0.5\times(1+0.23) = 0.615$ min` },
    ],
    answer: md`$NT \approx 0.615$ min.`,
    concept: 'Westinghouse rating sums skill, effort, conditions and consistency.',
    observations: ['> [!ERRATA]\n> Kumar adds the factors to 0.19 and prints 0.595 min, but 0.06 + 0.10 + 0.06 + 0.01 = 0.23. The printed sum is an arithmetic slip.'],
    checkNote: 'Recomputed independently.',
  },
  {
    id: 'ex-11-1',
    topicId: 'u2-time-study',
    title: 'Are 20 stopwatch readings enough?',
    source: { kind: 'textbook', ref: 'Example 11.1', page: 215 },
    difficulty: 2,
    statement: md`For one element of a job, 20 stopwatch observations were taken: time 0.04, 0.05, 0.06, 0.07, 0.08 min with frequencies 3, 2, 8, 5, 2. Are these sufficient for ±5% accuracy at 95% confidence? Find the minimum number required.`,
    given: ['n = 20', 'Σfx = 1.21', 'Σfx² = 0.0759'],
    find: ['Required N′'],
    approach: md`$N' = \left[\dfrac{40\sqrt{n\sum fx^2-(\sum fx)^2}}{\sum fx}\right]^2$ (frequency form, with $n=\sum f$).`,
    steps: [
      { label: 'Inside the root', work: md`$20(0.0759) - (1.21)^2 = 1.518 - 1.4641 = 0.0539$` },
      { label: 'Root and ratio', work: md`$\sqrt{0.0539} = 0.2322$; $\;40(0.2322)/1.21 = 7.675$` },
      { label: 'Square', work: md`$N' = 7.675^2 \approx 58.9 \approx 59$` },
    ],
    answer: md`About **59** observations are needed, so 20 are not enough.`,
    concept: 'The formula says how many readings are needed for the stated accuracy and confidence.',
    observations: ['> [!ERRATA]\n> Kumar prints $N\' = 339$. Recomputing with his own table gives about 59 (using $n=20$ in the formula). The printed 339 comes from using 40 in place of $n$.'],
    checkNote: 'Recomputed independently: N′ = 58.9.',
  },
  {
    id: 'ex-11-5',
    topicId: 'u2-time-study',
    title: 'Standard time from a work-sampling-type observation',
    source: { kind: 'textbook', ref: 'Example 11.5', page: 220 },
    difficulty: 2,
    statement: md`An operator was observed for 20 days. He was found working on 900 of 1000 observations, and idle on 100. He produced 250 jobs. The observation per day was 5 hours. Rating 110 and allowance 20%. Find the standard time per job.`,
    given: ['20 days × 5 h/day', 'Working 900/1000 = 90%', '250 jobs', 'Rating 110%, allowance 20%'],
    find: ['Standard time per job'],
    approach: md`Working time $=$ total time × % working; observed time per job $=$ working time / jobs; normal time $=$ observed × rating; standard time $=$ normal × (1 + allowance).`,
    steps: [
      { label: 'Working time', work: md`$20\times5\times60\times0.90 = 5400$ min` },
      { label: 'Observed time per job', work: md`$5400/250 = 21.6$ min` },
      { label: 'Normal time', work: md`$21.6\times1.10 = 23.76$ min` },
      { label: 'Standard time', work: md`$23.76\times1.20 = 28.51$ min` },
    ],
    answer: md`Standard time $\approx 28.5$ min per job.`,
    concept: 'Work sampling gives the working fraction; rating and allowance convert it to standard time.',
  },
  {
    id: 'ex-11-10',
    topicId: 'u2-job-wages',
    title: 'Halsey and Rowan plans compared',
    source: { kind: 'textbook', ref: 'Examples 11.10–11.11', page: 228 },
    difficulty: 2,
    statement: md`A worker is given 6 hours as the standard time for a job and finishes it in 5 hours. The hourly rate is Rs 5. Find the earnings under the Halsey 50-50 plan and under the Rowan plan.`,
    given: ['$T_s = 6$ h, $T_a = 5$ h, $R = 5$ Rs/h'],
    find: ['Earning, Halsey', 'Earning, Rowan'],
    approach: md`Halsey: $E = RT_a + \tfrac12R(T_s-T_a)$. Rowan: $E = RT_a + \dfrac{T_s-T_a}{T_s}RT_a$.`,
    steps: [
      { label: 'Halsey', work: md`$E = 5(5) + \tfrac12(5)(6-5) = 25+2.5 = 27.5$ Rs for 5 h; hourly Rs 5.50` },
      { label: 'Rowan', work: md`$E = 25 + \dfrac{6-5}{6}(5)(5) = 25+4.17 = 29.17$ Rs for 5 h; hourly Rs 5.83` },
    ],
    answer: md`Halsey Rs 27.50 (Rs 5.50/h); Rowan Rs 29.17 (Rs 5.83/h).`,
    concept: 'Both plans guarantee the time wage; they differ in how the time saved is shared.',
    checkNote: 'Kumar prints Rs 29.16 for Rowan (truncated).',
  },
  {
    id: 'ex-11-8',
    topicId: 'u2-job-wages',
    title: "Taylor's differential piece rate",
    source: { kind: 'textbook', ref: 'Example 11.8', page: 227 },
    difficulty: 1,
    statement: md`Standard production is 8 units per hour. The lower and higher rates are Rs 0.40 and Rs 0.50 per job. Find the daily (8-hour) wage when output is 6 and 10 units per hour.`,
    given: ['Standard 8/h', '$R_l = 0.40$, $R_h = 0.50$'],
    find: ['Daily wage at 6/h and at 10/h'],
    approach: md`Below standard: all pieces at $R_l$. At or above standard: all pieces at $R_h$.`,
    steps: [
      { label: '6 units/h', work: md`$6\times8 = 48$ pieces $\times 0.40 = $ Rs 19.20` },
      { label: '10 units/h', work: md`$10\times 8 = 80$ pieces $\times 0.50 = $ Rs 40.00` },
    ],
    answer: md`Rs 19.20 and Rs 40.00.`,
    concept: "Taylor's differential rate rewards reaching the standard sharply, and penalises falling short.",
  },
]

export const questions: Question[] = [
  {
    id: 'q-u2-1', topicId: 'u2-time-study', type: 'mcq', difficulty: 1,
    prompt: md`Standard time is equal to`,
    options: ['Normal time + allowance', 'Observed time + allowance', 'Observed time × rating factor', 'Normal time × rating factor'],
    answer: 0, source: { kind: 'textbook', ref: 'MCQ 8', page: 232 },
    solution: md`Standard time $=$ normal time $+$ allowances. Normal time is observed time × rating.`,
  },
  {
    id: 'q-u2-2', topicId: 'u2-method-study', type: 'mcq', difficulty: 1,
    prompt: md`Work study is concerned with`,
    options: ['improving the present method and finding the standard time', 'improving production schedules', 'motivating workers', 'meeting the production target'],
    answer: 0, source: { kind: 'textbook', ref: 'MCQ 1', page: 231 },
    solution: md`Work study = method study (improve the method) + time study (find the time).`,
  },
  {
    id: 'q-u2-3', topicId: 'u2-micromotion-economy', type: 'mcq', difficulty: 1,
    prompt: md`Micro-motion study is`,
    options: ['stage-wise analysis of motion study', 'complete detail of motion study', 'subdivision of an operation into therbligs', 'none of these'],
    answer: 2, source: { kind: 'textbook', ref: 'MCQ 7', page: 232 },
    solution: md`Gilbreth's micromotion study splits an operation into therbligs and times them with films.`,
  },
  {
    id: 'q-u2-4', topicId: 'u2-sampling-pmts', type: 'mcq', difficulty: 1,
    prompt: md`The percentage of idle time of a worker can be found by`,
    options: ['time study', 'method study', 'stopwatch', 'work sampling'],
    answer: 3, source: { kind: 'textbook', ref: 'MCQ 10', page: 232 },
    solution: md`Work sampling estimates the proportion of time spent working or idle from random instantaneous observations.`,
  },
  {
    id: 'q-u2-5', topicId: 'u2-job-wages', type: 'mcq', difficulty: 2,
    prompt: md`In a Halsey wage incentive plan`,
    options: ['a worker is paid as per efficiency', 'a worker is ensured of minimum payment', 'a worker is always in profit', 'all of the above'],
    answer: 1, source: { kind: 'textbook', ref: 'MCQ 12', page: 232 },
    solution: md`Halsey guarantees the time wage and pays an extra share (commonly 50%) of the time saved.`,
  },
  {
    id: 'q-u2-6', topicId: 'u2-job-wages', type: 'mcq', difficulty: 1,
    prompt: md`Job evaluation is a method of`,
    options: ['finding the relative worth of the job', 'finding the contribution of the worker', 'rating the worker\'s performance', 'all of the above'],
    answer: 0, source: { kind: 'textbook', ref: 'MCQ 9', page: 232 },
    solution: md`Job evaluation rates the **job**; merit rating rates the **man**.`,
  },
  {
    id: 'q-u2-7', topicId: 'u2-job-wages', type: 'short', difficulty: 1,
    prompt: md`What are the objectives of job analysis? (Nov/Dec 2025 Q1a, 3 marks)`,
    source: { kind: 'generated' },
    solution: md`Job analysis is the systematic study of a job's tasks, responsibilities, skills and conditions.

Objectives: (1) supply facts for job evaluation and fair wages; (2) recruitment, selection and placement; (3) identify training needs; (4) support method study and work measurement; (5) clarify duties and organise work (job design); (6) improve safety and working conditions. Output: job description and job specification.`,
  },
  {
    id: 'q-u2-8', topicId: 'u2-time-study', type: 'short', difficulty: 2,
    prompt: md`Write about the various components of standard time. (Nov/Dec 2025 Q1b, 3 marks)`,
    source: { kind: 'generated' },
    solution: md`Standard time $=$ normal time $+$ allowances.

- **Observed time**: average stopwatch time over several cycles, element by element.
- **Normal time** $=$ observed time $\times$ performance rating (pace corrected to normal).
- **Allowances**: personal (about 5%), fatigue, delay (machine breakdown, instructions, about 5%), contingency (at most 5%), policy, training, learning.
- **Set-up time** is added separately for a batch.

Use: planning, costing, wage incentives.`,
  },
  {
    id: 'q-u2-9', topicId: 'u2-micromotion-economy', type: 'long', difficulty: 2,
    prompt: md`State the principles of motion economy. (Nov/Dec 2025 Q6(i), 2 marks)`,
    source: { kind: 'textbook', ref: '§11.8', page: 221 },
    solution: md`Barnes' principles, in three groups.

**Human body**: both hands start and finish together; not idle together; symmetrical, simultaneous arm motions; minimum movements; straight-line rather than curved; free swinging rather than restricted; rhythm; minimum eye movement; use momentum.

**Workplace**: fixed places for tools and work; pre-position tools; gravity feed and bins; automatic disposal; good light, chair and height; colour contrast.

**Tools**: jigs and foot devices to hold; combine tools; load fingers by capacity; large handles; arrange levers for least body movement.`,
  },
  {
    id: 'q-u2-10', topicId: 'u2-taylor-gilbreth', type: 'long', difficulty: 2,
    prompt: md`Explain Taylor's scientific management principles and how they contribute to work system design. How did Gilbreth's contributions to motion study and ergonomics develop these concepts? (Nov 2024 Q4a)`,
    source: { kind: 'generated' },
    solution: md`**Taylor** (1910): (1) develop a true science of management, replacing rule of thumb; (2) scientifically select and train workers; (3) provide financial incentives; (4) divide work so managers plan and supervise and workers perform. Contribution: standard methods, time study and standard time, differential piece rate, separation of planning from doing.

**Gilbreth**: motion and micromotion study, 17 therbligs to remove wasted motions, flow process chart (1921), motion economy, and Lillian's human-relations focus (ergonomics: fit work to the worker, reduce fatigue).

**Development**: Taylor fixed *how long* the task should take; the Gilbreths improved *how it is done* by analysing the motions inside it, then standards were set on the improved method.`,
  },
  {
    id: 'q-u2-11', topicId: 'u2-method-study', type: 'long', difficulty: 2,
    prompt: md`Discuss the importance of method study, micro-motion study and principles of motion economy in enhancing workplace efficiency. How do these relate to work measurement, work sampling and standard data? (Nov 2024 Q4b)`,
    source: { kind: 'generated' },
    solution: md`**Method study** (select, record, examine, develop, evaluate, define) removes unnecessary work content and gives the best method. **Micro-motion study** splits repetitive operations into therbligs to find wasted motions. **Motion economy** gives rules for the body, workplace and tools to cut fatigue and time.

**Link to measurement**: method study fixes *what* is to be timed; **work measurement** (stopwatch time study) then sets the standard time for the improved method. **Work sampling** measures the share of working and idle time for groups or long cycles. **Standard data** and PMTS reuse the element times from these studies so new jobs get standards without new studies.

Order of use: method study first, then measurement, otherwise inefficiency is timed and standardised.`,
  },
  {
    id: 'q-u2-12', topicId: 'u2-job-wages', type: 'numerical', difficulty: 2,
    prompt: md`Standard time for a job is 8 hours and a worker completes it in 6 hours. The wage rate is Rs 10/h. Find the earning under Halsey 50-50 and Rowan.`,
    source: { kind: 'generated' },
    solution: md`Halsey: $E = 10(6) + \tfrac12(10)(8-6) = 60+10 = $ **Rs 70**.

Rowan: $E = 60 + \dfrac{8-6}{8}(10)(6) = 60 + 15 = $ **Rs 75**.`,
  },
  {
    id: 'q-u2-13', topicId: 'u2-method-study', type: 'conceptual', difficulty: 1,
    prompt: md`Differentiate between operation process chart and flow process chart.`,
    source: { kind: 'textbook', ref: '§11.2.1–11.2.2', page: 203 },
    solution: md`The **operation process chart** shows only operations and inspections in sequence (with a sketch and summary). It gives the overall picture but not distances, travel time, delays or backtracking.

The **flow process chart** records every event: operation, inspection, transport, delay and storage, with distance, time and mode of transport, delays and backtracking. It was introduced by Gilbreth in 1921. Use the OPC for the overview and the FPC for detailed improvement.`,
  },
  {
    id: 'q-u2-14', topicId: 'u2-job-wages', type: 'conceptual', difficulty: 1,
    prompt: md`Distinguish job evaluation from merit rating.`,
    source: { kind: 'textbook', ref: '§11.11–11.12', page: 225 },
    solution: md`**Job evaluation** assesses the relative worth of the *job* (difficulty, responsibility, training, working conditions) to fix wage differentials between jobs. **Merit rating** assesses the *man* (attendance, co-operation, initiative, leadership...) to decide increments, promotion, transfer and bonus.`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u2-normal', topicId: 'u2-time-study', name: 'Normal time',
    latex: md`NT = OT\times\text{rating} \;\;(\text{or } OT\,(1+\text{rating factor}))`,
    vars: [{ sym: md`OT`, meaning: 'average observed time', unit: 'min or s' }, { sym: md`NT`, meaning: 'normal time', unit: 'min or s' }],
    conditions: 'Rating as a decimal (1.10) or as 1 + Westinghouse sum.',
    meaning: 'Corrects the observed time to a normal pace.', important: true,
    ref: { chapter: 11, section: '§11.6.1', pages: '214' },
  },
  {
    id: 'f-u2-standard', topicId: 'u2-time-study', name: 'Standard time',
    latex: md`ST = NT + \text{allowances} = NT\,(1+a)`,
    vars: [{ sym: md`a`, meaning: 'allowance fraction (personal, fatigue, delay…)', unit: 'decimal' }],
    conditions: 'Allowance applied to normal time (Kumar\'s convention).',
    meaning: 'Time a qualified worker needs at normal pace including allowances.', important: true,
    ref: { chapter: 11, section: '§11.6.1', pages: '214' },
  },
  {
    id: 'f-u2-efficiency', topicId: 'u2-time-study', name: 'Operator efficiency',
    latex: md`\eta = \frac{\text{Standard time allowed}}{\text{Actual time taken}}\times100`,
    vars: [{ sym: md`\eta`, meaning: 'efficiency', unit: '%' }],
    conditions: 'Standard time allowed includes set-up and pieces × time per piece.',
    meaning: 'Over 100% means better than the standard.', important: true,
    ref: { chapter: 1, section: '§1.5.3', pages: '14' },
  },
  {
    id: 'f-u2-readings', topicId: 'u2-time-study', name: 'Number of readings (±5%, 95%)',
    latex: md`N' = \left[\frac{40\sqrt{n\sum fx^2 - (\sum fx)^2}}{\sum fx}\right]^2`,
    vars: [{ sym: md`n`, meaning: 'readings taken', unit: '' }, { sym: md`x`, meaning: 'value of a reading', unit: 'min' }, { sym: md`f`, meaning: 'frequency', unit: '' }],
    conditions: 'Frequency-table form.', meaning: 'Readings needed for 5% accuracy at 95% confidence.',
    ref: { chapter: 11, section: '§11.6.1', pages: '215' },
  },
  {
    id: 'f-u2-synthetic', topicId: 'u2-time-study', name: 'Synthetic rating factor',
    latex: md`R = \frac{P}{A}`,
    vars: [{ sym: md`P`, meaning: 'PMTS (table) time', unit: 'min' }, { sym: md`A`, meaning: 'average actual time', unit: 'min' }],
    conditions: 'Elements with PMTS values.', meaning: 'Pace relative to the standard motion times.',
    ref: { chapter: 11, section: '§11.6.3', pages: '217' },
  },
  {
    id: 'f-u2-sampling', topicId: 'u2-sampling-pmts', name: 'Work-sampling sample size',
    latex: md`N = \frac{z^2\,p\,q}{e^2}`,
    vars: [{ sym: md`p`, meaning: 'proportion of the activity', unit: 'decimal' }, { sym: md`q`, meaning: '1 − p', unit: '' }, { sym: md`e`, meaning: 'accuracy', unit: 'decimal' }, { sym: md`z`, meaning: 'confidence-level value (1.96 for 95%)', unit: '' }],
    conditions: 'Use the z value the question gives; Kumar\'s example uses z = 1.65.',
    meaning: 'Observations needed for a stated accuracy.', important: true,
    ref: { chapter: 11, section: '§11.9', pages: '223' },
  },
  {
    id: 'f-u2-halsey', topicId: 'u2-job-wages', name: 'Halsey 50-50 plan',
    latex: md`E = R\,T_a + \frac{R\,(T_s-T_a)}{2}`,
    vars: [{ sym: md`R`, meaning: 'hourly rate', unit: 'Rs/h' }, { sym: md`T_a`, meaning: 'actual time', unit: 'h' }, { sym: md`T_s`, meaning: 'standard time', unit: 'h' }],
    conditions: 'Share of time saved can be 33% to 75%; 50% commonly.', meaning: 'Time wage plus half the time saved.', important: true,
    ref: { chapter: 11, section: '§11.12.3', pages: '228' },
  },
  {
    id: 'f-u2-rowan', topicId: 'u2-job-wages', name: 'Rowan plan',
    latex: md`E = R\,T_a + \frac{T_s-T_a}{T_s}\,R\,T_a`,
    vars: [{ sym: md`R`, meaning: 'hourly rate', unit: 'Rs/h' }],
    conditions: 'Ta < Ts.', meaning: 'Bonus grows with fraction of time saved but never exceeds the time wage.', important: true,
    ref: { chapter: 11, section: '§11.12.3', pages: '228' },
  },
  {
    id: 'f-u2-piece', topicId: 'u2-job-wages', name: 'Straight piece rate and guaranteed minimum',
    latex: md`E = R\,N \qquad E = R_1T + R_2N`,
    vars: [{ sym: md`N`, meaning: 'pieces made', unit: '' }, { sym: md`R_1`, meaning: 'hourly rate (guaranteed)', unit: 'Rs/h' }, { sym: md`R_2`, meaning: 'rate per piece', unit: 'Rs' }],
    conditions: 'Daily earnings.', meaning: 'Pay by output, optionally on top of a time wage.',
    ref: { chapter: 11, section: '§11.12.3', pages: '226' },
  },
]
