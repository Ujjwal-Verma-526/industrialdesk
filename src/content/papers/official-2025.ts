import type { Paper } from '../types'

const md = String.raw

/**
 * ME207 Industrial Engineering, End Semester Examination, Nov/Dec 2025: transcribed from the
 * two-page photo (source/ is kept out of git).
 * Layout: six questions of 10 marks, answer any FOUR, 4 × 10 = 40. Q1 to Q5 split 3+3+4 (Q5 is 2+8),
 * Q6 is five short notes of 2 marks, all printed.
 *
 * Reading notes:
 *  - Q1(c): the printed sentence has a gap ("includes the time ___ for setting his machine"). It is read as
 *    "the standard time allowed for the set-up was 35 min", so standard time = 35 + 50 × 8 = 435 min.
 *  - Q3(c): "a total of 100 hours" is read as operating time (MTBF 50 h); the other reading is noted.
 */
export const OFFICIAL_2025: Paper = {
  id: 'official-2025',
  kind: 'official',
  title: 'End Semester Examination, Nov/Dec 2025',
  session: 'Nov/Dec 2025',
  blurb:
    'Answer any four of six. Job analysis and standard time, X-bar and R charts, 5S and MTBF/MTTR, material handling, Johnson sequencing, and five short notes. The newest paper, and the format your 2026 paper is most likely to follow.',
  sourceFile: 'source/Indus 2025 page 1 and 2 (jpeg)',
  format: {
    attempt: 4,
    maxMarks: 40,
    semester: 'Semester',
    programme: 'B.Tech.',
    exam: 'END-SEMESTER EXAMINATION',
    course: 'ME-207 INDUSTRIAL ENGINEERING',
    note: ['Answer any FOUR questions.'],
  },
  questions: [
    /* ------------------------------------------------------------ Q1 */
    {
      number: 1,
      parts: [
        {
          id: 'o25-1a', label: 'a', marks: 3,
          prompt: md`What are the objectives of Job analysis?`,
          topicIds: ['u2-job-wages'],
          answer: md`**Job analysis** is the process of studying a job to collect all the facts about its duties, responsibilities, conditions and the qualities needed in the worker. Its objectives:

1. **Job description and specification**: define the duties, and the skill, education, experience and physical qualities required.
2. **Recruitment and selection**: put the right person on the right job.
3. **Training**: identify training needs and content.
4. **Job evaluation and wage fixation**: rank jobs by relative worth to set fair wages and grades.
5. **Work methods and standards**: improve methods, remove unnecessary elements, and set standard time.
6. **Performance appraisal**, promotion and transfer on defined criteria.
7. **Safety**: identify hazards and working conditions, and reduce accidents.
8. **Manpower planning** and job design/redesign (reduce fatigue and monotony).`,
          scheme: [
            { marks: 1, for: 'Definition of job analysis' },
            { marks: 2, for: 'Any four objectives, with one line each' },
          ],
        },
        {
          id: 'o25-1b', label: 'b', marks: 3,
          prompt: md`Write about the various components of standard time.`,
          topicIds: ['u2-time-study'],
          answer: md`$$\text{Standard time} = \text{Normal time} + \text{Allowances},\qquad \text{Normal time} = \text{Observed time}\times\text{Rating factor}$$

Components:
1. **Basic (observed) time**: the average stopwatch time for the work element.
2. **Performance rating**: adjusts the observed time to the pace of a *normal* worker (rating 100%); Normal time = observed × rating/100.
3. **Allowances** (added to normal time):
   - **Personal needs** allowance (drinking, washroom), commonly 5% in a normal workplace;
   - **Fatigue** allowance (physical and mental effort, monotony, posture);
   - **Delay allowances**: unavoidable (waiting for material, machine breakdown, supervisor), special/contingency;
   - **Set-up and tool-changing** allowance and policy allowance where applicable.

So $ST = \bar t\times\frac{R}{100}\times(1 + \text{allowance fraction})$.`,
          scheme: [
            { marks: 1, for: 'Standard time = normal time + allowances; normal time from rating' },
            { marks: 1, for: 'Observed time and rating factor' },
            { marks: 1, for: 'Allowances: personal, fatigue, delay (and others)' },
          ],
        },
        {
          id: 'o25-1c', label: 'c', marks: 4,
          prompt: md`An operator manufactures 50 jobs in 6 hours and 30 min. If this time includes the time for setting his machine. Calculate the operator's efficiency. Standard time allowed for the job was 35 min. and production time per piece = 8 min.`,
          topicIds: ['u2-time-study'],
          answer: md`**Reading.** The printed sentence has a gap; it is read as: the standard set-up time is 35 min and the standard production time is 8 min per piece. (Alternative reading, 35 min as the whole standard for the job, is flagged below.)

Actual time taken $=6\ \text{h}\ 30\ \text{min} = 390$ min (set-up included).

Standard time allowed $= 35 + 50\times8 = 35 + 400 = 435$ min.

$$\text{Efficiency} = \frac{\text{standard time allowed}}{\text{actual time taken}}\times100 = \frac{435}{390}\times100 = \mathbf{111.5\%}$$

The operator is **11.5% more efficient than standard**.

*Other reading.* If 35 min were the total standard for the job, the question would give nothing to compare against 390 min. State your reading at the start; examiners mark the method.`,
          scheme: [
            { marks: 1, for: 'Efficiency = standard time / actual time × 100' },
            { marks: 1, for: 'Actual time 390 min' },
            { marks: 1, for: 'Standard time 35 + 50 × 8 = 435 min' },
            { marks: 1, for: '111.5% with comment' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'o25-2a', label: 'a', marks: 3,
          prompt: md`Give the interpretation of patterns of $\bar X$ and R-chart.`,
          topicIds: ['u4-control-charts-variables'],
          answer: md`A process is **in control** when points fall randomly within the limits with no pattern. Patterns that signal an **assignable cause**:

| Pattern | Meaning |
|---|---|
| **Point outside a control limit** | Assignable cause: tool breakage, wrong setting, bad material. Investigate at once. |
| **Run**: 7 or more points on one side of the centre line | Shift in the process mean ($\bar X$ chart) or spread (R chart) |
| **Trend**: 6–7 points steadily rising or falling | Gradual change: tool wear, temperature drift, operator fatigue |
| **Cycles** (regular up and down) | Periodic cause: shifts, operators, seasonal supply |
| **Hugging the centre line** (all points very close) | Reduced variation, or wrong limits or mixed streams |
| **Hugging the limits** | Two or more distributions mixed, over-adjustment |
| **Sudden jump** | Sudden change of material, machine or setting |

**Combined reading**: an out-of-control $\bar X$ with R in control means the *mean* has shifted but spread is unchanged; an out-of-control R means the *variation* has changed and the $\bar X$ limits (which use $\bar R$) are no longer reliable, so **check the R chart first**.`,
          scheme: [
            { marks: 1, for: 'In control: random points within limits' },
            { marks: 1.5, for: 'Out-of-control patterns: outside limits, run, trend, cycle, hugging' },
            { marks: 0.5, for: 'Joint reading of X-bar and R charts' },
          ],
        },
        {
          id: 'o25-2b', label: 'b', marks: 3,
          prompt: md`What do you mean by control charts for variables?`,
          topicIds: ['u4-control-charts-variables'],
          answer: md`A **control chart** (Shewhart) plots a quality characteristic of samples against time, with a **centre line** and **upper and lower control limits** at $\pm3\sigma$, to show whether the process is in statistical control.

**Control charts for variables** are used when the quality characteristic is **measured on a continuous scale** (length, diameter, weight, temperature). They monitor the **central tendency** and the **dispersion** together:

- **$\bar X$ chart** (sample mean): $UCL,LCL = \bar{\bar X}\pm A_2\bar R$
- **R chart** (sample range): $UCL = D_4\bar R$, $LCL = D_3\bar R$
- **$s$ chart** for larger samples.

They give more information than attribute charts and detect shifts earlier with smaller samples; used for critical dimensions. (Attribute charts, $p$, $np$, $c$, are for pass/fail counts.)`,
          scheme: [
            { marks: 1, for: 'Control chart idea: centre line and ±3σ limits' },
            { marks: 1, for: 'Variables: measured continuous data' },
            { marks: 1, for: 'X-bar and R charts with limit formulas' },
          ],
        },
        {
          id: 'o25-2c', label: 'c', marks: 4,
          prompt: md`You are given below the values of sample mean ($\bar X$) and the range (R) for ten samples of size 5 each. Draw mean chart and comment on the state of control of the process.

| Sample Number | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| $\bar X$ | 43 | 49 | 37 | 44 | 45 | 37 | 51 | 46 | 43 | 47 |
| R | 5 | 6 | 5 | 7 | 7 | 4 | 8 | 6 | 9 | 6 |

Given the following control chart constants for $n=5$: $A_2 = 0.58$, $D_3 = 0$ and $D_4 = 2.115$.`,
          topicIds: ['u4-control-charts-variables'],
          answer: md`**Averages.**
$$\bar{\bar X} = \frac{43+49+37+44+45+37+51+46+43+47}{10} = \frac{442}{10} = 44.2$$
$$\bar R = \frac{5+6+5+7+7+4+8+6+9+6}{10} = \frac{63}{10} = 6.3$$

**$\bar X$ chart limits**
$$UCL = \bar{\bar X} + A_2\bar R = 44.2 + 0.58(6.3) = 44.2+3.654 = 47.85$$
$$LCL = 44.2 - 3.654 = 40.55,\qquad CL = 44.2$$

(**R chart** for the check: $UCL = 2.115\times6.3 = 13.32$, $LCL = 0$; all ranges are below 13.32, so the *spread* is in control.)

**Plot.** Compare each sample mean with 40.55 and 47.85:
- Sample 2: 49 > 47.85, **above UCL**
- Sample 3: 37 < 40.55, **below LCL**
- Sample 6: 37 < 40.55, **below LCL**
- Sample 7: 51 > 47.85, **above UCL**
- Samples 1, 4, 5, 8, 9, 10 (43, 44, 45, 46, 43, 47) lie inside.

**Comment.** Four of ten points (samples 2, 3, 6, 7) fall outside the limits, so the process is **out of statistical control**. The R chart is in control, so the *variability* is stable but the process **mean is unstable**: assignable causes (setting changes, tool wear, material or operator changes) are moving the average up and down. Find and remove them, then recompute the limits with the remaining samples before using the chart for control.`,
          scheme: [
            { marks: 1, for: 'X-double-bar = 44.2 and R-bar = 6.3' },
            { marks: 1, for: 'UCL = 47.85, LCL = 40.55' },
            { marks: 1, for: 'Chart drawn with the ten points and limits' },
            { marks: 1, for: 'Samples 2, 3, 6, 7 out; process out of control (R chart in control)' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'o25-3a', label: 'a', marks: 3,
          prompt: md`What is the 5S methodology?`,
          topicIds: ['u5-housekeeping-5s'],
          answer: md`**5S** is a Japanese **housekeeping** method for an organised, clean, safe and efficient workplace, the foundation of TPM, lean and TQM.

| S | English | Meaning |
|---|---|---|
| **Seiri** | Sort | Remove unnecessary items, tools and inventory |
| **Seiton** | Set in order | A place for everything, everything in its place; mark locations |
| **Seiso** | Shine | Keep the workplace and machines clean; cleaning exposes defects |
| **Seiketsu** | Standardise | Make the first three routine through standards and checklists |
| **Shitsuke** | Sustain | Self-discipline, training and daily inspection |

**Benefits**: less searching and waste, safer workplace, fewer breakdowns, better quality, morale and productivity.`,
          scheme: [
            { marks: 1, for: 'What 5S is' },
            { marks: 1.5, for: 'The five S with meaning' },
            { marks: 0.5, for: 'Benefits' },
          ],
        },
        {
          id: 'o25-3b', label: 'b', marks: 3,
          prompt: md`How MTBF and MTTR can be improved?`,
          topicIds: ['u5-maintainability-availability'],
          answer: md`**Improve MTBF (fail less often)**
- better design, materials and **derating** (use below rated stress);
- fewer components in series, and **redundancy**;
- **burn-in and stress testing** to remove weak units;
- **preventive and predictive maintenance** (lubrication, inspection, condition monitoring), TPM and operator care;
- good housekeeping (5S), training and correct operation;
- failure analysis (FMEA) and correcting root causes.

**Reduce MTTR (repair faster)**
- design for **maintainability**: accessibility, modular and quick-change parts, standard fasteners;
- **diagnostic aids** and condition monitoring to locate faults quickly;
- **spares and tools on hand**, a trained multi-skilled crew, written procedures;
- good records, maintenance planning and a computerised system.

Both raise **availability** $A = \text{MTBF}/(\text{MTBF}+\text{MTTR})$.`,
          scheme: [
            { marks: 1.5, for: 'Ways to improve MTBF' },
            { marks: 1.5, for: 'Ways to reduce MTTR' },
          ],
        },
        {
          id: 'o25-3c', label: 'c', marks: 4,
          prompt: md`A manufacturing machine operates for a total of 100 hours over a specific period. During this time, it experiences 2 failures. The durations of the repair times for these two incidents are recorded as follows: Failure 1 repair time is 3 hours and Failure 2 repair time is 2 hours. Calculate Mean time between failure and Mean time to repair. Also interpret the results.`,
          topicIds: ['u5-maintainability-availability', 'u5-reliability-basics'],
          answer: md`$$\text{MTBF} = \frac{\text{operating time}}{\text{number of failures}} = \frac{100}{2} = \mathbf{50\ h}$$
$$\text{MTTR} = \frac{\text{total repair time}}{\text{number of repairs}} = \frac{3+2}{2} = \mathbf{2.5\ h}$$
$$\text{Availability} = \frac{\text{MTBF}}{\text{MTBF}+\text{MTTR}} = \frac{50}{52.5} = 0.952 = 95.2\%$$

**Interpretation.** On average the machine runs **50 hours between breakdowns** and needs **2.5 hours** to be restored, so it is available about **95%** of the time. The failure rate is $\lambda = 1/50 = 0.02$ per hour. To improve, raise MTBF (preventive maintenance, better design) or reduce MTTR (spares, diagnosis, modular design).

*Reading.* "100 hours" is taken as operating (up) time. If it were the whole calendar period, up time would be 95 h, MTBF 47.5 h and availability 95%; the method is the same.`,
          scheme: [
            { marks: 1, for: 'MTBF = 100/2 = 50 h' },
            { marks: 1, for: 'MTTR = 5/2 = 2.5 h' },
            { marks: 1, for: 'Availability 95.2%' },
            { marks: 1, for: 'Interpretation' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'o25-4a', label: 'a', marks: 3,
          prompt: md`What are the principles of Material Handling?`,
          topicIds: ['u6-principles-objectives'],
          answer: md`1. **Minimise the number of moves** and **the distance and time of each move** (shortest route, no backtracking).
2. **Unit-load principle**: move materials in lots on pallets and containers, not individually.
3. **Use gravity feed** wherever possible: the cheapest motive power.
4. **Avoid re-handling** and backtracking through good layout, routing and scheduling.
5. **Select appropriate equipment** for safety, efficiency and flexibility; mechanise or automate in place of manual labour.
6. **Design containers and pallets** to reduce damage and handling cost.
7. **Handling must not interfere with production flow.**
8. **Safety of people first**; provide **standby** equipment and **periodic maintenance**.
9. **Evaluate** the handling system periodically.`,
          scheme: [
            { marks: 1, for: 'Fewer, shorter, faster moves; no backtracking' },
            { marks: 1, for: 'Unit load, gravity, equipment selection' },
            { marks: 1, for: 'Safety, standby, maintenance, evaluation' },
          ],
        },
        {
          id: 'o25-4b', label: 'b', marks: 3,
          prompt: md`Highlight the relation between material handling and plant layout with suitable example.`,
          topicIds: ['u6-layout-relation'],
          answer: md`**Relation.** Plant layout is pre-production planning: it fixes distances, routes and volume of flow, and so decides the handling work. Handling equipment in turn needs aisles, headroom and floor strength, so it limits the layout; they must be planned together. A good layout shortens moves and removes backtracking, which cuts handling cost; poor layout adds handling that creates no value.

**Example.**
- **Car assembly (product layout)**: one fixed path, so overhead and belt conveyors carry bodies from station to station.
- **Machine shop (process layout)**: variable routes between lathe, mill and grinding sections, so forklifts and pallet trucks are needed, with more distance and WIP.
- **Shipbuilding (fixed-position layout)**: the hull stays, so gantry and mobile cranes bring parts to it.`,
          scheme: [
            { marks: 1.5, for: 'Relation: layout fixes handling, handling limits layout, plan together' },
            { marks: 1.5, for: 'Suitable example with the equipment' },
          ],
        },
        {
          id: 'o25-4c', label: 'c', marks: 4,
          prompt: md`Write about any four material handling equipment used in manufacturing industry.`,
          topicIds: ['u6-equipment'],
          answer: md`1. **Belt conveyor**: continuous belt for light to medium loads between operations and levels; good control of orientation; fixed path and high volume (assembly lines).
2. **Overhead (bridge) crane**: a bridge on runways on opposite walls with a hoist; moves heavy loads in three dimensions in a restricted area; intermittent flow (heavy fabrication, foundry).
3. **Fork-lift truck**: counterbalanced powered truck with forks for pallets; horizontal moves and stacking; flexible, indoor and outdoor; intermittent flow (stores, machine shops).
4. **Automated guided vehicle (AGV)**: driverless vehicle guided by wire, tape, laser or software; for flexible medium to long distance moves between cells; where labour cost is high or the area is hazardous.

(Alternatives: roller conveyor, pallet jack, jib or gantry crane, AS/RS, robot, manipulator.)`,
          scheme: [
            { marks: 1, for: 'Equipment 1: what it is and where it is used' },
            { marks: 1, for: 'Equipment 2' },
            { marks: 1, for: 'Equipment 3' },
            { marks: 1, for: 'Equipment 4' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'o25-5a', label: 'a', marks: 2,
          prompt: md`What do you mean by Loading and Scheduling in production planning?`,
          topicIds: ['u3-routing-scheduling'],
          answer: md`**Loading** is the assignment of work to work centres (machines, departments, workers) so that **capacity is used without overloading**; it answers *which job goes to which centre* and how much work each centre carries. A load chart (machine loading chart) shows the hours committed against capacity.

**Scheduling** fixes **the time**: *when* each operation starts and finishes on each work centre, to meet delivery dates. It follows routing and loading and is shown on a **Gantt chart**. Scheduling converts the plan into a timetable and sets the order of jobs (sequencing).

In short: loading decides *where* and *how much*; scheduling decides *when*.`,
          scheme: [
            { marks: 1, for: 'Loading: assigning work to centres within capacity' },
            { marks: 1, for: 'Scheduling: timing of operations; Gantt chart' },
          ],
        },
        {
          id: 'o25-5b', label: 'b', marks: 8,
          prompt: md`Six jobs go first over machine I and then over machine II. The order of the completion of jobs has no significance. The table shows the machine times in hours for six jobs and the two machines.

| Job | J1 | J2 | J3 | J4 | J5 | J6 |
|---|---|---|---|---|---|---|
| Machine I | 2 | 4 | 9 | 6 | 7 | 4 |
| Machine II | 6 | 7 | 4 | 3 | 3 | 11 |

Find the sequence of the jobs that minimizes the total elapsed time to complete the jobs. Also find the idle time for Machine I and Machine II.`,
          topicIds: ['u3-sequencing'],
          answer: md`**Johnson's rule** (two machines, same order). Find the smallest time among all entries: if it is on machine I, put that job **first** (as early as possible); if on machine II, put it **last**. Remove it and repeat.

| Step | Smallest remaining time | Placed |
|---|---|---|
| 1 | J1 on M1 = 2 | **first** (position 1) |
| 2 | 3, J4 and J5 on M2 (tie) | **last**: J4 in position 6, J5 in position 5 (either order is valid) |
| 3 | 4, J2 and J6 on M1 (tie) | **early**: J2 in position 2, J6 in position 3 |
| 4 | J3 (smallest is 4 on M2) | position 4 |

Sequence: **J1 → J2 → J6 → J3 → J5 → J4**

**Time table** (hours)

| Job | M1 in | M1 out | M2 in | M2 out |
|---|---|---|---|---|
| J1 | 0 | 2 | 2 | 8 |
| J2 | 2 | 6 | 8 | 15 |
| J6 | 6 | 10 | 15 | 26 |
| J3 | 10 | 19 | 26 | 30 |
| J5 | 19 | 26 | 30 | 33 |
| J4 | 26 | 32 | 33 | 36 |

**Minimum total elapsed time = 36 h.**

**Idle time.** Machine I works from 0 to 32 h and is then free until 36: **idle = 36 − 32 = 4 h** (after finishing J4). Machine II cannot start until J1 leaves M1 at 2 h: **idle = 2 h**; it then runs continuously from 2 h to 36 h, because every job leaves M1 before M2 finishes the job ahead of it.

Check: M2 total work $=6+7+11+4+3+3 = 34$ h; elapsed $= 2 + 34 = 36$ h. ✓

*Ties.* J4 and J5 (3 h each on M2) and J2 and J6 (4 h each on M1) can be interchanged; the elapsed time is still 36 h.`,
          scheme: [
            { marks: 2, for: 'Johnson rule applied: choose smallest, left or right' },
            { marks: 2, for: 'Optimal sequence J1 J2 J6 J3 J5 J4' },
            { marks: 2, for: 'Time table of in/out times on both machines' },
            { marks: 1, for: 'Total elapsed time 36 h' },
            { marks: 1, for: 'Idle time M1 = 4 h, M2 = 2 h' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q6 */
    {
      number: 6,
      parts: [
        {
          id: 'o25-6a', label: 'i', marks: 2,
          prompt: md`Short note: Principles of Motion Economy.`,
          topicIds: ['u2-micromotion-economy'],
          answer: md`Gilbreth's **principles of motion economy** reduce fatigue and wasted motion and are grouped under three heads:

1. **Use of the human body**: both hands should begin and finish motions together and not be idle together; arms move in opposite, symmetrical directions; use the lowest classification of motion (fingers, then wrist, elbow, shoulder); use momentum; smooth curved motions beat straight lines with sharp changes; rhythm.
2. **Arrangement of the workplace**: a fixed place for every tool and material; tools, materials and controls close and in front; gravity feed bins and drop delivery; good lighting, and a chair of the right height.
3. **Design of tools and equipment**: use jigs and fixtures instead of the hand; combine two tools; pre-position tools; levers and foot pedals relieve the hands; handles shaped to fit.

Use: method study and job design, to cut Therblig content (e.g. search, select, hold).`,
          scheme: [
            { marks: 0.5, for: 'Purpose' },
            { marks: 1.5, for: 'Three groups with the main principles' },
          ],
        },
        {
          id: 'o25-6b', label: 'ii', marks: 2,
          prompt: md`Short note: Process Capability.`,
          topicIds: ['u4-process-capability'],
          answer: md`**Process capability** is the ability of a process to produce output **within the specification limits**; it compares the *natural variation* of the process ($6\sigma$) with the *tolerance* the customer allows.

$$C_p = \frac{USL-LSL}{6\sigma}$$

- $C_p>1.33$: capable; $1\le C_p\le1.33$: marginal; $C_p<1$: not capable.
- $C_p$ ignores centring; $C_{pk}=\min\left[\dfrac{USL-\mu}{3\sigma},\dfrac{\mu-LSL}{3\sigma}\right]$ includes the offset of the mean.

It is assessed only when the process is **in statistical control** (control charts first); $\sigma$ is estimated as $\bar R/d_2$. Used to decide whether a machine can hold a tolerance, and to choose between machines.`,
          scheme: [
            { marks: 1, for: 'Meaning: natural spread vs specification' },
            { marks: 1, for: 'Cp (and Cpk) with interpretation' },
          ],
        },
        {
          id: 'o25-6c', label: 'iii', marks: 2,
          prompt: md`Short note: Acceptance sampling.`,
          topicIds: ['u4-acceptance-sampling'],
          answer: md`**Acceptance sampling** is the inspection of a **random sample** from a lot to decide whether to **accept or reject the whole lot**, instead of 100% inspection.

A **single sampling plan** $(N, n, c)$: draw $n$ items from a lot of $N$; if defectives $\le c$ accept, else reject. Double and multiple plans use two or more samples.

- **OC (operating characteristic) curve**: probability of acceptance $P_a$ against the lot fraction defective; steeper means a better plan.
- **AQL** (acceptable quality level) and **producer's risk α** (good lot rejected); **LTPD** and **consumer's risk β** (bad lot accepted).

**Use**: when inspection is destructive, costly or the lot is large. **Limitation**: some risk of wrong decisions; no process improvement by itself.`,
          scheme: [
            { marks: 1, for: 'Definition and sampling plan (N, n, c)' },
            { marks: 1, for: 'OC curve, AQL, risks, uses' },
          ],
        },
        {
          id: 'o25-6d', label: 'iv', marks: 2,
          prompt: md`Short note: Reliability, availability and maintainability.`,
          topicIds: ['u5-reliability-basics', 'u5-maintainability-availability'],
          answer: md`**Reliability** is the probability that an item performs its function under stated conditions for a specified time, $R(t)=e^{-\lambda t}$, measured by MTBF $=1/\lambda$.

**Maintainability** is the probability that a failed item is restored within a given time, measured by MTTR.

**Availability** is the probability that the item is working when needed:
$$A=\frac{\text{MTBF}}{\text{MTBF}+\text{MTTR}}$$
It depends on both, so it rises with high reliability (large MTBF) and good maintainability (small MTTR).`,
          scheme: [
            { marks: 1, for: 'Reliability and maintainability defined' },
            { marks: 1, for: 'Availability formula and link to the other two' },
          ],
        },
        {
          id: 'o25-6e', label: 'v', marks: 2,
          prompt: md`Short note: Automated Storage-Automated Retrieval (AS-RS).`,
          topicIds: ['u6-equipment'],
          answer: md`An **Automated Storage and Retrieval System** is an integrated, **computer-controlled** system of racks, a **storage/retrieval (S/R) machine** and controls for fast, accurate **random storage and retrieval** of materials.

The S/R machine runs in narrow aisles between rack rows, serves slots on both sides and moves horizontally and vertically at the same time; input/output stations hand loads in and out.

**Advantages**: high space use (tall racks, narrow aisles), fast and accurate retrieval, low labour, real-time stock records, less damage. **Limitations**: high capital cost, rigid and complex, needs skilled maintenance. **Uses**: warehouses, distribution centres, work-in-process stores, automated factories.`,
          scheme: [
            { marks: 1, for: 'Definition: computer-controlled racks with S/R machine' },
            { marks: 1, for: 'Working, advantages, limitation' },
          ],
        },
      ],
    },
  ],
}
