import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 1 · Introduction (Kumar Ch. 1, printed pp. 1–19)
 * ========================================================================== */

export const topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'u1-ie-intro',
    unitId: 'u1',
    title: 'Industrial engineering: definition, objectives, scope, history',
    summary: 'What industrial engineering is, what it tries to achieve, where it applies, and the five phases it grew through.',
    syllabusPhrases: ['Introduction, Definition and objectives of Industrial Engineering', 'Scope of Industrial Engineering'],
    coverage: 'partial',
    coverageNote: 'The definitions (AIIE 1955, Nadler 1955) and the five historical phases are in §1.1–1.2 (pp. 1–4). The book has no heading for "objectives" or "scope", so those two sections are built from its definitions and the productivity discussion in §1.5 and are supplementary.',
    refs: [{ chapter: 1, section: '§1.1–1.2', pages: '1–4' }],
    sections: [
      {
        id: 'definition',
        title: 'Definitions (§1.1)',
        body: md`> [!DEF] Industrial engineering (AIIE, 1955)
> Industrial engineering is concerned with the **design, improvement and installation of integrated systems of men, machines, materials and energy**. It draws on specialised knowledge and skills in the mathematical, physical and social sciences, together with the principles and methods of engineering analysis and design, to **specify, predict and evaluate** the results to be obtained from such systems.

> [!DEF] Industrial engineering (Nadler, 1955)
> The art of utilising scientific principles, psychological data and physiological information for designing, improving and integrating industrial, management and human operating procedures.

Industrial engineering decides the most effective way to use the basic factors of production (**men, machines, materials, information and energy**). These factors are the link between management goals and operational performance. In one line: it increases **productivity through the management of men, methods and technology**.

**Industrial management** is closely related. It is the process of planning, organising, directing and controlling the activities of an industry. Industrial management grew out of industrial engineering.`,
      },
      {
        id: 'objectives-scope',
        title: 'Objectives and scope',
        supplementary: true,
        body: md`> [!SUPP]
> Not a separate heading in Kumar. Written from his definitions and §1.5.

**Objectives**
1. Raise productivity: more output from the same inputs, or the same output from fewer inputs.
2. Cut cost by removing waste of material, time, motion, space and energy.
3. Improve quality and reliability of the product and the process.
4. Standardise methods and set standard times, so planning and wages rest on facts.
5. Improve working conditions, safety and the use of people (ergonomics, job design).

**Scope** (areas where an industrial engineer works)
- Work-system design: method study, work measurement, ergonomics (Unit 2)
- Production planning and control: routing, scheduling, loading, dispatching (Unit 3)
- Quality engineering: control charts, sampling, process capability (Unit 4)
- Reliability and maintenance, housekeeping, 5S (Unit 5)
- Material handling and plant layout, facility location (Unit 6 and beyond)
- Inventory control, forecasting, project management, wages and incentives`,
      },
      {
        id: 'history',
        title: 'Historical development: five phases (§1.2)',
        body: md`| Phase | Period / events |
|---|---|
| 1. Pre-industrial revolution | Handicraft and agriculture. **1774** Watt's steam engine; **1776** Adam Smith, *The Wealth of Nations* (division of labour); **1798** Whitney, interchangeability of parts (muskets) |
| 2. Industrial revolution | Factories need technically skilled people to plan, organise and control manufacture; industrial engineering emerges as a profession |
| 3. Scientific management | **1910** Taylor; **1911** Gilbreth's motion study; **1913** Gantt chart; **1917** Harris, inventory control; **1924** Shewhart, control chart; **1927–33** Elton Mayo, motivation; **1932** Babbage, wage payment and time study; **1933** Barnes, work study |
| 4. Operations research and quantitative management | Operations research born in World War II to optimise scarce resources |
| 5. Automation and computer-integrated manufacturing | Modern management: CAD/CAM, robots, "factory of the future" with most manual work removed |

**Taylor's four principles**: replace rule of thumb with scientific method; match worker to job and train them; monitor performance and supervise; divide work so managers manage and workers work.`,
      },
    ],
    keyPoints: [
      'Industrial engineering = design, improvement and installation of integrated systems of men, machines, materials and energy (AIIE 1955).',
      'Its aim in one line: higher productivity through management of men, methods and technology.',
      'Five phases: pre-industrial, industrial revolution, scientific management, operations research, automation/CIM.',
      'Dates to remember: Taylor 1910, Gilbreth 1911, Gantt 1913, Harris 1917, Shewhart 1924.',
    ],
    misconceptions: ['Industrial engineering is not only factory work: its tools apply to hospitals, banks and logistics, wherever inputs become outputs.'],
    flashcards: [
      { id: 'fc-u1-ie1', front: 'AIIE definition of industrial engineering (key words)', back: 'Design, improvement and installation of integrated systems of men, machines, materials and energy.' },
      { id: 'fc-u1-ie2', front: 'The basic factors of production in Kumar', back: 'Men, machines, materials, information and energy.' },
      { id: 'fc-u1-ie3', front: 'Who developed the control chart, and when?', back: 'W. A. Shewhart, 1924.' },
      { id: 'fc-u1-ie4', front: 'Five phases of industrial engineering', back: 'Pre-industrial, industrial revolution, scientific management, operations research, automation/CIM.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u1-production-systems',
    unitId: 'u1',
    title: 'Production systems and their classification',
    summary: 'Inputs, conversion and control; job-shop, batch, mass and continuous production, and how to choose between them.',
    syllabusPhrases: ['Production systems and their classifications'],
    coverage: 'full',
    refs: [{ chapter: 1, section: '§1.3–1.4', pages: '4–9' }],
    sections: [
      {
        id: 'system',
        title: 'What a production system is (§1.3)',
        body: md`Production is a **value-addition process**: raw material becomes finished goods, and each stage adds value. A production system has four parts:

- **Inputs**: raw materials
- **Conversion subsystem**: men and machines
- **Control subsystem**: quality control and reliability
- **Outputs**: finished products

By volume and variety, systems are **job-shop, batch, mass and continuous**. The first three are **discrete** (set-up changes to suit different products: auto, electronics, textiles). **Continuous** systems make one product in one fixed sequence, 24 hours a day (refinery, chemical and power plants).

> [!NOTE]
> Volume rises and variety falls as you move job → batch → mass → continuous.

![Production system of an organisation: raw material goes through value-addition subsystems to finished goods, with control subsystems feeding back (Kumar Fig. 1-1).](diagram:prod-system)`,
      },
      {
        id: 'four-types',
        title: 'The four types compared (§1.3.1–1.3.4)',
        body: md`| | Job shop | Batch | Mass | Continuous |
|---|---|---|---|---|
| Volume / variety | Very low volume, very high variety | Medium volume, medium variety | High volume, low variety | Very high volume, one product |
| Machines | General purpose | General and semi-automatic | Special purpose | Dedicated plant |
| Layout | Process (functional) | Process (functional) | Product (line) | Rigid, fixed sequence |
| Labour | Highly skilled, multi-skilled | Multi-skilled | Semi-skilled | Limited skill |
| In-process inventory | High | High | Low | Very low |
| Material handling | Flexible | Semi-automatic | Fully automatic possible | Fully automated |
| Cost per unit | High | Lower than job shop | Low | Lowest |
| Flexibility | Highest | Good | Low | None |

**Job shop**: goods made to customer specification. *Advantages*: suits variety, full use of operator skill, encourages creativity. *Limits*: high cost and inventory, complicated planning, lots of movement of men and material.

**Batch**: batches stocked awaiting sales, each batch may take a different route. *Advantages*: better machine use than a job shop, lower unit cost and investment. *Limits*: complex material handling, high work-in-process, set-up cost each change.

**Mass**: large volumes of discrete parts on a line. *Advantages*: high rate, short cycle time, low unit cost. *Limits*: one breakdown stops the whole line, layout is inflexible, high investment, the **slowest operation sets the cycle time**.

**Continuous**: items flow through conveyors or transfer devices. *Advantages*: highest rate and capacity use, limited skill needed. *Limits*: no flexibility, very high investment, limited product differentiation.

![Types of production systems by variety and volume: job shop, batch, mass and continuous (Kumar Fig. 1-2).](diagram:prod-types)`,
      },
      {
        id: 'selection',
        title: 'Selecting a production system (§1.4)',
        body: md`The choice rests on the product specification and a cost-effective process. Four factors from the book:

1. **Volume and variety**: high variety needs skilled labour, general machines and detailed planning; low variety allows semi-skilled labour, automation and simple planning.
2. **Capacity of the plant**: fixed cost is high and variable cost low for continuous processes; the reverse for discrete ones. Discrete is cheaper at low volume, continuous at high volume.
3. **Lead time**: if customers want fast delivery, produce to stock (batch or mass); if they will wait, produce to order.
4. **Efficiency**: the system giving the best use of machines and men for the demand.`,
      },
    ],
    keyPoints: [
      'Four parts: inputs, conversion (man + machine), control (quality and reliability), outputs.',
      'Discrete = job, batch, mass. Continuous = refinery, chemical, power plants.',
      'Job shop: process layout, general machines, skilled labour, high WIP. Mass: product layout, special machines, slowest operation fixes cycle time.',
      'Choice depends on volume/variety, plant capacity (fixed vs variable cost), lead time and efficiency.',
    ],
    misconceptions: ['Batch production is not a smaller mass line: its machines are grouped by function like a job shop, and each batch can take a different route.'],
    flashcards: [
      { id: 'fc-u1-ps1', front: 'Which production systems are "discrete"?', back: 'Job shop, batch and mass production. Continuous production is the non-discrete one.' },
      { id: 'fc-u1-ps2', front: 'Layout used in a job shop; in mass production', back: 'Process (functional) layout in a job shop; product (line) layout in mass production.' },
      { id: 'fc-u1-ps3', front: 'What fixes the cycle time on a mass production line?', back: 'The slowest operation.' },
      { id: 'fc-u1-ps4', front: 'Fixed vs variable cost: continuous vs discrete process', back: 'Continuous: high fixed, low variable. Discrete: low fixed, high variable.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u1-productivity',
    unitId: 'u1',
    title: 'Productivity: partial, total factor and total',
    summary: 'Productivity = output/input; partial, total-factor and total productivity with worked numbers; efficiency, effectiveness and the productivity index.',
    syllabusPhrases: ['Productivity-Total and partial productivity'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 1, section: '§1.5.1–1.5.5', pages: '9–15' }],
    sections: [
      {
        id: 'definition',
        title: 'Production versus productivity (§1.5)',
        body: md`**Production** is the volume made. **Productivity** is how well the inputs were used:

$$\text{Productivity} = \frac{\text{Output}}{\text{Input}}$$

It rises if output grows for the same input, input falls for the same output, or output grows faster than input. Higher production does not by itself mean higher productivity.

![The productivity cycle: measurement, comparison, target planning, improvement (Kumar Fig. 1-3).](diagram:productivity-cycle)`,
      },
      {
        id: 'partial',
        title: 'Partial productivity (§1.5.1)',
        body: md`The ratio of **total output to one input** (multifactor productivity concept, Solow 1957).

| Partial productivity | Formula |
|---|---|
| Labour | Output / Labour input |
| Material | Output / Material input |
| Capital | Output / Capital input |
| Energy | Output / Energy input |
| Other expense | Output / Other expense input |

**Advantages**: good diagnostic tool, easy to calculate (independent of other inputs), easy to explain, easy to benchmark, data is easy to get.
**Limitations**: misleading out of context, ignores the effect of the other inputs, may point at the wrong area, gives a myopic view, lacks a holistic approach.`,
      },
      {
        id: 'total',
        title: 'Total factor and total productivity (§1.5.2)',
        body: md`$$\text{TFP} = \frac{\text{Net output}}{\text{Labour} + \text{Capital}} = \frac{\text{Total output} - (\text{Materials} + \text{services purchased})}{\text{Labour} + \text{Capital}}$$

$$\text{Total productivity} = \frac{\text{Total output}}{\text{Total input}}$$

**TFP advantages**: easy to compare from company records; industrialists like it for cross-industry comparison. **Limits**: ignores material and energy as inputs; net output does not reflect the system's efficiency well.

> [!EXAM] Partial vs total, in one breath
> Partial: one input in the denominator. Total factor: net output over labour + capital only. Total: all outputs over all inputs.`,
      },
      {
        id: 'efficiency',
        title: 'Efficiency, effectiveness, productivity index (§1.5.3–1.5.5)',
        body: md`- **Efficiency** = Output / Standard output. How well resources were used to hit a target (a student scoring 70 out of 100 has 70% efficiency).
- **Effectiveness** = degree to which an objective is accomplished. Rushing medicine to a patient who dies is efficient perhaps, but not effective.
- **Productivity = efficiency × effectiveness** (combined effect of resource use and performance).
- **Productivity index** = productivity in current year / productivity in base year (× 100 for percent).

**Productivity cycle** (four phases): target planning → comparison (with competitors or other sections) → improvement → measurement.

**Factors influencing productivity**: man, machine, material, time, space, energy, finance.`,
      },
    ],
    keyPoints: [
      'Productivity = Output / Input. Partial uses one input; TFP = (output − materials & services bought) / (labour + capital); total = output / all inputs.',
      'Partial productivity: a good diagnostic and easy to benchmark, but it can mislead because it ignores other inputs.',
      'Efficiency = output/standard output; productivity index = current productivity / base-year productivity.',
      'Do the arithmetic in constant money values and keep all inputs in the same units.',
    ],
    misconceptions: [
      'More production is not more productivity: in Example 1.1 output is the same 50,000 in every case, but productivity falls from 0.947 to 0.906 as more workers are added.',
      'Total productivity and total factor productivity are different numbers: TFP removes materials and services from both output and input.',
    ],
    flashcards: [
      { id: 'fc-u1-pr1', front: 'Productivity formula', back: 'Output / Input.' },
      { id: 'fc-u1-pr2', front: 'Total factor productivity (Kumar)', back: '(Total output − materials and services purchased) / (labour + capital).' },
      { id: 'fc-u1-pr3', front: 'Productivity index', back: 'Productivity in the current year / productivity in the base year.' },
      { id: 'fc-u1-pr4', front: 'Efficiency vs effectiveness', back: 'Efficiency = output/standard output (resource use). Effectiveness = degree an objective is achieved. Productivity combines both.' },
      { id: 'fc-u1-pr5', front: 'Key weakness of partial productivity', back: 'It looks at one input only, so it can mislead and may point to the wrong area for improvement.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u1-poor-productivity',
    unitId: 'u1',
    title: 'Reasons for poor productivity and ways to improve it',
    summary: 'Twelve reasons productivity is low, the action plans that raise it (machine, management, process, work design, environment, programme, technology, strategy), and the measurement guidelines.',
    syllabusPhrases: ['Reasons and remedy for poor productivity'],
    coverage: 'full',
    refs: [{ chapter: 1, section: '§1.5.6–1.5.10', pages: '15–19' }],
    sections: [
      {
        id: 'reasons',
        title: 'Reasons for lower productivity (§1.5.7)',
        body: md`1. Poor production planning and control
2. Low motivation of people
3. Lack of coordination
4. Right tools, material and people not available
5. Poor product design
6. Lack of standardisation
7. Poor working environment
8. Non-standard methods of working
9. No accountability for loss of production
10. Government rules and regulations
11. Old plant and equipment
12. Weak R&D

> [!EXAM] Memory hook
> Plan, People, Product, Process, Plant, Policy: grouping the twelve into six P's makes a 4-mark answer easy to structure.`,
      },
      {
        id: 'remedies',
        title: 'Ways to improve productivity (§1.5.8)',
        body: md`| Area | Actions |
|---|---|
| Machine | Replace manual labour by machines, reliable machines, automation |
| Management | Motivated workforce, better planning and coordination, effective control |
| Process | Computerisation, MIS, better scheduling, better material flow, fast retrieval of parts |
| Work design | Improved job design, better work method, on-the-job training |
| Work environment | Better lighting and ventilation, safe workplace, TQM |
| Programme | Quality circles, suggestion scheme, incentive scheme, revised pay |
| Technology | ECM, SMT assembly lines, CNC/DNC, AGVs |
| Manufacturing strategy | Functional → cellular layout, JIT / stockless production, green production, **business process re-engineering (BPR)** |
| External environment | Political stability, stronger economy, globalisation |

**Techniques by type (§1.5.9)**: *technology* CAD, CAM, CAPP, robotics, group technology, TPM; *product* reliability, simplification, standardisation, R&D; *material* MRP, EBQ, EOQ, JIT, material handling; *task* work simplification, work measurement, method and time study, job evaluation, merit rating; *employee* incentives, MBO, job enlargement and enrichment, TQM, zero defects.`,
      },
      {
        id: 'factors',
        title: 'Factors affecting productivity and measurement guidelines (§1.5.6, §1.5.10)',
        body: md`**Factors**: *Man* (selection, training, number of staff, incentive); *Machine* (number, replacement policy, maintenance); *Material* (quality, quantity, substitutes, inspection, cost); *Time* (inspection, production, repair); *Space* (layout, area, location of shops); *Energy* (saving schemes, renewable); *Finance*.

**A good productivity measure** is simple and meaningful, accurate enough, finds low-productivity areas, allows comparison over time and between firms, shows how subsystems relate, covers tangible and intangible inputs/outputs, is hierarchical, supports incentive schemes, involves employees, is cheap to run, and is independent of changes in money values.`,
      },
    ],
    keyPoints: [
      'Reasons: poor PPC, low motivation, poor coordination, missing tools/materials, poor design, no standards, bad environment, non-standard methods, no accountability, regulations, old plant, weak R&D.',
      'Remedies grouped by machine, management, process, work design, work environment, programme, technology, strategy and external environment.',
      'BPR is the drastic remedy: change the process/product/strategy when the system is not working.',
    ],
    flashcards: [
      { id: 'fc-u1-pp1', front: 'Name five reasons for poor productivity', back: 'Poor PPC, low motivation, lack of coordination, poor product design, lack of standardisation (also: bad environment, old plant, weak R&D).' },
      { id: 'fc-u1-pp2', front: 'What is BPR in the productivity list?', back: 'Total change in process, product or strategy when the system is not working (business process re-engineering).' },
      { id: 'fc-u1-pp3', front: 'Seven factors that influence productivity', back: 'Man, machine, materials, space, energy, time and finance.' },
    ],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-1-2',
    topicId: 'u1-productivity',
    title: 'Partial, total factor and total productivity',
    source: { kind: 'textbook', ref: 'Example 1.2', page: 12 },
    difficulty: 1,
    statement: md`The data for output produced and inputs consumed for a particular type of manufacturing organisation are given below in constant money value. Find the partial, total factor and total productivity values. Output = Rs 3000, labour input = Rs 600, material input = Rs 300, capital input = Rs 800, energy input = Rs 150, other expenses input = Rs 75.`,
    given: ['Output = 3000', 'Labour 600, material 300, capital 800, energy 150, other 75 (all Rs)'],
    find: ['Partial productivities', 'TFP', 'Total productivity'],
    approach: md`Partial: output / one input. TFP: (output − materials − energy − other purchases) / (labour + capital). Total: output / sum of all inputs.`,
    steps: [
      { label: 'Partial productivities', work: md`Labour $3000/600 = 5$; material $3000/300 = 10$; capital $3000/800 = 3.75$; energy $3000/150 = 20$; other expenses $3000/75 = 40$.` },
      { label: 'Total factor productivity', work: md`Net output $= 3000 - (300+150+75) = 2475$. Labour + capital $= 600 + 800 = 1400$. $\text{TFP} = 2475/1400 = 1.768$.` },
      { label: 'Total productivity', work: md`Total input $= 600+300+800+150+75 = 1925$. $3000/1925 = 1.558$.` },
    ],
    answer: md`Partial: 5, 10, 3.75, 20, 40. TFP $\approx 1.77$. Total productivity $\approx 1.56$.`,
    concept: 'Three levels of productivity measure from the same data. This exact problem was Q1(c) of the Nov 2024 paper.',
    observations: ['Kumar prints 1.76 and 1.55: he truncates instead of rounding (1.768 and 1.558). Either is accepted; show the working.'],
    checkNote: 'Recomputed independently: TFP = 2475/1400 = 1.7679, total = 3000/1925 = 1.5584.',
  },
  {
    id: 'ex-1-1',
    topicId: 'u1-productivity',
    title: 'Same output, more workers, lower productivity',
    source: { kind: 'textbook', ref: 'Example 1.1', page: 10 },
    difficulty: 1,
    statement: md`A mobile phone company makes 44,000 phones per month with 200 workers on an 8-hour shift. A new order adds 6000 phones and the management hires additional workers. Find production and labour productivity if the additional workers are (a) 20, (b) 25, (c) 30. Take a 30-day month.`,
    given: ['Present output 44,000, 200 workers, 8 h/day, 30 days', 'New output 50,000'],
    find: ['Productivity for 20, 25, 30 extra workers'],
    approach: md`Labour productivity $=$ output / man-hours, man-hours $=$ workers $\times 8 \times 30$.`,
    steps: [
      { label: 'Present level', work: md`$44{,}000/(200\times 8\times 30) = 44000/48000 = 0.917$ phone per man-hour.` },
      { label: '(a) 20 extra', work: md`$50000/(220\times240) = 50000/52800 = 0.947$` },
      { label: '(b) 25 extra', work: md`$50000/(225\times240) = 50000/54000 = 0.926$` },
      { label: '(c) 30 extra', work: md`$50000/(230\times240) = 50000/55200 = 0.906$` },
    ],
    answer: md`Production rises 13.6% to 50,000. Labour productivity is 0.947, 0.926, 0.906 with 20, 25, 30 extra workers, against 0.917 now. Twenty extra workers improve it; thirty make it worse than today.`,
    concept: 'For the same output, every extra worker beyond what is needed lowers productivity. Output can rise while productivity falls if inputs rise faster.',
    checkNote: 'Kumar prints 0.916, 0.946, 0.925, 0.905: truncated values; rounded they are 0.917, 0.947, 0.926, 0.906.',
  },
  {
    id: 'ex-1-3',
    topicId: 'u1-productivity',
    title: 'Productivity indices, 2013 against 2014',
    source: { kind: 'textbook', ref: 'Example 1.3', page: 12 },
    difficulty: 2,
    statement: md`A motherboard maker produced 10,000 units in 2013 and 16,000 in 2014. Direct labour cost was Rs 32,000 and Rs 60,000. Raw materials used were Rs 32,000 and Rs 36,000. Find the direct-labour and raw-material productivity indices.`,
    given: ['Output 10,000 → 16,000', 'Labour 32,000 → 60,000', 'Raw material 32,000 → 36,000'],
    find: ['Indices (2013 = base)'],
    approach: md`Index $= \dfrac{\text{output}_{2014}/\text{input}_{2014}}{\text{output}_{2013}/\text{input}_{2013}}\times 100$.`,
    steps: [
      { label: 'Labour index', work: md`$\dfrac{16000/60000}{10000/32000}\times100 = \dfrac{0.2667}{0.3125}\times 100 = 85.33\%$` },
      { label: 'Raw material index', work: md`$\dfrac{16000/36000}{10000/32000}\times100 = \dfrac{0.4444}{0.3125}\times100 = 142.2\%$` },
    ],
    answer: md`Labour productivity fell to 85.33% of 2013; material productivity rose to 142.2%.`,
    concept: 'Productivity index compares each input against a base year. Under 100 means a fall.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u1-1', topicId: 'u1-productivity', type: 'mcq', difficulty: 1,
    prompt: md`Productivity is defined as`,
    options: ['Input / Output', 'Output / Input', 'Output − Input', 'Output × Input'],
    answer: 1, source: { kind: 'textbook', ref: '§1.5', page: 9 },
    solution: md`Productivity relates the output produced to the inputs used: $\text{Output}/\text{Input}$.`,
  },
  {
    id: 'q-u1-2', topicId: 'u1-production-systems', type: 'mcq', difficulty: 1,
    prompt: md`Which production system uses general-purpose machines in a process layout and a highly skilled workforce?`,
    options: ['Mass production', 'Continuous production', 'Job-shop production', 'Flow production'],
    answer: 2, source: { kind: 'textbook', ref: '§1.3.1', page: 4 },
    solution: md`The job shop makes a large variety in small quantities, so it needs general-purpose machines grouped by function and multi-skilled labour.`,
  },
  {
    id: 'q-u1-3', topicId: 'u1-production-systems', type: 'mcq', difficulty: 1,
    prompt: md`In mass production the cycle time is determined by`,
    options: ['the fastest operation', 'the average of all operations', 'the slowest operation', 'the first operation'],
    answer: 2, source: { kind: 'textbook', ref: '§1.3.3', page: 7 },
    solution: md`Material flows on a line without backtracking, so the slowest operation limits the output rate.`,
  },
  {
    id: 'q-u1-4', topicId: 'u1-productivity', type: 'mcq', difficulty: 2,
    prompt: md`Total factor productivity in Kumar is the ratio of net output to`,
    options: ['all inputs', 'labour and capital inputs', 'material and energy inputs', 'labour input only'],
    answer: 1, source: { kind: 'textbook', ref: '§1.5.2', page: 11 },
    solution: md`Net output (total output less materials and services purchased) is divided by labour + capital only.`,
  },
  {
    id: 'q-u1-5', topicId: 'u1-ie-intro', type: 'mcq', difficulty: 1,
    prompt: md`Who is called the father of scientific management?`,
    options: ['Henry Gantt', 'F. W. Taylor', 'Frank Gilbreth', 'W. Shewhart'],
    answer: 1, source: { kind: 'textbook', ref: '§1.2.3', page: 3 },
    solution: md`Taylor (1910). Gilbreth gave motion study, Gantt the schedule chart, Shewhart the control chart.`,
  },
  {
    id: 'q-u1-6', topicId: 'u1-productivity', type: 'short', difficulty: 1,
    prompt: md`Differentiate between total productivity and partial productivity.`,
    source: { kind: 'generated' },
    solution: md`**Partial productivity** is total output divided by a single input (labour, material, capital, energy…). It is a good diagnostic and easy to compute and benchmark, but it ignores the other inputs and can mislead.

**Total productivity** is total output divided by the sum of all inputs. **Total factor productivity** is net output (output minus materials and services bought) divided by labour plus capital.

Total measures give the overall picture of the system; partial measures show where to improve. Example: output 3000, labour 600 → labour productivity 5; total input 1925 → total productivity 1.56.`,
  },
  {
    id: 'q-u1-7', topicId: 'u1-production-systems', type: 'long', difficulty: 2,
    prompt: md`Classify production systems and describe the characteristics, advantages and limitations of job-shop production.`,
    source: { kind: 'textbook', ref: '§1.3.1', page: 4 },
    solution: md`**Classification** by volume and variety: job shop, batch, mass (discrete) and continuous.

**Job shop**: large variety, small quantities, made to customer specification; general-purpose machines in departments (process layout); skilled multi-functional workers; no fixed schedules; high in-process inventory; high unit cost; flexible material handling.

**Advantages**: suits variety, operators use their full skill, learns many skills, encourages creativity.
**Limitations**: high cost (no economies of scale), high inventory, complicated planning, unnecessary movement of men and material.`,
  },
  {
    id: 'q-u1-8', topicId: 'u1-poor-productivity', type: 'long', difficulty: 2,
    prompt: md`List the reasons for poor productivity in an organisation and suggest remedies.`,
    source: { kind: 'textbook', ref: '§1.5.7–1.5.8', page: 17 },
    solution: md`**Reasons**: poor planning and control; low motivation; lack of coordination; unavailable tools, material or manpower; poor product design; lack of standardisation; poor working environment; non-standard methods; no accountability for loss; regulations; old plant; weak R&D.

**Remedies**: *machine* automation, reliable machines; *management* motivated staff, better coordination and control; *process* computerisation, MIS, better scheduling and material flow; *work design* better job design and methods, on-job training; *environment* lighting, ventilation, safety, TQM; *programmes* quality circles, suggestion and incentive schemes; *technology* CNC, AGV; *strategy* cellular layout, JIT, BPR.`,
  },
  {
    id: 'q-u1-9', topicId: 'u1-productivity', type: 'numerical', difficulty: 2,
    prompt: md`Output = Rs 5000. Labour = Rs 1000, materials = Rs 500, capital = Rs 1500, energy = Rs 200, other = Rs 300. Find labour productivity, TFP and total productivity.`,
    source: { kind: 'generated' },
    solution: md`Labour productivity $= 5000/1000 = 5$.

Net output $= 5000 - (500+200+300) = 4000$; labour + capital $= 2500$, so $\text{TFP} = 4000/2500 = 1.6$.

Total input $= 1000+500+1500+200+300 = 3500$, so total productivity $= 5000/3500 = 1.43$.`,
    bookAnswer: undefined,
  },
  {
    id: 'q-u1-10', topicId: 'u1-productivity', type: 'conceptual', difficulty: 2,
    prompt: md`Why can higher production still mean lower productivity? Use Example 1.1 to explain.`,
    source: { kind: 'textbook', ref: 'Example 1.1', page: 10 },
    solution: md`Production counts only volume. Productivity divides by the inputs. In Example 1.1 production rises 13.6% (44,000 → 50,000). With 20 extra workers man-hours rise 10% (48,000 → 52,800), so productivity improves to 0.947. With 30 extra, man-hours rise 15% (55,200), faster than output, so productivity drops to 0.906, below today's 0.917. Same order, more workers: lower productivity.`,
  },
  {
    id: 'q-u1-11', topicId: 'u1-ie-intro', type: 'short', difficulty: 1,
    prompt: md`Define industrial engineering and state its scope.`,
    source: { kind: 'textbook', ref: '§1.1', page: 1 },
    solution: md`AIIE (1955): the design, improvement and installation of integrated systems of men, machines, materials and energy, using mathematical, physical and social sciences with the methods of engineering analysis and design to specify, predict and evaluate results.

Scope: work-system design (method and time study, ergonomics), production planning and control, quality, reliability and maintenance, material handling and layout, inventory and forecasting, wages and incentives.`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u1-productivity', topicId: 'u1-productivity', name: 'Productivity',
    latex: md`\text{Productivity} = \frac{\text{Output}}{\text{Input}}`,
    vars: [{ sym: md`\text{Output}`, meaning: 'goods or services produced', unit: 'units or Rs' }, { sym: md`\text{Input}`, meaning: 'resources consumed', unit: 'same basis as output' }],
    conditions: 'Output and input in consistent units or constant money values.',
    meaning: 'How effectively resources are turned into output.', important: true,
    ref: { chapter: 1, section: '§1.5', pages: '9' },
  },
  {
    id: 'f-u1-tfp', topicId: 'u1-productivity', name: 'Total factor productivity',
    latex: md`\text{TFP} = \frac{\text{Total output} - (\text{Materials}+\text{Services})}{\text{Labour}+\text{Capital}}`,
    vars: [{ sym: md`\text{Net output}`, meaning: 'total output less intermediate goods and services bought', unit: 'Rs' }],
    conditions: 'Constant money values.', meaning: 'Output per unit of labour and capital only.', important: true,
    ref: { chapter: 1, section: '§1.5.2', pages: '11' },
  },
  {
    id: 'f-u1-total', topicId: 'u1-productivity', name: 'Total productivity',
    latex: md`\text{Total productivity} = \frac{\text{Total output}}{\text{Total input}}`,
    vars: [{ sym: md`\text{Total input}`, meaning: 'labour + material + capital + energy + other', unit: 'Rs' }],
    conditions: 'Constant money values.', meaning: 'Overall output per rupee of all inputs.', important: true,
    ref: { chapter: 1, section: '§1.5.2', pages: '11' },
  },
  {
    id: 'f-u1-efficiency', topicId: 'u1-productivity', name: 'Efficiency',
    latex: md`\eta = \frac{\text{Output}}{\text{Standard output}}`,
    vars: [{ sym: md`\eta`, meaning: 'efficiency', unit: 'ratio or %' }],
    conditions: 'Standard output means output without loss.', meaning: 'How close the system comes to its standard.',
    ref: { chapter: 1, section: '§1.5.3', pages: '14' },
  },
  {
    id: 'f-u1-index', topicId: 'u1-productivity', name: 'Productivity index',
    latex: md`\text{PI} = \frac{\text{Productivity (current year)}}{\text{Productivity (base year)}}\times 100`,
    vars: [{ sym: md`\text{PI}`, meaning: 'productivity index, 100 = no change', unit: '%' }],
    conditions: 'Same input basis in both years.', meaning: 'Change in productivity against a base year.',
    ref: { chapter: 1, section: '§1.5.4', pages: '15' },
  },
]
