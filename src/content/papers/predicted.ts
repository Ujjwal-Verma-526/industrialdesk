import type { Paper, PaperFormat } from '../types'
import { PREDICTED_C } from './predicted-c'
import { PREDICTED_D } from './predicted-d'

const md = String.raw

/**
 * Predicted papers. Both follow the Nov/Dec 2025 layout, the newest official one: six questions of 10 marks,
 * answer any FOUR; Q1 to Q5 split 3 + 3 + 4 (Q5 is 3 + 3 + 4 here too) and Q6 is five short notes of 2 marks.
 * Every part names the official question it shadows (`alignsWith`). All new numbers were solved in Python.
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

/* ====================================================================================== */
/* Predicted paper A: mirrors the 2025 paper, unit by unit                                  */
/* ====================================================================================== */
const PREDICTED_A: Paper = {
  id: 'predicted-a',
  kind: 'predicted',
  title: 'Predicted paper A (mirrors Nov/Dec 2025)',
  blurb:
    'Same shape as the 2025 paper, with new numbers: method and time study, attribute charts and process capability, reliability and maintenance, material handling, Johnson sequencing, and five short notes.',
  format: FORMAT_2025,
  questions: [
    {
      number: 1,
      parts: [
        {
          id: 'pa-1a', label: 'a', marks: 3, topicIds: ['u2-method-study'], alignsWith: 'Nov/Dec 2025 Q1(a) and Nov 2024 Q4(b): the work-study chapter is asked every year.',
          prompt: md`What are the objectives of method study? Name the steps of the method-study procedure.`,
          answer: md`**Objectives**: to find the **simplest, cheapest and least tiring way** of doing a job: eliminate unnecessary operations, motions, delays and handling; improve layout of the workplace, the process and the use of men, machines and materials; improve safety and working conditions; and set a basis for work measurement.

**Steps (SREDIM)**: **S**elect the job; **R**ecord the present method (charts and diagrams); **E**xamine it critically (what, why, where, when, who, how); **D**evelop the best method (eliminate, combine, rearrange, simplify); **I**nstall the new method; **M**aintain it.`,
          scheme: [{ marks: 1.5, for: 'Objectives' }, { marks: 1.5, for: 'Six steps of the procedure' }],
        },
        {
          id: 'pa-1b', label: 'b', marks: 3, topicIds: ['u2-time-study'], alignsWith: 'Nov/Dec 2025 Q1(b): components of standard time.',
          prompt: md`Explain the procedure of a stopwatch time study and the meaning of performance rating.`,
          answer: md`**Procedure**: select the job and the operator; break the job into **elements**; record the time of each element over several cycles with a stopwatch; find the **average observed time** for each element; apply the **performance rating**; add **allowances**; get the **standard time**.

**Performance rating** compares the worker's pace with a normal pace (100%). Normal time = observed time × rating/100. Standard time = normal time × (1 + allowance).`,
          scheme: [{ marks: 2, for: 'Steps of the procedure' }, { marks: 1, for: 'Rating, normal and standard time' }],
        },
        {
          id: 'pa-1c', label: 'c', marks: 4, topicIds: ['u2-time-study'], alignsWith: 'Nov 2024 Q4(c) and Nov/Dec 2025 Q1(c): the time-study numerical.',
          prompt: md`A time study of a job gave observed times (min) of 0.52, 0.50, 0.54, 0.51 and 0.53. The operator was rated at 110% and the allowances are 12% of the normal time. Find the standard time and the number of pieces in an 8-hour shift.`,
          answer: md`$\bar t = (0.52+0.50+0.54+0.51+0.53)/5 = 0.52$ min.

Normal time $=0.52\times1.10=0.572$ min.

Standard time $=0.572\times1.12=\mathbf{0.641}$ min.

Pieces in 8 h $=480/0.6406 = \mathbf{749}$ pieces.`,
          scheme: [{ marks: 1, for: 'Average 0.52 min' }, { marks: 1, for: 'Normal time 0.572 min' }, { marks: 1, for: 'Standard time 0.641 min' }, { marks: 1, for: 'About 749 pieces' }],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'pa-2a', label: 'a', marks: 3, topicIds: ['u4-attribute-charts'], alignsWith: 'Nov/Dec 2025 Q2(b): control charts for variables; the attribute twin is the natural next question.',
          prompt: md`What are control charts for attributes? Name the four attribute charts and say when each is used.`,
          answer: md`Attribute charts monitor quality that is **counted** (defective or not, number of defects), not measured.

| Chart | Plots | Use |
|---|---|---|
| **p chart** | fraction defective | sample size varies, defectives counted |
| **np chart** | number of defectives | constant sample size |
| **c chart** | number of defects per unit | constant area of opportunity (e.g. flaws per sheet) |
| **u chart** | defects per unit | varying size of unit |

Limits: $\bar p\pm3\sqrt{\bar p(1-\bar p)/n}$; $\bar c\pm3\sqrt{\bar c}$. Used when measuring is costly or the characteristic is pass/fail.`,
          scheme: [{ marks: 1, for: 'Meaning of attribute chart' }, { marks: 1.5, for: 'p, np, c, u with use' }, { marks: 0.5, for: 'Limit formulas' }],
        },
        {
          id: 'pa-2b', label: 'b', marks: 3, topicIds: ['u4-process-capability'], alignsWith: 'Nov/Dec 2025 Q6(ii): process capability.',
          prompt: md`Explain process capability and the indices $C_p$ and $C_{pk}$.`,
          answer: md`Process capability is the ability of a process to meet specifications: the natural spread $6\sigma$ against the tolerance $USL-LSL$.

$C_p=\dfrac{USL-LSL}{6\sigma}$ (ignores centring); $C_{pk}=\min\left[\dfrac{USL-\mu}{3\sigma},\dfrac{\mu-LSL}{3\sigma}\right]$ (includes the offset of the mean). $C_p\ge1.33$ capable; $1$ to $1.33$ marginal; $<1$ not capable. $C_{pk}=C_p$ only when the mean is at the centre. Valid only if the process is in statistical control.`,
          scheme: [{ marks: 1, for: 'Meaning' }, { marks: 1, for: 'Cp and Cpk formulas' }, { marks: 1, for: 'Interpretation and the control condition' }],
        },
        {
          id: 'pa-2c', label: 'c', marks: 4, topicIds: ['u4-process-capability'], alignsWith: 'Kumar Example 23.3 pattern (Cp, 0.788); a process-capability numerical is the likeliest new numerical.',
          prompt: md`A shaft has specification limits 9.70 mm to 10.30 mm. The process has mean 10.05 mm and standard deviation 0.08 mm. Find $C_p$ and $C_{pk}$ and comment.`,
          answer: md`$C_p=\dfrac{10.30-9.70}{6(0.08)}=\dfrac{0.60}{0.48}=\mathbf{1.25}$.

$\dfrac{USL-\mu}{3\sigma}=\dfrac{0.25}{0.24}=1.042$; $\dfrac{\mu-LSL}{3\sigma}=\dfrac{0.35}{0.24}=1.458$. $C_{pk}=\min=\mathbf{1.04}$.

**Comment**: the spread is narrow enough ($C_p=1.25$), but the mean is 0.05 mm above the centre (10.00), so $C_{pk}=1.04$ is much lower: the process is only just capable. Re-centre it at 10.00 and $C_{pk}$ becomes 1.25.`,
          scheme: [{ marks: 1, for: 'Cp = 1.25' }, { marks: 1.5, for: 'Both one-sided indices, Cpk = 1.04' }, { marks: 1.5, for: 'Comment on centring' }],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'pa-3a', label: 'a', marks: 3, topicIds: ['u5-reliability-basics'], alignsWith: 'Nov/Dec 2025 Q6(iv) and Q3: reliability is on the 2025 paper twice.',
          prompt: md`Explain the bath-tub curve. Which life phase has a constant failure rate and what model does it follow?`,
          answer: md`The bath-tub curve plots failure rate against time: **early (infant mortality)** failures, decreasing, from assembly and weak parts; **useful life (chance failures)**, **constant** rate; **wear-out**, increasing from ageing.

The useful-life phase has a constant failure rate $\lambda$ and follows the **exponential model**: $R(t)=e^{-\lambda t}$, MTBF $=1/\lambda$. Burn-in removes early failures; preventive replacement avoids wear-out.`,
          scheme: [{ marks: 1.5, for: 'Three phases with causes' }, { marks: 1.5, for: 'Constant-rate phase, exponential model, MTBF' }],
        },
        {
          id: 'pa-3b', label: 'b', marks: 3, topicIds: ['u5-maintenance-management'], alignsWith: 'Syllabus phrase "various types of maintenance planning" (never yet asked in 2024 or 2025).',
          prompt: md`Describe the types of maintenance: breakdown, preventive, predictive and total productive maintenance.`,
          answer: md`**Breakdown (corrective)**: repair after failure; for non-critical items where failure costs less than maintenance. **Preventive**: scheduled inspection, lubrication and replacement by time or usage; cuts failures, may replace good parts. **Predictive (condition-based)**: act when monitoring (vibration, temperature, oil analysis) predicts failure; uses parts to the end of life. **TPM**: everyone, including operators, maintains the equipment; goals are to maintain and improve equipment capacity, extend life and use support of all areas.`,
          scheme: [{ marks: 0.75, for: 'Breakdown' }, { marks: 0.75, for: 'Preventive' }, { marks: 0.75, for: 'Predictive' }, { marks: 0.75, for: 'TPM' }],
        },
        {
          id: 'pa-3c', label: 'c', marks: 4, topicIds: ['u5-system-reliability', 'u5-maintainability-availability'], alignsWith: 'Nov/Dec 2025 Q3(c) (MTBF, MTTR) plus Kumar Ch. 12 series-parallel problems.',
          prompt: md`A system has component A (R = 0.95) in series with a parallel pair B and C (R = 0.85 each) and component D (R = 0.90) in series. Find the system reliability. Separately, a machine has MTBF = 200 h and MTTR = 8 h: find its availability.`,
          answer: md`Parallel pair: $1-(1-0.85)^2=1-0.0225=0.9775$.

System: $R_s=0.95\times0.9775\times0.90=\mathbf{0.836}$.

Availability $A=\dfrac{200}{200+8}=\dfrac{200}{208}=\mathbf{0.962}=96.2\%$.`,
          scheme: [{ marks: 1, for: 'Parallel block 0.9775' }, { marks: 1, for: 'Series product 0.836' }, { marks: 2, for: 'Availability formula and 96.2%' }],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'pa-4a', label: 'a', marks: 3, topicIds: ['u6-principles-objectives'], alignsWith: 'Nov/Dec 2025 Q4(a): principles of material handling; objectives and functions are the paired question.',
          prompt: md`State the objectives and functions of material handling.`,
          answer: md`**Objectives**: increase space utilisation (racks); improve operating efficiency by reducing handling and raising load per move; ensure on-time delivery to work centres; reduce production cost.

**Functions**: plan layout to suit the equipment; minimise movement and transport time; optimise equipment speed; remove backtracking; prevent accidents; limit damage; minimise handling cost; train operators.`,
          scheme: [{ marks: 1.5, for: 'Four objectives' }, { marks: 1.5, for: 'Functions' }],
        },
        {
          id: 'pa-4b', label: 'b', marks: 3, topicIds: ['u6-equipment'], alignsWith: 'Syllabus phrase "selection and classification of material handling equipment".',
          prompt: md`List the factors that govern the selection of material handling equipment.`,
          answer: md`Material: size, shape, weight, volume, type. Plant: layout, building, floor, ceiling height, doors, corridors, single or multi-storey. Movement: method, direction, distance, frequency, flow volume. Process: machines and production methods. Economics: handling cost, equipment cost, life, automation level. Operation: safety, maintenance, ease of use. Rule of thumb: continuous fixed path → conveyor; intermittent flexible → truck; heavy lift → crane; driverless flexible → AGV.`,
          scheme: [{ marks: 2, for: 'Factors, grouped' }, { marks: 1, for: 'Link of flow pattern to equipment type' }],
        },
        {
          id: 'pa-4c', label: 'c', marks: 4, topicIds: ['u6-equipment'], alignsWith: 'Nov/Dec 2025 Q4(c): equipment used in manufacturing.',
          prompt: md`Compare conveyors, cranes and industrial trucks: where is each used and what are their limits?`,
          answer: md`| | **Conveyors** | **Cranes** | **Industrial trucks** |
|---|---|---|---|
| Flow | Continuous, fixed path | Intermittent, within a restricted area | Intermittent, any path |
| Flexibility | Least | More than conveyors | Most |
| Types | Belt, roller, chute, screw, bucket, pneumatic, trolley | Jib, bridge, gantry, stacker | Hand truck, pallet jack, walkie stacker, fork-lift, AGV |
| Use | Assembly lines, bulk transfer between floors | Heavy loads, 3-D handling, stores | Pallets, stacking, stores and shops |
| Limit | Fixed route, high capital | Limited reach | Needs aisles; slower for high volume |`,
          scheme: [{ marks: 1.5, for: 'Conveyors with types and use' }, { marks: 1.5, for: 'Cranes and trucks with types and use' }, { marks: 1, for: 'Flexibility and limits' }],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'pa-5a', label: 'a', marks: 2, topicIds: ['u3-routing-scheduling'], alignsWith: 'Nov/Dec 2025 Q5(a): loading and scheduling; routing and dispatching complete the set.',
          prompt: md`Differentiate routing from dispatching in production planning and control.`,
          answer: md`**Routing** fixes the **path and sequence of operations** (which machines, in what order) for each product, using process sheets: a planning step done before production. **Dispatching** is the **release of work** to the shop: issuing materials, tools, drawings and job orders at the scheduled time, and starting production: a control step. Routing decides *how*, dispatching decides *go now*.`,
          scheme: [{ marks: 1, for: 'Routing' }, { marks: 1, for: 'Dispatching' }],
        },
        {
          id: 'pa-5b', label: 'b', marks: 8, topicIds: ['u3-sequencing'], alignsWith: 'Nov/Dec 2025 Q5(b): Johnson two-machine sequencing, the largest numerical.',
          prompt: md`Five jobs A to E go first through machine I and then machine II. Times in hours:

| Job | A | B | C | D | E |
|---|---|---|---|---|---|
| Machine I | 3 | 12 | 5 | 2 | 9 |
| Machine II | 8 | 10 | 9 | 6 | 3 |

Find the sequence that minimises the total elapsed time, the elapsed time, and the idle time of each machine.`,
          answer: md`**Johnson's rule.** Smallest time: D on M1 (2) → **first**. Next 3: A on M1 → **second**; E on M2 (3) → **last**. Next 5: C on M1 → **third**. B is left: **fourth**.

Sequence: **D → A → C → B → E**.

| Job | M1 in–out | M2 in–out |
|---|---|---|
| D | 0–2 | 2–8 |
| A | 2–5 | 8–16 |
| C | 5–10 | 16–25 |
| B | 10–22 | 25–35 |
| E | 22–31 | 35–38 |

**Elapsed time = 38 h.** Idle M1 $=38-31=\mathbf{7}$ h. Idle M2 $=\mathbf{2}$ h (at the start). Check: M2 work $=6+8+9+10+3=36$; $2+36=38$ ✓.`,
          scheme: [{ marks: 2, for: 'Johnson rule applied' }, { marks: 2, for: 'Sequence D A C B E' }, { marks: 2, for: 'Time table' }, { marks: 1, for: 'Elapsed 38 h' }, { marks: 1, for: 'Idle 7 h and 2 h' }],
        },
      ],
    },
    {
      number: 6,
      parts: [
        {
          id: 'pa-6a', label: 'i', marks: 2, topicIds: ['u2-sampling-pmts'], alignsWith: 'Syllabus phrase "work sampling, PMTS"; the 2025 notes covered motion economy.',
          prompt: md`Short note: Work sampling.`,
          answer: md`Work sampling takes **random instantaneous observations** of a worker or machine and records the activity (working, idle); the **percentage of observations** estimates the share of time. $N=\dfrac{4p(1-p)}{e^2}$ observations for a 95% confidence level, with $p$ the proportion and $e$ the accuracy as a fraction. Used for ratio-delay studies, machine utilisation and allowances. Cheaper than a stopwatch study, with many subjects at once; needs random timing.`,
          scheme: [{ marks: 1, for: 'Method' }, { marks: 1, for: 'Formula and uses' }],
        },
        {
          id: 'pa-6b', label: 'ii', marks: 2, topicIds: ['u3-gantt'], alignsWith: 'Nov/Dec 2025 Q5(a): scheduling tools.',
          prompt: md`Short note: Gantt chart.`,
          answer: md`A Gantt chart is a **bar chart of time**: jobs or work centres on one axis and time on the other. A **load chart** shows which job occupies each work centre each day; a **scheduling (progress) chart** shows planned against actual progress with a **Now** line. Simple and visual; weak at showing dependencies between jobs (PERT/CPM does that).`,
          scheme: [{ marks: 1, for: 'Meaning and types' }, { marks: 1, for: 'Use and limitation' }],
        },
        {
          id: 'pa-6c', label: 'iii', marks: 2, topicIds: ['u5-maintenance-management'], alignsWith: 'Nov/Dec 2025 Q3 (5S, MTBF): the TPM link.',
          prompt: md`Short note: Total productive maintenance (TPM).`,
          answer: md`TPM makes **everyone, including operators**, responsible for equipment care: daily cleaning, lubrication and inspection by the operator, planned maintenance by the specialists. Goals: maintain and improve equipment capacity, extend its life, use support of all areas, take employee input and use small teams for continuous improvement. It rests on **5S** and aims at zero breakdowns, zero defects and zero accidents.`,
          scheme: [{ marks: 1, for: 'Meaning and operator role' }, { marks: 1, for: 'Goals and link to 5S' }],
        },
        {
          id: 'pa-6d', label: 'iv', marks: 2, topicIds: ['u4-acceptance-sampling'], alignsWith: 'Nov/Dec 2025 Q6(iii): acceptance sampling; OC curve and risks.',
          prompt: md`Short note: OC curve and the producer's and consumer's risks.`,
          answer: md`The **operating characteristic (OC) curve** plots the probability of accepting a lot, $P_a$, against the lot fraction defective. A steeper curve discriminates better; a larger sample or smaller acceptance number steepens it. The **producer's risk α** is the chance of rejecting a good lot (at AQL, usually 5%); the **consumer's risk β** is the chance of accepting a bad lot (at LQL/LTPD, usually 10%).`,
          scheme: [{ marks: 1, for: 'OC curve' }, { marks: 1, for: 'α, β, AQL, LQL' }],
        },
        {
          id: 'pa-6e', label: 'v', marks: 2, topicIds: ['u6-principles-objectives'], alignsWith: 'Nov/Dec 2025 Q4(a): the unit-load principle.',
          prompt: md`Short note: Unit load.`,
          answer: md`The **unit-load principle**: move materials in **lots** (on pallets, in containers, boxes, bags) instead of singly. **Advantages**: fewer trips, lower loading, labour and packing cost, less damage and pilferage, standard equipment. **Disadvantages**: time to form and break the load, cost of pallets and containers, empties to return.`,
          scheme: [{ marks: 1, for: 'Principle' }, { marks: 1, for: 'Advantages and disadvantages' }],
        },
      ],
    },
  ],
}

