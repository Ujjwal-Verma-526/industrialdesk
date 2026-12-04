import type { Formula, Question, Topic, WorkedExample } from '../types'

const md = String.raw

/* =============================================================================
 * UNIT 4 · Quality engineering (Kumar Ch. 22 pp. 496–525, Ch. 23 pp. 526–581)
 * ========================================================================== */

export const topics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    id: 'u4-quality-concept',
    unitId: 'u4',
    title: 'Quality concept, TQM and the seven quality tools',
    summary: 'Definitions and dimensions of quality, planning/assurance/control, the gurus, TQM and PDCA, and the seven basic tools.',
    syllabusPhrases: ['Quality concept'],
    coverage: 'full',
    refs: [{ chapter: 22, section: '§22.1–22.10', pages: '496–516' }],
    sections: [
      {
        id: 'definitions',
        title: 'What quality means (§22.1–22.5)',
        body: md`Quality is relative and multifaceted. Approaches: **fitness for use** (user-based), **conformance to requirements** (manufacturer-based), **degree of preference** (value-based), **degree of excellence** (transcendent).

- **Quality of design**: how tight and suitable the specifications are.
- **Quality of conformance**: how well the product matches the design specification.
- **Quality control**: observing actual performance, comparing with a standard and taking corrective action if there is a deviation.

**Dimensions for goods**: performance, features, reliability, conformance, durability, serviceability, aesthetics, perceived quality. **Five dimensions of service quality** (Parasuraman, Zeithaml, Berry): **reliability, responsiveness, assurance, empathy, tangibles**.

**Quality planning** builds the quality parameters in before production (identify customer requirements, list deliverables, set criteria and standards, agree targets). **Quality assurance** is the planned, systematic activity that gives confidence the requirements will be met. **Quality control** checks the product and process against standards and corrects deviations.`,
      },
      {
        id: 'tqm',
        title: 'TQM and PDCA (§22.9)',
        body: md`**TQM** features: **customer focus** (external and internal customers), **continuous improvement (kaizen)**, **employee empowerment**, **benchmarking**, **team approach**.

**PDCA cycle** (Shewhart cycle, Deming wheel): **Plan** (study the process, find problems, plan the improvement) → **Do** (implement, usually on a small scale) → **Check** (measure the results against the plan) → **Act** (standardise what works, or start again).

**Gurus**: Shewhart (control charts, "grandfather of quality control"), Deming (14 points, "father of quality control", Deming Prize 1951), Juran (quality trilogy, 1954 Japan), Feigenbaum (TQM), Crosby (zero defects), Taguchi (loss function), Ishikawa (cause-and-effect diagram, quality circles).`,
      },
      {
        id: 'tools',
        title: 'Seven basic quality tools (§22.10)',
        body: md`| Tool | Use |
|---|---|
| **Histogram** | Frequency bar chart; shows the distribution pattern of observations |
| **Pareto diagram** | Items ranked by contribution (the vital few, 80:20); prioritise problems |
| **Check sheet** | Simple form to collect data (defect tally) |
| **Flowchart** | Steps of a process; finds blockages and unnecessary steps |
| **Scatter diagram** | Relationship between two variables (positive, negative, none) |
| **Cause-and-effect (Ishikawa, fishbone)** | Causes of a problem under major branches (man, machine, material, method, environment) |
| **Control chart** | Plots a sample statistic against limits to separate chance from assignable variation |`,
      },
    ],
    keyPoints: [
      'Quality = fitness for use / conformance to specification; quality of design vs quality of conformance.',
      'Service quality: reliability, responsiveness, assurance, empathy, tangibles.',
      'PDCA = Plan, Do, Check, Act (never-ending improvement).',
      'Seven tools: histogram, Pareto, check sheet, flowchart, scatter, cause-effect, control chart.',
    ],
    flashcards: [
      { id: 'fc-u4-qc1', front: 'Quality of design vs quality of conformance', back: 'Design: how suitable and tight the specification is. Conformance: how well the product matches that specification.' },
      { id: 'fc-u4-qc2', front: 'PDCA', back: 'Plan, Do, Check, Act: the continuous improvement cycle (Shewhart cycle / Deming wheel).' },
      { id: 'fc-u4-qc3', front: 'Five service-quality dimensions', back: 'Reliability, responsiveness, assurance, empathy, tangibles.' },
      { id: 'fc-u4-qc4', front: 'Ishikawa diagram is also called', back: 'Cause-and-effect or fishbone diagram.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u4-quality-costs',
    unitId: 'u4',
    title: 'Costs of quality',
    summary: 'Prevention, appraisal, internal failure and external failure costs, and the trade-off that gives an optimum quality level.',
    syllabusPhrases: ['Quality concept and costs'],
    coverage: 'full',
    refs: [{ chapter: 22, section: '§22.6', pages: '499–501' }],
    sections: [
      {
        id: 'costs',
        title: 'Four categories (§22.6)',
        body: md`Cost of quality = **quality control costs (cost of conformance)** + **quality failure costs (cost of non-conformance)**.

| Category | What it is | Examples |
|---|---|---|
| **Prevention** (control) | Stop poor quality occurring | Quality planning, product and process design, training, documentation, quality data analysis |
| **Appraisal** (control) | Measure quality | Incoming material inspection and testing, product inspection, audits, keeping test equipment calibrated |
| **Internal failure** | Defects found **before** shipment | Scrap, rework, re-inspection, downtime, yield loss |
| **External failure** | Defects found **at the customer** | Complaints, returns, warranty, recalls, product-liability, lost sales and goodwill |

**Trade-off**: as quality conformance moves toward 100%, prevention and appraisal costs **rise** while failure costs **fall**. The **total cost curve has a minimum**: the optimum quality level.

> [!NOTE]
> External failures cost the most, because of damage to reputation. Spending on prevention is normally the cheapest way to cut total cost.

![Optimum cost of quality: failure cost falls and appraisal-plus-prevention cost rises with conformance (Kumar Fig. 22-1).](diagram:cost-of-quality)`,
      },
    ],
    keyPoints: [
      'Four costs: prevention, appraisal, internal failure, external failure.',
      'Control costs (prevention + appraisal) rise with quality; failure costs fall with quality; total cost has an optimum.',
      'External failure is the most damaging.',
    ],
    flashcards: [
      { id: 'fc-u4-cq1', front: 'Four costs of quality', back: 'Prevention, appraisal, internal failure, external failure.' },
      { id: 'fc-u4-cq2', front: 'Which quality costs rise as conformance → 100%?', back: 'Prevention and appraisal. Failure costs fall.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u4-control-charts-variables',
    unitId: 'u4',
    title: 'Statistical quality control and X̄–R control charts',
    summary: 'Sources of variation, chance vs assignable causes, steps to build X̄ and R charts, limits with A₂, D₃, D₄, patterns that signal out of control and their causes.',
    syllabusPhrases: ['statistical quality control', 'statistical control limits', 'Process control and control charts for both attributes and variable data'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 23, section: '§23.1–23.7', pages: '526–540' }],
    sections: [
      {
        id: 'variation',
        title: 'Variation and the purpose of a control chart (§23.1–23.2)',
        body: md`Shewhart (1920s) developed the control chart to monitor process variation. A chart plots a sample statistic against the sample number with a **centre line** and an **upper and lower control limit (UCL, LCL)**.

- **Chance causes**: unavoidable, many small effects; a process with only chance causes is **in statistical control**.
- **Assignable causes**: specific, identifiable and avoidable (worn tool, new operator, bad material); a point beyond the limits, or a non-random pattern, signals one.

**Five sources of variation**: process (tool wear, vibration), materials, environment, operators, inspection. **Three types**: within-piece, piece-to-piece, time-to-time.

**Choosing the subgroup (§23.3)**: larger subgroups give tighter limits and a more sensitive chart but cost more; for expensive destructive tests use 2 or 3; averages are nearly normal once $n \ge 4$; use the S chart instead of R above $n \approx 10$–12.`,
      },
      {
        id: 'xbar-r',
        title: 'X̄ and R chart: steps and limits (§23.4)',
        body: md`For measurable data (length, weight), subgroups of size 2 to 15.

1. Collect data in subgroups (g subgroups of size n).
2. Subgroup mean $\bar X_j$ and range $R_j = X_{max}-X_{min}$.
3. **Grand mean** $\bar{\bar X} = \dfrac{\sum \bar X_j}{g}$ (centre line of the X̄ chart) and **mean range** $\bar R = \dfrac{\sum R_j}{g}$ (centre line of the R chart).
4. Limits:

$$UCL_{\bar X} = \bar{\bar X} + A_2\bar R,\qquad LCL_{\bar X} = \bar{\bar X} - A_2\bar R$$
$$UCL_R = D_4\bar R,\qquad LCL_R = D_3\bar R$$

($A_2 = 3/(d_2\sqrt n)$, $D_4 = 1+3d_3/d_2$, $D_3 = 1-3d_3/d_2$; for $n\le 6$, $D_3 = 0$.)

| n | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 10 |
|---|---|---|---|---|---|---|---|---|
| A₂ | 1.880 | 1.023 | 0.729 | 0.577 | 0.483 | 0.419 | 0.373 | 0.308 |
| D₃ | 0 | 0 | 0 | 0 | 0 | 0.076 | 0.136 | 0.223 |
| D₄ | 3.267 | 2.574 | 2.282 | 2.114 | 2.004 | 1.924 | 1.864 | 1.777 |

5. Plot both charts. If points are out of control, find the assignable causes, **discard those subgroups** and compute **revised limits** from the rest.

> [!EXAM] Read the question's constants
> The question gives A₂, D₃, D₄ (the Nov/Dec 2025 paper gives n = 5, A₂ = 0.58, D₃ = 0, D₄ = 2.115). Use exactly those. Always check the **R chart first**: the X̄ limits are only meaningful if the range is in control.

**Objectives**: improve quality, find process capability, give information for specification decisions and for decisions on the product being made.

![Presentation of an X-bar chart: centre line and control limits (Kumar Fig. 23-1).](diagram:xbar-chart)

![Presentation of an R chart (Kumar Fig. 23-2).](diagram:r-chart)`,
      },
      {
        id: 'patterns',
        title: 'In control, out of control, and the patterns (§23.6–23.7)',
        body: md`**In control**: about two-thirds of points near the centre line, a few near the limits, points on both sides of the centre line, **no point beyond the limits**.

**Out-of-control signals (interpretation of the pattern)**: one or more points outside the limits; **7 or more consecutive points on one side** of the centre line; **6 points steadily rising or falling (trend)**; **14 points alternating up and down**; 2 of 3 points in the outer third; 15 points in a row in the centre third (stratification, too good to be true); 8 points on both sides of the centre third (mixture).

| Pattern | X̄ chart causes | R chart causes |
|---|---|---|
| **Jump in level** | Setting change, new operator, different material, minor machine failure | Inexperienced operator, sudden increase in gear play, more variation in raw material |
| **Trend** | Tool and die wear, gradual deterioration, viscosity change, chip build-up | Worker skill improving or tiring, material becoming more uniform |
| **Cycles** | Seasonal material, temperature and humidity, periodic rotation of operators | Operator fatigue, breaks, lubrication cycle |
| **Two populations** | Different machines or materials on one chart, different test equipment | Different workers or suppliers on one chart |
| **Mistakes** | Gauge out of calibration, calculation or sampling errors | |

**Advantages of a process in control**: less variation, fewer inspection samples, the process capability ($6\sigma$) can be attained and used for specification decisions.

![A process out of control: a point beyond the limits signals an assignable cause (Kumar Fig. 23-8).](diagram:out-of-control)

![Patterns of data that signal an out-of-control process (Kumar Fig. 23-9).](diagram:control-patterns)`,
      },
    ],
    keyPoints: [
      'Chart = centre line + UCL + LCL. In control = only chance causes. Out of control = assignable cause present.',
      'X̄ limits: X̿ ± A₂R̄. R limits: UCL = D₄R̄, LCL = D₃R̄ (D₃ = 0 for n ≤ 6).',
      'Out-of-control signals: point beyond limit, 7 on one side, 6 trending, 14 alternating, cycles, two populations.',
      'Discard out-of-control subgroups and recalculate to revise the limits.',
    ],
    misconceptions: [
      'Control limits are not specification limits: control limits come from the data; specification limits come from the designer (next topic).',
      'A point inside the limits is not automatically fine: a systematic pattern also means out of control.',
    ],
    flashcards: [
      { id: 'fc-u4-cv1', front: 'X-bar chart limits', back: 'Centre X̿ (grand mean); UCL, LCL = X̿ ± A₂R̄.' },
      { id: 'fc-u4-cv2', front: 'R chart limits', back: 'UCL = D₄R̄; LCL = D₃R̄ (D₃ = 0 for n ≤ 6).' },
      { id: 'fc-u4-cv3', front: 'Chance vs assignable cause', back: 'Chance: unavoidable, natural. Assignable: identifiable and removable (tool wear, operator, material).' },
      { id: 'fc-u4-cv4', front: 'Seven points in a row on one side of the centre line means', back: 'Out of control: a shift in the process level (non-random pattern).' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u4-process-capability',
    unitId: 'u4',
    title: 'Specification limits and process capability',
    summary: 'Control limits versus specification limits, the three cases of process spread against tolerance, Cp, and σ estimated from R̄/d₂ or S̄/c₄.',
    syllabusPhrases: ['Concept of specification limits', 'process capability'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 23, section: '§23.8–23.9', pages: '540–542' }],
    sections: [
      {
        id: 'limits',
        title: 'Control limits versus specification limits (§23.8)',
        body: md`- **Control limits** come from the process itself (subgroup averages); they show what the process **is doing**.
- **Specification limits (U, L)** are the permissible tolerance set by the designer or customer; they show what it **should do**.

The **process spread** is $6\sigma$ (the natural spread, equal to UCL − LCL when computed for individuals). Compare it with the tolerance $U-L$:

| Case | Condition | Meaning |
|---|---|---|
| I | $6\sigma < U-L$ | Desirable: no defectives produced |
| II | $6\sigma = U-L$ | Alarming: no defectives now, but any shift produces some; correct assignable causes at once |
| III | $6\sigma > U-L$ | Undesirable: some defectives will be produced |

**Central limit theorem**: sample averages tend to be normal when $n \ge 4$, even for a non-normal population; $z = (\bar X - \mu)/(\sigma/\sqrt n)$.

![Control limits against specification limits for 6σ less than, equal to and greater than U − L (Kumar Fig. 23-10).](diagram:spec-limits)`,
      },
      {
        id: 'capability',
        title: 'Process capability and Cp (§23.9)',
        body: md`**Process capability** is the natural spread $6\sigma_0$ of a process in control, achieved without extra investment.

$$\sigma_0 = \frac{\bar R}{d_2}\quad\text{or}\quad\sigma_0=\frac{\bar S}{c_4},\qquad C_p = \frac{U-L}{6\sigma_0}$$

Kumar's quick method: take 20 subgroups of 4 (80 readings), find $\bar S$, then $\sigma_0 = \bar S/c_4$ ($c_4 = 0.9213$ for $n=4$).

| $C_p$ | Reading |
|---|---|
| $> 1$ | Process spread fits inside the tolerance (capable) |
| $= 1$ | Just fits; no margin |
| $< 1$ | Process cannot meet the specification |

> [!SUPP] Cpk
> $C_p$ ignores centring. $C_{pk} = \min\left(\dfrac{U-\mu}{3\sigma},\dfrac{\mu-L}{3\sigma}\right)$ accounts for an off-centre mean; $C_{pk}\le C_p$ with equality when centred. Not in Kumar; add it in a "process capability" short note.

**Short note: process capability (Nov/Dec 2025 Q6(ii), 2 marks)**: natural spread $6\sigma$ of a stable process; compared with $U-L$ by $C_p$; $C_p\ge 1.33$ is usually considered good; found from X̄–R charts via $\sigma=\bar R/d_2$; low $C_p$ means reduce variation or widen tolerance.`,
      },
    ],
    keyPoints: [
      'Control limits describe the process; specification limits describe the requirement. They are independent.',
      'Capability = 6σ. Cp = (U − L)/6σ. Cp > 1 capable, < 1 not capable.',
      'σ estimated by R̄/d₂ or S̄/c₄.',
      'Three cases: 6σ < U − L (good), = (alarming), > (defectives produced).',
    ],
    misconceptions: ['A process in statistical control can still be incapable: it can be stable but have a spread wider than the tolerance (Example 23.3: Cp = 0.788).'],
    flashcards: [
      { id: 'fc-u4-pc1', front: 'Cp formula', back: 'Cp = (U − L) / 6σ' },
      { id: 'fc-u4-pc2', front: 'Estimate σ from the mean range', back: 'σ = R̄ / d₂ (or S̄ / c₄ from the mean standard deviation).' },
      { id: 'fc-u4-pc3', front: 'Control vs specification limits', back: 'Control limits: from the data, what the process is doing. Specification: from the designer, what it should do.' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u4-attribute-charts',
    unitId: 'u4',
    title: 'Control charts for attributes: p, np, c and u',
    summary: 'Defects versus defectives, and the p, np, c and u charts with their limits.',
    syllabusPhrases: ['control charts for both attributes and variable data'],
    coverage: 'full',
    refs: [{ chapter: 23, section: '§23.11–23.12', pages: '542–553' }],
    sections: [
      {
        id: 'attributes',
        title: 'Attributes, defects and defectives (§23.11)',
        body: md`**Attributes** are pass/fail characteristics counted, not measured (colour, scratches, missing parts, go/no-go gauge results). A **defect** is one failure of one characteristic; a **defective** is a whole item that has one or more defects.

| Chart | Plots | Distribution | Centre | Limits |
|---|---|---|---|---|
| **p chart** | fraction defective | binomial | $\bar p$ | $\bar p \pm 3\sqrt{\bar p(1-\bar p)/n}$ |
| **np chart** | number defective (constant $n$) | binomial | $n\bar p$ | $n\bar p \pm 3\sqrt{n\bar p(1-\bar p)}$ |
| **c chart** | count of defects in a constant unit | Poisson | $\bar c$ | $\bar c \pm 3\sqrt{\bar c}$ |
| **u chart** | defects per unit (variable unit size) | Poisson | $\bar u$ | $\bar u \pm 3\sqrt{\bar u/n}$ |

with $\bar p = \dfrac{\sum np}{\sum n}$ and $\bar c = \dfrac{\sum c}{g}$. If LCL is negative, take it as 0. Revised limits: discard out-of-control subgroups and recalculate.

**Variable subgroup size** for the p chart: compute limits individually for each subgroup, or use the limits of the average size when the sizes are within about 25% of each other.

**When to use**: attributes are used when variables charts are impractical (many characteristics per product, or measurement is costly). The p chart can cover the whole product and compare operators, work centres and departments.`,
      },
    ],
    keyPoints: [
      'p chart: fraction defective, UCL/LCL = p̄ ± 3√(p̄(1−p̄)/n). np chart: number defective.',
      'c chart: defects per constant unit, c̄ ± 3√c̄. u chart: defects per unit, ū ± 3√(ū/n).',
      'p and np are binomial; c and u are Poisson.',
      'Negative LCL → 0.',
    ],
    flashcards: [
      { id: 'fc-u4-ac1', front: 'Defect vs defective', back: 'A defect is one failing characteristic; a defective is a whole item with one or more defects.' },
      { id: 'fc-u4-ac2', front: 'p chart limits', back: 'p̄ ± 3√(p̄(1 − p̄)/n)' },
      { id: 'fc-u4-ac3', front: 'c chart limits', back: 'c̄ ± 3√c̄' },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    id: 'u4-acceptance-sampling',
    unitId: 'u4',
    title: 'Acceptance sampling: single and double sampling',
    summary: 'Lot-by-lot sampling, single and double sampling plans, the OC curve, risks, AOQ and ASN.',
    syllabusPhrases: ['Acceptance Sampling- Single and double sampling'],
    coverage: 'full',
    highlighted: true,
    refs: [{ chapter: 23, section: '§23.14–23.21', pages: '555–573' }],
    sections: [
      {
        id: 'basics',
        title: 'Why and how (§23.14–23.15)',
        body: md`**Acceptance sampling** decides whether to accept or reject a **lot** from a **sample**, instead of inspecting every item. Used when testing is destructive or costly, inspection is repetitive and tiring, or no control chart is available.

**Advantages**: cheaper (fewer inspections), less handling damage, suits destructive testing, lot-by-lot decisions instead of piece-by-piece, motivates the supplier to improve quality. **Limitation**: risk of accepting bad lots and rejecting good ones.

**Lots must be homogeneous** (same machine, operator, material) and as large as practical; samples are drawn **at random**.

**Types**: single, double and multiple sampling plans.`,
      },
      {
        id: 'single',
        title: 'Single sampling plan (N, n, c)',
        body: md`Take **one** random sample of size $n$ from a lot of size $N$ and count the defectives $d$:

- $d \le c$ (acceptance number) → **accept** the lot.
- $d > c$ → **reject** the lot.

Decision from one sample only. ASN $= n$.`,
      },
      {
        id: 'double',
        title: 'Double sampling plan (n₁, n₂, c₁, c₂, r₁)',
        body: md`Take a first sample $n_1$ with $d_1$ defectives:

- $d_1 \le c_1$ → **accept**.
- $d_1 \ge r_1$ (exceeds the rejection number) → **reject**.
- $c_1 < d_1 < r_1$ → take a **second sample** $n_2$; with total $d_1+d_2$: if $\le c_2$ **accept**, otherwise **reject**.

**Why double?** A clearly good or clearly bad lot is decided on the small first sample, so the **average sample number is lower** than a single plan with the same protection; the second chance is also psychologically acceptable to the supplier. **Costs**: more complex to administer.

$$ASN_{DS} = n_1 + (1-P_1)\,n_2,\qquad P_1 = P(\text{decision on first sample})$$`,
      },
      {
        id: 'oc',
        title: 'OC curve, risks, AOQ (§23.15–23.19)',
        body: md`The **operating characteristic (OC) curve** plots the **probability of acceptance $P_a$** against lot quality $p_0$ (fraction defective). For small $p_0$ and large $n$, use the **Poisson** approximation:

$$P_a = P(d\le c) = \sum_{k=0}^{c}\frac{e^{-np_0}(np_0)^k}{k!}$$

- **Producer's risk $\alpha$**: probability that a **good** lot (quality AQL) is rejected, usually 5% ($P_a = 0.95$ at AQL).
- **Consumer's risk $\beta$**: probability that a **bad** lot (quality LTPD) is accepted, usually 10%.
- **Steeper curve** = better discrimination: increases with larger $n$ and smaller $c$.

**AOQ** (average outgoing quality, with rectification of rejected lots): $AOQ \approx p_0\,P_a$. Its maximum over $p_0$ is the **AOQL**, the worst average quality that can leave inspection.

**ATI** (average total inspection) $= n + (1-P_a)(N-n)$.

**Rejected lots** should be returned to the producer for rectification.

![OC curve for a single sampling plan (Kumar Fig. 23-18).](diagram:oc-curve)

![OC curve of 100 per cent inspection and the producer’s and consumer’s risks (Kumar Figs. 23-28, 23-29).](diagram:oc-risks)`,
      },
    ],
    keyPoints: [
      'Single plan: n, c. Accept if d ≤ c. Double plan: n₁, c₁, r₁, n₂, c₂.',
      'Double sampling reduces the average sample number for very good or very bad lots.',
      'OC curve: Pa versus p₀; Pa from the Poisson (or binomial) distribution; steeper for larger n, smaller c.',
      'Producer\'s risk α at AQL (5%); consumer\'s risk β at LTPD (10%).',
      'AOQ ≈ p₀·Pa; AOQL is its maximum.',
    ],
    flashcards: [
      { id: 'fc-u4-as1', front: 'Single sampling plan decision rule', back: 'Inspect n items. Accept the lot if defectives d ≤ c, otherwise reject.' },
      { id: 'fc-u4-as2', front: 'When is the second sample taken in double sampling?', back: 'When c₁ < d₁ < r₁ (neither accept nor reject on the first sample).' },
      { id: 'fc-u4-as3', front: 'Producer\'s vs consumer\'s risk', back: 'Producer\'s α: a good lot rejected. Consumer\'s β: a bad lot accepted.' },
      { id: 'fc-u4-as4', front: 'AOQ formula', back: 'AOQ ≈ p₀ · Pa (with rectification of rejected lots).' },
      { id: 'fc-u4-as5', front: 'Why prefer double to single sampling?', back: 'Lower average sample number for clearly good or bad lots, with similar protection.' },
    ],
  },
]

export const examples: WorkedExample[] = [
  {
    id: 'ex-u4-xbar-2025',
    topicId: 'u4-control-charts-variables',
    title: 'Mean chart for ten samples of five (Nov/Dec 2025 Q2c)',
    source: { kind: 'generated' },
    difficulty: 2,
    statement: md`Sample means and ranges for ten samples of size 5: $\bar X$ = 43, 49, 37, 44, 45, 37, 51, 46, 43, 47 and $R$ = 5, 6, 5, 7, 7, 4, 8, 6, 9, 6. Draw the mean chart and comment on the state of control. Given $n=5$, $A_2 = 0.58$, $D_3 = 0$, $D_4 = 2.115$.`,
    given: ['g = 10 samples, n = 5', 'A₂ = 0.58, D₃ = 0, D₄ = 2.115'],
    find: ['Centre line and limits of the X̄ chart', 'State of control'],
    approach: md`$\bar{\bar X} = \sum\bar X/g$, $\bar R = \sum R/g$, limits $\bar{\bar X}\pm A_2\bar R$. Check R chart too.`,
    steps: [
      { label: 'Grand mean', work: md`$\bar{\bar X} = \dfrac{43+49+37+44+45+37+51+46+43+47}{10} = \dfrac{442}{10} = 44.2$` },
      { label: 'Mean range', work: md`$\bar R = \dfrac{5+6+5+7+7+4+8+6+9+6}{10} = \dfrac{63}{10} = 6.3$` },
      { label: 'X̄ limits', work: md`$UCL = 44.2 + 0.58(6.3) = 44.2+3.654 = 47.85$; $\;LCL = 44.2 - 3.654 = 40.55$` },
      { label: 'R chart limits (check variability first)', work: md`$UCL_R = 2.115(6.3) = 13.32$; $LCL_R = 0$. Largest range is 9 < 13.32: **R chart is in control**.` },
      { label: 'Plot and compare', work: md`Sample 2 (49) and sample 7 (51) are **above** 47.85. Samples 3 (37) and 6 (37) are **below** 40.55. Samples 1, 4, 5, 8, 9, 10 (43, 44, 45, 46, 43, 47) are inside.` },
    ],
    answer: md`Centre line 44.2; UCL 47.85; LCL 40.55. **Four points (samples 2, 3, 6, 7) fall outside the limits, so the process mean is out of control** although the spread (R chart) is in control. Look for assignable causes (setting changes, different operators or material, tool wear). Discard the four subgroups and recompute revised limits: $\bar{\bar X}_0 = 268/6 = 44.67$, $\bar R_0 = 40/6 = 6.67$, giving $UCL = 48.53$, $LCL = 40.80$.`,
    concept: 'Range in control but mean out of control: the process is stable in spread but its average is shifting.',
    checkNote: 'Recomputed independently. The paper asks only for the mean chart; the R-chart check and revised limits are the commentary the "state of control" marks reward.',
  },
  {
    id: 'ex-23-3',
    topicId: 'u4-process-capability',
    title: 'Process capability index',
    source: { kind: 'textbook', ref: 'Example 23.3', page: 541 },
    difficulty: 1,
    statement: md`Mean standard deviation of subgroups of size 4 is $\bar S = 3.90$ mm, $c_4 = 0.9213$. Specification limits are 50 mm and 30 mm. Find the process capability index.`,
    given: ['$\\bar S = 3.90$, $c_4 = 0.9213$, $U=50$, $L=30$'],
    find: ['σ₀', 'Cp'],
    approach: md`$\sigma_0 = \bar S/c_4$; $C_p = (U-L)/6\sigma_0$.`,
    steps: [
      { label: 'Estimate σ', work: md`$\sigma_0 = 3.90/0.9213 = 4.23$ mm` },
      { label: 'Capability', work: md`$6\sigma_0 = 25.4$ mm against tolerance $U-L = 20$ mm` },
      { label: 'Index', work: md`$C_p = 20/25.4 = 0.788$` },
    ],
    answer: md`$C_p = 0.788 < 1$: process spread exceeds the tolerance, so some defectives will be produced.`,
    concept: 'Cp below 1: the process cannot meet the specification.',
  },
  {
    id: 'ex-23-9',
    topicId: 'u4-acceptance-sampling',
    title: 'Probability of acceptance for a single sampling plan',
    source: { kind: 'textbook', ref: 'Example 23.9', page: 557 },
    difficulty: 2,
    statement: md`A single sampling plan has $N = 3000$, $n = 100$, $c = 2$. Find $P_a$ when the lot is 2% defective.`,
    given: ['n = 100, c = 2, p₀ = 0.02 → np₀ = 2'],
    find: ['Pa'],
    approach: md`Poisson: $P_a = P(d\le 2) = e^{-2}\left(1 + 2 + \dfrac{2^2}{2}\right)$.`,
    steps: [
      { label: 'Sum the terms', work: md`$e^{-2}(1+2+2) = 0.1353\times5$` },
      { label: 'Result', work: md`$P_a = 0.677$` },
    ],
    answer: md`$P_a \approx 0.677$ (matches the 0.677 in the book's Table 23.6).`,
    concept: 'One point on the OC curve. Repeat for other p₀ to draw the curve.',
    checkNote: 'Recomputed independently: 5e⁻² = 0.6767.',
  },
]

export const questions: Question[] = [
  {
    id: 'q-u4-1', topicId: 'u4-quality-costs', type: 'mcq', difficulty: 1,
    prompt: md`Which of these is an internal failure cost?`,
    options: ['Warranty claims', 'Scrap and rework', 'Quality training', 'Incoming inspection'],
    answer: 1, source: { kind: 'generated' },
    solution: md`Scrap and rework are defects found before shipment (internal failure). Warranty is external failure, training is prevention, incoming inspection is appraisal.`,
  },
  {
    id: 'q-u4-2', topicId: 'u4-control-charts-variables', type: 'mcq', difficulty: 1,
    prompt: md`The upper control limit of an X̄ chart is`,
    options: ['X̿ + A₂R̄', 'D₄R̄', 'X̿ + 3R̄', 'R̄ + A₂X̿'],
    answer: 0, source: { kind: 'textbook', ref: '§23.4.2', page: 529 },
    solution: md`$UCL_{\bar X} = \bar{\bar X} + A_2\bar R$. $D_4\bar R$ is the UCL of the R chart.`,
  },
  {
    id: 'q-u4-3', topicId: 'u4-control-charts-variables', type: 'mcq', difficulty: 1,
    prompt: md`A point outside the control limits indicates`,
    options: ['chance causes only', 'an assignable cause', 'a perfect process', 'wrong specification limits'],
    answer: 1, source: { kind: 'textbook', ref: '§23.1', page: 526 },
    solution: md`A point beyond the limits is evidence of an assignable cause that must be found and removed.`,
  },
  {
    id: 'q-u4-4', topicId: 'u4-process-capability', type: 'mcq', difficulty: 2,
    prompt: md`If $6\sigma > U - L$ then`,
    options: ['no defectives are produced', 'some defectives will be produced', 'the process is in control', 'Cp > 1'],
    answer: 1, source: { kind: 'textbook', ref: '§23.8.1', page: 541 },
    solution: md`The process spread is wider than the tolerance, so $C_p < 1$ and defectives are produced.`,
  },
  {
    id: 'q-u4-5', topicId: 'u4-attribute-charts', type: 'mcq', difficulty: 1,
    prompt: md`A c chart is used to monitor`,
    options: ['fraction defective', 'number of defectives', 'number of defects per unit', 'sample mean'],
    answer: 2, source: { kind: 'textbook', ref: '§23.12', page: 549 },
    solution: md`The c chart counts defects in a constant inspection unit (Poisson).`,
  },
  {
    id: 'q-u4-6', topicId: 'u4-acceptance-sampling', type: 'mcq', difficulty: 1,
    prompt: md`In a single sampling plan the lot is rejected if the number of defectives in the sample`,
    options: ['equals c', 'is less than c', 'exceeds c', 'is zero'],
    answer: 2, source: { kind: 'textbook', ref: '§23.15.1', page: 556 },
    solution: md`Accept if $d \le c$; reject if $d > c$.`,
  },
  {
    id: 'q-u4-7', topicId: 'u4-control-charts-variables', type: 'short', difficulty: 2,
    prompt: md`Give the interpretation of patterns on X̄ and R charts. (Nov/Dec 2025 Q2a, 3 marks)`,
    source: { kind: 'generated' },
    solution: md`**In control**: points scatter randomly about the centre line (about two-thirds near it), none beyond the limits.

**Out-of-control patterns**: (1) a point outside the limits: assignable cause; (2) 7 or more points on one side of the centre line: **shift** in level; (3) 6 points steadily rising or falling: **trend**, e.g. tool wear; (4) 14 points alternating: over-adjustment or two alternating sources; (5) cycles: periodic cause (temperature, operator shifts); (6) points hugging the centre: wrong limits or mixed data; (7) 2 of 3 in the outer third: early warning.

**X̄ chart** problems show a change in the process **average** (setting, tool wear, material). **R chart** problems show a change in **variation** (operator, material uniformity, gear play). Always interpret the R chart first.`,
  },
  {
    id: 'q-u4-8', topicId: 'u4-control-charts-variables', type: 'short', difficulty: 1,
    prompt: md`What do you mean by control charts for variables? (Nov/Dec 2025 Q2b, 3 marks)`,
    source: { kind: 'generated' },
    solution: md`Control charts for variables monitor a quality characteristic that is **measured on a continuous scale** (length, weight, diameter, temperature). The most common are the **X̄ chart** for central tendency (process average) and the **R chart** (or S chart) for variability, used together. Each point is the mean or range of a small subgroup (n = 2 to 15); limits are set at ±3σ from the centre line (X̿ ± A₂R̄, and D₃R̄, D₄R̄). Used for process monitoring, finding capability and deciding on specifications. They cannot be used for pass/fail data (use attributes charts: p, np, c, u).`,
  },
  {
    id: 'q-u4-9', topicId: 'u4-quality-costs', type: 'long', difficulty: 2,
    prompt: md`Explain the costs of quality and the trade-off between them.`,
    source: { kind: 'textbook', ref: '§22.6', page: 499 },
    solution: md`Costs of quality = control costs (conformance) + failure costs (non-conformance).

**Prevention**: quality planning, process and product design, training, data analysis. **Appraisal**: inspection and testing of incoming material and products, audits, calibration. **Internal failure**: scrap, rework, downtime found before shipment. **External failure**: complaints, returns, warranty, recalls, liability, lost sales and goodwill.

**Trade-off**: raising conformance raises prevention and appraisal cost but cuts failure cost. The total cost is lowest at an optimum, not at 100% inspection and not at zero prevention.`,
  },
  {
    id: 'q-u4-10', topicId: 'u4-acceptance-sampling', type: 'short', difficulty: 2,
    prompt: md`Write a short note on acceptance sampling. (Nov/Dec 2025 Q6(iii), 2 marks)`,
    source: { kind: 'generated' },
    solution: md`Acceptance sampling accepts or rejects a lot after inspecting a random sample. Used for destructive or costly tests and large lots. A **single plan** (n, c) accepts if defectives d ≤ c. A **double plan** (n₁, n₂, c₁, c₂, r₁) allows a second sample when the first is inconclusive, lowering the average inspection. The **OC curve** shows the probability of acceptance against lot quality, and sets the producer's risk (AQL, α about 5%) and consumer's risk (LTPD, β about 10%). Rejected lots go back to the producer.`,
  },
  {
    id: 'q-u4-11', topicId: 'u4-attribute-charts', type: 'numerical', difficulty: 2,
    prompt: md`Ten samples of 100 items each show a total of 40 defectives. Find the centre line and limits of the p chart.`,
    source: { kind: 'generated' },
    solution: md`$\bar p = 40/1000 = 0.04$. $\;3\sqrt{0.04(0.96)/100} = 3(0.0196) = 0.0588$.

$UCL = 0.04 + 0.0588 = 0.0988$; $\;LCL = 0.04 - 0.0588 < 0 \Rightarrow 0$.`,
  },
  {
    id: 'q-u4-12', topicId: 'u4-process-capability', type: 'numerical', difficulty: 2,
    prompt: md`Specification is 25 ± 0.06 mm and $\bar R = 0.04$ for subgroups of 5 ($d_2 = 2.326$). Find $\sigma$ and $C_p$.`,
    source: { kind: 'generated' },
    solution: md`$\sigma = \bar R/d_2 = 0.04/2.326 = 0.0172$ mm. Tolerance $U-L = 0.12$ mm. $C_p = 0.12/(6\times0.0172) = 1.16$: capable (spread fits within the tolerance) but with little margin.`,
  },
  {
    id: 'q-u4-13', topicId: 'u4-acceptance-sampling', type: 'conceptual', difficulty: 2,
    prompt: md`Why is double sampling often preferred to single sampling?`,
    source: { kind: 'textbook', ref: '§23.15.2', page: 558 },
    solution: md`Very good lots are accepted and very bad lots rejected on the small first sample, so on average fewer items are inspected (lower ASN) for similar protection. The supplier also gets a second chance on borderline lots. The price is more complicated administration and a variable inspection load.`,
  },
]

export const formulas: Formula[] = [
  {
    id: 'f-u4-xbar', topicId: 'u4-control-charts-variables', name: 'X̄ chart limits',
    latex: md`UCL,\,LCL = \bar{\bar X} \pm A_2\bar R`,
    vars: [{ sym: md`\bar{\bar X}`, meaning: 'grand mean of subgroup means', unit: 'same as data' }, { sym: md`\bar R`, meaning: 'mean of subgroup ranges', unit: 'same as data' }, { sym: md`A_2`, meaning: 'factor from table for subgroup size n', unit: '' }],
    conditions: 'R chart in control; subgroup size n ≤ 10.', meaning: '3σ limits for the subgroup mean.', important: true,
    ref: { chapter: 23, section: '§23.4.2', pages: '529' },
  },
  {
    id: 'f-u4-r', topicId: 'u4-control-charts-variables', name: 'R chart limits',
    latex: md`UCL_R = D_4\bar R,\qquad LCL_R = D_3\bar R`,
    vars: [{ sym: md`D_3,\,D_4`, meaning: 'factors from table (D₃ = 0 for n ≤ 6)', unit: '' }],
    conditions: 'Subgroup size n ≤ 10.', meaning: 'Limits for the subgroup range.', important: true,
    ref: { chapter: 23, section: '§23.4.2', pages: '529' },
  },
  {
    id: 'f-u4-cp', topicId: 'u4-process-capability', name: 'Process capability index',
    latex: md`C_p = \frac{U-L}{6\sigma_0},\quad \sigma_0 = \frac{\bar R}{d_2}\ \text{or}\ \frac{\bar S}{c_4}`,
    vars: [{ sym: md`U,\,L`, meaning: 'upper and lower specification limits', unit: 'same as data' }, { sym: md`\sigma_0`, meaning: 'estimated process standard deviation', unit: 'same as data' }],
    conditions: 'Process in statistical control, normal.', meaning: 'Cp > 1: process spread fits inside the tolerance.', important: true,
    ref: { chapter: 23, section: '§23.9', pages: '541' },
  },
  {
    id: 'f-u4-p', topicId: 'u4-attribute-charts', name: 'p chart limits',
    latex: md`\bar p \pm 3\sqrt{\frac{\bar p(1-\bar p)}{n}}`,
    vars: [{ sym: md`\bar p`, meaning: 'average fraction defective', unit: '' }, { sym: md`n`, meaning: 'subgroup size', unit: '' }],
    conditions: 'Constant n; LCL < 0 → 0.', meaning: 'Limits for the fraction defective.', important: true,
    ref: { chapter: 23, section: '§23.11.1', pages: '543' },
  },
  {
    id: 'f-u4-c', topicId: 'u4-attribute-charts', name: 'c chart limits',
    latex: md`\bar c \pm 3\sqrt{\bar c}`,
    vars: [{ sym: md`\bar c`, meaning: 'average defects per unit', unit: '' }],
    conditions: 'Constant inspection unit; Poisson.', meaning: 'Limits for the count of defects.',
    ref: { chapter: 23, section: '§23.12.1', pages: '549' },
  },
  {
    id: 'f-u4-pa', topicId: 'u4-acceptance-sampling', name: 'Probability of acceptance (Poisson)',
    latex: md`P_a = \sum_{k=0}^{c}\frac{e^{-np_0}(np_0)^k}{k!}`,
    vars: [{ sym: md`n`, meaning: 'sample size', unit: '' }, { sym: md`c`, meaning: 'acceptance number', unit: '' }, { sym: md`p_0`, meaning: 'lot fraction defective', unit: '' }],
    conditions: 'n large, p₀ small.', meaning: 'A point on the OC curve.', important: true,
    ref: { chapter: 23, section: '§23.15.1', pages: '557' },
  },
  {
    id: 'f-u4-aoq', topicId: 'u4-acceptance-sampling', name: 'AOQ and ASN',
    latex: md`AOQ \approx p_0P_a,\qquad ASN_{DS} = n_1 + (1-P_1)n_2`,
    vars: [{ sym: md`P_1`, meaning: 'probability of a decision on the first sample', unit: '' }],
    conditions: 'Rejected lots 100% inspected (AOQ).', meaning: 'Outgoing quality and average inspection.',
    ref: { chapter: 23, section: '§23.19–23.20', pages: '568–569' },
  },
]
