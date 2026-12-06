import type { Paper, PaperFormat } from '../types'

const md = String.raw

/**
 * Predicted paper C. Nov/Dec 2025 layout (six questions of 10 marks, answer any FOUR; Q1 to Q4 split 3 + 3 + 4,
 * Q5 is 2 + 8, Q6 is five short notes of 2 marks). Syllabus units 1 to 6 only: nothing from the off-syllabus unit 7.
 * It deliberately covers topics that predicted papers A and B leave out (job evaluation, ergonomics, wage plans,
 * quality concept and the seven tools, p chart, reliability models, series/parallel, conveyors, route sheet).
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

export const PREDICTED_C: Paper = {
  id: 'predicted-c',
  kind: 'predicted',
  title: 'Predicted paper C (2025 style, units 1 to 6 only)',
  blurb:
    'Same shape as the 2025 paper, nothing from unit 7: job evaluation, ergonomics and wage plans, quality concept and the p chart, reliability models and system reliability, conveyors, a six-job Johnson problem, and five short notes.',
  format: FORMAT_2025,
  questions: [
    {
      number: 1,
      parts: [
        {
          id: 'pc-1a', label: 'a', marks: 3, topicIds: ['u2-job-wages'], alignsWith: 'Nov/Dec 2025 Q1(a): job analysis is asked; job evaluation and merit rating are its neighbours in the same section.',
          prompt: md`Differentiate between job evaluation and merit rating.`,
          answer: md`| | Job evaluation | Merit rating |
|---|---|---|
| Rates | the **job** | the **employee** |
| Aim | relative worth of a job, to fix wage differentials | relative performance of a worker on the job |
| Factors | difficulty, complexity, responsibility, education and training, working conditions | attendance, co-operation, dependability, initiative, judgement, leadership, versatility |
| Used for | basic wage of the job | increments, promotion, transfer, bonus, self-development |

Job evaluation is done once for the job (and revised when the job changes); merit rating is repeated periodically for each person.`,
          scheme: [{ marks: 1, for: 'Job evaluation defined' }, { marks: 1, for: 'Merit rating defined' }, { marks: 1, for: 'Factors and uses compared' }],
        },
        {
          id: 'pc-1b', label: 'b', marks: 3, topicIds: ['u2-ergonomics'], alignsWith: 'Syllabus word "ergonomics", never yet asked in 2024 or 2025.',
          prompt: md`What is ergonomics? State its areas of application.`,
          answer: md`**Ergonomics** is the scientific study of the relationship between man and his work environment (Murrell, 1971): applying knowledge of human abilities and limitations to the design of jobs, tools, machines and workplaces, so that the worker is comfortable and safe and productivity rises. It is interdisciplinary (anatomy, physiology, psychology, engineering design).

**Areas of application**: design of machines, equipment and plants; furniture, seats and offices; working conditions and environment (light, noise, temperature); measuring workload and human capacity; anthropometric data; selection and training; the psychological environment.`,
          scheme: [{ marks: 1.5, for: 'Definition and interdisciplinary nature' }, { marks: 1.5, for: 'Areas of application' }],
        },
        {
          id: 'pc-1c', label: 'c', marks: 4, topicIds: ['u2-job-wages'], alignsWith: 'Kumar Ch. 11 Halsey and Rowan examples; the 2025 Q1(c) is a work-study numerical, a wage numerical is the sister question.',
          prompt: md`A job has a standard time of 8 hours. A worker completes it in 6 hours. The hourly rate is ₹60. Find the earnings under (i) Halsey 50-50 plan and (ii) Rowan plan.`,
          answer: md`Time saved $=8-6=2$ h. Time wage $=60\times6=₹360$.

**(i) Halsey 50-50**: bonus $=\tfrac12(2)(60)=₹60$, so earnings $=360+60=\mathbf{₹420}$.

**(ii) Rowan**: bonus $=\dfrac{T_s-T_a}{T_s}\times R\,T_a=\dfrac{2}{8}\times360=₹90$, so earnings $=360+90=\mathbf{₹450}$.

Rowan pays more here because 25% of the time was saved; when more than half the time is saved, Halsey pays more.`,
          scheme: [{ marks: 1, for: 'Time wage ₹360' }, { marks: 1.5, for: 'Halsey ₹420' }, { marks: 1.5, for: 'Rowan ₹450' }],
        },
      ],
    },
    {
      number: 2,
      parts: [
        {
          id: 'pc-2a', label: 'a', marks: 3, topicIds: ['u4-quality-concept'], alignsWith: 'Syllabus phrase "Quality concept"; the 2025 paper asked only the chart and sampling parts of unit 4.',
          prompt: md`Define quality. Distinguish quality of design from quality of conformance and list the dimensions of quality for goods.`,
          answer: md`Quality is **fitness for use** (user view) or **conformance to requirements** (manufacturer view).

**Quality of design**: how suitable and tight the specification is for the intended use. **Quality of conformance**: how well the manufactured product matches that specification.

**Dimensions (goods)**: performance, features, reliability, conformance, durability, serviceability, aesthetics, perceived quality.`,
          scheme: [{ marks: 1, for: 'Definition' }, { marks: 1, for: 'Design vs conformance' }, { marks: 1, for: 'Dimensions' }],
        },
        {
          id: 'pc-2b', label: 'b', marks: 3, topicIds: ['u4-quality-concept'], alignsWith: 'Same section: the seven basic quality tools.',
          prompt: md`Name the seven basic tools of quality and state the use of each.`,
          answer: md`| Tool | Use |
|---|---|
| **Histogram** | shows the distribution (shape) of measured values |
| **Pareto diagram** | ranks causes; the vital few (80:20) |
| **Check sheet** | simple form to tally data |
| **Flowchart** | shows process steps; finds blockages |
| **Scatter diagram** | relationship between two variables |
| **Cause-and-effect (fishbone)** | causes of a problem under man, machine, material, method, environment |
| **Control chart** | separates chance from assignable variation |`,
          scheme: [{ marks: 1.5, for: 'Seven tools named' }, { marks: 1.5, for: 'Use of each' }],
        },
        {
          id: 'pc-2c', label: 'c', marks: 4, topicIds: ['u4-attribute-charts'], alignsWith: 'Nov/Dec 2025 Q2(c): a chart with ten samples and a comment on control; here the attribute (p) chart.',
          prompt: md`Ten samples of 100 items each were inspected. The numbers of defectives were 6, 9, 7, 8, 5, 10, 8, 17, 6 and 4. Draw the control limits of the p chart and comment on the state of control.`,
          answer: md`Total defectives $=80$ in 1000 items, so $\bar p=80/1000=0.08$.

$3\sigma_p=3\sqrt{\dfrac{0.08(0.92)}{100}}=3(0.02713)=0.0814$.

$UCL=0.08+0.0814=\mathbf{0.161}$; $LCL=0.08-0.0814=-0.001\Rightarrow\mathbf{0}$.

Sample fractions are 0.06, 0.09, 0.07, 0.08, 0.05, 0.10, 0.08, **0.17**, 0.06, 0.04. Sample 8 (0.17) lies **above the UCL**, so the process is **not in control**. Look for an assignable cause in sample 8, remove that point and recompute the limits; the other nine points lie inside the limits.`,
          scheme: [{ marks: 1, for: 'p-bar = 0.08' }, { marks: 1.5, for: 'UCL 0.161 and LCL 0' }, { marks: 1.5, for: 'Sample 8 out of control, comment' }],
        },
      ],
    },
    {
      number: 3,
      parts: [
        {
          id: 'pc-3a', label: 'a', marks: 3, topicIds: ['u5-models'], alignsWith: 'Nov/Dec 2025 Q6(iv) and Q3: reliability on the paper twice; the failure models are the unasked part.',
          prompt: md`Explain the Weibull model of failure. What does the shape parameter β tell about the failure rate?`,
          answer: md`Reliability: $R(t)=\exp\!\left[-(t/\eta)^{\beta}\right]$, where $\eta$ is the **characteristic life** (the time by which 63.2% have failed) and $\beta$ the **shape** parameter.

- $\beta<1$: failure rate **decreasing** (early failures).
- $\beta=1$: **constant** rate, the exponential model (chance failures).
- $\beta>1$: **increasing** rate (wear-out).

So one distribution can describe all three phases of the bath-tub curve, which is why it is used for mechanical parts.`,
          scheme: [{ marks: 1, for: 'R(t) with η and β' }, { marks: 2, for: 'Meaning of β < 1, = 1, > 1' }],
        },
        {
          id: 'pc-3b', label: 'b', marks: 3, topicIds: ['u5-system-reliability'], alignsWith: 'Kumar Ch. 12: series and parallel systems; the 2025 paper had no system-reliability part.',
          prompt: md`Compare series and parallel systems. Why does redundancy increase reliability?`,
          answer: md`**Series**: the system works only if **all** components work, $R_s=R_1R_2\cdots R_n$. It is always **less** than the weakest component.

**Parallel**: the system works if **at least one** component works, $R_p=1-(1-R_1)(1-R_2)\cdots(1-R_n)$. It is always **more** than the best component.

**Redundancy** puts extra components in parallel, so the system fails only when every path fails: two units of $R=0.9$ give $1-0.1^2=0.99$. The price is cost, weight and space.`,
          scheme: [{ marks: 1, for: 'Series formula and meaning' }, { marks: 1, for: 'Parallel formula and meaning' }, { marks: 1, for: 'Redundancy with an example' }],
        },
        {
          id: 'pc-3c', label: 'c', marks: 4, topicIds: ['u5-models', 'u5-system-reliability'], alignsWith: 'Kumar Ch. 12 exponential-model numericals (R(t), MTBF); 2025 Q3(c) is also an MTBF numerical.',
          prompt: md`A component has a constant failure rate of 0.002 per hour. Find (i) its MTBF, (ii) its reliability for 100 hours, (iii) the time for which its reliability is 0.9, and (iv) the reliability for 100 hours of two such components in parallel.`,
          answer: md`(i) $MTBF=1/\lambda=1/0.002=\mathbf{500}$ h.

(ii) $R(100)=e^{-0.002\times100}=e^{-0.2}=\mathbf{0.819}$.

(iii) $e^{-0.002t}=0.9\Rightarrow t=-\ln0.9/0.002=0.10536/0.002=\mathbf{52.7}$ h.

(iv) $R_p=1-(1-0.8187)^2=1-0.0329=\mathbf{0.967}$.`,
          scheme: [{ marks: 1, for: 'MTBF 500 h' }, { marks: 1, for: 'R(100) = 0.819' }, { marks: 1, for: 't = 52.7 h' }, { marks: 1, for: 'Parallel 0.967' }],
        },
      ],
    },
    {
      number: 4,
      parts: [
        {
          id: 'pc-4a', label: 'a', marks: 3, topicIds: ['u6-equipment'], alignsWith: 'Syllabus phrase "classification of material handling equipment"; the 2025 Q4(c) named four equipment types.',
          prompt: md`Classify material handling equipment into its five classes, with an example of each.`,
          answer: md`1. **Transport equipment**: conveyors, cranes, industrial trucks, AGV.
2. **Positioning equipment**: lift/tilt tables, rotary index tables, parts feeders, manipulators, industrial robots.
3. **Unit-load formation equipment**: pallets, boxes, bags, containers, skids.
4. **Storage equipment**: racks, shelves, bins, AS/RS.
5. **Identification and control equipment**: bar codes, RFID tags, machine vision.`,
          scheme: [{ marks: 1.5, for: 'Five classes' }, { marks: 1.5, for: 'Examples' }],
        },
        {
          id: 'pc-4b', label: 'b', marks: 3, topicIds: ['u6-equipment'], alignsWith: 'Syllabus phrase "selection of material handling equipment", never asked.',
          prompt: md`List the factors that govern the selection of material handling equipment.`,
          answer: md`- **Material**: size, weight, shape, fragility, hazard (liquid, bulk or unit load).
- **Flow**: volume, rate and whether the flow is continuous (conveyor) or intermittent (truck, crane).
- **Move**: distance, path (fixed or variable), direction (horizontal, vertical).
- **Plant**: layout, floor strength, headroom, aisle width, building.
- **Cost**: capital and running cost against the saving; payback.
- **Flexibility** for changes of product or layout; compatibility with existing equipment.
- **Safety**, maintenance and operator skill.`,
          scheme: [{ marks: 3, for: 'About six factors, 0.5 each' }],
        },
        {
          id: 'pc-4c', label: 'c', marks: 4, topicIds: ['u6-equipment'], alignsWith: 'Nov/Dec 2025 Q4(c): "any four" equipment types; conveyors are the most-drawn equipment in Kumar.',
          prompt: md`Describe any four types of conveyors and their uses.`,
          answer: md`Conveyors give a **continuous flow on a fixed path** for high volumes.

- **Roller (wheel) conveyor**: rolls or wheels, gravity or powered; rigid light to medium loads (cartons, pallets).
- **Belt conveyor**: endless belt over pulleys; light to medium loads between operations, level or inclined; good control of orientation.
- **Bucket conveyor**: buckets on a chain or belt; **bulk** material (grain, sand) up vertical or inclined paths.
- **Screw conveyor**: rotating helix in a trough; loose material in processing industries.
- **Overhead (trolley)**: trolleys on a chain in a closed loop; assembly, painting, packaging.`,
          scheme: [{ marks: 1, for: 'First conveyor, with use' }, { marks: 1, for: 'Second conveyor, with use' }, { marks: 1, for: 'Third conveyor, with use' }, { marks: 1, for: 'Fourth conveyor, with use' }],
        },
      ],
    },
    {
      number: 5,
      parts: [
        {
          id: 'pc-5a', label: 'a', marks: 2, topicIds: ['u3-routing-scheduling'], alignsWith: 'Nov/Dec 2025 Q5(a): loading and scheduling; routing and its route sheet are the same section.',
          prompt: md`What is a route sheet? What information does it carry?`,
          answer: md`A **route sheet** is the document that gives the information and instructions for converting raw material into the finished product: the **path and sequence of operations** for a job.

It carries: operations and their sequence; machines or equipment; set-up and operation times; tools, jigs and fixtures; drawings; raw-material and design specifications.`,
          scheme: [{ marks: 1, for: 'Definition' }, { marks: 1, for: 'Contents' }],
        },
        {
          id: 'pc-5b', label: 'b', marks: 8, topicIds: ['u3-sequencing'], alignsWith: 'Nov/Dec 2025 Q5(b): Johnson two-machine sequencing, the largest numerical (six jobs there too).',
          prompt: md`Six jobs go first over machine I and then over machine II. Times in hours:

| Job | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Machine I | 6 | 2 | 9 | 4 | 7 | 10 |
| Machine II | 8 | 5 | 3 | 11 | 1 | 7 |

Find the sequence that minimises the total elapsed time, the elapsed time, and the idle time of each machine.`,
          answer: md`**Johnson's rule.** Smallest time 1: job 5 on M2 → **last**. Next 2: job 2 on M1 → **first**. Next 3: job 3 on M2 → **fifth** (just before 5). Next 4: job 4 on M1 → **second**. Of jobs 1 and 6 the smallest is 6 (job 1 on M1) → **third**; job 6 is **fourth**.

Sequence: **2 → 4 → 1 → 6 → 3 → 5**.

| Job | M1 in–out | M2 in–out |
|---|---|---|
| 2 | 0–2 | 2–7 |
| 4 | 2–6 | 7–18 |
| 1 | 6–12 | 18–26 |
| 6 | 12–22 | 26–33 |
| 3 | 22–31 | 33–36 |
| 5 | 31–38 | 38–39 |

**Elapsed time = 39 h.** Idle M1 $=39-38=\mathbf{1}$ h. Idle M2 $=\mathbf{4}$ h (2 h at the start, 2 h between jobs 3 and 5). Check: M2 work $=5+11+8+7+3+1=35$, and $35+4=39$ ✓.`,
          scheme: [{ marks: 2, for: 'Johnson rule applied' }, { marks: 2, for: 'Sequence 2 4 1 6 3 5' }, { marks: 2, for: 'Time table' }, { marks: 1, for: 'Elapsed 39 h' }, { marks: 1, for: 'Idle 1 h and 4 h' }],
        },
      ],
    },
    {
      number: 6,
      parts: [
        {
          id: 'pc-6a', label: 'i', marks: 2, topicIds: ['u2-bpr'], alignsWith: 'Syllabus phrase "business process reengineering", not yet asked.',
          prompt: md`Short note: Business process reengineering (BPR).`,
          answer: md`BPR is the **fundamental rethinking and radical redesign of business processes** to get **dramatic improvements** in cost, quality, service and speed. It starts from a clean sheet ("don't automate, obliterate"), unlike kaizen, which makes small steady changes. Steps: choose the process, understand it, redesign it radically, implement with change management, monitor. Risks: resistance, job losses; it is linked to ERP implementation.`,
          scheme: [{ marks: 1, for: 'Definition' }, { marks: 1, for: 'BPR vs kaizen, steps' }],
        },
        {
          id: 'pc-6b', label: 'ii', marks: 2, topicIds: ['u4-quality-costs'], alignsWith: 'Syllabus phrase "quality concept and costs", not asked in 2024 or 2025.',
          prompt: md`Short note: Costs of quality.`,
          answer: md`Four categories: **prevention** (planning, training), **appraisal** (inspection, testing), **internal failure** (scrap, rework before shipment) and **external failure** (returns, warranty, lost goodwill). As conformance rises, prevention and appraisal costs rise and failure costs fall, so the **total cost has a minimum**: the optimum quality level. External failure costs most.`,
          scheme: [{ marks: 1, for: 'Four categories' }, { marks: 1, for: 'Trade-off and optimum' }],
        },
        {
          id: 'pc-6c', label: 'iii', marks: 2, topicIds: ['u3-production-types'], alignsWith: 'Syllabus unit 3 opening topic: types of production, not asked in 2024 or 2025.',
          prompt: md`Short note: Types of production systems (job, batch and mass production).`,
          answer: md`**Job production**: one or a few items to order; general-purpose machines, skilled labour, high cost per unit, very flexible. **Batch production**: a lot of one product, then changeover to another; moderate volume and flexibility. **Mass (continuous) production**: very large volume of a standard product; special-purpose machines or lines, low unit cost, little flexibility.`,
          scheme: [{ marks: 1, for: 'Job and batch' }, { marks: 1, for: 'Mass production and comparison' }],
        },
        {
          id: 'pc-6d', label: 'iv', marks: 2, topicIds: ['u4-quality-concept'], alignsWith: 'Same section as Q2(b): the Pareto diagram is the most-asked of the seven tools.',
          prompt: md`Short note: Pareto diagram.`,
          answer: md`A Pareto diagram is a **bar chart of causes (or defects) ranked from the largest to the smallest**, with a cumulative-percentage line. It shows the **"vital few"**: roughly 80% of the effect comes from 20% of the causes (80:20 rule). Use: prioritise the problems that give the largest gain first.`,
          scheme: [{ marks: 1, for: 'Construction' }, { marks: 1, for: '80:20 and use' }],
        },
        {
          id: 'pc-6e', label: 'v', marks: 2, topicIds: ['u2-job-wages'], alignsWith: 'Same section as Q1(a): job design.',
          prompt: md`Short note: Job enlargement, job enrichment and job rotation.`,
          answer: md`**Job enlargement** adds more tasks of a similar level (horizontal expansion). **Job enrichment** adds responsibility, planning and control (vertical expansion). **Job rotation** moves workers between jobs on a schedule. All three reduce boredom and build skills; enrichment motivates most.`,
          scheme: [{ marks: 1.5, for: 'The three terms' }, { marks: 0.5, for: 'Purpose' }],
        },
      ],
    },
  ],
}