/* ====================================================================================== */
/* Predicted paper B: mirrors the 2024 paper's breadth, in the 2025 layout                  */
/* ====================================================================================== */
const PREDICTED_B: Paper = {
  id: 'predicted-b',
  kind: 'predicted',
  title: 'Predicted paper B (mirrors Nov 2024)',
  blurb:
    'The 2024 breadth in the 2025 layout: productivity, Taylor and Gilbreth with wage plans, location and layout, forecasting, inventory and EOQ, and short notes on life cycle, learning curve and lean. The 2024 paper asked these, so keep them in play even though some lie outside the six-unit syllabus.',
  format: FORMAT_2025,
  questions: [
    {
      number: 1,
      parts: [
        {
          id: 'pb-1a', label: 'a', marks: 3, topicIds: ['u1-poor-productivity'], alignsWith: 'Nov 2024 Q1(a) and (b): productivity measurement and improvement.',
          prompt: md`List the factors that affect productivity and the ways to improve it.`,
          answer: md`**Factors**: *internal*, such as labour skill and motivation, materials, machines and technology, methods and layout, management and organisation; *external*, such as government policy, infrastructure, market and economy.

**Improvement**: better methods (method study), work measurement and incentives, technology and automation, good layout and material handling, quality and maintenance, training, waste reduction (lean), and reengineering of the process as a last resort.`,
          scheme: [{ marks: 1.5, for: 'Factors' }, { marks: 1.5, for: 'Ways to improve' }],
        },
        {
          id: 'pb-1b', label: 'b', marks: 3, topicIds: ['u1-production-systems'], alignsWith: 'Syllabus unit 1: types of production systems.',
          prompt: md`Describe the four types of production system with an example of each.`,
          answer: md`| Type | Variety and volume | Example |
|---|---|---|
| **Job shop** | very high variety, one-off or very low volume, general-purpose machines | tool room, custom fabrication |
| **Batch** | medium variety and volume; lots made in turn | machine shop, pharmaceuticals |
| **Mass** | low variety, high volume, special-purpose machines, assembly line | cars, scooters |
| **Continuous** | one product, very high volume, process runs non-stop | refinery, cement, fertiliser |

Moving from job shop to continuous: variety falls, volume, equipment specialisation and capital cost rise, and unit cost falls.`,
          scheme: [{ marks: 2, for: 'Four types with features' }, { marks: 1, for: 'Examples and trend' }],
        },
        {
          id: 'pb-1c', label: 'c', marks: 4, topicIds: ['u1-productivity'], alignsWith: 'Nov 2024 Q1(c): partial, total factor and total productivity.',
          prompt: md`Output = Rs 5000, labour = Rs 800, materials = Rs 600, capital = Rs 1200, energy = Rs 200, other expenses = Rs 100. Find the partial, total factor and total productivity.`,
          answer: md`**Partial**: labour $5000/800=6.25$; material $8.33$; capital $4.17$; energy $25$; other $50$.

**Total factor productivity** (Kumar): net output $=5000-(600+200+100)=4100$; labour + capital $=2000$: TFP $=4100/2000=\mathbf{2.05}$.

**Total productivity**: total input $=800+600+1200+200+100=2900$: $5000/2900=\mathbf{1.72}$.`,
          scheme: [{ marks: 1, for: 'Partial productivities' }, { marks: 1.5, for: 'TFP 2.05 with definition' }, { marks: 1.5, for: 'Total productivity 1.72' }],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'pb-2a', label: 'a', marks: 3, topicIds: ['u2-taylor-gilbreth'], alignsWith: 'Nov 2024 Q4(a): Taylor and Gilbreth.',
          prompt: md`State Taylor's principles of scientific management and compare them with Gilbreth's contribution.`,
          answer: md`**Taylor**: replace rule of thumb with a science of each task (time study), scientific selection and training of workers, cooperation between management and workers, and division of work and responsibility; differential piece-rate and functional foremanship. He measured **time**.

**Gilbreth**: motion study, 17 therbligs, micromotion with film, cyclegraph, principles of motion economy, fatigue study and the human factor (origin of ergonomics). He sought the **one best way** of moving. Taylor fixed *how long*; Gilbreth fixed *how to move*.`,
          scheme: [{ marks: 1.5, for: 'Taylor' }, { marks: 1, for: 'Gilbreth' }, { marks: 0.5, for: 'Comparison' }],
        },
        {
          id: 'pb-2b', label: 'b', marks: 3, topicIds: ['u2-micromotion-economy'], alignsWith: 'Nov 2024 Q7(f) and Nov/Dec 2025 Q6(i): therbligs and motion economy.',
          prompt: md`What are therbligs? State any four principles of motion economy.`,
          answer: md`**Therbligs** are the 17 basic elements of motion (Gilbreth spelled backwards): search, select, grasp, transport empty, transport loaded, hold, release load, position, pre-position, inspect, assemble, disassemble, use, plan, rest, avoidable delay and unavoidable delay. Effective ones (reach, grasp, move, use, assemble) add value; ineffective ones (search, select, hold, plan, delays) should be removed.

**Four principles**: both hands begin and finish together and are not idle together; arms move in opposite, symmetrical directions; use the lowest class of motion (fingers before shoulder); a fixed place for every tool and material, close to the point of use.`,
          scheme: [{ marks: 1.5, for: 'Therbligs with examples and effective/ineffective' }, { marks: 1.5, for: 'Four principles' }],
        },
        {
          id: 'pb-2c', label: 'c', marks: 4, topicIds: ['u2-job-wages'], alignsWith: 'Kumar Ch. 11 wage-plan examples (Halsey 27.5, Rowan 29.17): wage numericals are likely.',
          prompt: md`A job has a standard time of 40 h. A worker takes 32 h at Rs 50 per hour. Find the earnings under the Halsey plan (50% sharing) and the Rowan plan.`,
          answer: md`Time saved $=40-32=8$ h; base wage $=32\times50=$ Rs 1600.

**Halsey (50%)**: bonus $=0.5\times8\times50=200$; earnings $=1600+200=\mathbf{Rs\ 1800}$.

**Rowan**: bonus $=\dfrac{\text{time saved}}{\text{standard time}}\times\text{time taken}\times\text{rate}=\dfrac{8}{40}\times32\times50=320$; earnings $=1600+320=\mathbf{Rs\ 1920}$.

Rowan pays more here because the saving is a large fraction (20%) of the standard time.`,
          scheme: [{ marks: 1, for: 'Time saved and base wage' }, { marks: 1.5, for: 'Halsey Rs 1800' }, { marks: 1.5, for: 'Rowan Rs 1920' }],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'pb-3a', label: 'a', marks: 3, topicIds: ['u7-layouts'], alignsWith: 'Nov 2024 Q3(b): compare layouts.',
          prompt: md`Differentiate between product layout and process layout.`,
          answer: md`| | Product layout | Process layout |
|---|---|---|
| Arrangement | by sequence of operations | by function |
| Production | mass and continuous | job shop and batch |
| Product | standard, made to stock | general, made to order |
| Demand | stable, high | variable |
| Machines | special purpose | general purpose |
| Labour | semi-skilled | highly skilled |
| Flow | fixed path | variable path |
| Handling and WIP | low | high |
| Flexibility | low | high |`,
          scheme: [{ marks: 2, for: 'Six differences' }, { marks: 1, for: 'Where each is used' }],
        },
        {
          id: 'pb-3b', label: 'b', marks: 3, topicIds: ['u7-facility-location'], alignsWith: 'Nov 2024 Q3(a).',
          prompt: md`Explain the factors that influence the location of a manufacturing plant.`,
          answer: md`Proximity to market (delivery cost and time); availability of raw material; availability and cost of labour; infrastructure (road, rail, port, power, telecom); supplier base and supply-chain integration; taxes, incentives and free trade zones; land cost, climate, environmental rules; room for expansion. Choose by factor rating, centroid method or break-even analysis.`,
          scheme: [{ marks: 2, for: 'Factors with reasons' }, { marks: 1, for: 'Methods of choice' }],
        },
        {
          id: 'pb-3c', label: 'c', marks: 4, topicIds: ['u7-facility-location'], alignsWith: 'Nov 2024 Q3(c): the centroid numerical.',
          prompt: md`Clients A (1, 2), B (4, 6), C (7, 3), D (3, 8) have demands 40, 60, 20 and 30 units. Locate the facility by the centroid method.`,
          answer: md`$\sum V=150$.

$X^*=\dfrac{40(1)+60(4)+20(7)+30(3)}{150}=\dfrac{40+240+140+90}{150}=\dfrac{510}{150}=\mathbf{3.4}$

$Y^*=\dfrac{40(2)+60(6)+20(3)+30(8)}{150}=\dfrac{80+360+60+240}{150}=\dfrac{740}{150}=\mathbf{4.93}$

Location $\approx(3.4,\ 4.93)$.`,
          scheme: [{ marks: 1, for: 'Formulas and total demand' }, { marks: 1.5, for: 'X* = 3.4' }, { marks: 1.5, for: 'Y* = 4.93' }],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'pb-4a', label: 'a', marks: 3, topicIds: ['u7-forecasting'], alignsWith: 'Nov 2024 Q5(a).',
          prompt: md`Explain the Delphi method and the moving average method of forecasting.`,
          answer: md`**Delphi** (qualitative): a panel of 5 to 20 experts gives forecasts independently and anonymously in questionnaire rounds; a facilitator summarises and feeds the results back after each round until the forecasts converge. It avoids group-think and dominance. Used when there is no data.

**Moving average** (quantitative): $F_{t+1}=\dfrac1n(D_t+D_{t-1}+\dots+D_{t-n+1})$, the average of the last $n$ actuals. It smooths noise but lags a trend.`,
          scheme: [{ marks: 1.5, for: 'Delphi' }, { marks: 1.5, for: 'Moving average' }],
        },
        {
          id: 'pb-4b', label: 'b', marks: 3, topicIds: ['u7-forecasting'], alignsWith: 'Nov 2024 Q5(b) and Q7(b).',
          prompt: md`Describe exponential smoothing. How does the value of the smoothing constant affect the forecast?`,
          answer: md`$F_{t+1}=F_t+\alpha(D_t-F_t)=\alpha D_t+(1-\alpha)F_t$, $0<\alpha<1$: each forecast corrects the last by a share of its error; the weights on older data fall geometrically.

A **large $\alpha$** (0.7 to 0.9) follows recent demand quickly (responsive, but noisy). A **small $\alpha$** (0.1 to 0.3) smooths heavily (stable, but slow to react). It cannot follow a strong trend without adjustment.`,
          scheme: [{ marks: 1.5, for: 'Formula and meaning' }, { marks: 1.5, for: 'Effect of α' }],
        },
        {
          id: 'pb-4c', label: 'c', marks: 4, topicIds: ['u7-forecasting'], alignsWith: 'Nov 2024 Q5(c): forecast and MAE.',
          prompt: md`Demand in periods 1 to 4 was 100, 110, 105 and 120. Using exponential smoothing with $\alpha=0.3$ and $F_1=100$, find $F_2$ to $F_5$ and the mean absolute deviation for periods 2 to 4.`,
          answer: md`$F_2=100+0.3(100-100)=100$
$F_3=100+0.3(110-100)=103$
$F_4=103+0.3(105-103)=103.6$
$F_5=103.6+0.3(120-103.6)=\mathbf{108.52}$

Errors: period 2: $|110-100|=10$; period 3: $|105-103|=2$; period 4: $|120-103.6|=16.4$.
$\text{MAD}=\dfrac{10+2+16.4}{3}=\mathbf{9.47}$.`,
          scheme: [{ marks: 2, for: 'Forecasts F2 to F5' }, { marks: 1, for: 'Absolute errors' }, { marks: 1, for: 'MAD 9.47' }],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'pb-5a', label: 'a', marks: 3, topicIds: ['u7-inventory'], alignsWith: 'Nov 2024 Q7(e): ABC analysis.',
          prompt: md`Explain ABC analysis and how each class is controlled.`,
          answer: md`Classify items by annual consumption value (usage × unit cost). **A**: about 10–20% of items, 70–80% of value: tight control, accurate records, frequent review, small safety stock. **B**: about 30% of items, 15–20% of value: moderate control. **C**: 50–60% of items, 5–10% of value: loose control, bulk ordering, large safety stock. Steps: compute value, rank, cumulative percentages, cut into classes.`,
          scheme: [{ marks: 1, for: 'Basis' }, { marks: 1.5, for: 'Three classes with percentages' }, { marks: 0.5, for: 'Steps' }],
        },
        {
          id: 'pb-5b', label: 'b', marks: 3, topicIds: ['u7-inventory'], alignsWith: 'Kumar review question: derive the EOQ expression.',
          prompt: md`Derive the expression for economic order quantity (instantaneous supply, no shortages, no discount).`,
          answer: md`Annual demand $D$, order quantity $Q$, ordering cost $S$ per order, holding cost $H$ per unit per year. Number of orders $D/Q$; average stock $Q/2$.
$$TC=\frac{D}{Q}S+\frac{Q}{2}H$$
Minimise: $\dfrac{dTC}{dQ}=-\dfrac{DS}{Q^2}+\dfrac H2=0\Rightarrow Q^*=\sqrt{\dfrac{2DS}{H}}$. The second derivative $2DS/Q^3>0$, so this is a minimum. At $Q^*$, ordering cost $=$ holding cost, and $TC_{min}=\sqrt{2DSH}$.`,
          scheme: [{ marks: 1, for: 'Cost model' }, { marks: 1, for: 'Differentiation' }, { marks: 1, for: 'EOQ, minimum, equality of the two costs' }],
        },
        {
          id: 'pb-5c', label: 'c', marks: 4, topicIds: ['u7-inventory'], alignsWith: 'Nov 2024 Q6(c): EOQ numerical.',
          prompt: md`Annual demand 2400 units, ordering cost Rs 100 per order, holding cost Rs 12 per unit per year. The lead time is 10 days and the plant works 300 days a year. Find the EOQ, the number of orders, the total annual cost and the reorder point.`,
          answer: md`$Q^*=\sqrt{\dfrac{2(2400)(100)}{12}}=\sqrt{40000}=\mathbf{200}$ units.

$N=2400/200=\mathbf{12}$ orders a year (every 25 working days).

$TC=\sqrt{2(2400)(100)(12)}=\mathbf{Rs\ 2400}$ (ordering $12\times100=1200$ + holding $100\times12=1200$).

Daily demand $=2400/300=8$; reorder point $=8\times10=\mathbf{80}$ units.`,
          scheme: [{ marks: 1, for: 'EOQ 200' }, { marks: 0.5, for: '12 orders' }, { marks: 1.5, for: 'Cost Rs 2400' }, { marks: 1, for: 'Reorder point 80' }],
        },
      ],
    },
    {
      number: 6,
      parts: [
        {
          id: 'pb-6a', label: 'i', marks: 2, topicIds: ['u7-product-design-plc'], alignsWith: 'Nov 2024 Q2(b).',
          prompt: md`Short note: Product life cycle.`,
          answer: md`The S-shaped sales history of a product: **introduction** (low sales, losses, build awareness), **growth** (rapid sales, add features, widen distribution), **maturity** (sales peak, defend share, cut cost), **decline** (sales fall, harvest or withdraw). Strategy in marketing, pricing and production changes in each phase.`,
          scheme: [{ marks: 1, for: 'Four phases' }, { marks: 1, for: 'Strategies' }],
        },
        {
          id: 'pb-6b', label: 'ii', marks: 2, topicIds: ['u7-learning-curve'], alignsWith: 'Nov 2024 Q2(c): learning curve.',
          prompt: md`Short note: Learning curve (80% curve, with the time of the 4th unit if the first takes 20 h).`,
          answer: md`Unit time falls by a constant percentage each time cumulative output doubles; $T_n=T_1n^b$, $b=\ln(\text{rate})/\ln2$. For an 80% curve with $T_1=20$ h: $T_2=16$, $T_4=\mathbf{12.8}$ h. Used to estimate labour hours for repeat orders and to quote prices.`,
          scheme: [{ marks: 1, for: 'Meaning and formula' }, { marks: 1, for: 'T4 = 12.8 h and use' }],
        },
        {
          id: 'pb-6c', label: 'iii', marks: 2, topicIds: ['u7-lean'], alignsWith: 'Nov 2024 Q1(b): lean manufacturing.',
          prompt: md`Short note: Seven wastes of lean manufacturing.`,
          answer: md`Lean (Toyota Production System) removes non-value-adding waste: **defects, overproduction, transportation, waiting, inventory, motion and over-processing**. Tools: JIT and kanban, 5S, kaizen, TPM, cellular layout, SMED, poka-yoke. The result is higher productivity with less stock and lead time.`,
          scheme: [{ marks: 1, for: 'Seven wastes' }, { marks: 1, for: 'Tools and effect' }],
        },
        {
          id: 'pb-6d', label: 'iv', marks: 2, topicIds: ['u2-method-study'], alignsWith: 'Nov 2024 Q7(a): flow charts.',
          prompt: md`Short note: Operation process chart and flow process chart.`,
          answer: md`The **operation process chart** shows only operations and inspections in sequence, with the materials entering, for an overall view. The **flow process chart** shows all five events (operation, inspection, transport, delay, storage) with distance and time, for a man, material or equipment. Both are method-study records that expose unnecessary moves and delays.`,
          scheme: [{ marks: 1, for: 'Operation process chart' }, { marks: 1, for: 'Flow process chart and use' }],
        },
        {
          id: 'pb-6e', label: 'v', marks: 2, topicIds: ['u4-quality-costs'], alignsWith: 'Syllabus unit 4: quality costs (not asked in 2024 or 2025).',
          prompt: md`Short note: Cost of quality.`,
          answer: md`Costs of quality are **prevention** (planning, training, design), **appraisal** (inspection, testing) and **failure** (internal: scrap and rework; external: returns, warranty, lost goodwill). As conformance improves, failure cost falls while appraisal and prevention cost rise; **total cost is least at an optimum**. Spending on prevention is cheapest per defect avoided.`,
          scheme: [{ marks: 1, for: 'Three categories' }, { marks: 1, for: 'Trade-off and optimum' }],
        },
      ],
    },
  ],
}

export const PREDICTED_PAPERS: Paper[] = [PREDICTED_A, PREDICTED_B, PREDICTED_C, PREDICTED_D]
