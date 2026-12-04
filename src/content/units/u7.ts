import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 7 · Also examined, outside the ME207 syllabus (Nov 2024 paper)
 * Kumar Ch. 2 (location, layout), Ch. 3 (forecasting), Ch. 6 (inventory), Ch. 7 (product design),
 * §8.4 (lean). Learning curve is not in the book.
 * ========================================================================== */

export const topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'u7-facility-location',
    unitId: 'u7',
    title: 'Facility location and the centroid method',
    summary: 'Factors in the location decision, factor rating, the centroid (centre of gravity) method, and break-even location analysis.',
    syllabusPhrases: ['Not on the syllabus: Nov 2024 Q3(a), Q3(c), Q7(d)'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 2, section: '§2.2–2.4', pages: '24–30' }],
    sections: [
      {
        id: 'factors',
        title: 'Factors affecting facility location (§2.2)',
        body: md`Location is a **multi-attribute** decision made before production planning. Criteria:

- **Proximity to market**: lowers delivery cost and time, quicker response; vital for perishable or bulky finished goods.
- **Supply-chain integration / availability of suppliers**: a good supplier base nearby supports low inventory and vendor-managed inventory.
- **Availability of raw material**: steel near iron ore, thermal plant near coal and water.
- **Availability and cost of labour**: skilled labour at low cost (why many automobile and electronics firms choose India and China).
- **Infrastructure**: road, rail, air and sea connectivity, power, telecom, government incentives.
- **Free trade zones**, taxes, land cost, climate, living conditions, environmental rules, political stability and future expansion room.

> [!EXAM] "Explain how factors like proximity to market, supply-chain integration, labour availability and cost influence location" (Nov 2024 Q3a)
> Give each named factor two lines: *proximity to market* → lower distribution cost, faster delivery, closer customer contact; *supply-chain integration* → nearby suppliers cut lead time and stock, support JIT/VMI; *labour availability* → skills available locally, wage levels fix a large part of production cost; *cost* → land, tax, transport, utilities fix the total landed cost. Close with factor rating or the centroid method.`,
      },
      {
        id: 'methods',
        title: 'Methods: factor rating, centroid, break-even (§2.2–2.4)',
        body: md`**Factor rating**: score each site on each factor, weight by importance, add. (Example 2.1: weights 0.4, 0.35, 0.25 gave X 62.75, Y 62.25, Z 67.75, so choose Z.)

**Centroid (centre of gravity) method**: choose the point that minimises demand-weighted transport. With demand $V_i$ at coordinates $(X_i, Y_i)$:
$$X^* = \frac{\sum V_iX_i}{\sum V_i},\qquad Y^* = \frac{\sum V_iY_i}{\sum V_i}$$
It ignores the real road network, and treats transport cost as proportional to distance and volume.

**Cost–volume (break-even) analysis**: each site has fixed and variable cost; the cheapest site changes with volume. Plot total cost lines and read off the best site for the planned volume.

![Centroid method: markets A to E on coordinate axes with the new facility at their demand-weighted centre (Kumar Fig. 2-1).](diagram:centroid)

![Break-even analysis of four locations: total cost against volume; the cheapest site changes with volume (Kumar Fig. 2-3).](diagram:breakeven)`,
      },
    ],
    keyPoints: [
      'Factors: market, suppliers, raw material, labour, infrastructure, incentives.',
      'Centroid: X* = ΣViXi/ΣVi, Y* = ΣViYi/ΣVi.',
      'Factor rating: weighted score; highest wins. Break-even: best site depends on volume.',
    ],
    flashcards: [
      { id: 'fc-u7-fl1', front: 'Centroid method formula', back: 'X* = ΣViXi / ΣVi ; Y* = ΣViYi / ΣVi' },
      { id: 'fc-u7-fl2', front: 'Assumption of the centroid method', back: 'Transport cost is proportional to distance and volume; straight-line distance.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u7-layouts',
    unitId: 'u7',
    title: 'Plant layout: product, process, group and fixed-position',
    summary: 'Objectives of layout, and the characteristics, advantages and limits of the four layouts and when each applies.',
    syllabusPhrases: ['Not on the syllabus: Nov 2024 Q3(b)'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 2, section: '§2.5', pages: '30–34' }],
    sections: [
      {
        id: 'layouts',
        title: 'Layout types (§2.5)',
        body: md`**Objectives of layout**: use space effectively, smooth flow of material, higher productivity, lower handling cost, safety, effective labour use, flexibility, easy supervision and maintenance, communication.

| | Product layout | Process layout | Group (cellular) layout | Fixed-position layout |
|---|---|---|---|---|
| Arrangement | Machines in the sequence of operations, in a line | Similar machines grouped by function (lathes, mills…) | Cells for part families, machines in sequence within a cell | Product stays; men and machines come to it |
| Suits | Mass and continuous production; stable, high demand; make to stock | Job shop and batch; variable demand; make to order | Mixed products with part families (group technology) | Bulky or fragile products: ships, aircraft, railway wagons, bridges |
| Flow | Fixed path | Zig-zag, variable path | Short, within cell | None (workers move) |
| Machines | Special purpose | General purpose | Mixed | Mobile tools, cranes |
| Labour | Semi-skilled | Highly skilled, cross-functional | Skilled | Skilled, versatile |
| **Advantages** | Low handling time and cost, easy automation, short manufacturing time, simple PPC | Flexible, lower investment (no duplication), varied work | Less handling, set-up and WIP; control reduced; better expertise | Less movement of the work, less damage |
| **Limitations** | Inflexible, special machines and duplication, a breakdown stops the line, boredom | Backtracking and long moves, waiting, complex PPC, higher wages, low productivity | Less shop flexibility and utilisation, unbalanced load | Needs skilled workers, equipment movement, complex coordination |

**When appropriate**: product layout for high-volume standard products (refinery, car line, bottling); process layout for low-volume, high-variety jobs (machine shop, hospital); group layout for medium volume mixes (engine components); fixed-position for very large products.

![Product layout: machines in the sequence of operations (Kumar Fig. 2-4).](diagram:layout-product)

![Process layout: machines grouped by function, with a zig-zag material flow (Kumar Fig. 2-5).](diagram:layout-process)

![Group layout: four machine cells, each arranged like a small product line (Kumar Fig. 2-6).](diagram:layout-group)`,
      },
    ],
    keyPoints: [
      'Product = line, mass production; process = functional, job shop; group = cells by part family; fixed-position = bulky products.',
      'Product layout: low handling, inflexible. Process layout: flexible, more handling and WIP.',
    ],
    flashcards: [
      { id: 'fc-u7-ly1', front: 'Layout for job-shop and batch production', back: 'Process (functional) layout.' },
      { id: 'fc-u7-ly2', front: 'Layout for a ship or aircraft', back: 'Fixed-position layout.' },
      { id: 'fc-u7-ly3', front: 'Group layout is based on', back: 'Group technology: part families produced in cells.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u7-forecasting',
    unitId: 'u7',
    title: 'Demand forecasting: qualitative, time series and regression',
    summary: 'Qualitative versus quantitative methods, time series (naive, moving average, exponential smoothing), regression, and error measures (MAD, MAE).',
    syllabusPhrases: ['Not on the syllabus: Nov 2024 Q5(a), Q5(b), Q5(c), Q7(b)'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 3, pages: '50–75' }],
    sections: [
      {
        id: 'types',
        title: 'Qualitative versus quantitative (Ch. 3)',
        body: md`| | Qualitative (judgemental) | Quantitative |
|---|---|---|
| Basis | Opinion, judgement and experience | Historical numerical data and a mathematical model |
| Methods | Executive committee consensus, **Delphi method** (anonymous expert rounds), sales-force composite, market survey, customer opinion | **Time series**: naive, moving average, weighted moving average, exponential smoothing, trend and seasonal. **Causal**: regression |
| Use | No history: **new product**, new technology, long-range, strategic | Stable history exists: **existing products**, short and medium range |
| Strengths | Works without data; captures expert knowledge | Objective, repeatable, measurable error |
| Weaknesses | Subjective, bias, group-think | Needs data; assumes the past continues; poor at turning points |

**Time-series patterns**: level (average), **trend**, **seasonality**, **cycle**, random noise.`,
      },
      {
        id: 'time-regression',
        title: 'Time-series and regression models',
        body: md`**Time series** forecasts demand from its own past values.
- **Simple moving average (n periods)**: $F_{t+1} = \dfrac{D_t + D_{t-1} + \cdots + D_{t-n+1}}{n}$. Smooths noise; lags a trend.
- **Weighted moving average**: recent periods get larger weights.
- **Exponential smoothing**: $F_{t+1} = F_t + \alpha(D_t - F_t)$, $0<\alpha<1$.

**Regression (causal)**: demand $y$ related to a factor $x$ (price, advertising, time): $y = a+bx$, fitted by least squares.

| | Time series | Regression |
|---|---|---|
| Advantages | Simple, cheap, needs only history; good short-range | Explains cause; handles price, promotion effects; good for planning |
| Limitations | No explanation of why; lags turning points | Needs data on the causal variable; relationship may change; more effort |

**Accuracy**: a method that follows the pattern in the data gives small errors; the wrong model (moving average on a strong trend) is biased.

**Error measures**: $\text{MAD}=\dfrac{1}{n}\sum|D_t-F_t|$ (mean absolute deviation, also called MAE), MSE $=\dfrac1n\sum(D_t-F_t)^2$, MAPE $=\dfrac{100}{n}\sum\dfrac{|D_t-F_t|}{D_t}$.`,
      },
    ],
    keyPoints: [
      'Qualitative = judgement (Delphi, executive opinion), used without data. Quantitative = models from numerical data.',
      'SMA: average of the last n actuals. Exponential smoothing: F + α(D − F).',
      'MAD/MAE = average absolute forecast error.',
      'Time series: history only. Regression: relates demand to a causal factor.',
    ],
    flashcards: [
      { id: 'fc-u7-fc1', front: 'Delphi method', back: 'Anonymous rounds of questionnaires to a panel of experts, summaries fed back after each round.' },
      { id: 'fc-u7-fc2', front: 'Simple moving average forecast', back: 'Average of the last n actual demands.' },
      { id: 'fc-u7-fc3', front: 'MAD / MAE', back: 'Mean of the absolute differences between actual and forecast.' },
      { id: 'fc-u7-fc4', front: 'When use qualitative forecasting?', back: 'When there is no historical data: new products or technologies, strategic decisions.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u7-inventory',
    unitId: 'u7',
    title: 'Inventory management: importance, EOQ, ABC and ordering policies',
    summary: 'Why inventory matters, understocking versus overstocking, fixed-order versus fixed-period systems, EOQ, ABC analysis.',
    syllabusPhrases: ['Not on the syllabus: Nov 2024 Q6(a), Q6(b), Q6(c), Q7(c), Q7(e)'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 6, section: '§6.1–6.5', pages: '108–118' }],
    sections: [
      {
        id: 'importance',
        title: 'Why inventory matters; understocking and overstocking (§6.1)',
        body: md`**Inventory** is the stock of raw materials, work-in-process, finished goods and supplies. It decouples supply from demand and stages of production. Good inventory control keeps **just enough** stock.

| | Understocking | Overstocking |
|---|---|---|
| What | Too little stock | Too much stock |
| Impact | **Stock-outs**: idle machines and labour, **delayed deliveries, lost sales and customers**, rush orders at high price, penalties, damaged goodwill | **Tied-up capital**, holding cost (storage, insurance, handling), **obsolescence, spoilage, theft and damage**, space shortage |
| Example | A car maker runs out of one bearing and stops the line; a shop is out of a bestselling item | A garment maker stocks one season's style that does not sell; perishable food expires |

**Effect on the business**: *operational efficiency* (steady flow, no stoppage), *customer satisfaction* (item available on time), *cost control* (balance of ordering, holding and shortage costs).

**Inventory costs (§6.3)**: purchase cost, **ordering cost** (per order), **holding (carrying) cost** (per unit per year), **shortage cost**.`,
      },
      {
        id: 'eoq',
        title: 'EOQ: the basic model (§6.5.1)',
        body: md`Assumptions: known constant annual demand $D$, constant usage, **instantaneous replenishment**, no shortages, no discounts. Cost per year:
$$TC = \frac{D}{Q}S + \frac{Q}{2}H$$
with ordering cost $S$ per order and holding cost $H$ per unit per year (purchase cost $DC$ is added if wanted). The minimum is where **ordering cost = holding cost**:
$$Q^* = \sqrt{\frac{2DS}{H}},\qquad N = \frac{D}{Q^*},\qquad TC_{min} = \sqrt{2DSH}$$
Time between orders $= Q^*/D$. **Reorder point** $= d\times L$ (daily demand × lead time) for constant demand.

![Total inventory cost against order quantity: carrying cost rises, ordering cost falls, the total is least where they cross (Kumar Fig. 6-4).](diagram:eoq-curve)`,
      },
      {
        id: 'systems',
        title: 'Fixed-order quantity vs fixed-time period (§6.4)',
        body: md`| | **Fixed-order quantity (Q / continuous review)** | **Fixed-time period (P / periodic review)** |
|---|---|---|
| Rule | Order a fixed quantity $Q$ whenever stock falls to the reorder point | Review at fixed intervals $T$; order up to a target level |
| Order size | Fixed | Variable |
| Order time | Variable | Fixed |
| Monitoring | Continuous (perpetual record) | Only at review time |
| Safety stock | Covers lead-time demand | Covers demand over review period **plus** lead time: larger |
| **Advantages** | Lower safety stock, responsive to fast demand change, good for high-value, critical items | Simple, less record-keeping, orders for many items can be combined (discounts) |
| **Limitations** | Needs continuous tracking (costly) | Higher stock, stock-out risk between reviews |
| **Applicable** | A items, expensive and critical, uncertain demand | C items, low value, many items from one supplier |

**Managing demand variability**: both use safety stock; the fixed-order system adjusts the reorder time automatically when demand rises (stock hits the reorder point sooner), while the periodic system adjusts the order size.`,
      },
      {
        id: 'abc',
        title: 'ABC analysis (§6.2)',
        body: md`Classify items by **annual consumption value** (annual usage × unit cost) — the Pareto principle.

| Class | % of items | % of value | Control |
|---|---|---|---|
| **A** | about 10–20% | about 70–80% | Tight control, accurate records, frequent review, small safety stock, careful forecasting, strong supplier relations |
| **B** | about 30% | about 15–20% | Moderate control, periodic review |
| **C** | about 50–60% | about 5–10% | Loose control, bulk ordering, large safety stock, simple records |

**Steps**: calculate annual value for each item → rank in descending order → compute cumulative percentage of value and of items → cut into A, B, C.

Other classifications in Kumar: **VED** (vital, essential, desirable by criticality), **FSN** (fast, slow, non-moving by consumption), **SDE** (scarce, difficult, easy by availability).

![ABC analysis: cumulative percentage of rupee value against percentage of items (Kumar Fig. 6-1).](diagram:abc)`,
      },
    ],
    keyPoints: [
      'Understocking: stock-outs, lost sales, idle resources. Overstocking: tied capital, holding cost, obsolescence.',
      'EOQ = √(2DS/H); at the optimum ordering cost = holding cost; N = D/Q; TC = √(2DSH).',
      'Fixed-order (Q): fixed quantity, variable timing, continuous review. Fixed-period (P): fixed timing, variable quantity.',
      'ABC: A = few items, most value, tight control; C = many items, little value, loose control.',
    ],
    flashcards: [
      { id: 'fc-u7-in1', front: 'EOQ formula', back: 'Q* = √(2DS/H)' },
      { id: 'fc-u7-in2', front: 'At the EOQ, ordering cost equals', back: 'Holding cost (annual ordering cost = annual holding cost).' },
      { id: 'fc-u7-in3', front: 'ABC analysis', back: 'A: ~10–20% of items, ~70–80% of value (tight control). B: middle. C: ~50% of items, ~5–10% of value (loose control).' },
      { id: 'fc-u7-in4', front: 'Fixed-order vs fixed-period', back: 'Fixed-order: fixed Q, order when stock hits the reorder point. Fixed-period: order up to a target at fixed intervals.' },
      { id: 'fc-u7-in5', front: 'Cost of understocking', back: 'Stock-outs, lost sales and customers, idle production, rush-order costs.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u7-product-design-plc',
    unitId: 'u7',
    title: 'Product design and development; product life cycle',
    summary: 'The design and development process, and the four phases of the product life cycle with strategy in each.',
    syllabusPhrases: ['Not on the syllabus: Nov 2024 Q2(a), Q2(b)'],
    coverage: 'partial',
    coverageNote: 'Kumar describes the engineering design process, concept selection and product life cycle in Ch. 7 (pp. 131–138). The stage-by-stage answer below is arranged from those sections; examples are supplementary.',
    highlighted: true,
    refs: [{ chapter: 7, section: '§7.1–7.3', pages: '131–138' }],
    sections: [
      {
        id: 'process',
        title: 'Product design and development process (§7.1–7.2)',
        body: md`Stages (the engineering design process):

1. **Identify the need / market opportunity** (customer requirements, market research).
2. **Product specification**: functions, performance, cost, standards.
3. **Concept generation** (brainstorming, morphological charts) and **concept selection** (screening, scoring against criteria).
4. **Preliminary design** (layout, configuration, alternatives) and **feasible → optimal design**.
5. **Detailed design**: drawings, materials, tolerances, bill of materials; standardisation, simplification, interchangeability and modular design; ergonomic, aesthetic and economic checks.
6. **Prototype, testing and evaluation**; redesign.
7. **Process planning and production**; **launch** and feedback.

**Concurrent engineering** runs design, manufacturing and marketing in parallel with a cross-functional team to shorten time to market. **Design considerations**: standardisation, reliability, maintainability, cost, safety, aesthetics and ergonomics.

![The engineering design process, with feedback loops (Kumar Fig. 7-1).](diagram:design-process)`,
      },
      {
        id: 'plc',
        title: 'Product life cycle (§7.3)',
        body: md`> [!DEF] Product life cycle
> The stages a product passes through from launch to withdrawal, shown by an S-shaped sales curve: **introduction, growth, maturity, decline**.

| Phase | Sales and profit | Strategy |
|---|---|---|
| **Introduction** | Low sales, losses; high promotion cost | Build awareness, establish brand and quality, penetration or skimming price, selective distribution |
| **Growth** | Rapid sales rise, profits rise | Maintain quality, add features, widen distribution, promote to a broad audience, build brand preference |
| **Maturity** | Sales peak and level, profit peaks | Defend share, differentiate, cut cost, modify the product, find new markets and uses |
| **Decline** | Sales and profit fall | Cut cost, harvest, reduce range, replace or withdraw the product |

**Example**: a smartphone model: introduction (launch at premium price with heavy advertising), growth (rapid sales as reviews spread, more retailers), maturity (many competitors, price cuts, new colours), decline (newer model released, discounts, discontinued). Other examples: the film camera (decline), electric vehicles (growth), the ballpoint pen (maturity).

![Product life cycle: development, introduction, growth, maturity, decline (Kumar Fig. 7-2).](diagram:plc)`,
      },
    ],
    keyPoints: [
      'Design process: need → specification → concept generation and selection → detailed design → prototype and test → production.',
      'PLC phases: introduction, growth, maturity, decline, each with its own marketing strategy.',
      'Concurrent engineering = parallel, cross-functional design.',
    ],
    flashcards: [
      { id: 'fc-u7-pd1', front: 'Four stages of the product life cycle', back: 'Introduction, growth, maturity, decline.' },
      { id: 'fc-u7-pd2', front: 'Strategy in the growth phase', back: 'Maintain quality, add features, widen distribution, promote broadly, build brand preference.' },
      { id: 'fc-u7-pd3', front: 'Concurrent engineering', back: 'Design, manufacturing and marketing run in parallel with a cross-functional team to cut time to market.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u7-learning-curve',
    unitId: 'u7',
    title: 'Learning curve',
    summary: 'How unit time falls with cumulative output: the doubling rule, T_n = T_1 n^b and totals.',
    syllabusPhrases: ['Not on the syllabus: Nov 2024 Q2(c)'],
    coverage: 'missing',
    coverageNote: 'The learning curve is not in Kumar. The whole topic is written here as supplementary.',
    highlighted: true,
    refs: [],
    sections: [
      {
        id: 'lc',
        title: 'Learning curve (supplementary)',
        supplementary: true,
        body: md`> [!SUPP]
> Not in Kumar. Standard treatment.

> [!DEF] Learning curve
> As workers repeat a task, the time per unit **falls by a constant percentage every time cumulative output doubles**. An **80% learning curve** means the time for unit $2n$ is 80% of the time for unit $n$ (a 20% fall).

**Model (unit-time / Crawford form)**: $T_n = T_1\,n^{b}$ with $b = \dfrac{\ln(\text{learning rate})}{\ln 2}$. For 80%: $b = \ln0.8/\ln2 = -0.3219$.

**Doubling shortcut**: $T_1 = 10 \Rightarrow T_2 = 8,\ T_4 = 6.4,\ T_8 = 5.12$ h.

**Total time for the first N units**: $\sum_{n=1}^{N}T_1n^{b}$ (add the unit times), or approximately $\dfrac{T_1}{1+b}N^{1+b}$.

**Cumulative-average (Wright) form**: the *average* time of the first $N$ units is $T_1N^{b}$, so the total is $T_1N^{1+b}$.

**Uses**: estimating labour hours and cost for repeat orders, quoting, scheduling, setting standards for new jobs. **Limit**: the curve flattens; it applies mainly to manual, repetitive work.`,
      },
    ],
    keyPoints: [
      '80% learning curve: each doubling of cumulative output cuts the unit time by 20%.',
      'T_n = T₁ nᵇ with b = ln(rate)/ln 2.',
      'State which model (unit-time or cumulative-average) you use.',
    ],
    flashcards: [
      { id: 'fc-u7-lc1', front: '80% learning curve means', back: 'Unit time falls to 80% of its value each time cumulative output doubles.' },
      { id: 'fc-u7-lc2', front: 'Learning curve exponent b', back: 'b = ln(learning rate)/ln 2 (−0.322 for 80%).' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u7-lean',
    unitId: 'u7',
    title: 'Lean manufacturing and productivity',
    summary: 'The Toyota Production System idea, the seven wastes, the main lean tools and how they raise productivity.',
    syllabusPhrases: ['Not on the syllabus: Nov 2024 Q1(b)'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 8, section: '§8.4', pages: '160–166' }],
    sections: [
      {
        id: 'lean',
        title: 'Lean manufacturing (§8.4)',
        body: md`> [!DEF] Lean manufacturing
> A management philosophy from the **Toyota Production System**: any expenditure of resources on a **non-value-adding activity is waste** and must be eliminated. It combines tools such as **just-in-time (JIT), total quality management, total productive maintenance, kaizen**.

**Seven wastes (Kumar's list)**: **defects, overproduction, transportation, waiting, inventory, motion, processing** (over-processing).

**Key tools**: JIT and kanban (pull system), 5S, kaizen (continuous improvement), TPM, value-stream mapping, cellular layout, set-up time reduction (SMED), poka-yoke (mistake-proofing), standard work, visual management.

**How lean improves productivity in a production system**
- **Less waste** (waiting, motion, transport, defects) means the same inputs give more good output.
- **JIT / pull** cuts inventory and WIP, freeing capital and space and shortening lead time.
- **Cellular layout and balanced flow** reduce handling and idle time.
- **TPM and 5S** raise machine availability and quality.
- **Kaizen** keeps productivity rising through small, employee-driven improvements.
- Result: higher output per man-hour and per rupee of input, i.e. higher **partial and total productivity** (Unit 1).

![Kanban control: a card detaches when a machine takes material and signals the upstream machine to make more (Kumar Fig. 8-10).](diagram:kanban)`,
      },
    ],
    keyPoints: [
      'Lean = remove all non-value-adding waste (TPS).',
      'Seven wastes: defects, overproduction, transportation, waiting, inventory, motion, processing.',
      'Tools: JIT, kanban, 5S, kaizen, TPM, cellular layout, SMED, poka-yoke.',
    ],
    flashcards: [
      { id: 'fc-u7-ln1', front: 'Seven wastes of lean', back: 'Defects, overproduction, transportation, waiting, inventory, motion, processing.' },
      { id: 'fc-u7-ln2', front: 'Lean originated in', back: 'The Toyota Production System.' },
    ],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u7-centroid-2024',
    topicId: 'u7-facility-location',
    title: 'Centroid location for three clients (Nov 2024 Q3c)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`A company wants a new facility minimising transport cost based on its main clients. Client A: (2, 3), demand 50 units; Client B: (5, 7), demand 70; Client C: (1, 4), demand 30. Using the centroid method, find the optimal facility location.`,
    given: ['A (2,3) 50; B (5,7) 70; C (1,4) 30'],
    find: ['Coordinates (X*, Y*)'],
    approach: md`$X^* = \sum V_iX_i/\sum V_i$, $Y^* = \sum V_iY_i/\sum V_i$.`,
    steps: [
      { label: 'Total demand', work: md`$50+70+30 = 150$` },
      { label: 'X*', work: md`$\dfrac{50(2)+70(5)+30(1)}{150} = \dfrac{100+350+30}{150} = \dfrac{480}{150} = 3.2$` },
      { label: 'Y*', work: md`$\dfrac{50(3)+70(7)+30(4)}{150} = \dfrac{150+490+120}{150} = \dfrac{760}{150} = 5.07$` },
    ],
    answer: md`Optimal location $\approx (3.2,\ 5.07)$, pulled toward client B, the largest demand.`,
    concept: 'The centroid is the demand-weighted mean of the client coordinates.',
    checkNote: 'Recomputed independently.',
  },
  {
    id: 'ex-u7-ma-2024',
    topicId: 'u7-forecasting',
    title: 'Three-month moving average and error (Nov 2024 Q5c)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`Monthly sales (units): month 1 = 120, 2 = 150, 3 = 130, 4 = 160. Forecast month 5 with a 3-month moving average. If actual month-5 sales are 155, find the Mean Absolute Error for month 5.`,
    given: ['Sales 120, 150, 130, 160', 'Actual month 5 = 155'],
    find: ['F₅', 'MAE'],
    approach: md`Average of the last three actuals; error $=|D-F|$.`,
    steps: [
      { label: 'Forecast', work: md`$F_5 = \dfrac{150+130+160}{3} = \dfrac{440}{3} = 146.67$` },
      { label: 'Absolute error', work: md`$|155-146.67| = 8.33$` },
    ],
    answer: md`$F_5 = 146.7$ units; $\text{MAE} = 8.33$ units (about 5.4% of actual).`,
    concept: 'With one forecast the MAE equals that period\'s absolute error.',
    checkNote: 'Recomputed independently.',
  },
  {
    id: 'ex-u7-eoq-2024',
    topicId: 'u7-inventory',
    title: 'EOQ, number of orders and annual cost (Nov 2024 Q6c)',
    source: { kind: 'generated' },
    difficulty: 1,
    statement: md`Annual demand 10,000 units, ordering cost Rs 500 per order, holding cost Rs 10 per unit per year. Using the EOQ model find the optimal order quantity, the number of orders per year and the total annual inventory cost.`,
    given: ['D = 10,000', 'S = 500', 'H = 10'],
    find: ['Q*', 'N', 'Total annual cost'],
    approach: md`$Q^*=\sqrt{2DS/H}$, $N = D/Q^*$, $TC = \dfrac DQ S + \dfrac Q2H$.`,
    steps: [
      { label: 'EOQ', work: md`$Q^* = \sqrt{\dfrac{2(10000)(500)}{10}} = \sqrt{1{,}000{,}000} = 1000$ units` },
      { label: 'Orders per year', work: md`$N = 10000/1000 = 10$` },
      { label: 'Annual cost', work: md`Ordering $= 10\times500 = 5000$; holding $= (1000/2)\times10 = 5000$; $TC = \text{Rs }10{,}000$ (check: $\sqrt{2DSH} = \sqrt{2\cdot10^4\cdot500\cdot10}=10{,}000$)` },
    ],
    answer: md`$Q^*=1000$ units, 10 orders a year, total annual inventory cost **Rs 10,000** (ordering Rs 5000 + holding Rs 5000, equal at the optimum). If the purchase cost is included, add $D\times$ unit price.`,
    concept: 'At the EOQ, annual ordering cost equals annual holding cost.',
    checkNote: 'Recomputed independently.',
  },
  {
    id: 'ex-u7-learning-2024',
    topicId: 'u7-learning-curve',
    title: 'Learning curve: 8th unit and first eight units (Nov 2024 Q2c)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`The first unit takes 10 hours. The time per unit decreases by 20% every time the cumulative output doubles. Calculate the time to produce the 8th unit and the total time for the first 8 units.`,
    given: ['$T_1 = 10$ h', '80% learning curve'],
    find: ['T₈', 'Total of first 8 units'],
    approach: md`Doubling rule: $T_2 = 0.8T_1$, $T_4=0.8T_2$, $T_8=0.8T_4$. For the units in between use $T_n = T_1n^{b}$, $b=-0.3219$.`,
    steps: [
      { label: '8th unit (three doublings)', work: md`$T_8 = 10\times0.8^3 = 5.12$ h` },
      { label: 'Unit times', work: md`$T_1..T_8 = 10,\ 8,\ 7.02,\ 6.40,\ 5.96,\ 5.62,\ 5.35,\ 5.12$ h` },
      { label: 'Total of the first 8', work: md`$10+8+7.02+6.40+5.96+5.62+5.35+5.12 = 53.46$ h` },
    ],
    answer: md`8th unit: **5.12 h**. Total for the first 8 units: **about 53.5 h** (average 6.7 h per unit).`,
    concept: 'Unit time falls by 20% at each doubling; total is the sum of the unit times.',
    observations: ['If the problem were read as the cumulative-average (Wright) form, the average of the first 8 units would be 5.12 h and the total $8\\times5.12 = 40.96$ h. The wording "time required to produce each unit decreases" matches the unit-time form used here; mention the other reading in one line.'],
    checkNote: 'Recomputed independently: sum of 10·n^(−0.3219), n = 1..8, is 53.459.',
  },
  {
    id: 'ex-2-2',
    topicId: 'u7-facility-location',
    title: 'Warehouse location by the centroid method',
    source: { kind: 'textbook', ref: 'Example 2.2', page: 28 },
    difficulty: 1,
    statement: md`Annual shipping volumes and coordinates (km): Kolkata 7500 (280, 170); Faridabad 12,500 (180, 140); Nagpur 25,000 (130, 100); Raipur 5000 (120, 60). Find the warehouse location.`,
    given: ['Total volume 50,000'],
    find: ['X*, Y*'],
    approach: md`Centroid formulas.`,
    steps: [
      { label: 'ΣViXi and ΣViYi', work: md`$\sum V_iX_i = 82{,}00{,}000$; $\sum V_iY_i = 58{,}25{,}000$` },
      { label: 'Coordinates', work: md`$X^* = 8{,}200{,}000/50{,}000 = 164$; $Y^* = 5{,}825{,}000/50{,}000 = 116.5$` },
    ],
    answer: md`Warehouse at $(164,\ 116.5)$ km.`,
    concept: 'Weighted mean of coordinates by shipping volume.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u7-1', topicId: 'u7-inventory', type: 'mcq', difficulty: 1,
    prompt: md`At the economic order quantity`,
    options: ['ordering cost is less than holding cost', 'ordering cost equals holding cost', 'ordering cost is more than holding cost', 'there is no relation between them'],
    answer: 1, source: { kind: 'textbook', ref: 'MCQ 15', page: 128 },
    solution: md`The total of $\dfrac DQS + \dfrac Q2H$ is minimum when the two terms are equal, giving $Q^*=\sqrt{2DS/H}$.`,
  },
  {
    id: 'q-u7-2', topicId: 'u7-inventory', type: 'mcq', difficulty: 2,
    prompt: md`Consumption is 20 units per week and the lead time is two weeks. The reorder point is`,
    options: ['20 units', '40 units', '60 units', '80 units'],
    answer: 1, source: { kind: 'textbook', ref: 'MCQ 14', page: 128 },
    solution: md`Reorder point $= $ demand during lead time $= 20\times2 = 40$ units.`,
  },
  {
    id: 'q-u7-3', topicId: 'u7-inventory', type: 'mcq', difficulty: 1,
    prompt: md`In ABC analysis, class A items are`,
    options: ['many items of low value', 'few items of high annual value', 'items of medium value only', 'items with no demand'],
    answer: 1, source: { kind: 'generated' },
    solution: md`A items are about 10–20% of the items but 70–80% of the annual consumption value, so they get tight control.`,
  },
  {
    id: 'q-u7-4', topicId: 'u7-forecasting', type: 'mcq', difficulty: 1,
    prompt: md`The Delphi method is a`,
    options: ['quantitative time-series method', 'qualitative expert-opinion method', 'regression method', 'inventory model'],
    answer: 1, source: { kind: 'textbook', ref: 'Ch. 3', page: 53 },
    solution: md`Delphi collects anonymous forecasts from experts over several rounds: a qualitative method.`,
  },
  {
    id: 'q-u7-5', topicId: 'u7-layouts', type: 'mcq', difficulty: 1,
    prompt: md`Product layout is suitable for`,
    options: ['job-shop production', 'mass or continuous production', 'one-off ship building', 'small batch production'],
    answer: 1, source: { kind: 'textbook', ref: '§2.5.1', page: 31 },
    solution: md`Machines in a line in the sequence of operations suit high-volume standard products.`,
  },
  {
    id: 'q-u7-6', topicId: 'u7-product-design-plc', type: 'short', difficulty: 2,
    prompt: md`Explain the product design and development process. (Nov 2024 Q2a)`,
    source: { kind: 'generated' },
    solution: md`1. **Need identification**: market study and customer requirements.
2. **Specification**: function, performance, cost, standards.
3. **Concept generation and selection**: brainstorming, morphological chart, screening and scoring.
4. **Preliminary then detailed design**: layout, materials, tolerances, drawings; standardisation, simplification, modular design; ergonomic, aesthetic and economic checks.
5. **Prototype and testing**; feedback and redesign.
6. **Process planning and production**; launch and market feedback.

Concurrent engineering overlaps these stages with a cross-functional team to shorten time to market.`,
  },
  {
    id: 'q-u7-7', topicId: 'u7-product-design-plc', type: 'short', difficulty: 2,
    prompt: md`Discuss the product life cycle with an example. (Nov 2024 Q2b)`,
    source: { kind: 'generated' },
    solution: md`The PLC is the S-shaped sales history of a product in four phases. **Introduction**: low sales, losses, heavy promotion, build awareness. **Growth**: rapid sales and profit growth; add features, widen distribution. **Maturity**: sales peak and level; competition and price pressure; differentiate and cut cost. **Decline**: sales fall; harvest or withdraw.

Example: a smartphone model is launched at a premium price (introduction), sells fast as reviews spread (growth), faces many rivals and price cuts (maturity) and is discounted and discontinued when a new model arrives (decline).`,
  },
  {
    id: 'q-u7-8', topicId: 'u7-layouts', type: 'long', difficulty: 2,
    prompt: md`Compare and contrast product layout, process layout and fixed-position layout. When is each most appropriate? (Nov 2024 Q3b)`,
    source: { kind: 'textbook', ref: '§2.5.1–2.5.5', page: 31 },
    solution: md`**Product layout**: machines in a line in the sequence of operations. *Advantages*: low handling cost, easy automation, short manufacturing time, simple PPC, unskilled labour. *Limitations*: inflexible, special machines, line stops on one breakdown, boredom. *Use*: mass and continuous production of standard, high-demand products.

**Process layout**: machines grouped by function. *Advantages*: flexible, lower investment, varied skilled work. *Limitations*: backtracking, long handling, waiting, complex PPC, higher wages. *Use*: job shop and batch, make-to-order, variable demand.

**Fixed-position layout**: product stays, men and machines come to it. *Advantages*: less movement and damage of the work, no re-arrangement. *Limitations*: skilled workers, equipment movement, complex coordination. *Use*: very large or fragile products: ships, aircraft, bridges.`,
  },
  {
    id: 'q-u7-9', topicId: 'u7-forecasting', type: 'long', difficulty: 2,
    prompt: md`Differentiate between qualitative and quantitative forecasting methods. Describe the primary characteristics of each and when each is most appropriate. (Nov 2024 Q5a)`,
    source: { kind: 'generated' },
    solution: md`**Qualitative**: based on judgement, opinion and experience (Delphi, executive consensus, sales-force composite, market survey). *Characteristics*: subjective, quick, needs no historical data. *Use*: new products or technology, long-range or strategic forecasts.

**Quantitative**: based on numerical data and a model: *time series* (moving average, exponential smoothing, trend and seasonal) and *causal* (regression). *Characteristics*: objective, repeatable, measurable error (MAD). *Use*: existing products with stable history, short and medium range.

Often combined: model forecast adjusted by expert judgement.`,
  },
  {
    id: 'q-u7-10', topicId: 'u7-inventory', type: 'long', difficulty: 2,
    prompt: md`Why is inventory management crucial for industrial operations? What are the impacts of understocking and overstocking? (Nov 2024 Q6a)`,
    source: { kind: 'textbook', ref: '§6.1', page: 108 },
    solution: md`Inventory decouples supply and demand and the stages of production; too little or too much both cost money.

**Operational efficiency**: steady flow without stoppages. **Customer satisfaction**: product available on time. **Cost control**: balance of ordering, holding and shortage cost.

**Understocking**: stock-outs, idle machines and labour, delayed delivery, lost sales and customers, expensive emergency orders (a car line stops for want of one part). **Overstocking**: capital tied up, storage, insurance and handling cost, obsolescence, spoilage and damage (unsold seasonal garments, expired food).`,
  },
  {
    id: 'q-u7-11', topicId: 'u7-inventory', type: 'numerical', difficulty: 2,
    prompt: md`Annual demand 4800 units, ordering cost Rs 200, holding cost Rs 6 per unit per year. Find the EOQ, number of orders and total annual cost.`,
    source: { kind: 'generated' },
    solution: md`$Q^*=\sqrt{2(4800)(200)/6} = \sqrt{320000} = 565.7 \approx 566$ units. $N = 4800/565.7 = 8.5$ orders per year. $TC = \sqrt{2DSH} = \sqrt{2(4800)(200)(6)} = \sqrt{11{,}520{,}000} = $ **Rs 3394**.`,
  },
  {
    id: 'q-u7-12', topicId: 'u7-forecasting', type: 'numerical', difficulty: 2,
    prompt: md`Demand: 100, 110, 120, 130. Forecast period 5 by a 2-period moving average. If actual is 140 what is the error?`,
    source: { kind: 'generated' },
    solution: md`$F_5 = (120+130)/2 = 125$. Error $= 140-125 = 15$ (absolute error 15). The model lags the upward trend, so it under-forecasts.`,
  },
  {
    id: 'q-u7-13', topicId: 'u7-learning-curve', type: 'numerical', difficulty: 2,
    prompt: md`With a 90% learning curve and $T_1 = 20$ h, find $T_4$.`,
    source: { kind: 'generated' },
    solution: md`Two doublings: $T_2 = 0.9\times20 = 18$ h, $T_4 = 0.9\times18 = 16.2$ h.`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u7-centroid', topicId: 'u7-facility-location', name: 'Centroid location',
    latex: md`X^* = \frac{\sum V_iX_i}{\sum V_i},\qquad Y^* = \frac{\sum V_iY_i}{\sum V_i}`,
    vars: [{ sym: md`V_i`, meaning: 'demand or volume of market i', unit: 'units' }, { sym: md`X_i,\,Y_i`, meaning: 'coordinates of market i', unit: 'km' }],
    conditions: 'Transport cost ∝ distance × volume.', meaning: 'Demand-weighted mean position.', important: true,
    ref: { chapter: 2, section: '§2.3', pages: '27' },
  },
  {
    id: 'f-u7-eoq', topicId: 'u7-inventory', name: 'Economic order quantity',
    latex: md`Q^* = \sqrt{\frac{2DS}{H}},\quad N=\frac{D}{Q^*},\quad TC = \frac DQS+\frac Q2H = \sqrt{2DSH}`,
    vars: [{ sym: md`D`, meaning: 'annual demand', unit: 'units/yr' }, { sym: md`S`, meaning: 'ordering cost per order', unit: 'Rs' }, { sym: md`H`, meaning: 'holding cost per unit per year', unit: 'Rs' }],
    conditions: 'Constant demand, instantaneous supply, no shortage, no discount.', meaning: 'Order size minimising ordering + holding cost.', important: true,
    ref: { chapter: 6, section: '§6.5.1', pages: '113' },
  },
  {
    id: 'f-u7-rop', topicId: 'u7-inventory', name: 'Reorder point',
    latex: md`ROP = d\,L \;(+\ \text{safety stock})`,
    vars: [{ sym: md`d`, meaning: 'demand per period', unit: 'units' }, { sym: md`L`, meaning: 'lead time', unit: 'periods' }],
    conditions: 'Constant demand and lead time (plus safety stock for variability).', meaning: 'Stock level at which to reorder.',
    ref: { chapter: 6, section: '§6.6', pages: '123' },
  },
  {
    id: 'f-u7-sma', topicId: 'u7-forecasting', name: 'Moving average and MAD',
    latex: md`F_{t+1} = \frac1n\sum_{i=0}^{n-1}D_{t-i},\qquad \text{MAD} = \frac1n\sum|D_t-F_t|`,
    vars: [{ sym: md`n`, meaning: 'number of periods averaged', unit: '' }],
    conditions: 'Next-period forecast only.', meaning: 'Smoothed forecast and its average absolute error.', important: true,
    ref: { chapter: 3, section: '§3.3–3.4', pages: '56, 69' },
  },
  {
    id: 'f-u7-es', topicId: 'u7-forecasting', name: 'Exponential smoothing',
    latex: md`F_{t+1} = F_t + \alpha\,(D_t - F_t)`,
    vars: [{ sym: md`\alpha`, meaning: 'smoothing constant, 0 < α < 1', unit: '' }],
    conditions: 'No strong trend or seasonality.', meaning: 'Each forecast corrects the last by a share of its error.',
    ref: { chapter: 3, pages: '57–60' },
  },
  {
    id: 'f-u7-learn', topicId: 'u7-learning-curve', name: 'Learning curve',
    latex: md`T_n = T_1\,n^{b},\qquad b = \frac{\ln(\text{rate})}{\ln 2}`,
    vars: [{ sym: md`T_n`, meaning: 'time for the n-th unit', unit: 'h' }, { sym: md`b`, meaning: 'learning exponent (−0.322 for 80%)', unit: '' }],
    conditions: 'Unit-time (Crawford) form.', meaning: 'Unit time falls by (1 − rate) at each doubling of output.', important: true,
  },
]
