import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 6 · Material handling (Kumar Ch. 9, pp. 172–188)
 * ========================================================================== */

export const topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'u6-principles-objectives',
    unitId: 'u6',
    title: 'Material handling: definition, functions, objectives and principles',
    summary: 'What material handling is, its functions and objectives, and the principles for designing a good handling system.',
    syllabusPhrases: ['Principles, functions, and objectives of Material Handling'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 9, section: '§9.1–9.5', pages: '172–174' }],
    sections: [
      {
        id: 'definition',
        title: 'Definition (§9.1)',
        body: md`> [!DEF] Material handling
> The **movement, storage, control and protection of materials and products** throughout production, distribution, consumption and disposal: loading and unloading to and from transporting vehicles and devices.

Three basic functions: **pick up the load, transport the load, set the load down**. It is a **non-value-adding activity that adds cost**, so it should be kept to a minimum; it only supports the value addition at workstations. One main objective of work study and plant layout is to minimise handling time and cost.`,
      },
      {
        id: 'functions',
        title: 'Functions and objectives (§9.3–9.4)',
        body: md`**Functions**: plan the layout, building and production centres to suit the handling equipment; minimise movement and transport time; optimise the speed of handling equipment; eliminate or reduce backtracking; prevent accidents and ensure safe movement; minimise damage during movement, loading and unloading; minimise handling cost; train the operators.

**Objectives**
1. **Increase space utilisation**: store in racks, one above another.
2. **Improve operating efficiency** by reducing handling and increasing load per movement.
3. **Ensure on-time delivery** of materials to work centres.
4. **Reduce production cost**: more capacity, better working conditions and customer service, better use of equipment and space.`,
      },
      {
        id: 'principles',
        title: 'Principles (§9.5)',
        body: md`1. **Minimise the number of moves** (choose machinery and layout to avoid long movement).
2. **Minimise the time of each move** (shortest route, mechanised or automated equipment instead of manual labour).
3. **Minimise the distance of each move** (shortest routes, no backtracking).
4. **Unit-load principle**: move materials in lots, not individually; saves loading, labour and packing cost, damage and pilferage.
5. **Use gravity feed** wherever possible: the cheapest motive power.
6. **Avoid re-handling and backtracking** (through layout, routing and scheduling).
7. **Select appropriate equipment** for safety, efficiency and flexibility.
8. **Design containers, pallets and drums** for economy and low damage.
9. **Handling must not interfere with production flow.**
10. **Safety of people first.**
11. **Provide standby facilities** so a breakdown does not stop operations.
12. **Periodic maintenance** of handling devices.
13. **Evaluate the handling system periodically.**

> [!EXAM] Answer to "principles of material handling" (Nov/Dec 2025 Q4a, 3 marks)
> Write 6 to 8 of these in one line each, grouped: *move less* (minimise moves, distance, time, backtracking), *move smarter* (unit load, gravity, mechanisation, right equipment), *move safely* (safety, standby, maintenance, evaluation).`,
      },
    ],
    keyPoints: [
      'Material handling = movement, storage, control and protection of materials; non-value-adding, so minimise it.',
      'Three functions: pick up, transport, set down.',
      'Principles: fewer, shorter, faster moves; unit load; gravity; right equipment; safety first.',
    ],
    flashcards: [
      { id: 'fc-u6-pr1', front: 'Definition of material handling', back: 'Movement, storage, control and protection of materials throughout production, distribution, consumption and disposal.' },
      { id: 'fc-u6-pr2', front: 'Unit-load principle', back: 'Move materials in lots (pallets, containers) rather than individually, to cut loading, labour, packing cost and damage.' },
      { id: 'fc-u6-pr3', front: 'Cheapest motive power in handling', back: 'Gravity feed.' },
      { id: 'fc-u6-pr4', front: 'Is material handling value-adding?', back: 'No; it supports value addition but adds cost, so it should be minimised.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u6-layout-relation',
    unitId: 'u6',
    title: 'Relation between material handling and plant layout',
    summary: 'Why layout and handling must be designed together, with the example of process, product and fixed-position layouts.',
    syllabusPhrases: ['Relation of material handling with plant layout'],
    coverage: 'partial',
    coverageNote: 'Kumar gives the relation in two short paragraphs (§9.2, p. 172) and the layout types in Ch. 2. The worked examples below are supplementary.',
    highlighted: true,
    refs: [
      { chapter: 9, section: '§9.2', pages: '172' },
      { chapter: 2, section: '§2.5', pages: '30–34' },
    ],
    sections: [
      {
        id: 'relation',
        title: 'The relation (§9.2)',
        body: md`**Plant layout is pre-production planning.** Handling and manufacturing equipment are set up as the layout requires, so the **layout fixes the handling problem**: distances, routes, volume of flow and the number of moves. Conversely, the **handling method limits the layout** (aisle width, headroom, floor strength, storage areas). They must be planned together.

Handling must be integrated with: transport to the plant; **receiving, storage and retrieval**; transport to work centres; transport **between operations and staging**; packaging and shipping.

**Good layout reduces handling** by shortening distances and removing backtracking; good handling makes a given layout work smoothly.`,
      },
      {
        id: 'examples',
        title: 'Layout type and its handling (with example; Nov/Dec 2025 Q4b)',
        supplementary: true,
        body: md`> [!SUPP]
> The layout types are in Kumar Ch. 2; the pairing with equipment is written out here as the standard worked example.

| Layout | Flow | Handling needed | Example |
|---|---|---|---|
| **Product (line)** | Fixed sequence, same path for every unit | **Fixed-path, continuous**: belt, roller or overhead conveyors; low in-process stock | Car assembly line: overhead conveyors and trolley conveyors carry bodies from station to station |
| **Process (functional)** | Jobs travel between departments by varying routes | **Flexible, variable-path**: forklift trucks, hand trucks, pallet jacks, AGVs; higher handling cost and WIP | Machine shop with lathe, milling and grinding sections: forklifts move batches between sections |
| **Fixed-position** | Product stays; men, machines and material come to it | **Mobile, lifting**: cranes, hoists, mobile trucks for heavy parts | Shipbuilding or a bridge: gantry and mobile cranes bring plates and equipment |
| **Cellular / group technology** | Families of parts in a cell | Short moves, manipulators, small conveyors | CNC cell with a robot loader |

**Example answer**: in a car plant (product layout) the handling is a continuous overhead conveyor; if the same plant were re-laid as a process layout, forklifts and trolleys would be needed and handling cost, distance and WIP would all rise. A good layout cuts distance and backtracking, so a smaller handling system does the job.`,
      },
    ],
    keyPoints: [
      'Layout is pre-production planning; handling equipment is set according to the layout.',
      'Good layout reduces handling (shorter distances, no backtracking); equipment choice depends on layout type.',
      'Product layout: conveyors. Process layout: trucks, forklifts, AGVs. Fixed-position: cranes.',
    ],
    flashcards: [
      { id: 'fc-u6-lr1', front: 'Which handling suits a product layout?', back: 'Fixed-path continuous equipment: belt, roller, overhead conveyors.' },
      { id: 'fc-u6-lr2', front: 'Which handling suits a process layout?', back: 'Flexible variable-path equipment: forklift, hand truck, pallet jack, AGV.' },
      { id: 'fc-u6-lr3', front: 'Which handling suits a fixed-position layout?', back: 'Cranes and hoists (gantry, jib, mobile).' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u6-equipment',
    unitId: 'u6',
    title: 'Classification of material handling equipment and its selection',
    summary: 'Five classes (transport, positioning, unit-load formation, storage, identification and control), conveyors, cranes, industrial trucks, AGV, AS/RS, and the factors for selection.',
    syllabusPhrases: ['Selection and classification of Material Handling Equipment'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 9, section: '§9.6', pages: '174–185' }],
    sections: [
      {
        id: 'classes',
        title: 'Five classes (§9.6)',
        body: md`1. **Transport equipment**: move material between locations (conveyors, cranes, industrial trucks, AGV).
2. **Positioning equipment**: orient or position the material at a workstation (lift/tilt/turn table, dock leveller, rotary index table, parts feeder, manipulator, industrial robot).
3. **Unit-load formation equipment**: boxes, bags, cartons, pallets, skids, slip sheets, containers.
4. **Storage equipment**: racks, frames, shelves, bins, drawers, **AS/RS**.
5. **Identification and control equipment**: bar codes, RFID tags, magnetic strips, machine vision, EDI.`,
      },
      {
        id: 'transport',
        title: 'Transport equipment',
        body: md`**Conveyors** (continuous, fixed path, high volume):
- **Chute**: gravity link between floors; accumulates bulk; hard to position items.
- **Wheel and roller**: gravity or powered, for rigid, light to medium loads.
- **Belt**: light to medium loads between operations and levels, inclined or declined; good control of orientation.
- **Bucket**: bulk material along vertical or inclined paths.
- **Screw**: loose material, horizontal or inclined; processing industries.
- **Pneumatic**: air-driven through enclosed tubes; bulk or unit moves, easy turns.
- **Vertical lift**: intermittent vertical transfers between floors.
- **Trolley (overhead)**: trolleys on a chain in a closed loop; processing, assembly, packaging.

**Cranes** (intermittent flow in a restricted area, more flexible than conveyors, less than trucks): **jib** (rotating arm with hoist), **bridge** (overhead on tracks, 3-D handling), **gantry** (floor-supported legs, can go outdoors), **stacker** (mast with forks, for racks).

**Industrial trucks** (horizontal path, no area restriction, intermittent flow, the most flexible): **hand trucks and dollies**, **pallet jacks** (manual or powered), **walkie stacker**, **counterbalanced (fork-lift) truck**.

**AGV (automated guided vehicle)**: driverless; for high labour cost, hazardous areas, low to medium volume, medium to long distances; guided by wire, tape or paint (fixed path) or by software and lasers (free-ranging).

![Chute conveyor and wheel conveyor (Kumar Figs. 9-1, 9-2).](diagram:conv-chute-wheel)

![Roller conveyor and flat belt conveyor (Kumar Figs. 9-3, 9-4).](diagram:conv-roller-belt)

![Bucket conveyor (Kumar Fig. 9-5).](diagram:conv-bucket)

![Screw conveyor (Kumar Fig. 9-6).](diagram:conv-screw)

![Pneumatic conveyor and vertical lift conveyor (Kumar Figs. 9-7, 9-8).](diagram:conv-pneu-lift)

![Trolley (overhead) conveyor (Kumar Fig. 9-9).](diagram:conv-trolley)

![Jib crane and bridge crane (Kumar Figs. 9-10, 9-11).](diagram:cranes-jib-bridge)

![Gantry crane and stacker crane (Kumar Figs. 9-12, 9-13).](diagram:cranes-gantry-stacker)

![Hand trucks: two-wheeled truck, dolly, floor hand truck (Kumar Fig. 9-14).](diagram:trucks-hand)

![Manual and powered pallet jacks (Kumar Fig. 9-15).](diagram:pallet-jacks)

![Walkie stacker and counterbalanced fork-lift truck (Kumar Figs. 9-16, 9-17).](diagram:walkie-forklift)

![Automatic guided vehicle, AGV (Kumar Fig. 9-18).](diagram:agv)`,
      },
      {
        id: 'asrs',
        title: 'AS/RS and other equipment',
        body: md`> [!DEF] AS/RS (Automated Storage and Retrieval System)
> An integrated, **computer-controlled** system that combines the **storage medium (racks), a transport mechanism (the S/R machine) and controls** for fast and accurate **random storage and retrieval** of materials and products with various degrees of automation.

The **S/R machine** runs in narrow aisles between racks, serving slots on both sides, and moves **horizontally and vertically at the same time**.

**Advantages**: high space utilisation (tall racks, narrow aisles), fast and accurate retrieval, lower labour cost, real-time inventory records, less damage and theft. **Limitations**: high capital cost, rigid and complex, needs maintenance skill and a power/IT backup.
**Uses**: warehouses, distribution centres, work-in-process stores, automated factories.

**Short note on AS/RS (Nov/Dec 2025 Q6(v), 2 marks)**: the definition above, plus components (rack structure, S/R machine, input/output stations, computer control) and two advantages and one limitation.

**Positioning equipment**: *lift/tilt/turn table*, *dock leveller* (truck-bed to dock height), *rotary index table*, *parts feeder* (vibratory bowl feeder orients small identical parts), *manipulator* (manual-control translation and rotation of loads, between hoist and robot), *industrial robot* (programmed motions; unlike a manipulator it uses programmed control logic).`,
      },
      {
        id: 'selection',
        title: 'Selection of equipment (§9.6, p. 185)',
        body: md`Factors, in groups:

- **The load**: size, shape, weight, volume, type of material.
- **The plant**: layout, building (floor levels, ceiling height, doors, corridors, roads), single or multi-storey.
- **The movement**: method, direction, distance, frequency, flow volume (continuous flow favours conveyors; intermittent flow favours trucks and cranes).
- **The process**: machines and equipment used, production methods.
- **Economics**: handling cost, equipment cost, life, level of automation needed.
- **Operation**: safety, maintenance, ease of operation.

**Quick rule**: continuous, fixed path, high volume → **conveyor**; intermittent, variable path, any area → **industrial truck**; heavy, lifted, limited area → **crane**; high labour cost, flexible path → **AGV**.`,
      },
    ],
    keyPoints: [
      'Five classes: transport, positioning, unit-load formation, storage, identification/control.',
      'Conveyors for continuous flow, trucks for intermittent flexible flow, cranes for heavy lifts, AGV for driverless flexible flow.',
      'AS/RS: computer-controlled racks with S/R machine for random storage and retrieval.',
      'Selection depends on load, plant, movement, process, cost and safety.',
    ],
    flashcards: [
      { id: 'fc-u6-eq1', front: 'Five classes of material handling equipment', back: 'Transport, positioning, unit-load formation, storage, identification and control.' },
      { id: 'fc-u6-eq2', front: 'AS/RS', back: 'Computer-controlled racks with a storage/retrieval machine for fast, accurate random storage and retrieval.' },
      { id: 'fc-u6-eq3', front: 'Crane types', back: 'Jib, bridge, gantry, stacker.' },
      { id: 'fc-u6-eq4', front: 'AGV suits', back: 'High labour cost, hazardous areas, low-to-medium volume, medium-to-long distance, flexible routes.' },
      { id: 'fc-u6-eq5', front: 'Manipulator vs industrial robot', back: 'Manipulator is manually controlled; a robot has programmed control logic.' },
    ],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u6-layout-2025',
    topicId: 'u6-layout-relation',
    title: 'Relation between handling and layout, with an example (Nov/Dec 2025 Q4b)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`Highlight the relation between material handling and plant layout with a suitable example. (3 marks)`,
    given: ['A conceptual question'],
    find: ['Relation and example'],
    approach: md`State that layout fixes the handling problem and handling limits the layout, then give a pairing.`,
    steps: [
      { label: 'Relation', work: md`Layout is pre-production planning; it sets distances, flow routes and volume, which decide the handling. Handling equipment needs aisles, headroom and floor strength, which limit the layout. A good layout reduces handling; poor layout adds backtracking and cost.` },
      { label: 'Example', work: md`Car assembly: product layout, a single path, so overhead and belt conveyors carry bodies from station to station. A machine shop: process layout with variable routes, so forklifts and pallet trucks carry batches between sections. Shipbuilding: fixed-position layout, so gantry and mobile cranes bring parts to the hull.` },
    ],
    answer: md`Layout decides how far and how often material moves; handling equipment is chosen to match: **conveyors for product layout, trucks for process layout, cranes for fixed-position layout**.`,
    concept: 'Plan layout and handling together.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u6-1', topicId: 'u6-principles-objectives', type: 'mcq', difficulty: 1,
    prompt: md`Which of the following is NOT an objective of material handling systems?`,
    options: ['increase space utilisation', 'improve the quality of the product to be manufactured', 'improve operating efficiency by reducing handling', 'ensure on-time delivery of materials'],
    answer: 1, source: { kind: 'textbook', ref: 'MCQ 3', page: 186 },
    solution: md`The objectives are space utilisation, operating efficiency, on-time delivery and lower production cost. Product quality is not a direct objective of handling.`,
  },
  {
    id: 'q-u6-2', topicId: 'u6-principles-objectives', type: 'mcq', difficulty: 1,
    prompt: md`Material handling is`,
    options: ['a value-adding activity', 'a non-value-adding activity that adds cost', 'free of cost', 'the same as storage only'],
    answer: 1, source: { kind: 'textbook', ref: '§9.1', page: 172 },
    solution: md`Handling does not add value to the product; it only supports value addition at workstations, and it costs money, so it should be minimised.`,
  },
  {
    id: 'q-u6-3', topicId: 'u6-equipment', type: 'mcq', difficulty: 1,
    prompt: md`Which device is used for vertical and horizontal translation and rotation of loads?`,
    options: ['manipulator', 'AGV', 'lift table', 'rotary index table'],
    answer: 0, source: { kind: 'textbook', ref: 'MCQ 15', page: 187 },
    solution: md`A manipulator gives manual-control translation and rotation of loads; it fills the gap between hoists and industrial robots.`,
  },
  {
    id: 'q-u6-4', topicId: 'u6-equipment', type: 'mcq', difficulty: 1,
    prompt: md`Which of these has counterbalance weight?`,
    options: ['gravity conveyor', 'forklift', 'overhead crane', 'robot'],
    answer: 1, source: { kind: 'textbook', ref: 'MCQ 8', page: 186 },
    solution: md`The forklift's mass behind the front wheels balances the load, with the front wheels as the pivot.`,
  },
  {
    id: 'q-u6-5', topicId: 'u6-equipment', type: 'mcq', difficulty: 2,
    prompt: md`An AS/RS stands for`,
    options: ['Automatic Sorting and Routing System', 'Automated Storage and Retrieval System', 'Assembly and Sequencing System', 'Automatic Stock Replenishment System'],
    answer: 1, source: { kind: 'textbook', ref: '§9.6.4', page: 184 },
    solution: md`AS/RS is a computer-controlled storage-and-retrieval system with an S/R machine serving racks.`,
  },
  {
    id: 'q-u6-6', topicId: 'u6-principles-objectives', type: 'short', difficulty: 1,
    prompt: md`What are the principles of material handling? (Nov/Dec 2025 Q4a, 3 marks)`,
    source: { kind: 'generated' },
    solution: md`Principles (Kumar §9.5): (1) minimise the number of moves; (2) minimise the time of each move; (3) minimise the distance of each move and avoid backtracking; (4) **unit-load principle**: move in lots on pallets or containers; (5) use **gravity feed** wherever possible; (6) avoid re-handling; (7) select appropriate equipment for safety, efficiency and flexibility; (8) design containers and pallets for economy and low damage; (9) handling must not interfere with production flow; (10) safety of people first; (11) standby facilities; (12) periodic maintenance; (13) periodic evaluation of the system.`,
  },
  {
    id: 'q-u6-7', topicId: 'u6-layout-relation', type: 'short', difficulty: 2,
    prompt: md`Highlight the relation between material handling and plant layout with a suitable example. (Nov/Dec 2025 Q4b, 3 marks)`,
    source: { kind: 'generated' },
    solution: md`Plant layout is pre-production planning; it fixes the distances, routes and volume of flow, and so the handling work. Handling equipment in turn needs aisle width, headroom and floor strength, so it limits the layout. A good layout reduces handling cost by shortening moves and removing backtracking; so the two are planned together.

**Example**: a car assembly plant with a **product layout** uses continuous overhead and belt conveyors from station to station. A **process-layout** machine shop uses forklifts and pallet trucks because routes vary. A **fixed-position** shipyard uses gantry and mobile cranes.`,
  },
  {
    id: 'q-u6-8', topicId: 'u6-equipment', type: 'short', difficulty: 2,
    prompt: md`Write about any four material handling equipment used in manufacturing industry. (Nov/Dec 2025 Q4c, 4 marks)`,
    source: { kind: 'generated' },
    solution: md`1. **Belt conveyor**: continuous belt carrying light to medium loads between operations and levels; good control of orientation; fixed path, high volume (assembly lines).
2. **Overhead crane (bridge crane)**: bridge on runways along opposite walls with a hoist; 3-D movement of heavy loads in a restricted area; intermittent flow (heavy fabrication, foundry).
3. **Fork-lift truck**: counterbalanced powered truck with forks for pallets; horizontal moves and stacking; flexible, indoor and outdoor; intermittent flow (stores, machine shops).
4. **AGV**: driverless vehicle guided by wire, tape, laser or software; for flexible, medium to long distance moves between cells; high labour cost or hazardous areas.

(Alternatives: roller conveyor, pallet jack, jib crane, AS/RS, industrial robot.)`,
  },
  {
    id: 'q-u6-9', topicId: 'u6-equipment', type: 'short', difficulty: 2,
    prompt: md`Write a short note on AS/RS. (Nov/Dec 2025 Q6(v), 2 marks)`,
    source: { kind: 'generated' },
    solution: md`An Automated Storage and Retrieval System is an integrated, computer-controlled system of racks, a storage/retrieval (S/R) machine and controls for fast, accurate **random storage and retrieval** of materials. The S/R machine travels in narrow aisles and moves horizontally and vertically at once, serving both sides. **Advantages**: high space use, fast retrieval, low labour, accurate inventory. **Limitation**: high capital cost and complexity. Used in warehouses and automated factories.`,
  },
  {
    id: 'q-u6-10', topicId: 'u6-equipment', type: 'long', difficulty: 2,
    prompt: md`Discuss the factors that govern the selection of material handling equipment.`,
    source: { kind: 'textbook', ref: '§9.6', page: 185 },
    solution: md`Selection depends on: size, shape, weight, volume and type of the materials; plant layout and building (floor levels, ceiling height, doors, corridors); method, direction and flow of movement; machines and production processes; handling cost; equipment cost and life; efficiency and degree of automation needed; safety; maintenance; and ease of operation. As a rule, continuous fixed-path flow suits conveyors, intermittent variable flow suits trucks, heavy lifts suit cranes, and flexible driverless flow suits AGVs.`,
  },
  {
    id: 'q-u6-11', topicId: 'u6-equipment', type: 'conceptual', difficulty: 2,
    prompt: md`Differentiate positioning equipment from transport equipment.`,
    source: { kind: 'textbook', ref: '§9.6', page: 174 },
    solution: md`**Transport equipment** (conveyors, cranes, trucks, AGV) moves material **between locations**. **Positioning equipment** (lift/tilt/turn tables, rotary index tables, parts feeders, manipulators, robots) gives the material the **proper orientation or position at a workstation**. Positioning raises worker productivity when handling is frequent, improves quality, and reduces fatigue and injury.`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u6-rule', topicId: 'u6-equipment', name: 'Equipment-choice rule of thumb',
    latex: md`\text{flow} \;\begin{cases}\text{continuous, fixed path}&\Rightarrow\text{conveyor}\\ \text{intermittent, variable path}&\Rightarrow\text{truck / AGV}\\ \text{heavy lift, limited area}&\Rightarrow\text{crane}\end{cases}`,
    vars: [], conditions: 'A selection guide, not a formula.', meaning: 'Matches the flow pattern to the equipment class.',
  },
]
