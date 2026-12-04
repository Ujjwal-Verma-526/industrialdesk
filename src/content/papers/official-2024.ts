import type { Paper } from '../types'

const md = String.raw

/**
 * ME207 Industrial Engineering, End Term Examination, Nov 2024: transcribed from the four-page scan
 * (source/2024 industrial.pdf, kept out of git: it carries a roll number).
 *
 * The 2024 paper prints only "All questions carry equal marks", Max. Marks 40, seven questions, and no
 * mark split. ASSUMED layout, flagged to the student: attempt any FIVE questions, 8 marks each = 40;
 * Q1 to Q6 split 3 + 3 + 2 over (a), (b), (c); Q7 is six short notes of which any FOUR are written, 2 marks each.
 * If the real rule was different the content is unchanged; only the mark labels would move.
 *
 * Typos in the paper are kept: "factorslike", "Therbligs" printed as "Therbligs".
 * Q2(c): read as the unit-time learning curve (each unit is 80% of the unit at half its number); the cumulative-average
 * reading is noted in the answer.
 */
export const OFFICIAL_2024: Paper = {
  id: 'official-2024',
  kind: 'official',
  title: 'End Term Examination, Nov 2024',
  session: 'Nov 2024',
  blurb:
    'Seven questions: productivity, lean, product design, location and layout, Taylor and time study, forecasting, inventory and EOQ, plus short notes. Much of it lies outside the current six-unit syllabus (facility location, forecasting, inventory, learning curve), so treat it as a picture of what the course used to ask.',
  sourceFile: 'source/2024 industrial.pdf',
  format: {
    attempt: 5,
    maxMarks: 40,
    semester: 'THIRD SEMESTER',
    programme: 'B.Tech.',
    exam: 'END TERM EXAMINATION',
    course: 'ME 207: Industrial Engineering',
    note: [
      'All questions carry equal marks. Assume suitable missing data, if any.',
      'Mark split assumed: the paper does not print one. Taken as any 5 of 7 questions, 8 marks each (3 + 3 + 2; Q7 any four notes of 2 marks).',
    ],
  },
  questions: [
    /* ------------------------------------------------------------ Q1 */
    {
      number: 1,
      parts: [
        {
          id: 'o24-1a', label: 'a', marks: 3,
          prompt: md`What are the key differences between total productivity and partial productivity measurement?`,
          topicIds: ['u1-productivity'],
          answer: md`| | **Partial productivity** | **Total productivity** |
|---|---|---|
| Definition | Output / **one** input | Total output / **sum of all inputs** (labour + material + capital + energy + other) |
| Example | Labour productivity = output / labour cost | $\dfrac{\text{Output}}{\text{Labour}+\text{Material}+\text{Capital}+\text{Energy}+\text{Other}}$ |
| Shows | Where the system is weak: which input is used well or poorly | The overall efficiency of the whole system |
| Data | Easy to collect | Needs all inputs in a common (money) unit |
| Misleading when | A substitute input rises: labour productivity can rise because machines replaced workers | Fewer such distortions; a better measure of overall progress |
| Use | Day-to-day control of one resource, shop-floor targets | Management, comparing periods or firms |

(**Total factor productivity** sits between: net output / (labour + capital).)

Partial measures locate the problem; total measures show whether the system as a whole improved.`,
          scheme: [
            { marks: 1, for: 'Partial productivity: one input; example' },
            { marks: 1, for: 'Total productivity: all inputs' },
            { marks: 1, for: 'Differences in use, advantage and limitation' },
          ],
        },
        {
          id: 'o24-1b', label: 'b', marks: 3,
          prompt: md`How can lean manufacturing principles improve productivity in a production system?`,
          topicIds: ['u7-lean', 'u1-productivity'],
          answer: md`**Lean manufacturing** (Toyota Production System) treats every resource spent on **non-value-adding activity as waste** and removes it. The seven wastes: **defects, overproduction, transportation, waiting, inventory, motion, over-processing**.

How it raises productivity:
1. **Less waste** (waiting, motion, transport, defects) means more good output from the same inputs.
2. **Just-in-time and kanban (pull)**: lower inventory and WIP, less space and capital, shorter lead time.
3. **Cellular layout and balanced flow**: less handling and idle time.
4. **TPM and 5S**: higher machine availability, safer and cleaner work.
5. **Poka-yoke and TQM**: fewer defects and rework.
6. **Set-up time reduction (SMED)**: small batches become economic.
7. **Kaizen**: continuous small improvements by the workers.

Result: higher output per man-hour and per rupee of input, i.e. higher partial and total productivity.`,
          scheme: [
            { marks: 1, for: 'Lean defined; waste concept; seven wastes' },
            { marks: 2, for: 'Tools (JIT, 5S, TPM, kaizen, cells) each tied to a productivity gain' },
          ],
        },
        {
          id: 'o24-1c', label: 'c', marks: 2,
          prompt: md`The data for output produced and inputs consumed for a particular type of manufacturing organisations are given below in constant money value. Find out the partial, total factor and total productivity values.

Output = Rs 3000.00, Labour input = Rs 600.00, Material input = Rs 300.00
Capital input = Rs 800.00, Energy input = Rs 150.00, Other expenses input = Rs 75.00`,
          topicIds: ['u1-productivity'],
          answer: md`**Partial productivities** (output / one input):
- Labour: $3000/600 = 5.0$
- Material: $3000/300 = 10.0$
- Capital: $3000/800 = 3.75$
- Energy: $3000/150 = 20.0$
- Other: $3000/75 = 40.0$

**Total factor productivity** (Kumar): net output over labour + capital. Net output $=3000-(300+150+75)=2475$; labour + capital $=600+800=1400$:
$$\text{TFP}=\frac{2475}{1400}=\mathbf{1.77}$$

**Total productivity**: total input $=600+300+800+150+75=1925$:
$$\text{TP}=\frac{3000}{1925}=\mathbf{1.56}$$

(If your class defines TFP as output/(labour + capital) = 3000/1400 = 2.14, state the definition you use.)`,
          scheme: [
            { marks: 0.5, for: 'Partial productivities (all five)' },
            { marks: 0.75, for: 'Total factor productivity, with definition' },
            { marks: 0.75, for: 'Total productivity 1.56' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q2 */
    {
      number: 2,
      parts: [
        {
          id: 'o24-2a', label: 'a', marks: 3,
          prompt: md`Explain Product Design and Development process.`,
          topicIds: ['u7-product-design-plc'],
          answer: md`The engineering design and development process moves from a customer need to a product in production:

1. **Identify the need / opportunity**: market study and customer requirements.
2. **Product specification**: function, performance, cost, standards.
3. **Concept generation** (brainstorming, morphological chart) and **concept selection** (screening and scoring against criteria).
4. **Preliminary design**: layout and configuration; find a *feasible* and then an *optimal* design.
5. **Detailed design**: drawings, materials, tolerances, bill of materials; standardisation, simplification, interchangeability, modular design; ergonomic, aesthetic and economic checks.
6. **Prototype, testing and evaluation**; redesign from the results.
7. **Process planning, production and launch**; market feedback.

**Concurrent engineering** overlaps these stages with a cross-functional team (design, manufacturing, marketing) to shorten time to market.`,
          scheme: [
            { marks: 1, for: 'Need identification, specification, concept generation and selection' },
            { marks: 1, for: 'Design stages: preliminary, detailed, prototype and test' },
            { marks: 1, for: 'Production, launch, feedback; concurrent engineering' },
          ],
        },
        {
          id: 'o24-2b', label: 'b', marks: 3,
          prompt: md`Discuss about the Product Life Cycle with an Example.`,
          topicIds: ['u7-product-design-plc'],
          answer: md`The **product life cycle (PLC)** is the S-shaped history of a product's sales and profit from launch to withdrawal, in four phases:

| Phase | Sales and profit | Strategy |
|---|---|---|
| **Introduction** | Low sales, losses | Build awareness, set brand and quality, penetration or skimming price, selective distribution |
| **Growth** | Rapid rise in sales, profit begins | Keep quality, add features, widen distribution, promote broadly |
| **Maturity** | Sales peak and level, profit peaks | Defend share, differentiate, cut cost, modify product, find new uses |
| **Decline** | Sales and profit fall | Reduce cost, harvest, reduce range, replace or withdraw |

**Example: a smartphone model.** Launched at a premium price with heavy promotion (introduction); sales climb quickly as reviews spread and retailers add it (growth); many rivals and price cuts, new colours (maturity); a successor appears, the model is discounted and discontinued (decline).`,
          scheme: [
            { marks: 1, for: 'PLC defined, S-curve' },
            { marks: 1.5, for: 'Four phases with sales and strategy' },
            { marks: 0.5, for: 'Example' },
          ],
        },
        {
          id: 'o24-2c', label: 'c', marks: 2,
          prompt: md`A factory produces a specialised part for the automotive industry. Initially, it takes an operator 10 hours to complete the first unit. The production process follows a learning curve where the time required to produce each unit decreases by 20% every time the cumulative output doubles.
- Calculate the time required to produce the 8th unit.
- Determine the total time taken to produce the first 8 units`,
          topicIds: ['u7-learning-curve'],
          answer: md`An 80% learning curve: the unit time falls to 80% each time cumulative output doubles. $T_n = T_1n^{b}$, $b=\ln0.8/\ln2=-0.3219$.

**8th unit** (three doublings 1 → 2 → 4 → 8): $T_8 = 10\times0.8^3 = \mathbf{5.12\ h}$.

**Unit times**: $T_1..T_8 = 10,\ 8,\ 7.02,\ 6.40,\ 5.96,\ 5.62,\ 5.35,\ 5.12$ h.

**Total of the first 8 units**: $10+8+7.02+6.40+5.96+5.62+5.35+5.12 = \mathbf{53.5\ h}$ (average 6.7 h).

*Other reading.* In the cumulative-average (Wright) form the average of the first 8 units is 5.12 h, giving a total of $8\times5.12=40.96$ h. The wording "the time required to produce each unit decreases" matches the unit-time form used here.`,
          scheme: [
            { marks: 1, for: '8th unit: 10 × 0.8³ = 5.12 h' },
            { marks: 1, for: 'Total of the first eight: 53.5 h' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q3 */
    {
      number: 3,
      parts: [
        {
          id: 'o24-3a', label: 'a', marks: 3,
          prompt: md`What are the primary factors affecting facility location decisions? Explain how factorslike proximity to market, supply chain integration, labour availability, and cost influence facility location choices for a manufacturing organisation.`,
          topicIds: ['u7-facility-location'],
          answer: md`Facility location is a **multi-attribute decision** made before layout and production planning. Primary factors:

- **Proximity to market**: lower delivery cost and time, quicker response and customer contact; vital for bulky, perishable or fast-moving goods.
- **Supply-chain integration**: nearby suppliers cut lead time and stock and support JIT and vendor-managed inventory; a strong supplier base makes a site attractive.
- **Availability of raw material**: steel near iron ore, thermal plant near coal and water.
- **Labour availability and cost**: skilled labour at low cost reduces a large part of production cost (why many automobile and electronics firms choose India and China).
- **Cost**: land, construction, taxes and incentives, power and transport, together fix the total landed cost; a free-trade zone saves duties.
- **Infrastructure**: road, rail, air and sea links, power, telecom.
- Also: climate, environmental rules, political stability, room to expand.

**Choosing**: weighted **factor rating**, **centroid** method, or break-even (cost-volume) analysis.`,
          scheme: [
            { marks: 1, for: 'Location is a multi-attribute decision; list of primary factors' },
            { marks: 1.5, for: 'Proximity to market, supply-chain integration, labour, cost: each explained' },
            { marks: 0.5, for: 'Methods of choosing' },
          ],
        },
        {
          id: 'o24-3b', label: 'b', marks: 3,
          prompt: md`Compare and contrast the different types of facility layout designs. Describe the characteristics, advantages, and limitations of product layout, process layout, and fixed-position layout. When would each type be most appropriate for a production system?`,
          topicIds: ['u7-layouts'],
          answer: md`| | **Product layout** | **Process layout** | **Fixed-position layout** |
|---|---|---|---|
| Characteristics | Machines in a line in the sequence of operations; fixed path; special-purpose machines; semi-skilled labour | Similar machines grouped by function; variable path; general-purpose machines; skilled labour | Product stays; men, machines and material come to it |
| **Advantages** | Low handling time and cost; easy automation; short manufacturing time; simple PPC | Flexible; lower investment (no duplication); varied, interesting work | Less movement and damage of the work; no re-arrangement of machines |
| **Limitations** | Inflexible; special machines and duplication; a breakdown stops the line; boredom | Backtracking and long moves; waiting; complex PPC; higher wages; lower productivity | Needs skilled, versatile workers; equipment must be moved; complex coordination |
| **Most appropriate** | Mass and continuous production of standard, high-demand products (refinery, car line, bottling) | Job shop and batch; make-to-order; variable demand (machine shop, hospital) | Very large or fragile products: ships, aircraft, bridges |

(**Group layout** combines the two for part families: cells of machines in operation order.)`,
          scheme: [
            { marks: 1, for: 'Characteristics of the three layouts' },
            { marks: 1, for: 'Advantages and limitations' },
            { marks: 1, for: 'When each is appropriate' },
          ],
        },
        {
          id: 'o24-3c', label: 'c', marks: 2,
          prompt: md`A company wants to set up a new facility to minimize transportation costs based on the location of its main clients. The location coordinates of three clients and their respective demand loads are:
Client A: Coordinates (2, 3), Demand = 50 units
Client B: Coordinates (5, 7), Demand = 70 units
Client C: Coordinates (1, 4), Demand = 30 units

Using the centroid method, calculate the optimal facility location based on these demand-weighted coordinates.`,
          topicIds: ['u7-facility-location'],
          answer: md`Total demand $=50+70+30=150$.

$$X^*=\frac{\sum V_iX_i}{\sum V_i}=\frac{50(2)+70(5)+30(1)}{150}=\frac{480}{150}=\mathbf{3.2}$$
$$Y^*=\frac{\sum V_iY_i}{\sum V_i}=\frac{50(3)+70(7)+30(4)}{150}=\frac{760}{150}=\mathbf{5.07}$$

The optimal location is about **(3.2, 5.07)**, pulled toward client B, which has the largest demand.`,
          scheme: [
            { marks: 0.5, for: 'Centroid formulas' },
            { marks: 0.75, for: 'X* = 3.2' },
            { marks: 0.75, for: 'Y* = 5.07' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q4 */
    {
      number: 4,
      parts: [
        {
          id: 'o24-4a', label: 'a', marks: 3,
          prompt: md`Explain Taylor's Scientific Management principles and how they contribute to the field of Work System Design. How did Gilbreth's contributions to motion study and ergonomics further develop these concepts?`,
          topicIds: ['u2-taylor-gilbreth'],
          answer: md`**Taylor's principles of scientific management**
1. Replace rule-of-thumb with a **science** of each task: time and motion study.
2. **Scientific selection, training and development** of workers.
3. **Cooperation** between management and workers.
4. **Division of work and responsibility**: management plans, workers execute.
Also: a standard task, **differential piece-rate** wage, and functional foremanship.

**Contribution to work-system design**: the standard method and the **standard time** (time study); fixing a fair day's task; selecting and training for the method; wage incentives; planning separated from doing. These are the base of method study, work measurement and job design.

**Gilbreth's contribution**: Frank and Lillian Gilbreth developed **motion study**: the 17 basic elements (**therbligs**), micromotion study with film, the cyclegraph and chronocyclegraph, and the **principles of motion economy**. They sought the **one best way** and, with Lillian's psychology, studied **fatigue, the human factor and worker welfare**, the origin of ergonomics. Taylor measured *time*; Gilbreth improved the *motion* and the *worker's comfort*.`,
          scheme: [
            { marks: 1.5, for: 'Taylor principles and their use in work-system design' },
            { marks: 1.5, for: 'Gilbreth: therbligs, micromotion, motion economy, fatigue and ergonomics' },
          ],
        },
        {
          id: 'o24-4b', label: 'b', marks: 3,
          prompt: md`Discuss the importance of method study, micro-motion study, and principles of motion economy in enhancing workplace efficiency. How do these concepts interrelate with work measurement techniques such as work sampling and standard data?`,
          topicIds: ['u2-method-study', 'u2-micromotion-economy', 'u2-sampling-pmts'],
          answer: md`**Method study** records and critically examines the present way of doing a job (flow process chart, flow diagram, man-machine chart) to develop a **simpler, cheaper, safer** method: less motion, delay and handling. **Micro-motion study** breaks a short, repetitive job into therbligs (by film or SIMO chart) to eliminate wasted elements. **Motion economy** gives rules (use of the body, workplace arrangement, tools) that reduce fatigue and motion. Together they raise output at the same effort and lower cost.

**Interrelation with work measurement**: the order is **improve the method first, then measure it**.
1. Method study and motion economy fix the *best method*.
2. **Work measurement** then sets the *standard time* for that method: stopwatch **time study**, **work sampling** (random observations of activity %), and **standard data / predetermined motion time systems (PMTS)** such as MTM and Work-Factor, whose element times come from micromotion analysis.
3. Standard data built on the improved method give instant times for new jobs without a stopwatch.
If the method were not improved first, the standard would lock in waste.`,
          scheme: [
            { marks: 1.5, for: 'Method study, micro-motion study and motion economy: purpose and effect' },
            { marks: 1.5, for: 'Link to work sampling, standard data and PMTS; method first, then measure' },
          ],
        },
        {
          id: 'o24-4c', label: 'c', marks: 2,
          prompt: md`A stopwatch time study was conducted for a specific task, and the following times (in seconds) were recorded over five cycles: 45, 50, 47, 52, and 49 seconds. Calculate the average cycle time and determine the standard time if an allowance factor of 15% is applied.`,
          topicIds: ['u2-time-study'],
          answer: md`**Average cycle time**
$$\bar t=\frac{45+50+47+52+49}{5}=\frac{243}{5}=\mathbf{48.6\ s}$$

**Standard time.** No rating is given, so the rating factor is taken as 100% and normal time $=48.6$ s.
$$ST=\text{normal time}\times(1+\text{allowance})=48.6\times1.15=\mathbf{55.9\ s}$$

(If the allowance were taken as a share of the standard time: $48.6/0.85=57.2$ s; Kumar adds it to the normal time as a multiplier, used above.)`,
          scheme: [
            { marks: 1, for: 'Average cycle time 48.6 s' },
            { marks: 1, for: 'Standard time 55.9 s, with the rating assumption' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q5 */
    {
      number: 5,
      parts: [
        {
          id: 'o24-5a', label: 'a', marks: 3,
          prompt: md`Differentiate between qualitative and quantitative forecasting methods.
1. Describe the primary characteristics of each approach.
2. Identify scenarios where each method is most appropriately applied.`,
          topicIds: ['u7-forecasting'],
          answer: md`| | **Qualitative** | **Quantitative** |
|---|---|---|
| Basis | Judgement, opinion, experience | Historical numerical data and a mathematical model |
| Methods | Executive opinion, **Delphi**, sales-force composite, market survey | Time series (moving average, exponential smoothing, trend and seasonal) and causal (regression) |
| Characteristics | Subjective, quick, needs no history | Objective, repeatable, measurable error (MAD) |
| **Appropriate for** | New products or technology, no data, long-range and strategic forecasts | Existing products with a stable history, short and medium range |
| Weakness | Bias, group-think | Needs data; assumes the past continues |

Often combined: a model forecast adjusted by expert judgement.`,
          scheme: [
            { marks: 1, for: 'Qualitative: characteristics and methods' },
            { marks: 1, for: 'Quantitative: characteristics and methods' },
            { marks: 1, for: 'Scenarios for each' },
          ],
        },
        {
          id: 'o24-5b', label: 'b', marks: 3,
          prompt: md`Explain the use of time series models and regression models in demand forecasting.
1. Compare the advantages and limitations of time series and regression models.
2. Discuss how each model can influence the accuracy of demand predictions. Differentiate between qualitative and quantitative forecasting methods.`,
          topicIds: ['u7-forecasting'],
          answer: md`**Time series models** forecast demand from its own past values, assuming the pattern repeats: moving average, weighted moving average, exponential smoothing $F_{t+1}=F_t+\alpha(D_t-F_t)$, with trend and seasonal adjustment. **Regression models** relate demand $y$ to a causal factor $x$ (price, advertising, income, time): $y=a+bx$ by least squares.

| | Time series | Regression |
|---|---|---|
| Advantages | Simple, cheap, needs only history; good short-range | Explains cause; shows effect of price and promotion; good for planning and what-if |
| Limitations | No explanation of why; lags turning points; needs stable pattern | Needs data on the causal variable; relationship may change; more effort |

**Accuracy**: a time-series model is accurate when the pattern is stable, but lags (is biased) with a trend if a plain moving average is used; regression is accurate when the cause is real and measurable, and fails if the relation changes or the variable must itself be forecast. Error is judged by MAD/MAE.

**Qualitative vs quantitative**: qualitative uses expert judgement (Delphi, executive opinion) where data are missing; quantitative uses numerical models on history.`,
          scheme: [
            { marks: 1, for: 'Time-series and regression models explained' },
            { marks: 1, for: 'Advantages and limitations compared' },
            { marks: 1, for: 'Effect on accuracy; qualitative vs quantitative' },
          ],
        },
        {
          id: 'o24-5c', label: 'c', marks: 2,
          prompt: md`A retail store wants to forecast its monthly sales for the next month based on the last four months' sales data (in units):
Month 1: 120, Month 2: 150, Month 3: 130, Month 4: 160
- Calculate the forecast for the 5th month using the moving average method with a 3-month window.
- If the actual sales for the 5th month turn out to be 155 units, calculate the Mean Absolute Error (MAE) based on the forecast you derived for Month 5.`,
          topicIds: ['u7-forecasting'],
          answer: md`**Forecast** (3-month moving average, months 2 to 4):
$$F_5=\frac{150+130+160}{3}=\frac{440}{3}=\mathbf{146.7}\ \text{units}$$

**Error.** Actual $D_5=155$:
$$\text{MAE}=|D_5-F_5|=|155-146.67|=\mathbf{8.33}\ \text{units}$$
With one forecast, the MAE equals that month's absolute error (about 5.4% of the actual sales).`,
          scheme: [
            { marks: 1, for: 'Forecast 146.7 units' },
            { marks: 1, for: 'MAE 8.33 units' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q6 */
    {
      number: 6,
      parts: [
        {
          id: 'o24-6a', label: 'a', marks: 3,
          prompt: md`Why is inventory management crucial for industrial operations, and what are the potential impacts of understocking and overstocking on a business? Discuss how effective inventory management affects operational efficiency, customer satisfaction, and cost control. Provide examples of risks associated with understocking and overstocking.`,
          topicIds: ['u7-inventory'],
          answer: md`**Why it is crucial.** Inventory (raw material, WIP, finished goods) decouples supply from demand and the stages of production. It ties up capital, so the aim is **just enough**: neither too little nor too much.

**Effects of effective inventory management**
- **Operational efficiency**: steady flow, no stoppage for want of material, planned production runs.
- **Customer satisfaction**: the item is available when promised; fewer back-orders and delays.
- **Cost control**: balances ordering, holding and shortage costs (EOQ, ABC).

| | **Understocking** | **Overstocking** |
|---|---|---|
| Impact | Stock-outs, idle machines and labour, delayed delivery, **lost sales and customers**, emergency purchases at a premium | **Capital tied up**, storage, insurance and handling cost, **obsolescence, spoilage, damage and theft** |
| Example | A car line stops for want of a single bearing; a shop runs out of its best seller | A garment maker holds unsold seasonal styles; perishable goods expire |`,
          scheme: [
            { marks: 1, for: 'Importance of inventory management' },
            { marks: 1, for: 'Efficiency, customer satisfaction and cost control' },
            { marks: 1, for: 'Understocking and overstocking impacts with examples' },
          ],
        },
        {
          id: 'o24-6b', label: 'b', marks: 3,
          prompt: md`Differentiate between fixed-order quantity models and fixed-time period models in inventory management. Explain the advantages and limitations of each model, and provide scenarios in which each model would be most applicable. Additionally, discuss how these models help manage demand variability.`,
          topicIds: ['u7-inventory'],
          answer: md`| | **Fixed-order quantity (Q / continuous review)** | **Fixed-time period (P / periodic review)** |
|---|---|---|
| Rule | Order a fixed $Q$ (the EOQ) whenever stock reaches the reorder point | Review at fixed intervals; order up to a target level |
| Order size / timing | Fixed size, variable timing | Variable size, fixed timing |
| Monitoring | Continuous (perpetual record) | Only at review time |
| Safety stock | Covers lead-time demand: smaller | Covers review period plus lead time: larger |
| **Advantages** | Lower safety stock; responsive; suits critical, costly items | Simple; less record-keeping; orders for many items can be combined |
| **Limitations** | Needs continuous tracking (costly) | Higher stock; stock-out risk between reviews |
| **Applicable** | A items, expensive and critical, uncertain demand | C items, many low-value items from one supplier |

**Demand variability**: both use **safety stock**. The fixed-order system reacts automatically: when demand rises stock reaches the reorder point sooner, so orders come sooner. The fixed-period system reacts through the **order size**, which grows when demand has been high, and holds a bigger safety stock to cover the longer exposure.`,
          scheme: [
            { marks: 1, for: 'Differences in rule, size and timing, monitoring' },
            { marks: 1, for: 'Advantages and limitations of each' },
            { marks: 1, for: 'Applicable scenarios and handling of demand variability' },
          ],
        },
        {
          id: 'o24-6c', label: 'c', marks: 2,
          prompt: md`A company needs to manage the inventory of a product with an annual demand of 10,000 units. The ordering cost per order is ₹500, and the holding cost per unit per year is ₹10.
Using the Economic Order Quantity (EOQ) model, calculate:
- The optimal order quantity.
- The total number of orders required per year.
- The total annual inventory cost.`,
          topicIds: ['u7-inventory'],
          answer: md`$D=10000$, $S=500$, $H=10$.

$$Q^*=\sqrt{\frac{2DS}{H}}=\sqrt{\frac{2(10000)(500)}{10}}=\sqrt{10^6}=\mathbf{1000\ units}$$
$$N=\frac{D}{Q^*}=\frac{10000}{1000}=\mathbf{10\ orders/year}$$

**Annual inventory cost**: ordering $=10\times500=5000$; holding $=\dfrac{1000}{2}\times10=5000$:
$$TC=\mathbf{₹10{,}000}\quad(=\sqrt{2DSH})$$
The two components are equal at the EOQ. (If the purchase cost $D\times$ unit price is included, add it; no unit price is given.)`,
          scheme: [
            { marks: 0.75, for: 'EOQ = 1000 units' },
            { marks: 0.5, for: '10 orders per year' },
            { marks: 0.75, for: 'Annual cost ₹10,000' },
          ],
        },
      ],
    },

    /* ------------------------------------------------------------ Q7 */
    {
      number: 7,
      pick: 4,
      parts: [
        {
          id: 'o24-7a', label: 'a', marks: 2,
          prompt: md`Short note: Flow Charts`,
          topicIds: ['u2-method-study'],
          answer: md`A **flow chart** (flow process chart) is a method-study record of a process that shows the **sequence of events** with standard symbols:

- **Operation** (circle): work done, material changes
- **Inspection** (square)
- **Transport** (arrow)
- **Delay** (D)
- **Storage** (inverted triangle)

Types: **outflow (operation) process chart** (operations and inspections only), **flow process chart** of *man*, *material* or *equipment* (all five symbols, with distance and time), and **flow diagram** (path drawn on a plan of the shop). It exposes **unnecessary moves, delays and storage**, which are then eliminated, combined or simplified (examine with *what, why, where, when, who, how*).`,
          scheme: [
            { marks: 1, for: 'Purpose and the five symbols' },
            { marks: 1, for: 'Types and use in method study' },
          ],
        },
        {
          id: 'o24-7b', label: 'b', marks: 2,
          prompt: md`Short note: Quantitative forecasting`,
          topicIds: ['u7-forecasting'],
          answer: md`**Quantitative forecasting** predicts demand from **historical numerical data** with a mathematical model.

- **Time-series**: naive, moving average $F_{t+1}=\frac1n\sum D$, weighted moving average, exponential smoothing $F_{t+1}=F_t+\alpha(D_t-F_t)$, with trend and seasonal factors.
- **Causal**: regression of demand on a factor such as price or advertising.

Accuracy is measured by MAD/MAE and MSE. **Use**: existing products with a stable history, short and medium range. **Limits**: needs data and assumes the past continues.`,
          scheme: [
            { marks: 1, for: 'Meaning and the two families' },
            { marks: 1, for: 'Formulas, error measures, use and limits' },
          ],
        },
        {
          id: 'o24-7c', label: 'c', marks: 2,
          prompt: md`Short note: Under stocking`,
          topicIds: ['u7-inventory'],
          answer: md`**Understocking** means holding less inventory than demand requires.

**Effects**: stock-outs that stop production (idle machines and labour), delayed deliveries, **lost sales and customers**, rush orders at a premium, loss of goodwill. **Example**: a car line halts for want of one bearing.

**Remedies**: set a correct reorder point and safety stock, use EOQ with a lead-time check, give A items tight control, improve forecasts, and choose reliable suppliers. There is a trade-off with overstocking (holding cost, obsolescence).`,
          scheme: [
            { marks: 1, for: 'Meaning and effects with example' },
            { marks: 1, for: 'Remedies and the trade-off' },
          ],
        },
        {
          id: 'o24-7d', label: 'd', marks: 2,
          prompt: md`Short note: Centroid Method`,
          topicIds: ['u7-facility-location'],
          answer: md`The **centroid (centre-of-gravity) method** places a new facility at the **demand-weighted mean** of the market coordinates so that total transport cost (proportional to distance × volume) is least:
$$X^*=\frac{\sum V_iX_i}{\sum V_i},\qquad Y^*=\frac{\sum V_iY_i}{\sum V_i}$$
*Example (Kumar 2.2):* four distribution centres with volumes 7500, 12500, 25000 and 5000 give a warehouse at (164, 116.5) km.

**Limits**: straight-line distance (ignores roads), cost assumed linear in distance, ignores other factors such as land and labour; the result is a starting point.`,
          scheme: [
            { marks: 1, for: 'Idea and formulas' },
            { marks: 1, for: 'Example or assumptions and limits' },
          ],
        },
        {
          id: 'o24-7e', label: 'e', marks: 2,
          prompt: md`Short note: ABC analysis`,
          topicIds: ['u7-inventory'],
          answer: md`**ABC analysis** classifies inventory by **annual consumption value** (annual usage × unit cost), on the Pareto principle.

| Class | Items | Value | Control |
|---|---|---|---|
| **A** | about 10–20% | about 70–80% | Tight: accurate records, frequent review, small safety stock |
| **B** | about 30% | about 15–20% | Moderate |
| **C** | about 50–60% | about 5–10% | Loose: bulk orders, large safety stock |

Steps: compute annual value, rank in descending order, take cumulative percentages, cut into A, B, C. Others: VED (criticality), FSN (consumption rate), SDE (availability).`,
          scheme: [
            { marks: 1, for: 'Basis and A, B, C classes with percentages' },
            { marks: 1, for: 'Control policy and steps' },
          ],
        },
        {
          id: 'o24-7f', label: 'f', marks: 2,
          prompt: md`Short note: Therbligs`,
          topicIds: ['u2-micromotion-economy'],
          answer: md`**Therbligs** (Gilbreth spelled backwards) are the **17 basic elements of motion** into which any manual work can be divided for micro-motion study.

Examples: **Search**, **Select**, **Grasp**, **Transport empty**, **Transport loaded**, **Hold**, **Position**, **Assemble**, **Use**, **Disassemble**, **Inspect**, **Release load**, **Pre-position**, **Plan**, **Rest (for overcoming fatigue)**, **Avoidable delay**, **Unavoidable delay**.

Classified as **effective** (reach, grasp, move, use, assemble: add value) and **ineffective** (search, select, hold, plan, delays: to be reduced or removed). Recorded by film, a SIMO chart; therblig analysis exposes wasted motion and leads to the principles of motion economy.`,
          scheme: [
            { marks: 1, for: 'Meaning, origin, number (17)' },
            { marks: 1, for: 'Examples; effective vs ineffective; use' },
          ],
        },
      ],
    },
  ],
}
