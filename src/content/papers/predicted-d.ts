import type { Paper, PaperFormat } from '../types'

const md = String.raw

/**
 * Predicted paper D. Nov/Dec 2025 layout (six questions of 10 marks, answer any FOUR; Q1 to Q4 split 3 + 3 + 4,
 * Q5 is 2 + 8, Q6 is five short notes of 2 marks). Syllabus units 1 to 6 only: nothing from the off-syllabus unit 7.
 * It avoids the numericals of papers A, B and C (and repeats a few theory topics on purpose): work sampling,
 * X-bar and R limits, a mixed series-parallel plus availability question, and a three-machine Johnson problem.
 * The numbers were solved in Python.
 */
const FORMAT_2025: PaperFormat = {
  attempt: 4,
  maxMarks: 40,
  semester: 'Third Semester',
  programme: 'B.Tech.',
  exam: 'END-SEMESTER EXAMINATION',
  course: 'ME-207 INDUSTRIAL ENGINEERING',
  note: ['Answer any FOUR questions.', 'Predicted paper: built to mirror the Nov 2024 and Nov/Dec 2025 papers; not an official paper.'],
}

export const PREDICTED_D: Paper = {
  id: 'predicted-d',
  kind: 'predicted',
  title: 'Predicted paper D (2025 style, units 1 to 6 only)',
  blurb:
    'Same shape as the 2025 paper, nothing from unit 7: definition and scope of industrial engineering, process charts and work sampling, acceptance sampling and the X-bar and R chart, availability and system reliability, layout and handling, and a three-machine Johnson problem.',
  format: FORMAT_2025,
  questions: [
    {
      number: 1,
      parts: [
        {
          id: 'pd-1a', label: 'a', marks: 3, topicIds: ['u1-ie-intro'], alignsWith: 'Syllabus unit 1 opening: definition and objectives of industrial engineering; unit 1 was asked in Nov 2024.',
          prompt: md`Define industrial engineering. State its objectives.`,
          answer: md`**Definition (AIIE, 1955)**: industrial engineering is concerned with the **design, improvement and installation of integrated systems of men, machines, materials and energy**, using knowledge of the mathematical, physical and social sciences with the methods of engineering analysis and design to specify, predict and evaluate the results. In one line: higher **productivity through the management of men, methods and technology**.

**Objectives**: raise productivity; cut cost by removing waste of material, time, motion, space and energy; improve quality and reliability; standardise methods and set standard times; improve working conditions, safety and the use of people.`,
          scheme: [{ marks: 1.5, for: 'Definition' }, { marks: 1.5, for: 'Objectives' }],
        },
        {
          id: 'pd-1b', label: 'b', marks: 3, topicIds: ['u2-method-study'], alignsWith: 'Nov/Dec 2025 Q1(a) and Nov 2024 Q4(b): method study is asked every year; the recording charts are the part not yet asked.',
          prompt: md`Differentiate between the outline process chart and the flow process chart. Name the symbols used.`,
          answer: md`| | Outline process chart | Flow process chart |
|---|---|---|
| Shows | only the main **operations** and **inspections** in sequence | **all** operations, transports, inspections, delays and storages |
| Detail | overall picture, short | detailed, long |
| Use | first look at a process | find waste: delays, long moves, storage |

**Symbols**: operation (circle), inspection (square), transport (arrow), delay (D), storage (inverted triangle); a combined operation-inspection symbol is also used. In the flow chart a distance and time are noted against each transport and delay.`,
          scheme: [{ marks: 1, for: 'Outline chart' }, { marks: 1, for: 'Flow chart' }, { marks: 1, for: 'Symbols' }],
        },
        {
          id: 'pd-1c', label: 'c', marks: 4, topicIds: ['u2-sampling-pmts'], alignsWith: 'Syllabus phrase "work sampling"; Kumar gives N = z²pq/e², and a sample-size numerical has not appeared yet.',
          prompt: md`In a work-sampling study of a machine, a preliminary check shows it is idle 20% of the time. How many observations are needed for a 95% confidence level and an accuracy of ±5% (absolute)? If the machine runs 8 hours a day, how many minutes of idle time per day does the preliminary value represent?`,
          answer: md`$N=\dfrac{z^2pq}{e^2}$ with $z=1.96$, $p=0.20$, $q=0.80$, $e=0.05$.

$N=\dfrac{(1.96)^2(0.20)(0.80)}{(0.05)^2}=\dfrac{3.8416\times0.16}{0.0025}=245.9\approx\mathbf{246}$ observations.

Idle time per day $=0.20\times480=\mathbf{96}$ min (1.6 h).`,
          scheme: [{ marks: 1, for: 'Formula with z = 1.96' }, { marks: 2, for: 'N = 246' }, { marks: 1, for: '96 min' }],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'pd-2a', label: 'a', marks: 3, topicIds: ['u4-acceptance-sampling'], alignsWith: 'Nov/Dec 2025 Q6(iii): acceptance sampling was a short note; the single sampling plan is the fuller question.',
          prompt: md`Explain the single sampling plan. Define AQL and the producer's and consumer's risks.`,
          answer: md`In a **single sampling plan** $(N, n, c)$ a sample of $n$ items is drawn from a lot of $N$ and inspected. If the number of defectives is $\le c$ (the acceptance number) the **lot is accepted**; if more, it is **rejected** (or screened 100%).

**AQL** (acceptable quality level): the worst lot quality the consumer will accept as a process average. **Producer's risk α**: probability of rejecting a good lot (quality at AQL), usually 5%. **Consumer's risk β**: probability of accepting a bad lot (quality at LQL/LTPD), usually 10%.`,
          scheme: [{ marks: 1.5, for: 'Plan (n, c) and decision' }, { marks: 1.5, for: 'AQL, α and β' }],
        },
        {
          id: 'pd-2b', label: 'b', marks: 3, topicIds: ['u4-control-charts-variables'], alignsWith: 'Nov/Dec 2025 Q2(a) and (b): the X-bar and R chart is on the paper every year.',
          prompt: md`Distinguish between chance causes and assignable causes of variation. How are the $3\sigma$ limits of a control chart used?`,
          answer: md`**Chance causes**: many small, unavoidable causes always present; they give the natural, stable variation. A process with only chance causes is **in statistical control**. **Assignable causes**: specific, identifiable causes (a worn tool, a wrong setting, a bad batch of material) that shift the mean or spread; they can be found and removed.

**$3\sigma$ limits** are placed at the mean $\pm3$ standard deviations of the plotted statistic, so about 99.73% of points fall inside if only chance causes act. A point **outside** the limits (or a non-random pattern such as a run or a trend) signals an assignable cause: stop, investigate and correct.`,
          scheme: [{ marks: 1, for: 'Chance causes' }, { marks: 1, for: 'Assignable causes' }, { marks: 1, for: '3-sigma limits and their use' }],
        },
        {
          id: 'pd-2c', label: 'c', marks: 4, topicIds: ['u4-control-charts-variables'], alignsWith: 'Nov/Dec 2025 Q2(c): given sample means and ranges, draw the mean chart and comment.',
          prompt: md`For samples of size 5, the grand mean of the sample means is $\bar{\bar X}=50.2$ and the mean range is $\bar R=4.0$. Take $A_2=0.577$, $D_3=0$, $D_4=2.114$, $d_2=2.326$. Find the control limits of the $\bar X$ and R charts and estimate the process standard deviation. A new sample has mean 52.9: comment.`,
          answer: md`**$\bar X$ chart**: $UCL=50.2+0.577(4.0)=\mathbf{52.51}$; $LCL=50.2-2.308=\mathbf{47.89}$.

**R chart**: $UCL=D_4\bar R=2.114(4.0)=\mathbf{8.46}$; $LCL=D_3\bar R=\mathbf{0}$.

**Process $\sigma$** $=\bar R/d_2=4.0/2.326=\mathbf{1.72}$.

A sample mean of 52.9 is **above the UCL 52.51**, so the process is **out of control**: look for an assignable cause (tool wear, setting drift), correct it and re-plot.`,
          scheme: [{ marks: 1, for: 'X-bar limits' }, { marks: 1, for: 'R limits' }, { marks: 1, for: 'Sigma 1.72' }, { marks: 1, for: 'Comment on 52.9' }],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'pd-3a', label: 'a', marks: 3, topicIds: ['u5-maintainability-availability'], alignsWith: 'Nov/Dec 2025 Q3(b) and Q6(iv): MTBF, MTTR, reliability, availability and maintainability.',
          prompt: md`Define reliability, maintainability and availability. How are they related to MTBF and MTTR?`,
          answer: md`**Reliability**: probability that a component or system performs its function for a stated time under stated conditions. **Maintainability**: probability that a failed item is **restored to service within a stated time**. **Availability**: probability that the item is **working when needed**.

MTBF (mean time between failures) measures reliability; MTTR (mean time to repair) measures maintainability. **Inherent availability** $A=\dfrac{MTBF}{MTBF+MTTR}$. Raise MTBF (better design, preventive maintenance) or cut MTTR (spares, training, modular design) to raise availability.`,
          scheme: [{ marks: 1.5, for: 'Three definitions' }, { marks: 1.5, for: 'Link to MTBF, MTTR and the availability formula' }],
        },
        {
          id: 'pd-3b', label: 'b', marks: 3, topicIds: ['u5-maintenance-management'], alignsWith: 'Syllabus phrase "maintenance management and its objectives"; not asked in 2024 or 2025.',
          prompt: md`State the objectives of maintenance management. When is breakdown maintenance justified?`,
          answer: md`**Objectives**: keep equipment available and reliable (maximum uptime); reduce breakdowns and unplanned downtime; extend equipment life; keep product quality; ensure safety; minimise the **total cost** (maintenance plus downtime); control spares and records.

**Breakdown maintenance** (repair after failure) is justified when the **cost of failure is less than the cost of maintenance**: non-critical, cheap, easily replaced items with no safety effect. For critical or wear-out items, preventive or predictive maintenance is better.`,
          scheme: [{ marks: 2, for: 'Objectives' }, { marks: 1, for: 'When breakdown maintenance is justified' }],
        },
        {
          id: 'pd-3c', label: 'c', marks: 4, topicIds: ['u5-system-reliability', 'u5-maintainability-availability'], alignsWith: 'Kumar Ch. 12 series-parallel problems; 2025 Q3(c) is an availability numerical.',
          prompt: md`Component A (R = 0.90) and component B (R = 0.80) are in parallel, and this pair is in series with component C (R = 0.95). Find the system reliability. A machine has MTBF = 120 h and MTTR = 6 h: find its availability.`,
          answer: md`Parallel pair: $R_{AB}=1-(1-0.90)(1-0.80)=1-0.10\times0.20=0.98$.

System: $R_s=0.98\times0.95=\mathbf{0.931}$.

Availability $A=\dfrac{120}{120+6}=\dfrac{120}{126}=\mathbf{0.952}=95.2\%$.`,
          scheme: [{ marks: 1, for: 'Parallel pair 0.98' }, { marks: 1, for: 'System 0.931' }, { marks: 2, for: 'Availability 95.2%' }],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'pd-4a', label: 'a', marks: 3, topicIds: ['u6-layout-relation'], alignsWith: 'Nov/Dec 2025 Q4(b): relation of material handling with plant layout, with an example.',
          prompt: md`How does plant layout affect material handling? Illustrate with the product and process layouts.`,
          answer: md`Layout is pre-production planning, so it **fixes the handling problem**: distances, routes, flow and number of moves. A good layout shortens distances and removes backtracking, so handling cost falls. Conversely, the handling method limits the layout (aisle width, headroom, floor strength).

**Product layout** (car assembly line): fixed path, same sequence, so **continuous conveyors** (belt, roller, overhead). **Process layout** (machine shop with lathe, milling and grinding sections): varied routes, so **flexible equipment** such as fork-lift trucks, hand trucks and AGVs, with higher handling cost and work-in-process.`,
          scheme: [{ marks: 1.5, for: 'Relation between layout and handling' }, { marks: 1.5, for: 'Product and process layout examples' }],
        },
        {
          id: 'pd-4b', label: 'b', marks: 3, topicIds: ['u6-equipment'], alignsWith: 'Nov/Dec 2025 Q6(v): AS/RS was a short note; the fuller 3-mark answer is the likely next form.',
          prompt: md`What is an AS/RS? State its advantages and limitations.`,
          answer: md`An **Automated Storage and Retrieval System** is an integrated, computer-controlled system combining **racks, a storage/retrieval (S/R) machine and controls** for fast, accurate random storage and retrieval of materials. The S/R machine runs in narrow aisles and moves horizontally and vertically at the same time.

**Advantages**: high space use (tall racks, narrow aisles), fast and accurate retrieval, lower labour cost, real-time inventory record, less damage and theft. **Limitations**: high capital cost, rigid and complex, needs skilled maintenance and power/IT backup.`,
          scheme: [{ marks: 1.5, for: 'Definition and working' }, { marks: 0.75, for: 'Advantages' }, { marks: 0.75, for: 'Limitations' }],
        },
        {
          id: 'pd-4c', label: 'c', marks: 4, topicIds: ['u6-equipment'], alignsWith: 'Nov/Dec 2025 Q4(c): equipment used in manufacturing; cranes and industrial trucks are the other half of transport equipment.',
          prompt: md`Describe the types of cranes and industrial trucks used for material handling.`,
          answer: md`**Cranes** (intermittent flow in a restricted area): **jib crane** (rotating arm with hoist); **bridge crane** (overhead, on tracks, handles in three directions); **gantry crane** (floor-supported legs, can work outdoors); **stacker crane** (mast with forks, serves racks).

**Industrial trucks** (horizontal moves, no area restriction, the most flexible): **hand trucks and dollies**; **pallet jacks** (manual or powered); **walkie stacker**; **counterbalanced fork-lift truck** (lifts and stacks pallets).`,
          scheme: [{ marks: 2, for: 'Four cranes' }, { marks: 2, for: 'Four industrial trucks' }],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'pd-5a', label: 'a', marks: 2, topicIds: ['u3-ppc-intro'], alignsWith: 'Syllabus phrase "objective and functions of production planning and control"; 2025 Q5(a) is on the same unit.',
          prompt: md`Name the three phases of production planning and control and one function of each.`,
          answer: md`**Preplanning**: forecasting, order writing, product design, make-or-buy decision (decides *what* and *how*). **Planning**: routing, estimating, loading, scheduling (decides *where and when*). **Control**: dispatching, expediting, inspection, replanning (during production, compares actual with plan).`,
          scheme: [{ marks: 1, for: 'Three phases named' }, { marks: 1, for: 'A function of each' }],
        },
        {
          id: 'pd-5b', label: 'b', marks: 8, topicIds: ['u3-sequencing'], alignsWith: 'Nov/Dec 2025 Q5(b): Johnson sequencing; Kumar §17.2.1 extends it to n jobs on three machines.',
          prompt: md`Five jobs A to E go through three machines M1, M2 and M3 in that order. Times in hours:

| Job | A | B | C | D | E |
|---|---|---|---|---|---|
| M1 | 8 | 10 | 7 | 9 | 11 |
| M2 | 5 | 4 | 6 | 3 | 5 |
| M3 | 6 | 9 | 8 | 7 | 10 |

Find the sequence that minimises the total elapsed time, the elapsed time, and the idle time of each machine.`,
          answer: md`**Condition**: minimum time on M1 $=7\ge$ maximum on M2 $=6$ ✓, so the three machines can be reduced to two fictitious machines.

$X=M1+M2$ and $Y=M2+M3$:

| Job | A | B | C | D | E |
|---|---|---|---|---|---|
| X | 13 | 14 | 13 | 12 | 16 |
| Y | 11 | 13 | 14 | 10 | 15 |

**Johnson**: smallest 10 (D on Y) → **last**. Next 11 (A on Y) → **fourth**. Next 13 is a tie: C on X and B on Y, so C **first** and B **third**. E is **second**.

Sequence: **C → E → B → A → D**.

| Job | M1 in–out | M2 in–out | M3 in–out |
|---|---|---|---|
| C | 0–7 | 7–13 | 13–21 |
| E | 7–18 | 18–23 | 23–33 |
| B | 18–28 | 28–32 | 33–42 |
| A | 28–36 | 36–41 | 42–48 |
| D | 36–45 | 45–48 | 48–55 |

**Elapsed time = 55 h.** Idle: M1 $=55-45=\mathbf{10}$ h; M2 $=55-23=\mathbf{32}$ h; M3 $=55-40=\mathbf{15}$ h.`,
          scheme: [{ marks: 1, for: 'Condition checked' }, { marks: 1, for: 'X and Y machines' }, { marks: 1.5, for: 'Sequence C E B A D' }, { marks: 2, for: 'Time table on three machines' }, { marks: 1, for: 'Elapsed 55 h' }, { marks: 1.5, for: 'Idle 10, 32 and 15 h' }],
        },
      ],
    },
    {
      number: 6,
      parts: [
        {
          id: 'pd-6a', label: 'i', marks: 2, topicIds: ['u2-sampling-pmts'], alignsWith: 'Syllabus phrase "PMTS"; the 2025 notes covered motion economy.',
          prompt: md`Short note: Predetermined motion time systems (PMTS).`,
          answer: md`PMTS divide manual work into **fundamental motions** and take each time from a tabulated database, so the **standard time is known before the job is done**. Examples: **Work Factor System, Method-Time Measurement (MTM), Basic Motion Time Study, MOST**. Used for setting standards for planned jobs, comparing methods on paper and synthetic rating; no stopwatch needed.`,
          scheme: [{ marks: 1, for: 'Principle' }, { marks: 1, for: 'Examples and uses' }],
        },
        {
          id: 'pd-6b', label: 'ii', marks: 2, topicIds: ['u5-housekeeping-5s'], alignsWith: 'Nov/Dec 2025 Q3(a): 5S was a full part; a short note is the lighter form.',
          prompt: md`Short note: 5S.`,
          answer: md`**Seiri (sort)**: remove what is not needed. **Seiton (set in order)**: a place for everything. **Seiso (shine)**: keep clean. **Seiketsu (standardise)**: make it routine with standards and checklists. **Shitsuke (sustain)**: discipline and habit. Result: less search time, fewer accidents and breakdowns, better morale and productivity.`,
          scheme: [{ marks: 1.5, for: 'Five S with meaning' }, { marks: 0.5, for: 'Benefit' }],
        },
        {
          id: 'pd-6c', label: 'iii', marks: 2, topicIds: ['u4-quality-concept'], alignsWith: 'Syllabus phrase "quality concept"; TQM and PDCA sit in the same section.',
          prompt: md`Short note: The PDCA cycle.`,
          answer: md`The PDCA (Shewhart cycle, Deming wheel) is the never-ending cycle of improvement: **Plan** (study the process, find the problem, plan the change), **Do** (try it, usually small scale), **Check** (measure the result against the plan), **Act** (standardise what works, or start again). It is the engine of TQM and continuous improvement (kaizen).`,
          scheme: [{ marks: 1.5, for: 'Four steps' }, { marks: 0.5, for: 'Link to TQM' }],
        },
        {
          id: 'pd-6d', label: 'iv', marks: 2, topicIds: ['u5-models'], alignsWith: 'Nov/Dec 2025 Q6(iv): reliability; the exponential model is its core formula.',
          prompt: md`Short note: Exponential model of reliability.`,
          answer: md`For a **constant failure rate** $\lambda$ (the useful-life phase), $R(t)=e^{-\lambda t}$ and $MTBF=1/\lambda$. It is **memoryless**: the chance of surviving the next hour does not depend on age. Used for chance failures and most electronic components. At $t=MTBF$ the reliability is $e^{-1}=0.368$.`,
          scheme: [{ marks: 1, for: 'R(t) and MTBF' }, { marks: 1, for: 'Memoryless, use' }],
        },
        {
          id: 'pd-6e', label: 'v', marks: 2, topicIds: ['u2-taylor-gilbreth'], alignsWith: 'Nov 2024 Q4(a): Taylor and Gilbreth.',
          prompt: md`Short note: Taylor's principles of scientific management.`,
          answer: md`Taylor (1910) proposed four principles: replace **rule of thumb with scientific method** for each task; **select and train** the worker for the job; **co-operate** with workers and monitor performance so work is done as designed; **divide work** so managers plan and workers perform. His tools were time study, standard tasks and the differential piece rate.`,
          scheme: [{ marks: 1.5, for: 'Four principles' }, { marks: 0.5, for: 'Tools' }],
        },
      ],
    },
  ],
}
