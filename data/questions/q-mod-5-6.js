/* CSD441 Question Bank — Modules 5 & 6
 * Module 5: Wireless Channel Models, Noise, AWGN, Friis, 2-Ray, Receiver Sensitivity & Multipath
 * Module 6: Small-Scale Fading, Delay Spread, Coherence Bandwidth/Time, Doppler Shift, ISI & Shadowing
 *
 * Includes ALL 51 extracted real exam questions (18 mod-5 + 33 mod-6)
 * plus 92 brand-new [Extra Practice] questions (48 mod-5 + 44 mod-6) = 143 total.
 */

window.CSD441_DATA.questions.push(
  // =========================================================================
  // MODULE 5 — EXTRACTED REAL EXAM QUESTIONS (18 Qs: q-m5-001 .. q-m5-018)
  // =========================================================================
  {
    id: "q-m5-001",
    moduleId: "mod-5",
    topic: "Noise Modeling",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 30)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Noise \(n(t)\) is usually modeled as:`,
    diagramId: null,
    options: [
      String.raw`A fixed waveform`,
      String.raw`A random process`,
      String.raw`A periodic signal`,
      String.raw`A constant value`
    ],
    answerIndex: 1,
    explanation: String.raw`In the AWGN and general wireless channel models (Lec 5, Slides 14 &amp; 27), noise \(n(t)\) is an unwanted stochastic (random) process — specifically zero-mean Gaussian \(n(t) \sim \mathcal{N}(0, \sigma^2)\) with flat power spectral density. Because it is unpredictable, it cannot be represented as a fixed waveform (A), periodic signal (C), or constant value (D).`
  },
  {
    id: "q-m5-002",
    moduleId: "mod-5",
    topic: "Time-Varying Channel",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 31)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Why is a wireless channel time-varying?`,
    diagramId: null,
    options: [
      String.raw`Fixed antenna size`,
      String.raw`Constant environment`,
      String.raw`Changing multipath sources`,
      String.raw`Stable transmission power`
    ],
    answerIndex: 2,
    explanation: String.raw`Motion of the transmitter, receiver, or surrounding objects (cars, people, foliage) continuously alters path lengths, attenuations, and phases of multipath components, making \(h_c(t, \tau)\) vary with time \(t\). Fixed antenna size (A), a constant environment (B), and stable transmit power (D) do not introduce time variation.`
  },
  {
    id: "q-m5-003",
    moduleId: "mod-5",
    topic: "LTV Channel Impulse Response",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 32)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`What does the impulse response \(h_c(t, \tau)\) represent?`,
    diagramId: null,
    options: [
      String.raw`Noise strength`,
      String.raw`Signal power`,
      String.raw`Antenna direction`,
      String.raw`Channel variation`
    ],
    answerIndex: 3,
    explanation: String.raw`\(h_c(t, \tau)\) is the linear time-varying (LTV) channel impulse response (Lec 5, Slide 35): the time variable \(t\) tracks how the channel changes over time, and the delay variable \(\tau\) tracks the gain of the multipath component arriving with delay \(\tau\). It does not measure noise strength (A), transmit signal power (B), or antenna direction (C).`
  },
  {
    id: "q-m5-004",
    moduleId: "mod-5",
    topic: "Channel Estimation / Pilots",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 33)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What is the purpose of a pilot signal?`,
    diagramId: null,
    options: [
      String.raw`Amplify transmission`,
      String.raw`Encrypt data`,
      String.raw`Predict the received signal`,
      String.raw`Reduce noise`
    ],
    answerIndex: 2,
    explanation: String.raw`A pilot (reference) signal is a predefined sequence known to both transmitter and receiver (Lec 5, Slides 45–47). By correlating the distorted received pilot with the known reference, the receiver estimates attenuation, phase shift, and fading — enabling it to predict/equalize how the channel modifies the data signal. It does not amplify power (A), encrypt data (B), or directly suppress noise (D).`
  },
  {
    id: "q-m5-005",
    moduleId: "mod-5",
    topic: "Propagation Models",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 34)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which model includes ground reflections?`,
    diagramId: null,
    options: [
      String.raw`2-ray model`,
      String.raw`Free-space model`,
      String.raw`Friis' model (printed as "Frii's model")`,
      String.raw`Additive model`
    ],
    answerIndex: 0,
    explanation: String.raw`The <strong>2-ray ground-reflection model</strong> (Lec 5, Slides 50 &amp; 62) combines the direct line-of-sight (LoS) path with a single ground-reflected ray, yielding \(P_r \propto d^{-4}\) in the far field. Free-space / Friis' model (B, C) assumes no reflections at all. The additive (AWGN) model (D) models random noise only. <em>(Minor exam print typo: "Frii's model" for Friis' model.)</em>`
  },
  {
    id: "q-m5-006",
    moduleId: "mod-5",
    topic: "Receiver Sensitivity",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 35)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What does receiver sensitivity define?`,
    diagramId: null,
    options: [
      String.raw`Max signal strength`,
      String.raw`Noise level`,
      String.raw`Min RSSI to decode signal`,
      String.raw`Antenna gain`
    ],
    answerIndex: 2,
    explanation: String.raw`Per Lec 5 Slide 68, <strong>receiver sensitivity</strong> is the minimum received signal strength indicator (RSSI, typically expressed in dBm, e.g. \(-70\) to \(-82\text{ dBm}\) for Bluetooth) required for a receiver to reliably detect and decode a signal. If RSSI drops below this threshold, the signal becomes unintelligible. It is neither maximum power (A), raw noise floor (B), nor antenna gain (D).`
  },
  {
    id: "q-m5-007",
    moduleId: "mod-5",
    topic: "Channel Definition",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 1)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`A communication channel is:`,
    diagramId: null,
    options: [
      String.raw`A signal amplification`,
      String.raw`A frequency band`,
      String.raw`A modulation technique`,
      String.raw`A medium of transmission`
    ],
    answerIndex: 3,
    explanation: String.raw`Per Lec 5 Slide 4, a channel is the medium (physical or logical) used to convey information signals from a sender (source) to a receiver (destination). Amplification (A), a frequency band alone (B), and modulation (C) are system blocks/resources, not the definition of a channel.`
  },
  {
    id: "q-m5-008",
    moduleId: "mod-5",
    topic: "Wireless vs Wired Media",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 2)",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Which is NOT a wireless medium?`,
    diagramId: null,
    options: [
      String.raw`Microwaves`,
      String.raw`Coaxial cable`,
      String.raw`Radio waves`,
      String.raw`Infrared`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 5 Slide 5, <strong>coaxial cable</strong> is a <em>wired (guided)</em> physical transmission medium (along with twisted-pair and fiber-optic cable). Microwaves (A), radio waves (C), and infrared light (D) are all <em>wireless (unguided)</em> media.`
  },
  {
    id: "q-m5-009",
    moduleId: "mod-5",
    topic: "Channel Variability",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 3)",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Channel variability occurs due to all EXCEPT:`,
    diagramId: null,
    options: [
      String.raw`User movement`,
      String.raw`Weather changes`,
      String.raw`Higher transmit power`,
      String.raw`Buildings`
    ],
    answerIndex: 2,
    explanation: String.raw`Lec 5 Slide 7 identifies four causes of wireless channel variability: buildings (reflection/blockage), weather conditions (rain/humidity), movement of users/objects (Doppler/fading), and interference. Raising transmit power (C) shifts the received power level upward equally but does not cause the channel itself to fluctuate.`
  },
  {
    id: "q-m5-010",
    moduleId: "mod-5",
    topic: "Wireless Channel Models",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 4)",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`A wireless channel model is used to:`,
    diagramId: null,
    options: [
      String.raw`Predict how signals propagate in the environment`,
      String.raw`Increase antenna size`,
      String.raw`Remove noise completely`,
      String.raw`Modify modulation technique`
    ],
    answerIndex: 0,
    explanation: String.raw`Per Lec 5 Slides 9 &amp; 12, a wireless channel model is a mathematical or simulation-based representation that acts like a virtual environment to predict received signal strength, delay, attenuation, and distortion before deploying real hardware. It does not change antenna geometry (B), eliminate noise (C), or alter modulation (D).`
  },
  {
    id: "q-m5-011",
    moduleId: "mod-5",
    topic: "Propagation Mechanisms",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 5)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Diffraction refers to:`,
    diagramId: null,
    options: [
      String.raw`Reflection`,
      String.raw`Bending of waves around obstacles`,
      String.raw`Scattering`,
      String.raw`Absorption`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 5 Slide 10, <strong>diffraction</strong> is the bending of radio waves around sharp edges and obstacles (e.g., building rooftops or hill crests). By contrast, reflection (A) is bouncing off large smooth surfaces, scattering (C) is spreading in many directions off small/rough objects, and absorption (D) is energy converted into heat inside a medium.`
  },
  {
    id: "q-m5-012",
    moduleId: "mod-5",
    topic: "Noise Types (Thermal)",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 6)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Thermal noise follows:`,
    diagramId: null,
    options: [
      String.raw`Uniform`,
      String.raw`Exponential`,
      String.raw`Gaussian`,
      String.raw`Rayleigh`
    ],
    answerIndex: 2,
    explanation: String.raw`Thermal (Johnson–Nyquist) noise results from random thermal motion of electrons in conductors and follows a zero-mean <strong>Gaussian</strong> (normal) probability distribution — making it the core noise model in the AWGN channel (Lec 5, Slide 16). Exponential (B) models M/M/1 service times, Rayleigh (D) models NLoS small-scale fading envelopes, and Uniform (A) is not thermal noise.`
  },
  {
    id: "q-m5-013",
    moduleId: "mod-5",
    topic: "Noise Types (Shot)",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 7)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Shot noise occurs in:`,
    diagramId: null,
    options: [
      String.raw`Antennas`,
      String.raw`Semiconductors`,
      String.raw`Optical fibers`,
      String.raw`Air`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 5 Slide 16, <strong>shot noise</strong> is caused by discrete random movement of charge carriers in <strong>semiconductor devices</strong> (diodes, transistors) and follows a Poisson distribution. <div class="callout callout-trap"><strong>Exam Trap (Observed Student Mistake):</strong> On the scanned 2025–2026 Final, a student circled <em>D (Air)</em>! Do NOT confuse shot noise (inside semiconductors) with atmospheric noise (lightning/storms in the air).</div>`
  },
  {
    id: "q-m5-014",
    moduleId: "mod-5",
    topic: "Noise Types (Atmospheric)",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 8)",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Atmospheric noise is mainly caused by:`,
    diagramId: null,
    options: [
      String.raw`Lightning and storms`,
      String.raw`Shot noise`,
      String.raw`Thermal effects`,
      String.raw`Reflection`
    ],
    answerIndex: 0,
    explanation: String.raw`Per Lec 5 Slide 17, <strong>atmospheric (natural) noise</strong> originates from natural phenomena such as lightning, storms, and solar activity, mainly affecting radio and shortwave communications in bad weather. Shot noise (B) comes from semiconductors, thermal noise (C) from resistors/conductors, and reflection (D) causes multipath fading, not atmospheric noise.`
  },
  {
    id: "q-m5-015",
    moduleId: "mod-5",
    topic: "AWGN Model",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 9)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`In AWGN, "white" means:`,
    diagramId: null,
    options: [
      String.raw`Low-frequency`,
      String.raw`High-frequency`,
      String.raw`Equal power across all frequencies`,
      String.raw`Multicolored noise`
    ],
    answerIndex: 2,
    explanation: String.raw`Per Lec 5 Slide 25, <strong>white</strong> means the noise has a flat (constant) power spectral density — it affects <strong>all frequencies equally</strong>, analogous to white light containing equal energy across all visible wavelengths. Low- or high-frequency bias (A, B) describes colored noise (e.g., pink/blue noise), and (D) is a nonsense distractor.`
  },
  {
    id: "q-m5-016",
    moduleId: "mod-5",
    topic: "Multipath Effects",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 10)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Multipath causes:`,
    diagramId: null,
    options: [
      String.raw`No variation`,
      String.raw`Constant power`,
      String.raw`Fading`,
      String.raw`Perfect reception`
    ],
    answerIndex: 2,
    explanation: String.raw`Multiple reflected, diffracted, and scattered replicas of the transmitted wave arrive with different delays and phases, adding constructively and destructively to cause rapid amplitude fluctuations known as <strong>fading</strong> (plus ISI and dispersion). Options (A), (B), and (D) describe an ideal single-path distortion-free channel.`
  },
  {
    id: "q-m5-017",
    moduleId: "mod-5",
    topic: "Shadowing Distribution",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 18)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 0.5,
    prompt: String.raw`Shadowing is modelled by ________ distribution.`,
    diagramId: null,
    options: [
      String.raw`Log-normal`,
      String.raw`Uniform`,
      String.raw`Poisson`,
      String.raw`Rayleigh`
    ],
    answerIndex: 0,
    explanation: String.raw`Large-scale shadowing attenuation expressed in <strong>dB</strong> follows a Gaussian (normal) distribution, which means linear-scale power follows a <strong>log-normal</strong> distribution. <div class="callout callout-trap"><strong>Exam Trap (Observed Student Mistake):</strong> On the scanned 2025–2026 Final, a student circled <em>C (Poisson)</em>! Remember: <strong>Log-normal</strong> = Shadowing; <strong>Poisson</strong> = Shot noise / M/M/1 packet arrivals; <strong>Rayleigh</strong> = Small-scale NLoS fading envelope; <strong>Gaussian</strong> = Thermal noise (AWGN).</div>`
  },
  {
    id: "q-m5-018",
    moduleId: "mod-5",
    topic: "Friis Free-Space Path Loss",
    type: "numerical",
    source: "Old Final 2025-2026 (Q2.1)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 6,
    prompt: String.raw`A transmitter sends a signal with transmit power \(P_T = 10\text{ W}\) using unit-gain antennas. The carrier frequency is \(2\text{ GHz}\), and the distance between transmitter and receiver is \(200\text{ meters}\). Using Friis' free-space propagation model, compute the received power \(P_R\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Compute Wavelength \(\lambda\):</strong></p>
$$\lambda = \frac{c}{f} = \frac{3 \times 10^8}{2 \times 10^9} = 0.15\text{ m}$$
<p><strong>Step 2 — Apply Friis' Free-Space Equation</strong> (unit gain: \(G_T = G_R = 1\)):</p>
$$P_R = P_T G_T G_R \left(\frac{\lambda}{4\pi d}\right)^2 = 10 \times 1 \times 1 \times \left(\frac{0.15}{4\pi \times 200}\right)^2$$
<p><strong>Step 3 — Evaluate:</strong></p>
$$4\pi d = 4\pi(200) = 2513.274\text{ m}, \qquad \frac{\lambda}{4\pi d} = 5.9683 \times 10^{-5}$$
$$P_R = 10 \times (5.9683 \times 10^{-5})^2 = 10 \times 3.5621 \times 10^{-9} = \mathbf{3.562 \times 10^{-8}\text{ W}}$$
<p>Equivalently: \(P_R = \mathbf{35.62\text{ nW}} \approx \mathbf{-74.48\text{ dBW}} \approx \mathbf{-44.48\text{ dBm}}\).</p>`,
    explanation: String.raw`Rubric (6 marks): wavelength formula &amp; value (1.5 pts), correct Friis formula with \(4\pi d\) squared (2 pts), substitution &amp; final numeric answer with unit (2.5 pts). <div class="callout callout-trap"><strong>Exam Trap (Observed Student Error):</strong> On the scanned 2025–2026 Final, a student wrote \(1.424 \times 10^{-7}\text{ W}\) — exactly <strong>4× too large</strong> because they divided by \(2\pi d\) instead of \(4\pi d\)! Always remember the spherical surface area is \(4\pi d^2\), giving \((4\pi d)^2\) in the denominator of Friis' law.</div>`
  },

  // =========================================================================
  // MODULE 5 — EXTRA PRACTICE (48 Qs: q-m5-019 .. q-m5-066)
  // =========================================================================
  {
    id: "q-m5-019",
    moduleId: "mod-5",
    topic: "Logical Multiplexing (FDM/TDM/CDM)",
    type: "compare",
    source: "Extra Practice (Lec 5, Slide 6)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare <strong>FDM</strong>, <strong>TDM</strong>, and <strong>CDM</strong> as logical transmission media sharing a single physical wireless channel.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Feature</th><th>FDM (Frequency-Division)</th><th>TDM (Time-Division)</th><th>CDM (Code-Division)</th></tr></thead>
<tbody>
<tr><td><strong>Shared Resource Split</strong></td><td>Separate frequency bands</td><td>Separate time slots</td><td>Unique orthogonal/PN codes</td></tr>
<tr><td><strong>Transmission Overlap</strong></td><td>All users simultaneous, distinct \(f\)</td><td>One user at a time, full band</td><td>All users simultaneous, same band</td></tr>
<tr><td><strong>Separation Mechanism</strong></td><td>Bandpass filters + guard bands</td><td>Slot timing sync + guard times</td><td>Code correlation / despreading</td></tr>
<tr><td><strong>Key Trade-off</strong></td><td>Guard bands reduce efficiency</td><td>Requires tight synchronization</td><td>Soft capacity; near-far interference</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (4 marks): 1 mark per method covering how the shared channel is partitioned and how simultaneous access is handled, plus 1 mark noting a practical trade-off. Note that Lec 5 Slide 6 illustrates CDM conceptually with overlapping sine waves — real CDMA separates users using orthogonal/pseudorandom spreading codes.`
  },
  {
    id: "q-m5-020",
    moduleId: "mod-5",
    topic: "Channel Variability & 4 Regimes",
    type: "compare",
    source: "Extra Practice (Lec 5, Slide 8)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Describe the four wireless channel condition regimes formed by combining <em>environment</em> (Free Space vs. Reflecting Wall) and <em>mobility</em> (Fixed vs. Moving).`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Regime</th><th>Propagation Paths</th><th>Time Variation / Doppler</th><th>Expected Signal Quality</th></tr></thead>
<tbody>
<tr><td><strong>1. Free Space, Fixed</strong></td><td>Single direct LoS path</td><td>None (static channel)</td><td>Strong and stable</td></tr>
<tr><td><strong>2. Free Space, Moving</strong></td><td>Single direct LoS path</td><td>Doppler shift from motion</td><td>Slowly varying frequency/phase &amp; path loss</td></tr>
<tr><td><strong>3. Reflecting Wall, Fixed</strong></td><td>Direct + multiple reflected paths</td><td>Static geometry (no Doppler)</td><td>Multipath interference (position-dependent peaks/nulls)</td></tr>
<tr><td><strong>4. Reflecting Wall, Moving</strong></td><td>Multiple reflected/scattered paths</td><td>Time-varying Doppler on each path</td><td>Severe, rapid fading (worst-case regime)</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (4 marks): 1 mark for each correctly characterized quadrant from Lec 5 Slide 8. The key insight is that <em>reflections create multipath</em> (spatial/frequency selectivity) while <em>motion creates Doppler</em> (time variation), and combining both produces severe fading.`
  },
  {
    id: "q-m5-021",
    moduleId: "mod-5",
    topic: "Channel Variability",
    type: "tf",
    source: "Extra Practice (Lec 5, Slide 7)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: System designers can fully predict and eliminate all wireless channel variations caused by weather, buildings, and user mobility.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Lec 5 Slide 7 explicitly warns that wireless signal variations from buildings, weather, mobility, and interference are unpredictable and cannot be fully controlled by system designers — instead, engineers model them statistically and design mitigation techniques (diversity, equalization, coding, power control).`
  },
  {
    id: "q-m5-022",
    moduleId: "mod-5",
    topic: "Propagation Mechanisms",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 10)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which propagation mechanism dominates when a radio wave strikes a rough surface or small objects (like tree foliage or street signs) whose dimensions are comparable to or smaller than the wavelength \(\lambda\)?`,
    diagramId: null,
    options: [
      String.raw`Specular reflection`,
      String.raw`Scattering`,
      String.raw`Free-space attenuation`,
      String.raw`Diffraction`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 5 Slide 10, <strong>scattering</strong> occurs when signals hit small or rough objects (foliage, debris, rough walls) and spread out in many directions. Reflection (A) occurs on large smooth surfaces relative to \(\lambda\), diffraction (D) bends around sharp edges, and free-space attenuation (C) is geometric spreading without obstacles.`
  },
  {
    id: "q-m5-023",
    moduleId: "mod-5",
    topic: "Propagation Mechanisms",
    type: "draw",
    source: "Extra Practice (Lec 5, Slides 10 & 32)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Sketch and label a wireless propagation scenario from a base station (Tx) to a smartphone (Rx) illustrating all four multipath mechanisms: <strong>Direct (LoS/Penetration)</strong>, <strong>Reflection</strong>, <strong>Diffraction</strong>, and <strong>Scattering</strong>.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required sketch elements:</strong></p>
<ul>
  <li><strong>Tx tower</strong> on the left and <strong>Rx mobile</strong> on the right, with a tall building, sharp rooftop edge, and foliage/small rough scatterers in between.</li>
  <li><strong>Direct / Penetrating path:</strong> straight ray from Tx to Rx (dashed through obstacle if attenuated).</li>
  <li><strong>Reflected path:</strong> ray bouncing off a large smooth surface (building facade or ground) obeying angle of incidence = angle of reflection.</li>
  <li><strong>Diffracted path:</strong> curved ray bending over the sharp top edge/corner of an obstructing building into the shadow region behind it.</li>
  <li><strong>Scattered path:</strong> ray striking small/rough objects (tree leaves, streetlamp) and fanning out into multiple weaker arrows, one reaching Rx.</li>
</ul>`,
    explanation: String.raw`Rubric (4 marks): 1 mark per accurately drawn and labeled propagation path showing the correct physical interaction geometry (smooth large surface for reflection, sharp edge for diffraction, rough/small objects for scattering, straight line for direct path).`
  },
  {
    id: "q-m5-024",
    moduleId: "mod-5",
    topic: "Signal Degradation Effects",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 11)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which signal degradation effect is defined specifically as disturbances caused by <em>other transmitters or electronic systems</em> overlapping the desired signal?`,
    diagramId: null,
    options: [
      String.raw`Path loss`,
      String.raw`Thermal noise`,
      String.raw`Interference`,
      String.raw`Fading`
    ],
    answerIndex: 2,
    explanation: String.raw`Per Lec 5 Slide 11, <strong>interference</strong> comes from other transmitters or networks disturbing the desired signal. Path loss (A) is weakening with distance, noise (B) is unwanted random electronic/environmental disturbance, and fading (D) is fluctuation due to multipath and motion.`
  },
  {
    id: "q-m5-025",
    moduleId: "mod-5",
    topic: "Noise Types (Thermal)",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slide 16)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A Wi-Fi receiver operates over a bandwidth \(B = 20\text{ MHz}\) at room temperature \(T = 290\text{ K}\). Using Boltzmann's constant \(k_B = 1.38 \times 10^{-23}\text{ J/K}\), calculate the thermal noise floor power \(N = k_B T B\) in both Watts and dBm.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Linear Thermal Noise Power:</strong></p>
$$N = k_B T B = (1.38 \times 10^{-23})(290)(20 \times 10^6) = \mathbf{8.004 \times 10^{-14}\text{ W}}$$
<p><strong>Step 2 — Convert to mW and dBm:</strong></p>
$$N_{\text{mW}} = 8.004 \times 10^{-11}\text{ mW}$$
$$N_{\text{dBm}} = 10\log_{10}(8.004 \times 10^{-11}) = \mathbf{-100.97\text{ dBm}}$$
<p><em>(Quick sanity check: room-temperature noise floor density is \(-174\text{ dBm/Hz}\); adding \(10\log_{10}(20\times 10^6) = 73.01\text{ dB}\) gives \(-100.99\text{ dBm} \approx -101\text{ dBm}\).)</em></p>`,
    explanation: String.raw`Rubric (3 marks): formula \(N = k_B T B\) (1 pt), linear power \(8.004 \times 10^{-14}\text{ W}\) (1 pt), conversion to \(-100.97\text{ dBm}\) (1 pt). Remember to multiply W by \(10^3\) to get mW before taking \(10\log_{10}\) for dBm!`
  },
  {
    id: "q-m5-026",
    moduleId: "mod-5",
    topic: "Noise Types (Shot)",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 16)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which probability distribution fundamentally governs <strong>shot noise</strong> arising from discrete charge carriers in diodes and transistors?`,
    diagramId: null,
    options: [
      String.raw`Poisson distribution`,
      String.raw`Rayleigh distribution`,
      String.raw`Log-normal distribution`,
      String.raw`Uniform distribution`
    ],
    answerIndex: 0,
    explanation: String.raw`Per Lec 5 Slides 16 &amp; 20, shot noise follows a <strong>Poisson distribution</strong> (though at high current/arrival rates it is often approximated by a Gaussian). Rayleigh (B) describes NLoS small-scale fading envelopes, log-normal (C) describes large-scale shadowing, and uniform (D) describes phase distributions over \([0, 2\pi)\).`
  },
  {
    id: "q-m5-027",
    moduleId: "mod-5",
    topic: "Noise Types (Man-Made)",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 17)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Electric motors, vehicle ignition systems, and high-voltage power lines in urban areas primarily generate which type of noise?`,
    diagramId: null,
    options: [
      String.raw`Atmospheric noise`,
      String.raw`Man-made (industrial) noise`,
      String.raw`Shot noise`,
      String.raw`Crosstalk`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 5 Slide 17, <strong>man-made (industrial) noise</strong> comes from artificial electrical/electronic equipment such as motors, cars, and power lines and is heavily concentrated in urban environments. Atmospheric noise (A) is natural (lightning, solar), shot noise (C) is inside semiconductors, and crosstalk (D) is channel-to-channel leakage.`
  },
  {
    id: "q-m5-028",
    moduleId: "mod-5",
    topic: "Noise Types (Intermodulation)",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slide 18)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Two strong signals at \(f_1 = 900\text{ MHz}\) and \(f_2 = 905\text{ MHz}\) enter a nonlinear power amplifier. Calculate the two <strong>third-order intermodulation (IM3)</strong> spurious frequencies (\(2f_1 - f_2\) and \(2f_2 - f_1\)) and the sum frequency (\(f_1 + f_2\)). Why are IM3 products especially dangerous?`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>IM3 lower product:</strong> \(2f_1 - f_2 = 2(900) - 905 = \mathbf{895\text{ MHz}}\)</li>
  <li><strong>IM3 upper product:</strong> \(2f_2 - f_1 = 2(905) - 900 = \mathbf{910\text{ MHz}}\)</li>
  <li><strong>Second-order sum product:</strong> \(f_1 + f_2 = 900 + 905 = \mathbf{1805\text{ MHz}}\)</li>
</ul>
<p><strong>Why IM3 products are dangerous:</strong> Unlike \(f_1 + f_2 = 1805\text{ MHz}\) (far out-of-band and easily filtered), \(895\text{ MHz}\) and \(910\text{ MHz}\) fall right next to \(f_1\) and \(f_2\) inside the receiver's operating passband, making them very difficult to filter out.</p>`,
    explanation: String.raw`Rubric (3 marks): 0.5 pt each for \(895\), \(910\), and \(1805\text{ MHz}\), plus 1.5 pts explaining that IM3 terms land inside/adjacent to the desired channel band and resist standard bandpass filtering (Lec 5, Slide 18).`
  },
  {
    id: "q-m5-029",
    moduleId: "mod-5",
    topic: "Noise Types (Crosstalk)",
    type: "tf",
    source: "Extra Practice (Lec 5, Slide 18)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: Crosstalk is caused by two signals mixing inside a single nonlinear amplifier to create new frequencies like \(2f_1 - f_2\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Mixing inside a nonlinear device produces <em>intermodulation noise</em>. <strong>Crosstalk</strong> is unwanted signal <em>leakage</em> from one communication channel into another due to improper shielding or electromagnetic coupling between adjacent wires, traces, or antennas (Lec 5, Slide 18).`
  },
  {
    id: "q-m5-030",
    moduleId: "mod-5",
    topic: "Noise Types (Impulse)",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 19)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which noise type consists of short-duration, high-amplitude spikes (from switching circuits or electrical discharges) and causes sudden bursts of <strong>digital bit errors</strong>?`,
    diagramId: null,
    options: [
      String.raw`Thermal noise`,
      String.raw`Shot noise`,
      String.raw`Impulse noise`,
      String.raw`Crosstalk`
    ],
    answerIndex: 2,
    explanation: String.raw`Per Lec 5 Slide 19, <strong>impulse noise</strong> appears as sharp, short, high-amplitude bursts caused by switching circuits, discharges, or faulty equipment. While low-level Gaussian noise may leave a digital edge intact, a single impulse spike flips voltage levels across decision thresholds and causes critical bit errors.`
  },
  {
    id: "q-m5-031",
    moduleId: "mod-5",
    topic: "7 Noise Sources Diagnostic Matrix",
    type: "compare",
    source: "Extra Practice (Lec 5, Slide 20)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`Construct the <strong>Noise Diagnostic Matrix</strong> summarizing all 7 wireless noise sources: primary cause and key characteristic/distribution.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Noise Type</th><th>Primary Cause</th><th>Key Characteristic / Distribution</th></tr></thead>
<tbody>
<tr><td><strong>1. Thermal</strong></td><td>Random electron motion in conductors/resistors</td><td>Gaussian distribution (main AWGN model)</td></tr>
<tr><td><strong>2. Shot</strong></td><td>Discrete charge carrier flow in semiconductors</td><td>Poisson distribution (diodes, transistors)</td></tr>
<tr><td><strong>3. Atmospheric</strong></td><td>Natural events (lightning, storms, solar activity)</td><td>Affects radio/shortwave, worse in storms</td></tr>
<tr><td><strong>4. Man-Made</strong></td><td>Industrial equipment, motors, vehicles, power lines</td><td>Urban areas; interferes with mobile signals</td></tr>
<tr><td><strong>5. Intermodulation</strong></td><td>Mixing of \(\ge 2\) signals in nonlinear devices (amplifiers)</td><td>Generates new frequencies (\(2f_1-f_2, 2f_2-f_1, f_1+f_2\))</td></tr>
<tr><td><strong>6. Crosstalk</strong></td><td>Improper shielding or coupling between lines/antennas</td><td>Signal leakage from one channel into another</td></tr>
<tr><td><strong>7. Impulse</strong></td><td>Switching circuits, discharges, faulty equipment</td><td>Short high-amplitude spikes causing bit errors</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (5 marks): complete identification of all 7 noise sources with accurate cause and key characteristic/distribution (Lec 5, Slide 20). Also review the 4 mitigation strategies (Slide 21): Filtering, Shielding, Error Correction, and Power Control.`
  },
  {
    id: "q-m5-032",
    moduleId: "mod-5",
    topic: "Noise Mitigation",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 21)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which of the following is NOT one of the four primary noise mitigation strategies highlighted in Lecture 5?`,
    diagramId: null,
    options: [
      String.raw`Filtering`,
      String.raw`Shielding`,
      String.raw`Error correction`,
      String.raw`Increasing antenna length`
    ],
    answerIndex: 3,
    explanation: String.raw`Lec 5 Slide 21 lists four noise mitigation strategies: <strong>Filtering</strong> (removes out-of-band noise/IM products), <strong>Shielding</strong> (blocks crosstalk/external EMI), <strong>Error Correction</strong> (recovers bits flipped by impulse/thermal noise), and <strong>Power Control</strong> (maintains adequate SNR). Increasing antenna length (D) does not mitigate noise — antenna size matches carrier wavelength.`
  },
  {
    id: "q-m5-033",
    moduleId: "mod-5",
    topic: "AWGN Model",
    type: "short",
    source: "Extra Practice (Lec 5, Slides 24–27)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Write the AWGN channel input–output equation, specify the distribution of \(n(t)\) (meaning of both parameters), and explain the three words <strong>Additive</strong>, <strong>White</strong>, and <strong>Gaussian</strong>. What real-world phenomena does AWGN deliberately ignore?`,
    diagramId: null,
    answerText: String.raw`<p><strong>Equation:</strong> \(r(t) = \alpha s(t) + n(t)\), where \(s(t)\) is the transmitted signal, \(\alpha\) is channel gain/loss, \(n(t)\) is noise, and \(r(t)\) is the received signal.</p>
<p><strong>Noise distribution:</strong> \(n(t) \sim \mathcal{N}(0, \sigma^2)\)</p>
<ul>
  <li><strong>Mean \(= 0\):</strong> No DC bias (equally likely to be positive or negative).</li>
  <li><strong>Variance \(\sigma^2\):</strong> Actual noise power in the system.</li>
</ul>
<p><strong>Three assumptions:</strong> (1) <em>Additive</em>: added linearly to the signal; (2) <em>White</em>: flat/constant PSD across all frequencies; (3) <em>Gaussian</em>: bell-curve normal amplitude distribution.</p>
<p><strong>Deliberately ignored:</strong> Complex wireless effects such as multipath <em>fading</em> and <em>interference</em> — AWGN isolates the impact of noise alone.</p>`,
    explanation: String.raw`Rubric (4 marks): equation with \(\alpha\) (1 pt), \(n(t)\sim\mathcal{N}(0,\sigma^2)\) with mean &amp; variance meanings (1 pt), all three A/W/G definitions (1.5 pts), noting it ignores fading and interference (0.5 pt).`
  },
  {
    id: "q-m5-034",
    moduleId: "mod-5",
    topic: "AWGN Model",
    type: "tf",
    source: "Extra Practice (Lec 5, Slide 27)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: In the AWGN model \(n(t) \sim \mathcal{N}(0, \sigma^2)\), the variance \(\sigma^2\) represents the average noise voltage bias (DC offset).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> The <em>mean</em> (\(\mu = 0\)) represents the DC bias (zero means no bias). The <strong>variance \(\sigma^2\)</strong> represents the actual <strong>noise power</strong> (mean-square value, since \(\mathbb{E}[n^2] = \sigma^2 + \mu^2 = \sigma^2\)).`
  },
  {
    id: "q-m5-035",
    moduleId: "mod-5",
    topic: "Shannon Capacity (Slide 28 Erratum Trap!)",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 28 Erratum)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`<strong>[Erratum Check]</strong> Lecture 5 Slide 28 prints \(C = B\log_2\!\left(1 + \dfrac{P}{N_0 B \cdot \text{SNR}}\right)\). What is the <em>mathematically correct</em> Shannon–Hartley channel capacity formula?`,
    diagramId: null,
    options: [
      String.raw`\(C = B\log_2\!\left(1 + \dfrac{P}{N_0 B \cdot \text{SNR}}\right)\)`,
      String.raw`\(C = B\log_2\!\left(1 + \dfrac{P}{N_0 B}\right) = B\log_2(1 + \text{SNR})\)`,
      String.raw`\(C = 2B\log_2\!\left(1 + \text{SNR}_{\text{dB}}\right)\)`,
      String.raw`\(C = B\log_{10}\!\left(1 + \dfrac{N_0 B}{P}\right)\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<div class="callout callout-trap"><strong>Slide 28 Erratum Alert!</strong> Because \(\text{SNR} = \dfrac{P}{N_0 B}\) (linear scale), multiplying the denominator by \(\text{SNR}\) collapses the fraction to \(\dfrac{P}{N_0 B \cdot (P / N_0 B)} = 1\), wrongly giving \(C = B\log_2(2) = B\) regardless of signal power!</div>The true Shannon–Hartley theorem is \(C = B\log_2\!\left(1 + \dfrac{P}{N_0 B}\right) = B\log_2(1 + \text{SNR})\) with <strong>linear</strong> SNR (NOT dB). Option (C) wrongly puts factor 2 and dB SNR; option (D) uses \(\log_{10}\) and inverts SNR.`
  },
  {
    id: "q-m5-036",
    moduleId: "mod-5",
    topic: "Shannon Capacity",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slide 28)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A wireless link has bandwidth \(B = 10\text{ MHz}\), received signal power \(P = 1\text{ nW}\), and noise PSD \(N_0 = 10^{-17}\text{ W/Hz}\). (a) Compute total noise power \(N_0 B\) and linear/dB \(\text{SNR}\). (b) Compute the true Shannon capacity \(C\). (c) Show what erroneous number you get if you blindly plug into Slide 28's typo formula.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Noise power &amp; SNR:</strong></p>
$$N_0 B = (10^{-17}\text{ W/Hz})(10 \times 10^6\text{ Hz}) = \mathbf{10^{-10}\text{ W}}$$
$$\text{SNR}_{\text{lin}} = \frac{P}{N_0 B} = \frac{10^{-9}}{10^{-10}} = \mathbf{10} \qquad \Longrightarrow \qquad \text{SNR}_{\text{dB}} = 10\log_{10}(10) = \mathbf{10\text{ dB}}$$
<p><strong>(b) True Shannon Capacity:</strong></p>
$$C_{\text{true}} = B\log_2(1 + \text{SNR}_{\text{lin}}) = 10\text{ MHz} \times \log_2(11) = 10 \times 3.4594 = \mathbf{34.59\text{ Mbps}}$$
<p><strong>(c) Slide 28 typo formula result:</strong></p>
$$C_{\text{typo}} = 10\text{ MHz} \times \log_2\!\left(1 + \frac{10^{-9}}{10^{-10} \times 10}\right) = 10 \times \log_2(2) = \mathbf{10.00\text{ Mbps}} \quad (\text{wrong!})$$`,
    explanation: String.raw`Rubric (4 marks): \(N_0 B\) &amp; linear/dB SNR (1.5 pts), correct capacity \(34.59\text{ Mbps}\) (1.5 pts), identifying why the Slide 28 typo cancels SNR and collapses to \(10\text{ Mbps}\) (1 pt).`
  },
  {
    id: "q-m5-037",
    moduleId: "mod-5",
    topic: "Shannon Capacity",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 2,
    prompt: String.raw`Calculate the Shannon capacity of a \(20\text{ MHz}\) channel operating at \(\text{SNR} = 20\text{ dB}\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Convert dB to linear SNR:</strong></p>
$$\text{SNR}_{\text{lin}} = 10^{20/10} = 10^2 = 100$$
<p><strong>Step 2 — Apply Shannon–Hartley Theorem:</strong></p>
$$C = 20\text{ MHz} \times \log_2(1 + 100) = 20 \times \log_2(101) = 20 \times 6.6582 = \mathbf{133.16\text{ Mbps}}$$`,
    explanation: String.raw`Common mistake: plugging \(20\) directly into \(\log_2(1 + 20)\) gives \(87.8\text{ Mbps}\) — WRONG! Always convert \(\text{SNR}_{\text{dB}}\) to linear scale via \(10^{\text{SNR}_{\text{dB}}/10}\) first.`
  },
  {
    id: "q-m5-038",
    moduleId: "mod-5",
    topic: "LTI vs LTV Channel Models",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slides 31 & 41)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`A channel satisfies <strong>both</strong> \(H\{a x_1(t) + b x_2(t)\} = a H\{x_1(t)\} + b H\{x_2(t)\}\) and \(H\{x(t - t_0)\} = y(t - t_0)\). What type of system is it?`,
    diagramId: null,
    options: [
      String.raw`Nonlinear time-invariant`,
      String.raw`Linear time-variant (LTV)`,
      String.raw`Linear time-invariant (LTI)`,
      String.raw`Purely additive noise (AWGN)`
    ],
    answerIndex: 2,
    explanation: String.raw`Per Lec 5 Slide 41, the first equation is <strong>linearity (superposition)</strong> and the second equation is <strong>time-invariance</strong>. Together they define a <strong>Linear Time-Invariant (LTI)</strong> system, whose impulse response simplifies from \(h(t, \tau)\) to \(h(\tau)\) and whose output is standard convolution \(y(t) = (h * x)(t) + n(t)\).`
  },
  {
    id: "q-m5-039",
    moduleId: "mod-5",
    topic: "LTI Assumption & Short Bursts",
    type: "tf",
    source: "Extra Practice (Lec 5, Slide 40)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: Real wireless channels are inherently LTI, so they can always be assumed constant even across arbitrarily long transmission frames.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Real wireless channels are inherently <strong>LTV</strong> (time-varying, Slide 31). The LTI approximation only holds over <strong>short bursts strictly shorter than the channel's coherence time \(T_c\)</strong> (Slide 40), where channel variation is negligible.`
  },
  {
    id: "q-m5-040",
    moduleId: "mod-5",
    topic: "Continuous vs Discrete Channel Models",
    type: "compare",
    source: "Extra Practice (Lec 5, Slides 36 & 43)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare the <strong>continuous-time</strong> and <strong>discrete-time</strong> noisy LTV wireless channel models (domain, engine, equation, channel taps, and noise term).`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Feature</th><th>Continuous-Time Model</th><th>Discrete-Time Model</th></tr></thead>
<tbody>
<tr><td><strong>Domain</strong></td><td>Continuous time \(t\)</td><td>Discrete sample index \(n\)</td></tr>
<tr><td><strong>Math Engine</strong></td><td>Integral \(\int\)</td><td>Finite summation \(\sum\)</td></tr>
<tr><td><strong>Core Equation</strong></td><td>\(y(t) = \int_{-\infty}^{\infty} h(t, \tau) x(t - \tau)\,d\tau + n(t)\)</td><td>\(y[n] = \sum_{l=0}^{L-1} h_l[n]\,x[n - l] + w[n]\)</td></tr>
<tr><td><strong>Channel Term</strong></td><td>\(h(t, \tau)\): time-varying impulse response</td><td>\(h_l[n]\): complex gain of tap \(l\) (\(L\) total taps)</td></tr>
<tr><td><strong>Noise Term</strong></td><td>\(n(t)\): continuous-time additive noise</td><td>\(w[n]\): discrete-time additive noise sample</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (4 marks): both equations written accurately (2 pts), plus clear mapping of continuous vs. discrete domain, channel gains, and noise terms (2 pts). Recall Lec 5 Slide 36: continuous theory assumes infinite delay paths, while digital hardware models \(L\) discrete taps using a tapped-delay-line FIR filter.`
  },
  {
    id: "q-m5-041",
    moduleId: "mod-5",
    topic: "Tapped-Delay-Line FIR Model",
    type: "draw",
    source: "Extra Practice (Lec 5, Slide 37)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Draw the canonical <strong>Discrete-Time Tapped Delay Line (FIR Filter)</strong> diagram for a 4-tap multipath channel \(y[n] = \sum_{l=0}^{3} h_l[n]\,x[n-l] + w[n]\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required structure (cascaded chain — NOT parallel delays!):</strong></p>
<ul>
  <li>Input \(x[n]\) enters a horizontal chain of <strong>3 cascaded unit-delay blocks</strong>: \(z^{-1} \to z^{-1} \to z^{-1}\) producing \(x[n]\), \(x[n-1]\), \(x[n-2]\), and \(x[n-3]\).</li>
  <li>Four vertical tap branches drop downward:
    <ul>
      <li>Before 1st \(z^{-1}\): multiply by gain \(h_0[n]\)</li>
      <li>After 1st \(z^{-1}\): multiply by gain \(h_1[n]\)</li>
      <li>After 2nd \(z^{-1}\): multiply by gain \(h_2[n]\)</li>
      <li>After 3rd \(z^{-1}\): multiply by gain \(h_3[n]\)</li>
    </ul>
  </li>
  <li>All four weighted tap outputs enter a bottom summing junction \(\oplus\) together with an additive noise input \(+w[n]\) to yield output \(y[n]\).</li>
</ul>`,
    explanation: String.raw`Rubric (4 marks): cascaded (series) \(z^{-1}\) blocks (1.5 pts), taps \(h_0[n]\)–\(h_3[n]\) before/after each delay (1.5 pts), summing junction with \(+w[n]\) producing \(y[n]\) (1 pt). <em>(Slide 38 contains an AI-drawn illustration quirk with parallel \(z^{-1}\) blocks — always draw the cascaded tapped-delay-line shown on Slide 37!)</em>`
  },
  {
    id: "q-m5-042",
    moduleId: "mod-5",
    topic: "Superposition / Linearity",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 34)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`If a wireless channel responds to \(x_1(t)\) with \(y_1(t)\) and to \(x_2(t)\) with \(y_2(t)\), what does <strong>linearity (superposition)</strong> guarantee for input \(3x_1(t) - 2x_2(t)\)?`,
    diagramId: null,
    options: [
      String.raw`\(3y_1(t) - 2y_2(t)\)`,
      String.raw`\(y_1(3t) - y_2(2t)\)`,
      String.raw`\(3y_1(t) \cdot (-2y_2(t))\)`,
      String.raw`\(y_1(t) + y_2(t)\)`
    ],
    answerIndex: 0,
    explanation: String.raw`By scaling and additivity (Lec 5, Slide 34), \(H\{a x_1(t) + b x_2(t)\} = a H\{x_1(t)\} + b H\{x_2(t)\}\), so input \(3x_1(t) - 2x_2(t)\) yields output \(3y_1(t) - 2y_2(t)\). Scaling time (B), multiplying outputs (C), or dropping coefficients (D) violates linearity.`
  },
  {
    id: "q-m5-043",
    moduleId: "mod-5",
    topic: "Channel Estimation / Pilots",
    type: "short",
    source: "Extra Practice (Lec 5, Slides 46–47)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`List the 7 steps of the <strong>pilot-based channel estimation process</strong> from insertion at the transmitter to parameter estimation at the receiver.`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>Insert:</strong> Transmitter inserts predefined pilot/reference symbols into the transmission.</li>
  <li><strong>Known Reference:</strong> Receiver already stores an identical copy of the clean reference signal.</li>
  <li><strong>Propagate:</strong> Signal travels through the wireless channel (attenuation, phase shifts, noise, fading).</li>
  <li><strong>Capture:</strong> Receiver receives the distorted version of the pilot plus data.</li>
  <li><strong>Pilot Extraction / Detection:</strong> Receiver separates and extracts the received pilot symbols.</li>
  <li><strong>Compare (Correlate):</strong> Receiver compares the distorted pilot against the known pristine reference.</li>
  <li><strong>Estimate Channel:</strong> Comparison yields estimated channel parameters (gain, phase rotation, response) for equalization/detection.</li>
</ol>`,
    explanation: String.raw`Rubric (4 marks): all 7 logical stages in order (0.5 pt each) + 0.5 pt noting that correlation/comparison yields amplitude/phase estimates used to equalize data symbols (Lec 5, Slides 46–47).`
  },
  {
    id: "q-m5-044",
    moduleId: "mod-5",
    topic: "Channel Estimation / Pilots",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 45)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Why is channel estimation essential before equalizing a received wireless signal?`,
    diagramId: null,
    options: [
      String.raw`It doubles the transmitter's battery capacity`,
      String.raw`It determines the attenuation, phase shift, and response introduced by the channel`,
      String.raw`It prevents radio waves from reflecting off buildings`,
      String.raw`It eliminates the need for carrier modulation`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 5 Slide 45, channel estimation answers how much attenuation, phase shift, and distortion the channel added at a given time and frequency, enabling accurate equalization, signal detection, and adaptive modulation/coding. It cannot alter battery size (A), physical reflections (C), or remove carrier modulation (D).`
  },
  {
    id: "q-m5-045",
    moduleId: "mod-5",
    topic: "Friis Free-Space Path Loss",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slides 58–59)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`A transmitter applies \(P_T = 50\text{ W}\) at \(f = 900\text{ MHz}\). Find the received power \(P_R\) at a distance \(d = 100\text{ m}\) assuming free-space propagation and unit-gain antennas (\(G_T = G_R = 1\)). Express \(P_R\) in \(\mu\text{W}\) and dBm.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Friis Linear Equation:</strong></p>
$$P_R = P_T \left(\frac{c}{4\pi f d}\right)^2 = 50 \left(\frac{3 \times 10^8}{4\pi \times 9 \times 10^8 \times 100}\right)^2 = 50 \left(\frac{1}{1200\pi}\right)^2$$
<p><strong>Step 2 — Evaluate:</strong></p>
$$P_R = 50 \times 7.0362 \times 10^{-8} = 3.518 \times 10^{-6}\text{ W} = \mathbf{3.52\text{ }\mu\text{W}}$$
<p><strong>Step 3 — Convert to dBm:</strong></p>
$$P_R\text{ (dBm)} = 10\log_{10}(3.518 \times 10^{-3}\text{ mW}) = \mathbf{-24.54\text{ dBm}}$$`,
    explanation: String.raw`Direct textbook check of Lec 5 Slides 58–59 (which uses \(\pi = 3.14\) and reports \(3.5\text{ }\mu\text{W}\); exact \(\pi\) yields \(3.518\text{ }\mu\text{W}\)). Rubric: formula (1 pt), substitution (1 pt), \(\mu\text{W}\) answer (1 pt), dBm conversion (1 pt).`
  },
  {
    id: "q-m5-046",
    moduleId: "mod-5",
    topic: "Friis Free-Space Path Loss (dB Constant)",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slides 57, 60–61)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`A \(2.4\text{ GHz}\) Wi-Fi router transmits \(P_T = 100\text{ mW}\) using unit-gain antennas (\(0\text{ dBi}\)). Using the universal path-loss formula \(\text{PL (dB)} = 20\log_{10}(d) + 20\log_{10}(f) - 147.55\), compute the free-space path loss and received power (in dBm) at \(d = 10\text{ m}\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Convert Tx power to dBm:</strong></p>
$$P_T\text{ (dBm)} = 10\log_{10}(100\text{ mW}) = \mathbf{20\text{ dBm}}$$
<p><strong>Step 2 — Free-Space Path Loss (\(d\) in m, \(f\) in Hz):</strong></p>
$$\text{PL (dB)} = 20\log_{10}(10) + 20\log_{10}(2.4 \times 10^9) - 147.55$$
$$= 20 + 187.604 - 147.55 = \mathbf{60.05\text{ dB}} \approx 60\text{ dB}$$
<p><strong>Step 3 — Received Power:</strong></p>
$$P_R\text{ (dBm)} = P_T + G_T + G_R - \text{PL} = 20 + 0 + 0 - 60.05 = \mathbf{-40.05\text{ dBm}} \approx -40\text{ dBm}$$`,
    explanation: String.raw`Matches Lec 5 Slides 60–61! <em>Note on Slide 60 typo:</em> the slide writes \(G_T = G_R = 0\text{ dBm}\), but dimensionless antenna gain must be written as \(0\text{ dB}\) or \(0\text{ dBi}\) (NOT dBm). Always verify units: in the \(-147.55\) formula, \(d\) is in <strong>meters</strong> and \(f\) is in <strong>Hz</strong>.`
  },
  {
    id: "q-m5-047",
    moduleId: "mod-5",
    topic: "Friis Universal Constant",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 57)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In the free-space path-loss equation \(\text{FSPL (dB)} = 20\log_{10}(d) + 20\log_{10}(f) - 147.55\), what units MUST \(d\) and \(f\) have?`,
    diagramId: null,
    options: [
      String.raw`\(d\) in km, \(f\) in MHz`,
      String.raw`\(d\) in m, \(f\) in Hz`,
      String.raw`\(d\) in m, \(f\) in GHz`,
      String.raw`\(d\) in km, \(f\) in Hz`
    ],
    answerIndex: 1,
    explanation: String.raw`The constant \(20\log_{10}(4\pi / c) = -147.55\text{ dB}\) uses SI units: \(c \approx 3\times 10^8\text{ m/s}\), so <strong>\(d\) must be in meters (m)</strong> and <strong>\(f\) must be in Hertz (Hz)</strong>. (If you use km and MHz instead, you add \(20\log_{10}(10^3 \times 10^6) = +180\text{ dB}\), yielding the familiar constant <strong>\(+32.44\text{ dB}\)</strong>!)`
  },
  {
    id: "q-m5-048",
    moduleId: "mod-5",
    topic: "Friis Scaling Law",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 52)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Under free-space propagation (Friis' law), if you <strong>double the distance</strong> \(d\) AND <strong>double the carrier frequency</strong> \(f\), by how much does the path loss (in dB) increase?`,
    diagramId: null,
    options: [
      String.raw`+3 dB`,
      String.raw`+6 dB`,
      String.raw`+12 dB`,
      String.raw`+24 dB`
    ],
    answerIndex: 2,
    explanation: String.raw`Since \(\text{FSPL} \propto (fd)^2\), doubling \(d\) adds \(20\log_{10}(2) \approx +6.02\text{ dB}\) and doubling \(f\) adds another \(20\log_{10}(2) \approx +6.02\text{ dB}\). Total increase \(= 6.02 + 6.02 = \mathbf{+12.04\text{ dB} \approx +12\text{ dB}}\) (received power drops by a factor of \(16\)).`
  },
  {
    id: "q-m5-049",
    moduleId: "mod-5",
    topic: "Friis Free-Space with Antenna Gains",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slides 54–55)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`A \(3.5\text{ GHz}\) 5G small-cell base station transmits \(P_T = 20\text{ W}\) through an antenna of gain \(G_T = 15\text{ dBi}\) to a receiver with gain \(G_R = 3\text{ dBi}\) at distance \(d = 500\text{ m}\). Compute (a) \(P_T\) in dBm, (b) isotropic FSPL in dB, and (c) received power \(P_R\) in dBm and nW.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Transmit power in dBm:</strong></p>
$$P_T = 20\text{ W} = 20{,}000\text{ mW} \implies P_T\text{ (dBm)} = 10\log_{10}(20{,}000) = \mathbf{43.01\text{ dBm}}$$
<p><strong>(b) Free-Space Path Loss (FSPL):</strong></p>
$$\text{FSPL} = 20\log_{10}\!\left(\frac{4\pi \times 3.5\times 10^9 \times 500}{3\times 10^8}\right) = 20\log_{10}(73{,}303.83) = \mathbf{97.30\text{ dB}}$$
<p><strong>(c) Received power:</strong></p>
$$P_R\text{ (dBm)} = P_T + G_T + G_R - \text{FSPL} = 43.01 + 15 + 3 - 97.30 = \mathbf{-36.29\text{ dBm}}$$
$$P_R\text{ (W)} = 10^{(-36.29 - 30)/10} = 10^{-6.629} = \mathbf{2.35 \times 10^{-7}\text{ W}} = \mathbf{234.8\text{ nW}}$$`,
    explanation: String.raw`Rubric (5 marks): \(P_T = 43.01\text{ dBm}\) (1 pt), \(\text{FSPL} = 97.30\text{ dB}\) (2 pts), \(P_R = -36.29\text{ dBm}\) (1 pt), linear conversion \(234.8\text{ nW}\) (1 pt). Remember antenna gains in dBi <em>add</em> to \(P_R\) while FSPL <em>subtracts</em>!`
  },
  {
    id: "q-m5-050",
    moduleId: "mod-5",
    topic: "Friis — Solving for Distance",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A \(1.5\text{ GHz}\) transmitter sends \(P_T = 4\text{ W}\) with unit-gain antennas (\(G_T = G_R = 1\)). At what distance \(d\) in free space does the received power drop to \(P_R = 10\text{ nW}\)?`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Wavelength:</strong></p>
$$\lambda = \frac{c}{f} = \frac{3\times 10^8}{1.5\times 10^9} = 0.20\text{ m}$$
<p><strong>Step 2 — Rearrange Friis' Law for \(d\):</strong></p>
$$d = \frac{\lambda}{4\pi}\sqrt{\frac{P_T G_T G_R}{P_R}} = \frac{0.20}{4\pi}\sqrt{\frac{4}{10^{-8}}} = \frac{0.20}{4\pi}\sqrt{4\times 10^8}$$
<p><strong>Step 3 — Evaluate:</strong></p>
$$d = \frac{0.20}{4\pi}(2\times 10^4) = \frac{4000}{4\pi} = \frac{1000}{\pi} \approx \mathbf{318.31\text{ m}}$$`,
    explanation: String.raw`Notice how clean the square root is when units match in Watts (\(10\text{ nW} = 10^{-8}\text{ W}\)). Always check you convert nW/\(\mu\text{W}\)/mW to W before taking \(\sqrt{P_T / P_R}\)!`
  },
  {
    id: "q-m5-051",
    moduleId: "mod-5",
    topic: "Friis — Solving for Required Transmit Power",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A \(2.4\text{ GHz}\) outdoor wireless link spans \(d = 1\text{ km}\) with \(G_T = 6\text{ dBi}\) and \(G_R = 0\text{ dBi}\). To guarantee \(P_R = -85\text{ dBm}\) at the receiver under free-space conditions, what minimum transmit power \(P_T\) is needed (in dBm and mW)?`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Compute FSPL at \(1\text{ km}\) and \(2.4\text{ GHz}\):</strong></p>
$$\text{FSPL} = 20\log_{10}(1000) + 20\log_{10}(2.4\times 10^9) - 147.55 = 60 + 187.604 - 147.55 = \mathbf{100.05\text{ dB}}$$
<p><strong>Step 2 — Rearrange Link Budget for \(P_T\):</strong></p>
$$P_T\text{ (dBm)} = P_R + \text{FSPL} - G_T - G_R = -85 + 100.05 - 6 - 0 = \mathbf{9.05\text{ dBm}}$$
<p><strong>Step 3 — Convert dBm to mW:</strong></p>
$$P_T\text{ (mW)} = 10^{9.05/10} \approx \mathbf{8.03\text{ mW}}$$`,
    explanation: String.raw`Quick check: compared to \(10\text{ m}\) at \(2.4\text{ GHz}\) (\(60.05\text{ dB}\)), multiplying distance by \(100\times\) (\(10\text{ m} \to 1000\text{ m}\)) adds \(20\log_{10}(100) = +40\text{ dB}\), giving \(100.05\text{ dB}\). That intuition saves huge time in exams!`
  },
  {
    id: "q-m5-052",
    moduleId: "mod-5",
    topic: "Friis — Frequency Comparison",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`At \(d = 1\text{ km}\) in free space with isotropic antennas, the FSPL at \(900\text{ MHz}\) is \(91.53\text{ dB}\). Without using a calculator, what is the FSPL at \(1800\text{ MHz}\) over the same \(1\text{ km}\) link?`,
    diagramId: null,
    options: [
      String.raw`\(85.51\text{ dB}\)`,
      String.raw`\(94.54\text{ dB}\)`,
      String.raw`\(97.55\text{ dB}\)`,
      String.raw`\(103.57\text{ dB}\)`
    ],
    answerIndex: 2,
    explanation: String.raw`Doubling frequency (\(900 \to 1800\text{ MHz}\)) increases FSPL by \(20\log_{10}(2) \approx +6.02\text{ dB}\). So \(91.53 + 6.02 = \mathbf{97.55\text{ dB}}\). (Adding only \(+3\text{ dB}\) [B] confuses \(10\log_{10}\) with \(20\log_{10}\); adding \(+12\text{ dB}\) [D] applies \(d^{-4}\) or doubles both \(d\) and \(f\).)`
  },
  {
    id: "q-m5-053",
    moduleId: "mod-5",
    topic: "2-Ray Ground Reflection Model",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slides 66–67)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`A \(2\text{ m}\) tall user holds a smartphone at half of his height (\(h_r = 1\text{ m}\)) while standing \(d = 500\text{ m}\) from a \(10\text{ m}\) high base station transmitting at \(f = 1.8\text{ GHz}\) with \(P_t = 30\text{ dBm}\) and unit-gain antennas. (a) Verify whether \(d\) is past the breakpoint distance \(d_c = \frac{4 h_t h_r}{\lambda}\). (b) Using the far-field 2-Ray model, calculate path loss and \(P_r\) in dBm.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Breakpoint (Critical) Distance Check:</strong></p>
$$\lambda = \frac{3\times 10^8}{1.8\times 10^9} = 0.1667\text{ m}, \qquad d_c = \frac{4 h_t h_r}{\lambda} = \frac{4(10)(1)}{0.1667} = \mathbf{240\text{ m}}$$
<p>Since \(d = 500\text{ m} > d_c = 240\text{ m}\), the far-field \(d^{-4}\) approximation applies.</p>
<p><strong>(b) 2-Ray Far-Field Path Loss &amp; Received Power:</strong></p>
$$\text{PL (dB)} = 40\log_{10}(d) - 10\log_{10}(G_t) - 10\log_{10}(G_r) - 20\log_{10}(h_t) - 20\log_{10}(h_r)$$
$$= 40\log_{10}(500) - 0 - 0 - 20\log_{10}(10) - 20\log_{10}(1) = 40(2.699) - 20(1) - 0 = \mathbf{87.96\text{ dB}}$$
$$P_r = P_t - \text{PL} = 30 - 87.96 = \mathbf{-57.96\text{ dBm}} \approx -58\text{ dBm}$$`,
    explanation: String.raw`Matches Lec 5 Slides 66–67 (which rounds \(\log_{10}(500) \approx 2.7\) to obtain \(\text{PL} = 88\text{ dB}\) and \(P_r = -58\text{ dBm}\)). Notice that frequency \(f\) drops completely out of the far-field 2-Ray path-loss formula!`
  },
  {
    id: "q-m5-054",
    moduleId: "mod-5",
    topic: "2-Ray Ground Reflection Model",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slide 65)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`In a far-field 2-Ray ground-reflection scenario, \(h_t = 40\text{ m}\), \(h_r = 2\text{ m}\), \(d = 2\text{ km}\), \(G_t = 10\text{ dBi}\), \(G_r = 3\text{ dBi}\), and \(P_t = 40\text{ dBm}\). Calculate the path loss and received power \(P_r\) in dBm.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Far-Field 2-Ray Path Loss:</strong></p>
$$\text{PL (dB)} = 40\log_{10}(2000) - 10 - 3 - 20\log_{10}(40) - 20\log_{10}(2)$$
$$= 40(3.3010) - 13 - 20(1.6021) - 20(0.3010)$$
$$= 132.04 - 13 - 32.04 - 6.02 = \mathbf{80.98\text{ dB}}$$
<p><strong>Step 2 — Received Power:</strong></p>
$$P_r = P_t - \text{PL} = 40 - 80.98 = \mathbf{-40.98\text{ dBm}}$$`,
    explanation: String.raw`Watch the sign carefully: \(10\log_{10}(G_t) = G_t^{\text{dBi}}\) and \(10\log_{10}(G_r) = G_r^{\text{dBi}}\) are already in dB — do NOT take \(\log_{10}\) of a dB value! All gains and antenna heights carry <em>minus signs</em> inside PL (meaning they <em>reduce</em> path loss).`
  },
  {
    id: "q-m5-055",
    moduleId: "mod-5",
    topic: "2-Ray Scaling Law",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slides 64–65)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In the far-field 2-Ray ground reflection model (\(P_r \propto d^{-4}\)), what happens to the received power if you <strong>double the distance \(d\)</strong> while keeping heights fixed?`,
    diagramId: null,
    options: [
      String.raw`Drops by 3 dB (half the power)`,
      String.raw`Drops by 6 dB (one-quarter the power)`,
      String.raw`Drops by 12 dB (one-sixteenth the power)`,
      String.raw`Drops by 20 dB (one-hundredth the power)`
    ],
    answerIndex: 2,
    explanation: String.raw`Because \(\text{PL}_{2\text{-ray}} \propto 40\log_{10}(d)\), doubling \(d\) adds \(40\log_{10}(2) \approx \mathbf{+12.04\text{ dB}}\) of path loss — received power drops to \(1/2^4 = 1/16\) (\(-12\text{ dB}\)). By contrast, doubling \(d\) in free space (Friis, \(d^{-2}\)) only loses \(6\text{ dB}\). And doubling \(h_t\) gains \(20\log_{10}(2) \approx +6\text{ dB}\)!`
  },
  {
    id: "q-m5-056",
    moduleId: "mod-5",
    topic: "2-Ray Model — Breakpoint Behavior",
    type: "draw",
    source: "Extra Practice (Lec 5, Slide 64)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Sketch the <strong>2-Ray Received Power vs. Distance</strong> graph, marking the <strong>critical/breakpoint distance</strong>, the oscillation extrema before it, and the far-field decay slope after it.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required plot features:</strong></p>
<ul>
  <li><strong>Axes:</strong> Y-axis = Received Power (dB), X-axis = Distance \(d\) (log scale or linear schematic).</li>
  <li><strong>Vertical dashed line:</strong> labeled <em>Critical / Breakpoint Point</em> (\(d_c \approx 4 h_t h_r / \lambda\)).</li>
  <li><strong>Left region (\(d &lt; d_c\)) — Power Oscillation:</strong> rapidly oscillating curve swinging between constructive peaks labeled <strong>Max = +6 dB</strong> (relative to single ray) and destructive deep nulls labeled <strong>Min = \(-\infty\) dB</strong>.</li>
  <li><strong>Right region (\(d &gt; d_c\)) — Power Decay:</strong> smooth, monotonically decreasing curve labeled <strong>\(P_r \propto d^{-4}\)</strong> (\(-40\text{ dB/decade}\), i.e. \(-12\text{ dB}\) per doubling of \(d\)).</li>
</ul>`,
    explanation: String.raw`Rubric (4 marks): labeled axes (0.5 pt), breakpoint vertical marker (1 pt), oscillation region with \(+6\text{ dB}\) peaks and \(-\infty\text{ dB}\) nulls (1.5 pts), smooth \(d^{-4}\) decay beyond breakpoint (1 pt).`
  },
  {
    id: "q-m5-057",
    moduleId: "mod-5",
    topic: "Friis vs 2-Ray Model",
    type: "compare",
    source: "Extra Practice (Lec 5, Slides 50, 54, 65)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare <strong>Friis' Free-Space Model</strong> and the <strong>2-Ray Ground Reflection Model</strong> across propagation paths, distance exponent, frequency dependence, antenna heights, and best use case.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Feature</th><th>Friis' Free-Space Model</th><th>2-Ray Model (Far Field)</th></tr></thead>
<tbody>
<tr><td><strong>Paths Considered</strong></td><td>Direct LoS path only (no reflections)</td><td>Direct LoS + 1 ground-reflected ray</td></tr>
<tr><td><strong>Received Power Scaling</strong></td><td>\(P_r \propto d^{-2}\) (\(-6\text{ dB}\) per doubling)</td><td>\(P_r \propto d^{-4}\) (\(-12\text{ dB}\) per doubling)</td></tr>
<tr><td><strong>Path Loss vs. \(d\)</strong></td><td>\(20\log_{10}(d)\) (\(+20\text{ dB/decade}\))</td><td>\(40\log_{10}(d)\) (\(+40\text{ dB/decade}\))</td></tr>
<tr><td><strong>Depends on Frequency \(f\)?</strong></td><td>Yes (\(\propto f^{-2}\), or \(\lambda^2\))</td><td>No (independent of \(f\) for \(d \gg d_c\))</td></tr>
<tr><td><strong>Depends on Heights \(h_t, h_r\)?</strong></td><td>No</td><td>Yes (\(\propto h_t^2 h_r^2\), i.e. \(-20\log_{10} h_t - 20\log_{10} h_r\))</td></tr>
<tr><td><strong>Practical Use Case</strong></td><td>Satellite, open space, short LoS links</td><td>Terrestrial cellular / flat-earth outdoor links</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (4 marks): accurately contrasts all key parameters — especially \(d^{-2}\) vs \(d^{-4}\), frequency dependence vs independence, and height independence vs \(h_t^2 h_r^2\) gain.`
  },
  {
    id: "q-m5-058",
    moduleId: "mod-5",
    topic: "Receiver Sensitivity",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 68)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`According to Lecture 5, which three factors directly contribute to a receiver's sensitivity limit?`,
    diagramId: null,
    options: [
      String.raw`Color, weight, and casing material`,
      String.raw`Noise, bandwidth, and modulation`,
      String.raw`Distance, ground reflection, and building height`,
      String.raw`Tower height, handoff type, and cluster size`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 5 Slide 68, receiver sensitivity depends on <strong>noise</strong> (raises required minimum signal), <strong>bandwidth</strong> (more BW gathers more thermal noise \(N_0 B\)), and <strong>modulation</strong> (higher-order schemes like 64-QAM need higher SNR than BPSK). Typical Bluetooth RSSI sensitivity is \(-70\text{ dBm}\) to \(-82\text{ dBm}\).`
  },
  {
    id: "q-m5-059",
    moduleId: "mod-5",
    topic: "Receiver Sensitivity — Max Range",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slides 70–71)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`A Bluetooth transceiver operates at \(f = 2.4\text{ GHz}\) with transmit power \(P_t = 1\text{ mW}\) and unit-gain antennas (\(G_t = G_r = 1\)). Compute the maximum free-space communication range if the receiver sensitivity is: (a) \(-80\text{ dBm}\), (b) \(-82\text{ dBm}\), and (c) \(-82\text{ dBm}\) with a mandatory \(10\text{ dB}\) fade margin.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Formula (rearranged Friis):</strong> \(d_{\max} = \dfrac{c}{4\pi f}\sqrt{\dfrac{P_t G_t G_r}{P_{r,\min}}}\), with \(\dfrac{c}{4\pi f} = \dfrac{3\times 10^8}{4\pi(2.4\times 10^9)} = 9.9472\times 10^{-3}\text{ m}\).</p>
<p><strong>(a) Sensitivity \(= -80\text{ dBm} = 10^{-8}\text{ mW}\):</strong></p>
$$d_{\max} = 9.9472\times 10^{-3} \times \sqrt{\frac{1}{10^{-8}}} = 9.9472\times 10^{-3} \times 10^4 = \mathbf{99.47\text{ m}} \approx 99.5\text{ m}$$
<p><strong>(b) Sensitivity \(= -82\text{ dBm} = 10^{-8.2}\text{ mW}\):</strong></p>
$$d_{\max} = 9.9472\times 10^{-3} \times 10^{4.1} = \mathbf{125.23\text{ m}}$$
<p><strong>(c) Sensitivity \(= -82\text{ dBm}\) with \(10\text{ dB}\) fade margin (\(\implies P_{r,\text{req}} = -72\text{ dBm} = 10^{-7.2}\text{ mW}\)):</strong></p>
$$d_{\max} = 9.9472\times 10^{-3} \times 10^{3.6} = \mathbf{39.60\text{ m}}$$`,
    explanation: String.raw`Part (a) matches Lec 5 Slide 71 (\(99.5\text{ m}\)). Notice the link-budget intuition: improving sensitivity by \(2\text{ dB}\) (\(-80 \to -82\text{ dBm}\)) boosts range by \(10^{2/20} = 1.26\times\), while adding a \(10\text{ dB}\) fade margin shrinks range by \(10^{-10/20} = 0.316\times\) (\(\approx 1/3.16\))!`
  },
  {
    id: "q-m5-060",
    moduleId: "mod-5",
    topic: "Link Budget & Fade Margin",
    type: "numerical",
    source: "Extra Practice (Lec 5, Slide 72)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`A \(1.8\text{ GHz}\) link has \(P_t = 33\text{ dBm}\), \(G_t = 12\text{ dBi}\), \(G_r = 0\text{ dBi}\), cable/connector loss \(L_{\text{cable}} = 2\text{ dB}\), link distance \(d = 2\text{ km}\), and receiver sensitivity \(S_{\text{rx}} = -95\text{ dBm}\). Compute (a) FSPL, (b) received power \(P_r\), and (c) fade margin. Is the link viable?`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Free-Space Path Loss:</strong></p>
$$\text{FSPL} = 20\log_{10}(2000) + 20\log_{10}(1.8\times 10^9) - 147.55 = 66.02 + 185.11 - 147.55 = \mathbf{103.57\text{ dB}}$$
<p><strong>(b) Received Power:</strong></p>
$$P_r = P_t + G_t + G_r - L_{\text{cable}} - \text{FSPL} = 33 + 12 + 0 - 2 - 103.57 = \mathbf{-60.57\text{ dBm}}$$
<p><strong>(c) Fade Margin:</strong></p>
$$\text{Margin} = P_r - S_{\text{rx}} = -60.57 - (-95) = \mathbf{+34.43\text{ dB}}$$
<p>Since \(P_r = -60.57\text{ dBm} \ge -95\text{ dBm}\), the link is <strong>viable</strong> with a comfortable \(34.43\text{ dB}\) margin against fading/shadowing.</p>`,
    explanation: String.raw`Rubric (5 marks): FSPL (2 pts), \(P_r\) subtracting cable loss (1.5 pts), fade margin with correct sign \(-60.57 - (-95) = +34.43\text{ dB}\) (1 pt), viability conclusion (0.5 pt).`
  },
  {
    id: "q-m5-061",
    moduleId: "mod-5",
    topic: "Receiver Sensitivity — Max Range",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A \(5\text{ GHz}\) Wi-Fi link transmits \(P_t = 200\text{ mW}\) with \(G_t = G_r = 2\text{ dBi}\). If the receiver sensitivity is \(-75\text{ dBm}\), find the maximum allowed path loss and maximum free-space range \(d_{\max}\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Transmit power in dBm:</strong></p>
$$P_t = 10\log_{10}(200) = \mathbf{23.01\text{ dBm}}$$
<p><strong>Step 2 — Maximum Allowable Path Loss:</strong></p>
$$\text{PL}_{\max} = P_t + G_t + G_r - S_{\text{rx}} = 23.01 + 2 + 2 - (-75) = \mathbf{102.01\text{ dB}}$$
<p><strong>Step 3 — Solve for \(d_{\max}\):</strong></p>
$$d_{\max} = \frac{c}{4\pi f}\,10^{\text{PL}_{\max}/20} = \frac{3\times 10^8}{4\pi(5\times 10^9)} \times 10^{102.01/20} = (4.7746\times 10^{-3})(126{,}042) = \mathbf{601.81\text{ m}}$$`,
    explanation: String.raw`Quick check: \(10^{102.01/20} = 10^{5.1005} \approx 1.260 \times 10^5\), and \(\lambda = 0.06\text{ m} \implies \lambda/(4\pi) = 4.775\times 10^{-3}\text{ m}\). Multiplying yields \(601.8\text{ m}\).`
  },
  {
    id: "q-m5-062",
    moduleId: "mod-5",
    topic: "Multipath Propagation Equation",
    type: "short",
    source: "Extra Practice (Lec 5, Slides 75–77)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Write the received signal equation for (a) a single-path channel, (b) a static multipath channel with \(N+1\) paths, and (c) a dynamic time-varying multipath channel with \(L+1\) paths.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Single-path baseline:</strong> \(r(t) = h_0\,p(t - \tau_0)\)</li>
  <li><strong>(b) Static multipath:</strong> \(r(t) = \displaystyle\sum_{n=0}^{N} h_n\,p(t - \tau_n)\)</li>
  <li><strong>(c) Time-varying (dynamic) multipath:</strong> \(r(t) = \displaystyle\sum_{l=0}^{L} h_l^{(t)}\,p(t - \tau_l^{(t)})\)</li>
</ul>
<p>Here \(h_n\) / \(h_l^{(t)}\) is the path attenuation/complex gain and \(\tau_n\) / \(\tau_l^{(t)}\) is the propagation delay of each path.</p>`,
    explanation: String.raw`Rubric (3 marks): 1 pt per correct equation matching Lec 5 Slides 75–77. Key transition: mobile movement makes both attenuation \(h_l^{(t)}\) and delay \(\tau_l^{(t)}\) depend on time \(t\).`
  },
  {
    id: "q-m5-063",
    moduleId: "mod-5",
    topic: "4 Effects of Multipath",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slides 79–81)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which of the following is <strong>NOT</strong> one of the four key adverse effects of multipath propagation listed in Lecture 5?`,
    diagramId: null,
    options: [
      String.raw`Fading (rapid fluctuations in signal strength)`,
      String.raw`Inter-symbol Interference (ISI)`,
      String.raw`Channel dispersion (frequency-selective notches)`,
      String.raw`Thermal noise reduction`
    ],
    answerIndex: 3,
    explanation: String.raw`Per Lec 5 Slides 79–81, the four key multipath effects are: (1) <strong>Fading</strong>, (2) <strong>ISI</strong>, (3) <strong>Reduced signal quality (lower SNR)</strong>, and (4) <strong>Channel dispersion (frequency-selective attenuation notches)</strong>. Multipath never reduces thermal noise (D).`
  },
  {
    id: "q-m5-064",
    moduleId: "mod-5",
    topic: "Multipath Mitigation Stack",
    type: "compare",
    source: "Extra Practice (Lec 5, Slides 82–83)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Classify Lecture 5's multipath mitigation techniques into the 4 engineering layers: <strong>Physical Layer</strong>, <strong>Signal Processing</strong>, <strong>System-Level</strong>, and <strong>Advanced Techniques</strong>.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Layer</th><th>Techniques</th><th>Core Function</th></tr></thead>
<tbody>
<tr><td><strong>1. Physical Layer</strong></td><td>Diversity, Beamforming, OFDM</td><td>Independent copies; directional beams; flat sub-channels</td></tr>
<tr><td><strong>2. Signal Processing</strong></td><td>Equalization / Rake Receiver, Channel Estimation / ECC</td><td>Combine echoes, remove ISI, map channel &amp; fix bit errors</td></tr>
<tr><td><strong>3. System-Level</strong></td><td>FHSS &amp; DSSS, Adaptive Modulation &amp; Coding (AMC)</td><td>Spread spectrum robustness; rate adaptation to channel quality</td></tr>
<tr><td><strong>4. Advanced Tech</strong></td><td>Massive MIMO, mmWave, Machine Learning</td><td>Huge antenna arrays, directional high BW, predictive optimization</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (4 marks): 1 mark per accurately populated layer and its high-level role from Lec 5 Slides 82–83.`
  },
  {
    id: "q-m5-065",
    moduleId: "mod-5",
    topic: "Multipath Mitigation — Rake Receiver",
    type: "mcq",
    source: "Extra Practice (Lec 5, Slide 82)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`How does a <strong>Rake receiver</strong> combat multipath propagation?`,
    diagramId: null,
    options: [
      String.raw`It discards all delayed echoes and only amplifies noise`,
      String.raw`It uses parallel delayed correlator branches ("fingers") weighted by \(W_0, W_1, \dots, W_L\) and sums them`,
      String.raw`It replaces wireless channels with coaxial cable`,
      String.raw`It lowers transmit power until multipath disappears`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 5 Slide 82, a Rake receiver aligns and combines resolvable multipath components via parallel delay branches \(T_0, T_1, \dots, T_L\) scaled by combining weights \(W_0, W_1, \dots, W_L\) into a summer \(\Sigma\), turning destructive echoes into constructive diversity energy!`
  },
  {
    id: "q-m5-066",
    moduleId: "mod-5",
    topic: "Shadowing vs Noise Distribution Trap",
    type: "tf",
    source: "Extra Practice (Exam Trap)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: In wireless propagation modeling, <em>large-scale shadowing</em> follows a Poisson distribution while <em>shot noise</em> follows a log-normal distribution.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False — they are swapped!</strong> <strong>Shadowing</strong> follows a <strong>log-normal</strong> distribution (Gaussian in dB). <strong>Shot noise</strong> in semiconductors follows a <strong>Poisson</strong> distribution. <em>(And thermal noise in AWGN is Gaussian, while NLoS small-scale fading envelope is Rayleigh!)</em>`
  }
);

window.CSD441_DATA.questions.push(
  // =========================================================================
  // MODULE 6 — EXTRACTED REAL EXAM QUESTIONS (33 Qs: q-m6-001 .. q-m6-033)
  // =========================================================================
  {
    id: "q-m6-001",
    moduleId: "mod-6",
    topic: "Doppler Shift Derivation",
    type: "short",
    source: "Old Final 2024-2025 (Q1.1)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 10,
    prompt: String.raw`Prove that the Doppler shift \(f_{D_i}\) in frequency of the \(i^{\text{th}}\) path is given as:
$$f_{D_i} = \frac{v}{c}\,f_c\cos(\theta_i)$$`,
    diagramId: null,
    answerText: String.raw`<p><strong>Setup:</strong> Consider a mobile equipment (ME) moving at constant velocity \(v\) along a horizontal trajectory, making angle \(\theta_i\) with the incoming \(i^{\text{th}}\) plane wave arriving from the transmitter/scatterer.</p>
<p><strong>Step 1 — Path-Length Change (\(\Delta L\)):</strong> In a small time interval \(\Delta t\), the mobile travels distance \(d = v\,\Delta t\). Projecting this displacement onto the direction of the incoming wave ray (the leg <em>adjacent</em> to \(\theta_i\)!) gives the change in propagation path length:</p>
$$\Delta L = v\,\Delta t\cos(\theta_i)$$
<p><em>(Sign convention: \(\Delta L &gt; 0\) reduces arrival distance when moving toward the source, giving a positive frequency shift; when moving away, \(\cos\theta_i &lt; 0\) gives a negative shift.)</em></p>
<p><strong>Step 2 — Phase Change (\(\Delta\varphi\)):</strong> A path-length change of one wavelength \(\lambda\) corresponds to a phase change of \(2\pi\) radians. Therefore:</p>
$$\Delta\varphi = \frac{2\pi\,\Delta L}{\lambda} = \frac{2\pi\,v\,\Delta t\cos(\theta_i)}{\lambda}$$
<p><strong>Step 3 — Doppler Frequency Shift (\(f_{D_i}\)):</strong> Frequency is the time rate of change of phase divided by \(2\pi\):</p>
$$f_{D_i} = \frac{1}{2\pi}\lim_{\Delta t \to 0}\frac{\Delta\varphi}{\Delta t} = \frac{v}{\lambda}\cos(\theta_i)$$
<p><strong>Step 4 — Substitute \(\lambda = \dfrac{c}{f_c}\):</strong></p>
$$f_{D_i} = \frac{v}{c}\,f_c\cos(\theta_i) \qquad \blacksquare$$`,
    explanation: String.raw`Rubric (10 marks): geometry &amp; angle definition (2 pts), path-length change \(\Delta L = v\Delta t\cos\theta_i\) (2.5 pts), phase change \(\Delta\varphi = 2\pi\Delta L/\lambda\) (2.5 pts), limit \(f_{D_i} = \frac{1}{2\pi}\frac{d\varphi}{dt} = \frac{v}{\lambda}\cos\theta_i\) (2 pts), substitution \(\lambda = c/f_c\) (1 pt). <div class="callout callout-trap"><strong>Slide 38 Geometry Erratum:</strong> In Lec 6 Slide 38's diagram, the label \(\Delta L\) was mistakenly placed on the leg <em>perpendicular</em> to the incoming ray. Always draw \(\Delta L = v\Delta t\cos\theta_i\) on the leg <strong>adjacent</strong> to \(\theta_i\) (along the incoming ray)!</div>`
  },
  {
    id: "q-m6-002",
    moduleId: "mod-6",
    topic: "Fading Causes",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 36)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What causes fading in a communication system?`,
    diagramId: null,
    options: [
      String.raw`Constant signal power`,
      String.raw`Signal filtering`,
      String.raw`Signal amplification`,
      String.raw`Channel variations`
    ],
    answerIndex: 3,
    explanation: String.raw`Per Lec 6 Slide 6, fading is defined as the fluctuation in received signal power caused by <strong>channel variations</strong> (multipath propagation, Doppler shift, and environmental obstructions). Constant power (A), filtering (B), and amplification (C) do not cause fading.`
  },
  {
    id: "q-m6-003",
    moduleId: "mod-6",
    topic: "Fading Causes",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 37)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which of the following contributes to fading?`,
    diagramId: null,
    options: [
      String.raw`Static environment`,
      String.raw`Multipath propagation`,
      String.raw`Signal encryption`,
      String.raw`Data compression`
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Multipath propagation</strong> produces delayed, phase-shifted replicas of the transmitted wave that add constructively and destructively at the receiver, causing small-scale fading (Lec 6, Slide 7). Encryption (C) and compression (D) are digital upper-layer operations.`
  },
  {
    id: "q-m6-004",
    moduleId: "mod-6",
    topic: "Doppler Shift",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 38)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What factor contributes to Doppler shift in fading?`,
    diagramId: null,
    options: [
      String.raw`Reduced signal strength`,
      String.raw`Stationary objects`,
      String.raw`Amplified signals`,
      String.raw`Moving objects`
    ],
    answerIndex: 3,
    explanation: String.raw`Relative motion between Tx, Rx, and/or reflectors/scatterers (<strong>moving objects</strong>) produces a Doppler frequency shift \(f_d = \frac{v}{c}f_c\cos\theta\). Stationary objects (B) and power changes (A, C) cause zero Doppler shift.`
  },
  {
    id: "q-m6-005",
    moduleId: "mod-6",
    topic: "Frequency-Selective Fading",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 39)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What causes frequency selective fading?`,
    diagramId: null,
    options: [
      String.raw`Multipath propagation`,
      String.raw`Constant signal strength`,
      String.raw`Data compression`,
      String.raw`Channel noise`
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Multipath propagation</strong> with large delay spread creates a narrow coherence bandwidth (\(B_c &lt; B_s\)), causing different frequency components of the transmitted signal to experience different gains/attenuations (frequency-selective fading).`
  },
  {
    id: "q-m6-006",
    moduleId: "mod-6",
    topic: "Frequency-Selective Fading Condition",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 40)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Frequency distortion occurs in a signal with bandwidth \(B_s\) when ________`,
    diagramId: null,
    options: [
      String.raw`\(B_s &lt; B_c\)`,
      String.raw`\(B_s = B_c\)`,
      String.raw`\(B_s &gt; B_c\)`,
      String.raw`\(B_s \neq B_c\)`
    ],
    answerIndex: 2,
    explanation: String.raw`When signal bandwidth exceeds coherence bandwidth (<strong>\(B_s &gt; B_c\)</strong>), the channel response is no longer flat across the signal's spectrum, causing frequency-selective distortion (Lec 6, Slide 30). When \(B_s &lt; B_c\) (A), the entire signal fades together uniformly (flat fading).`
  },
  {
    id: "q-m6-007",
    moduleId: "mod-6",
    topic: "Delay Spread",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 41)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What is delay spread?`,
    diagramId: null,
    options: [
      String.raw`Signal strength`,
      String.raw`Signal frequency range`,
      String.raw`Signal encryption`,
      String.raw`Difference between earliest and latest signal arrival times`
    ],
    answerIndex: 3,
    explanation: String.raw`Per Lec 6 Slide 23, delay spread is the time span separating the arrival of the <strong>earliest (direct)</strong> and <strong>latest significant multipath</strong> components. <em>(Minor print typo on original exam paper: printed "D." twice instead of "B.".)</em>`
  },
  {
    id: "q-m6-008",
    moduleId: "mod-6",
    topic: "RMS Delay Spread Calculation",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 42 — Paper Typo!)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 1,
    prompt: String.raw`<strong>Problem 1:</strong> A signal arrives at a receiver via three paths with delays of \(5.1\text{ }\mu\text{s}\), \(2\text{ }\mu\text{s}\), and \(4\text{ }\mu\text{s}\) and powers of \(10\text{ mW}\), \(6\text{ mW}\), and \(10\text{ mW}\) respectively. Referring to Problem 1, RMS delay spread is given as ________ <em>(Exam key circled D; see typo warning below!)</em>`,
    diagramId: null,
    options: [
      String.raw`\(1.29\text{ }\mu\text{s}\)`,
      String.raw`\(2.7\text{ }\mu\text{s}\)`,
      String.raw`\(0.66\text{ }\mu\text{s}\)`,
      String.raw`\(1.067\text{ }\mu\text{s}\)`
    ],
    answerIndex: 3,
    explanation: String.raw`<div class="callout callout-trap"><strong>CONFIRMED EXAM PAPER TYPO (Final 2024–2025 Q42):</strong> None of the four printed choices equals the true power-weighted RMS delay spread! Also, options A (<code>1.29 μs</code>) and C (<code>0.66 μs</code>) were duplicated verbatim from Q43.</div>
<p><strong>Exact Mathematical Computation:</strong></p>
$$P_{\text{tot}} = 10 + 6 + 10 = 26\text{ mW}$$
$$\bar{\tau} = \frac{(10 \times 5.1) + (6 \times 2.0) + (10 \times 4.0)}{26} = \frac{103}{26} = 3.9615\text{ }\mu\text{s}$$
$$\overline{\tau^2} = \frac{(10 \times 26.01) + (6 \times 4.0) + (10 \times 16.0)}{26} = \frac{444.1}{26} = 17.0808\text{ }\mu\text{s}^2$$
$$\sigma_\tau = \sqrt{\overline{\tau^2} - \bar{\tau}^2} = \sqrt{17.0808 - 15.6938} = \sqrt{1.3870} = \mathbf{1.178\text{ }\mu\text{s}}$$
<p><em>Why the wrong distractors look familiar:</em> Unweighted population std of \([2, 4, 5.1]\) is \(1.283 \approx 1.29\text{ }\mu\text{s}\) (A); converting \([10, 6, 10]\) as <em>dBm</em> to linear mW gives \(1.074 \approx 1.067\text{ }\mu\text{s}\) (D) — and \(1.07\text{ }\mu\text{s}\) is also Slide 16's answer! Always show full working in written exams.</p>`
  },
  {
    id: "q-m6-009",
    moduleId: "mod-6",
    topic: "Mean Excess Delay Calculation",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 43 — Paper Typo!)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 1,
    prompt: String.raw`<strong>Problem 1:</strong> A signal arrives at a receiver via three paths with delays of \(5.1\text{ }\mu\text{s}\), \(2\text{ }\mu\text{s}\), and \(4\text{ }\mu\text{s}\) and powers of \(10\text{ mW}\), \(6\text{ mW}\), and \(10\text{ mW}\) respectively. Referring to Problem 1, Mean Excess Delay is given as ________ <em>(Closest printed option: D; see typo warning below!)</em>`,
    diagramId: null,
    options: [
      String.raw`\(1.29\text{ }\mu\text{s}\)`,
      String.raw`\(0.89\text{ }\mu\text{s}\)`,
      String.raw`\(0.66\text{ }\mu\text{s}\)`,
      String.raw`\(1.7\text{ }\mu\text{s}\)`
    ],
    answerIndex: 3,
    explanation: String.raw`<div class="callout callout-trap"><strong>CONFIRMED EXAM PAPER TYPO (Final 2024–2025 Q43):</strong> Neither the exact relative mean excess delay (<strong>\(1.962\text{ }\mu\text{s}\)</strong>) nor the absolute mean delay (<strong>\(3.962\text{ }\mu\text{s}\)</strong>) appears in the printed choices! Option D (<code>1.7 μs</code>) is simply the closest value to \(1.962\text{ }\mu\text{s}\).</div>
<p><strong>Exact Computation:</strong></p>
<ul>
  <li><strong>Absolute mean delay:</strong> \(\bar{\tau}_{\text{abs}} = \dfrac{10(5.1) + 6(2.0) + 10(4.0)}{26} = \dfrac{103}{26} = \mathbf{3.962\text{ }\mu\text{s}}\).</li>
  <li><strong>Relative excess delays</strong> (subtracting earliest arrival \(\tau_0 = 2.0\text{ }\mu\text{s}\)): \([3.1,\; 0,\; 2.0]\text{ }\mu\text{s}\).</li>
  <li><strong>Relative mean excess delay:</strong> \(\bar{\tau}_{\text{rel}} = \dfrac{10(3.1) + 6(0) + 10(2.0)}{26} = \dfrac{51}{26} = \mathbf{1.962\text{ }\mu\text{s}}\).</li>
</ul>
<p>Note that shifting all delays by \(-\tau_0\) shifts \(\bar{\tau}\) by \(-\tau_0\) while leaving RMS delay spread \(\sigma_\tau = 1.178\text{ }\mu\text{s}\) unchanged!</p>`
  },
  {
    id: "q-m6-010",
    moduleId: "mod-6",
    topic: "Coherence Bandwidth",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 44)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What does coherence bandwidth indicate?`,
    diagramId: null,
    options: [
      String.raw`Max channel bandwidth`,
      String.raw`Transmit signal bandwidth`,
      String.raw`Range with constant channel response`,
      String.raw`Min signal separation`
    ],
    answerIndex: 2,
    explanation: String.raw`Per Lec 6 Slide 12, coherence bandwidth \(B_c\) is the range of frequencies over which the channel's amplitude and phase response remain nearly <strong>constant (flat/strongly correlated)</strong>.`
  },
  {
    id: "q-m6-011",
    moduleId: "mod-6",
    topic: "Coherence Bandwidth",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 45)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`A channel with high coherence bandwidth:`,
    diagramId: null,
    options: [
      String.raw`Varies quickly over time`,
      String.raw`Is Doppler-sensitive`,
      String.raw`Needs frequent handovers`,
      String.raw`Has similar gains across frequencies`
    ],
    answerIndex: 3,
    explanation: String.raw`High (large) coherence bandwidth \(B_c\) corresponds to small delay spread, meaning the channel has <strong>similar (correlated) gains across a wide range of frequencies</strong> (flat fading). Fast time variation (A) and Doppler sensitivity (B) depend on coherence time \(T_c\), not \(B_c\).`
  },
  {
    id: "q-m6-012",
    moduleId: "mod-6",
    topic: "Coherence Time",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 46)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What mainly affects coherence time?`,
    diagramId: null,
    options: [
      String.raw`Transmit power`,
      String.raw`Signal bandwidth`,
      String.raw`Movement of nodes`,
      String.raw`Antenna height`
    ],
    answerIndex: 2,
    explanation: String.raw`Coherence time \(T_c \approx 1/f_d\) is inversely proportional to Doppler spread, which is directly caused by the <strong>relative movement of nodes</strong> (Tx, Rx, or scatterers). Higher mobility \(\Rightarrow\) larger \(f_d\) \(\Rightarrow\) smaller \(T_c\) (Lec 6, Slide 35).`
  },
  {
    id: "q-m6-013",
    moduleId: "mod-6",
    topic: "Coherence Time",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 47)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Coherence time is the period when:`,
    diagramId: null,
    options: [
      String.raw`A packet is sent`,
      String.raw`Channel stays stable`,
      String.raw`Delay spread occurs`,
      String.raw`Frame is received`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 6 Slide 35, coherence time \(T_c\) is the time interval during which a wireless channel remains approximately unchanged (<strong>stable</strong>). It is a property of the channel's mobility, not packet/frame transmission duration (A, D).`
  },
  {
    id: "q-m6-014",
    moduleId: "mod-6",
    topic: "Flat vs Frequency-Selective Fading",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 48)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What type of signal fading occurs if \(B_s &gt; B_c\)?`,
    diagramId: null,
    options: [
      String.raw`Flat Fading`,
      String.raw`Frequency-Selective Fading`,
      String.raw`Rayleigh Fading`,
      String.raw`Doppler Fading`
    ],
    answerIndex: 1,
    explanation: String.raw`When signal bandwidth exceeds coherence bandwidth (<strong>\(B_s &gt; B_c\)</strong>), different spectral components experience independent gains and phases \(\Rightarrow\) <strong>Frequency-Selective Fading</strong>.`
  },
  {
    id: "q-m6-015",
    moduleId: "mod-6",
    topic: "Flat vs Frequency-Selective Fading",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 49)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What type of signal fading occurs if \(B_s &lt; B_c\)?`,
    diagramId: null,
    options: [
      String.raw`Flat Fading`,
      String.raw`Frequency-Selective Fading`,
      String.raw`Rayleigh Fading`,
      String.raw`Doppler Fading`
    ],
    answerIndex: 0,
    explanation: String.raw`When signal bandwidth is narrower than coherence bandwidth (<strong>\(B_s &lt; B_c\)</strong>), all frequencies within the signal see nearly identical attenuation \(\Rightarrow\) <strong>Flat Fading</strong> (paired mirror question with Q48!).`
  },
  {
    id: "q-m6-016",
    moduleId: "mod-6",
    topic: "Doppler Shift Calculation",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 50)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`If a mobile node is moving perpendicular to a base station with a velocity of \(50\text{ m/s}\), and the carrier frequency is \(900\text{ MHz}\), then the Doppler shift is given as ________`,
    diagramId: null,
    options: [
      String.raw`\(0\text{ Hz}\)`,
      String.raw`\(150\text{ Hz}\)`,
      String.raw`\(300\text{ Hz}\)`,
      String.raw`\(1\text{ kHz}\)`
    ],
    answerIndex: 0,
    explanation: String.raw`$$f_d = \frac{v}{c}\,f_c\cos(90^\circ) = \frac{50}{3\times 10^8}\,(900\times 10^6)\,(0) = \mathbf{0\text{ Hz}}$$
Perpendicular motion (\(\theta = 90^\circ\)) has zero radial velocity component along the line of sight, yielding zero Doppler shift (Lec 6, Slides 39–40).`
  },
  {
    id: "q-m6-017",
    moduleId: "mod-6",
    topic: "Doppler Shift Calculation",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 51 — Paper Typo!)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`A mobile node is moving at a velocity of \(50\text{ m/s}\) at an angle of \(45^\circ\) to the base station. The carrier frequency is \(900\text{ MHz}\). What is the Doppler shift? <em>(Exam key circled B; see paper typo warning below!)</em>`,
    diagramId: null,
    options: [
      String.raw`\(75\text{ Hz}\)`,
      String.raw`\(150\text{ Hz}\)`,
      String.raw`\(212\text{ Hz}\)`,
      String.raw`\(300\text{ Hz}\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<div class="callout callout-trap"><strong>CONFIRMED EXAM PAPER TYPO (Final 2024–2025 Q51):</strong> The true physical value is <strong>\(106.07\text{ Hz}\)</strong> (matching Lec 6 Slide 40 Example 3: \(\approx +106\text{ Hz}\)), which is <strong>NOT listed</strong> among the printed options!</div>
<p><strong>Exact Calculation:</strong></p>
$$f_d = \frac{v}{c}\,f_c\cos(45^\circ) = \frac{50}{3\times 10^8}\,(900\times 10^6)\,\frac{\sqrt{2}}{2} = 150 \times 0.7071 = \mathbf{106.07\text{ Hz}}$$
<ul>
  <li><strong>B (\(150\text{ Hz}\)):</strong> \(f_{d,\max}\) at \(\theta = 0^\circ\) (forgetting \(\cos 45^\circ\)!) — what the student circled.</li>
  <li><strong>C (\(212\text{ Hz}\)):</strong> \(150 / \cos 45^\circ = 150\sqrt{2}\) — dividing instead of multiplying by \(\cos 45^\circ\)!</li>
  <li><strong>A (\(75\text{ Hz}\)):</strong> \(150\cos 60^\circ = 150 \times 0.5\).</li>
</ul>`
  },
  {
    id: "q-m6-018",
    moduleId: "mod-6",
    topic: "Fast vs Slow Fading",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 52)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`If the coherence time \(T_c \ge T_s\) (symbol time), then the fading type is ________ fading. <em>(Original paper printed \(T_x\) typo for \(T_c\).)</em>`,
    diagramId: null,
    options: [
      String.raw`Slow`,
      String.raw`Fast`,
      String.raw`Rayleigh`,
      String.raw`Doppler`
    ],
    answerIndex: 0,
    explanation: String.raw`When \(T_c \ge T_s\), the channel stays essentially constant for at least one full symbol duration \(\Rightarrow\) <strong>Slow Fading</strong>. Conversely, \(T_c &lt; T_s\) produces <em>Fast Fading</em>.`
  },
  {
    id: "q-m6-019",
    moduleId: "mod-6",
    topic: "Fading Definition",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 11)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Fading refers to:`,
    diagramId: null,
    options: [
      String.raw`Signal power increase`,
      String.raw`Fluctuation in received signal`,
      String.raw`Antenna misalignment`,
      String.raw`Increasing bandwidth`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 6 Slide 6, fading is the rapid or slow <strong>fluctuation in received signal</strong> power/amplitude/phase caused by channel variations.`
  },
  {
    id: "q-m6-020",
    moduleId: "mod-6",
    topic: "Small-Scale Fading",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 12)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Small-scale fading occurs due to:`,
    diagramId: null,
    options: [
      String.raw`Large area movement`,
      String.raw`Antenna mismatch`,
      String.raw`Climate change`,
      String.raw`Rapid changes over short distances`
    ],
    answerIndex: 3,
    explanation: String.raw`Small-scale fading describes <strong>rapid fluctuations over short time periods and short distances</strong> (on the order of a few wavelengths \(\lambda\)) driven by multipath delay spread and Doppler spread. Large-area movement (A) corresponds to large-scale fading (path loss + shadowing).`
  },
  {
    id: "q-m6-021",
    moduleId: "mod-6",
    topic: "Delay Spread",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 13)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Delay spread refers to:`,
    diagramId: null,
    options: [
      String.raw`Sampling time`,
      String.raw`Symbol time`,
      String.raw`Time difference between multipath arrivals`,
      String.raw`Coherence time`
    ],
    answerIndex: 2,
    explanation: String.raw`Delay spread is the <strong>time difference between multipath arrivals</strong> (specifically from the earliest direct arrival to the last significant echo). Sampling time (A), symbol time (B), and coherence time (D) are distinct timing parameters.`
  },
  {
    id: "q-m6-022",
    moduleId: "mod-6",
    topic: "Frequency-Selective Fading",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 14)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Frequency-selective fading occurs when:`,
    diagramId: null,
    options: [
      String.raw`Coherence bandwidth &gt; signal bandwidth`,
      String.raw`Delay spread is large`,
      String.raw`Antenna height is small`,
      String.raw`Doppler is 0`
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Large delay spread</strong> shrinks coherence bandwidth (\(B_c \propto 1/\sigma_\tau\)) so that \(B_c &lt; B_s\), causing frequency-selective fading. Option (A) describes flat fading; (C) and (D) do not determine frequency selectivity.`
  },
  {
    id: "q-m6-023",
    moduleId: "mod-6",
    topic: "Flat Fading",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 15)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Flat fading occurs when:`,
    diagramId: null,
    options: [
      String.raw`Delay spread is small`,
      String.raw`Mobility is high`,
      String.raw`Many multipath components exist`,
      String.raw`High Doppler`
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Small delay spread</strong> yields a wide coherence bandwidth (\(B_c &gt; B_s\)), so all signal frequency components experience similar fading \(\Rightarrow\) flat fading. High mobility/Doppler (B, D) causes <em>fast</em> fading, not flat fading.`
  },
  {
    id: "q-m6-024",
    moduleId: "mod-6",
    topic: "Doppler Shift",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 16)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Doppler shift occurs due to:`,
    diagramId: null,
    options: [
      String.raw`Multipath only`,
      String.raw`Mobility of Tx/Rx`,
      String.raw`Low carrier frequency`,
      String.raw`Reflection attenuation`
    ],
    answerIndex: 1,
    explanation: String.raw`Relative <strong>mobility of Tx/Rx</strong> (or moving scatterers) compresses or stretches wavefront arrival intervals, shifting the received frequency by \(f_d = \frac{v}{c}f_c\cos\theta\).`
  },
  {
    id: "q-m6-025",
    moduleId: "mod-6",
    topic: "Doppler Shift",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 17)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`No Doppler occurs when:`,
    diagramId: null,
    options: [
      String.raw`Moving toward each other`,
      String.raw`Multipath exists`,
      String.raw`Carrier frequency low`,
      String.raw`Moving same speed &amp; direction`
    ],
    answerIndex: 3,
    explanation: String.raw`Per Lec 6 Slide 34, the three zero-Doppler cases are: (1) both Tx and Rx stationary, (2) both moving at the <strong>same speed and direction</strong> (zero relative velocity), or (3) motion perpendicular to the line of sight (\(\theta = 90^\circ\)).`
  },
  {
    id: "q-m6-026",
    moduleId: "mod-6",
    topic: "Inter-Symbol Interference (ISI)",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 19)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`ISI is caused by:`,
    diagramId: null,
    options: [
      String.raw`Bandwidth increase`,
      String.raw`Low transmit power`,
      String.raw`Symbol overlap due to multipath`,
      String.raw`High SNR`
    ],
    answerIndex: 2,
    explanation: String.raw`Delayed multipath echoes spread a symbol beyond its allocated interval \(T_s\) and spill into subsequent symbols — <strong>symbol overlap due to multipath</strong> causes ISI (Lec 6, Slides 23–24).`
  },
  {
    id: "q-m6-027",
    moduleId: "mod-6",
    topic: "Coherence Bandwidth",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 21)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Coherence bandwidth is:`,
    diagramId: null,
    options: [
      String.raw`Frequency where noise min`,
      String.raw`Range where channel is flat`,
      String.raw`Transmitter bandwidth`,
      String.raw`Doppler spread`
    ],
    answerIndex: 1,
    explanation: String.raw`Coherence bandwidth \(B_c\) is the frequency <strong>range where the channel frequency response is nearly flat/constant</strong>.`
  },
  {
    id: "q-m6-028",
    moduleId: "mod-6",
    topic: "Flat vs Frequency-Selective Fading",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 22)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`If \(B_s \le B_c\), the signal experiences:`,
    diagramId: null,
    options: [
      String.raw`Selective fading`,
      String.raw`Fast fading`,
      String.raw`No distortion / flat fading`,
      String.raw`Frequency hopping`
    ],
    answerIndex: 2,
    explanation: String.raw`When signal bandwidth fits inside coherence bandwidth (<strong>\(B_s \le B_c\)</strong>), all frequencies experience the same gain \(\Rightarrow\) <strong>flat fading (no frequency distortion)</strong>.`
  },
  {
    id: "q-m6-029",
    moduleId: "mod-6",
    topic: "Coherence Time",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 23)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Coherence time is inversely proportional to:`,
    diagramId: null,
    options: [
      String.raw`Delay spread`,
      String.raw`Frequency spacing`,
      String.raw`Doppler frequency`,
      String.raw`Interference`
    ],
    answerIndex: 2,
    explanation: String.raw`\(T_c \approx 1/f_d\) (or \(0.423/f_m\)): coherence time is inversely proportional to <strong>Doppler frequency/spread</strong>. <div class="callout callout-trap"><strong>Exam Trap (Observed Student Mistake):</strong> Student circled <em>B (Frequency spacing)</em>! Keep the dual pairs locked in memory: <strong>Delay spread \(\leftrightarrow B_c\)</strong> and <strong>Doppler spread \(\leftrightarrow T_c\)</strong>!</div>`
  },
  {
    id: "q-m6-030",
    moduleId: "mod-6",
    topic: "Fast vs Slow Fading",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 24)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`If Coherence time &lt; Symbol time, the channel experiences:`,
    diagramId: null,
    options: [
      String.raw`Fast fading`,
      String.raw`Slow fading`,
      String.raw`No fading`,
      String.raw`Scattering`
    ],
    answerIndex: 0,
    explanation: String.raw`If \(T_c &lt; T_s\), the channel changes substantially <em>inside a single symbol duration</em> \(\Rightarrow\) <strong>Fast fading</strong>. <div class="callout callout-trap"><strong>Exam Trap (Observed Student Mistake):</strong> Student circled <em>B (Slow fading)</em>! Intuition: short \(T_c\) = channel changes quickly = <strong>Fast</strong> fading!</div>`
  },
  {
    id: "q-m6-031",
    moduleId: "mod-6",
    topic: "Flat vs Selective Parameter",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 31)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Parameter determining flat vs selective fading:`,
    diagramId: null,
    options: [
      String.raw`Coherence time`,
      String.raw`Doppler shift`,
      String.raw`Coherence bandwidth`,
      String.raw`Symbol duration`
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Coherence bandwidth \(B_c\)</strong> (compared against \(B_s\)) determines flat vs. frequency-selective fading. <div class="callout callout-trap"><strong>Exam Trap (Observed Student Mistake):</strong> Student circled <em>A (Coherence time)</em>! Remember: <strong>\(B_c\) vs \(B_s\)</strong> \(\to\) Flat/Selective; <strong>\(T_c\) vs \(T_s\)</strong> \(\to\) Slow/Fast!</div>`
  },
  {
    id: "q-m6-032",
    moduleId: "mod-6",
    topic: "Flat vs Frequency-Selective Fading",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 32)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`If \(B_c \le B_s \to\) ________`,
    diagramId: null,
    options: [
      String.raw`Fast fading`,
      String.raw`Severe ISI`,
      String.raw`Flat fading`,
      String.raw`Selective fading`
    ],
    answerIndex: 3,
    explanation: String.raw`\(B_c \le B_s\) is just \(B_s \ge B_c\) written backwards! Since the signal bandwidth is wider than the flat region \(B_c\), the channel exhibits <strong>Selective fading</strong>. <div class="callout callout-trap"><strong>Exam Trap (Observed Student Mistake):</strong> Student circled <em>C (Flat fading)</em> because the professor flipped the order from \(B_s &gt; B_c\) to \(B_c \le B_s\)! Always rewrite comparisons with \(B_s\) on the left.</div>`
  },
  {
    id: "q-m6-033",
    moduleId: "mod-6",
    topic: "Coherence Bandwidth, Time & Fading Classification",
    type: "numerical",
    source: "Old Final 2025-2026 (Q2.3)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 7,
    prompt: String.raw`A wireless system transmits a signal with bandwidth \(B_s = 150\text{ kHz}\) where the channel has RMS delay spread \(\tau = 2\text{ }\mu\text{s}\) and Doppler frequency shift \(B_d = 50\text{ Hz}\).
<ol type="a">
  <li>Compute the coherence bandwidth (\(B_c\)).</li>
  <li>Determine whether the channel will exhibit flat or frequency-selective fading.</li>
  <li>Compute the coherence time (\(T_c\)).</li>
  <li>Determine whether the system will experience fast or slow fading for a symbol duration of \(T_s = 1\text{ ms}\).</li>
</ol>`,
    diagramId: null,
    answerText: String.raw`<p><strong>a. Coherence Bandwidth (\(B_c\)):</strong> (Lec 6, Slide 17)</p>
<ul>
  <li><strong>Approximate formula:</strong> \(B_c \approx \dfrac{1}{5\,\tau_{\text{rms}}} = \dfrac{1}{5 \times 2\times 10^{-6}} = \mathbf{100\text{ kHz}}\)</li>
  <li><strong>Conservative formula:</strong> \(B_c \approx \dfrac{1}{50\,\tau_{\text{rms}}} = \dfrac{1}{50 \times 2\times 10^{-6}} = \mathbf{10\text{ kHz}}\)</li>
</ul>
<p><strong>b. Flat vs. Frequency-Selective Fading:</strong> Since \(B_s = 150\text{ kHz} &gt; B_c\) (both \(100\text{ kHz}\) and \(10\text{ kHz}\)), the channel exhibits <strong>Frequency-Selective Fading</strong>.</p>
<p><strong>c. Coherence Time (\(T_c\)):</strong> (Lec 6, Slide 35)</p>
$$T_c \approx \frac{1}{B_d} = \frac{1}{50} = \mathbf{20\text{ ms}}$$
<p><em>(Standard Rappaport variants: \(0.423/B_d = 8.46\text{ ms}\), or \(\frac{9}{16\pi B_d} = 3.58\text{ ms}\).)</em></p>
<p><strong>d. Fast vs. Slow Fading (\(T_s = 1\text{ ms}\)):</strong> Since \(T_c\) (\(20\text{ ms}\), or \(8.46\text{ ms}\)) \(&gt; T_s = 1\text{ ms}\), the channel stays stable across a symbol interval \(\implies\) <strong>Slow Fading</strong>.</p>`,
    explanation: String.raw`Rubric (7 marks): (a) 2 pts, (b) 1.5 pts, (c) 2 pts, (d) 1.5 pts. <div class="callout callout-trap"><strong>Exam Trap (Observed Student Error):</strong> On the scanned 2025–2026 Final, a student wrote \(B_c = 1/\tau_{\text{rms}} = 500\text{ kHz}\) — <strong>forgetting the factor of 5!</strong> That flipped part (b) wrongly from <em>Frequency-Selective</em> to <em>Flat</em>! Never omit the 5 (or 50) in \(B_c\).</div>`
  },

  // =========================================================================
  // MODULE 6 — EXTRA PRACTICE (44 Qs: q-m6-034 .. q-m6-077)
  // =========================================================================
  {
    id: "q-m6-034",
    moduleId: "mod-6",
    topic: "Large-Scale vs Small-Scale Fading",
    type: "compare",
    source: "Extra Practice (Lec 6, Slides 6 & 42)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare <strong>Large-Scale Fading</strong> and <strong>Small-Scale Fading</strong> across distance scale, rate of variation, primary causes, sub-types, and typical statistical distributions.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Feature</th><th>Large-Scale Fading</th><th>Small-Scale Fading</th></tr></thead>
<tbody>
<tr><td><strong>Distance / Time Scale</strong></td><td>Large distances (hundreds–thousands of m); slow</td><td>Short distances (a few \(\lambda\)); very rapid</td></tr>
<tr><td><strong>What Varies</strong></td><td>Average received signal power</td><td>Instantaneous amplitude, phase, multipath delay</td></tr>
<tr><td><strong>Sub-Types</strong></td><td>Path Loss &amp; Shadowing</td><td>Flat/Selective (Delay Spread) &amp; Fast/Slow (Doppler)</td></tr>
<tr><td><strong>Primary Causes</strong></td><td>Distance spreading; large obstacles (buildings, hills)</td><td>Multipath interference &amp; Tx/Rx mobility</td></tr>
<tr><td><strong>Distribution</strong></td><td>Log-normal (shadowing; Gaussian in dB)</td><td>Rayleigh (NLoS) or Rician (with dominant LoS)</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (4 marks): accurately contrasts scale, variation rate, sub-types, causes, and statistical distributions.`
  },
  {
    id: "q-m6-035",
    moduleId: "mod-6",
    topic: "Master Fading Taxonomy",
    type: "draw",
    source: "Extra Practice (Lec 6, Slide 8)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`Draw the <strong>Master Classification Tree of Fading Types</strong> starting from the root node <em>Fading Types</em> down to all 6 leaf fading types.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>Fading Types</strong>
    <ul>
      <li><strong>Small-Scale Fading</strong> (rapid fluctuations over short distance/time), caused by:
        <ul>
          <li><em>Delay Spread (Multipath propagation)</em> \(\to\) <strong>Flat Fading</strong> | <strong>Frequency-Selective Fading</strong></li>
          <li><em>Doppler Spread (Doppler shift)</em> \(\to\) <strong>Fast Fading</strong> | <strong>Slow Fading</strong></li>
        </ul>
      </li>
      <li><strong>Large-Scale Fading</strong> (slow fluctuations in average power over large distances):
        <ul>
          <li><strong>Path Loss</strong> (distance-dependent attenuation)</li>
          <li><strong>Shadowing</strong> (obstruction-based, log-normal)</li>
        </ul>
      </li>
    </ul>
  </li>
</ul>`,
    explanation: String.raw`Rubric (4 marks): correct two main branches (1 pt), Delay Spread vs. Doppler Spread split (1.5 pts), all 6 leaf types placed correctly (1.5 pts) matching Lec 6 Slide 8.`
  },
  {
    id: "q-m6-036",
    moduleId: "mod-6",
    topic: "LoS vs Multipath Time–Frequency Duality",
    type: "compare",
    source: "Extra Practice (Lec 6, Slides 10–11)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare a <strong>Single LoS Ideal Channel</strong> and a <strong>Multipath Channel</strong> in terms of impulse response \(h(\tau)\) and frequency response \(|H(f)| = |\mathcal{F}\{h(\tau)\}|\).`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Domain</th><th>Single LoS Path (Ideal)</th><th>Multipath Propagation (Real)</th></tr></thead>
<tbody>
<tr><td><strong>Time / Delay Domain \(h(\tau)\)</strong></td><td>Single impulse \(\delta(\tau)\) at \(\tau = 0\)</td><td>Multiple impulses \(h_1(\tau), h_2(\tau), \dots\) spread over delay spread</td></tr>
<tr><td><strong>Frequency Domain \(|H(f)|\)</strong></td><td>Flat (constant) horizontal line across all \(f\)</td><td>Fluctuating curve with peaks and deep spectral notches</td></tr>
<tr><td><strong>Impact on Signal Frequencies</strong></td><td>Every frequency treated identically</td><td>Different frequencies attenuated differently</td></tr>
</tbody></table>`,
    explanation: String.raw`Key takeaway from Lec 6 Slide 11: <em>"Multipath in the time domain causes variation in the frequency domain."</em> Note Slide 11's labeling quirk: only the transform from \(h(\tau)\) to \(H(f)\) is the Fourier Transform (FFT), NOT the physical path-to-\(h(\tau)\) step.`
  },
  {
    id: "q-m6-037",
    moduleId: "mod-6",
    topic: "Time–Frequency Duality",
    type: "tf",
    source: "Extra Practice (Lec 6, Slide 13)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: Increasing a channel's multipath delay spread <em>increases</em> its coherence bandwidth \(B_c\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Delay spread and coherence bandwidth are <strong>inversely proportional</strong> (\(B_c \approx \frac{1}{5\tau_{\text{rms}}}\)). Larger delay spread \(\Rightarrow\) more rapid ripples in \(|H(f)|\) \(\Rightarrow\) <strong>smaller (narrower) \(B_c\)</strong>!`
  },
  {
    id: "q-m6-038",
    moduleId: "mod-6",
    topic: "Power Delay Profile — Mean Excess Delay",
    type: "numerical",
    source: "Extra Practice (Lec 6, Slide 15)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`In an urban multipath scenario, three paths arrive with excess delays \(\tau_i = [0.5,\; 2.0,\; 4.5]\text{ }\mu\text{s}\) and powers \(P_i = [4,\; 3,\; 1]\text{ mW}\). Calculate the mean excess delay \(\bar{\tau}\) and RMS delay spread \(\sigma_\tau\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Total Power &amp; Mean Excess Delay:</strong></p>
$$\sum P_i = 4 + 3 + 1 = 8\text{ mW}$$
$$\bar{\tau} = \frac{4(0.5) + 3(2.0) + 1(4.5)}{8} = \frac{2 + 6 + 4.5}{8} = \frac{12.5}{8} = \mathbf{1.5625\text{ }\mu\text{s}} \approx 1.56\text{ }\mu\text{s}$$
<p><strong>Step 2 — Second Moment &amp; RMS Delay Spread:</strong></p>
$$\overline{\tau^2} = \frac{4(0.25) + 3(4.0) + 1(20.25)}{8} = \frac{1 + 12 + 20.25}{8} = \frac{33.25}{8} = 4.15625\text{ }\mu\text{s}^2$$
$$\sigma_\tau = \sqrt{4.15625 - (1.5625)^2} = \sqrt{1.71484} = \mathbf{1.31\text{ }\mu\text{s}}$$`,
    explanation: String.raw`Mean excess delay matches Lec 6 Slide 15 (\(1.56\text{ }\mu\text{s}\)) exactly! Remember: both \(\sigma_\tau = \sqrt{\overline{\tau^2} - \bar{\tau}^2}\) and \(\sqrt{\frac{\sum P_i(\tau_i - \bar{\tau})^2}{\sum P_i}}\) yield the exact same number.`
  },
  {
    id: "q-m6-039",
    moduleId: "mod-6",
    topic: "Power Delay Profile — RMS Delay Spread",
    type: "numerical",
    source: "Extra Practice (Lec 6, Slide 16)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A 5G dense-urban PDP has three paths: \((\tau_1 = 0.4\text{ }\mu\text{s},\; P_1 = 5\text{ mW})\), \((\tau_2 = 1.5\text{ }\mu\text{s},\; P_2 = 3\text{ mW})\), and \((\tau_3 = 3.2\text{ }\mu\text{s},\; P_3 = 2\text{ mW})\). Compute (a) \(\bar{\tau}\), (b) \(\sigma_\tau\), and (c) approximate \(B_c\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Mean Excess Delay:</strong></p>
$$\sum P_i = 5 + 3 + 2 = 10\text{ mW}, \qquad \bar{\tau} = \frac{5(0.4) + 3(1.5) + 2(3.2)}{10} = \frac{2 + 4.5 + 6.4}{10} = \mathbf{1.29\text{ }\mu\text{s}}$$
<p><strong>(b) RMS Delay Spread:</strong></p>
$$\sum P_i(\tau_i - \bar{\tau})^2 = 5(0.4 - 1.29)^2 + 3(1.5 - 1.29)^2 + 2(3.2 - 1.29)^2 = 3.9605 + 0.1323 + 7.2962 = 11.389$$
$$\sigma_\tau = \sqrt{\frac{11.389}{10}} = \sqrt{1.1389} = \mathbf{1.067\text{ }\mu\text{s}} \approx 1.07\text{ }\mu\text{s}$$
<p><strong>(c) Approximate Coherence Bandwidth:</strong></p>
$$B_c \approx \frac{1}{5\sigma_\tau} = \frac{1}{5 \times 1.0672\times 10^{-6}} = \mathbf{187.4\text{ kHz}}$$`,
    explanation: String.raw`Matches Lec 6 Slide 16 verbatim (\(\bar{\tau} = 1.29\text{ }\mu\text{s}\), \(\sigma_\tau = 1.07\text{ }\mu\text{s}\))! (Notice how \(1.29\text{ }\mu\text{s}\) and \(1.067\text{ }\mu\text{s}\) also turned up in the flawed options of Final 2024–2025 Q42/Q43!)`
  },
  {
    id: "q-m6-040",
    moduleId: "mod-6",
    topic: "Power Delay Profile — 4-Tap Channel",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`A 4-tap multipath channel has delays \(\tau_i = [0,\; 1.0,\; 2.0,\; 4.0]\text{ }\mu\text{s}\) and powers \(P_i = [8,\; 4,\; 2,\; 2]\text{ mW}\). Find (a) \(\bar{\tau}\), (b) \(\sigma_\tau\), (c) approximate \(B_c\) (\(1/5\sigma_\tau\)), and (d) conservative \(B_c\) (\(1/50\sigma_\tau\)).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Mean Excess Delay:</strong></p>
$$P_{\text{tot}} = 8 + 4 + 2 + 2 = 16\text{ mW}$$
$$\bar{\tau} = \frac{8(0) + 4(1) + 2(2) + 2(4)}{16} = \frac{16}{16} = \mathbf{1.00\text{ }\mu\text{s}}$$
<p><strong>(b) RMS Delay Spread:</strong></p>
$$\overline{\tau^2} = \frac{8(0) + 4(1) + 2(4) + 2(16)}{16} = \frac{44}{16} = 2.75\text{ }\mu\text{s}^2$$
$$\sigma_\tau = \sqrt{2.75 - 1.00^2} = \sqrt{1.75} = \mathbf{1.323\text{ }\mu\text{s}}$$
<p><strong>(c) Approximate \(B_c\):</strong> \(\dfrac{1}{5(1.3229\times 10^{-6})} = \mathbf{151.19\text{ kHz}}\).</p>
<p><strong>(d) Conservative \(B_c\):</strong> \(\dfrac{1}{50(1.3229\times 10^{-6})} = \mathbf{15.12\text{ kHz}}\).</p>`,
    explanation: String.raw`Rubric (5 marks): \(\bar{\tau} = 1.00\text{ }\mu\text{s}\) (1.5 pts), \(\sigma_\tau = 1.323\text{ }\mu\text{s}\) (1.5 pts), \(B_c\) approx &amp; conservative (1 pt each).`
  },
  {
    id: "q-m6-041",
    moduleId: "mod-6",
    topic: "Power Delay Profile — Powers Given in dB!",
    type: "numerical",
    source: "Extra Practice (dB-to-Linear Trap)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 5,
    prompt: String.raw`A channel's Power Delay Profile reports <strong>relative powers in dB</strong>: \((\tau_1 = 0\text{ }\mu\text{s},\; 0\text{ dB})\), \((\tau_2 = 0.5\text{ }\mu\text{s},\; -3\text{ dB})\), and \((\tau_3 = 2.0\text{ }\mu\text{s},\; -10\text{ dB})\). Calculate \(\bar{\tau}\) and \(\sigma_\tau\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Convert dB powers to linear scale (\(P_{\text{lin}} = 10^{P_{\text{dB}}/10}\)):</strong></p>
<ul>
  <li>\(P_1 = 10^{0/10} = 1.000\)</li>
  <li>\(P_2 = 10^{-3/10} \approx 0.5012\)</li>
  <li>\(P_3 = 10^{-10/10} = 0.1000\)</li>
  <li>Total: \(P_{\text{tot}} = 1.6012\)</li>
</ul>
<p><strong>Step 2 — Mean Excess Delay:</strong></p>
$$\bar{\tau} = \frac{1.0(0) + 0.5012(0.5) + 0.1(2.0)}{1.6012} = \frac{0.4506}{1.6012} = \mathbf{0.281\text{ }\mu\text{s}}$$
<p><strong>Step 3 — Second Moment &amp; RMS Delay Spread:</strong></p>
$$\overline{\tau^2} = \frac{1.0(0) + 0.5012(0.25) + 0.1(4.0)}{1.6012} = \frac{0.5253}{1.6012} = 0.3281\text{ }\mu\text{s}^2$$
$$\sigma_\tau = \sqrt{0.3281 - (0.2814)^2} = \sqrt{0.2489} = \mathbf{0.499\text{ }\mu\text{s}} \approx 0.50\text{ }\mu\text{s}$$`,
    explanation: String.raw`<div class="callout callout-trap"><strong>Classic Exam Trap:</strong> NEVER plug negative dB values directly into \(\frac{\sum P_i \tau_i}{\sum P_i}\)! Always convert dB to linear power first via \(10^{P_{\text{dB}}/10}\).</div>`
  },
  {
    id: "q-m6-042",
    moduleId: "mod-6",
    topic: "PDP — Relative vs Absolute Delay",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Three multipath taps arrive at absolute times \(\tau_i = [1.0,\; 2.5,\; 5.0]\text{ }\mu\text{s}\) with powers \(P_i = [10,\; 5,\; 5]\text{ mW}\). Compute (a) absolute mean delay \(\bar{\tau}_{\text{abs}}\), (b) relative mean excess delay \(\bar{\tau}_{\text{rel}}\) (with \(\tau_0 = 1.0\text{ }\mu\text{s}\)), and (c) verify that \(\sigma_\tau\) is identical using both.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Absolute mean delay:</strong> \(P_{\text{tot}} = 20\text{ mW}\).</p>
$$\bar{\tau}_{\text{abs}} = \frac{10(1.0) + 5(2.5) + 5(5.0)}{20} = \frac{47.5}{20} = \mathbf{2.375\text{ }\mu\text{s}}$$
<p><strong>(b) Relative excess delays \([0,\; 1.5,\; 4.0]\text{ }\mu\text{s}\):</strong></p>
$$\bar{\tau}_{\text{rel}} = \frac{10(0) + 5(1.5) + 5(4.0)}{20} = \frac{27.5}{20} = \mathbf{1.375\text{ }\mu\text{s}} \quad (= \bar{\tau}_{\text{abs}} - 1.0\text{ }\mu\text{s})$$
<p><strong>(c) RMS Delay Spread (shift-invariant!):</strong></p>
$$\overline{\tau_{\text{abs}}^2} = \frac{10(1) + 5(6.25) + 5(25)}{20} = 8.3125 \implies \sigma_\tau = \sqrt{8.3125 - 2.375^2} = \sqrt{2.6719} = \mathbf{1.635\text{ }\mu\text{s}}$$
$$\overline{\tau_{\text{rel}}^2} = \frac{10(0) + 5(2.25) + 5(16)}{20} = 4.5625 \implies \sigma_\tau = \sqrt{4.5625 - 1.375^2} = \sqrt{2.6719} = \mathbf{1.635\text{ }\mu\text{s}}$$`,
    explanation: String.raw`Standard deviation (RMS spread) is strictly translation-invariant! Adding or subtracting a constant earliest-arrival offset \(\tau_0\) changes \(\bar{\tau}\) by \(\tau_0\) while keeping \(\sigma_\tau\) identical.`
  },
  {
    id: "q-m6-043",
    moduleId: "mod-6",
    topic: "Power Delay Profile Sketch",
    type: "draw",
    source: "Extra Practice (Lec 6, Slide 14)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`Sketch the <strong>Power Delay Profile (PDP)</strong> for the 4-tap channel \(\tau = [0, 1, 2, 4]\text{ }\mu\text{s}\) with \(P = [8, 4, 2, 2]\text{ mW}\), clearly labeling axes, earliest arrival, excess delay span, and mean excess delay \(\bar{\tau} = 1.0\text{ }\mu\text{s}\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required diagram elements:</strong></p>
<ul>
  <li>Horizontal axis: <em>Excess Delay \(\tau\) (\(\mu\text{s}\))</em>, marked \(0, 1, 2, 3, 4\).</li>
  <li>Vertical axis: <em>Received Power \(P(\tau)\) (mW)</em>, marked \(0\) to \(8\).</li>
  <li>Four vertical impulse stems: height \(8\) at \(\tau = 0\) (first/direct arrival), height \(4\) at \(\tau = 1\), height \(2\) at \(\tau = 2\), height \(2\) at \(\tau = 4\).</li>
  <li>Span bracket from \(0\) to \(4\text{ }\mu\text{s}\) labeled <em>Maximum Excess Delay \(\tau_{\max} = 4\text{ }\mu\text{s}\)</em>.</li>
  <li>Dashed vertical marker at \(\tau = 1.0\text{ }\mu\text{s}\) labeled <em>Mean Excess Delay \(\bar{\tau} = 1.0\text{ }\mu\text{s}\) (center of mass)</em>.</li>
</ul>`,
    explanation: String.raw`Rubric (3 marks): labeled axes &amp; units (0.5 pt), accurate 4 stems (1.5 pts), \(\tau_{\max}\) bracket and \(\bar{\tau}\) center-of-mass marker (1 pt).`
  },
  {
    id: "q-m6-044",
    moduleId: "mod-6",
    topic: "Coherence Bandwidth — Approximate vs Conservative",
    type: "numerical",
    source: "Extra Practice (Lec 6, Slide 18)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`In a 4G LTE suburban deployment with measured RMS delay spread \(\tau_{\text{rms}} = 2.5\text{ }\mu\text{s}\), compute (a) the approximate coherence bandwidth and (b) the conservative coherence bandwidth. What is the widest signal bandwidth guaranteed to stay flat under the conservative rule?`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Approximate \(B_c\):</strong> \(\dfrac{1}{5\tau_{\text{rms}}} = \dfrac{1}{5 \times 2.5\times 10^{-6}} = \mathbf{80\text{ kHz}}\)</li>
  <li><strong>(b) Conservative \(B_c\):</strong> \(\dfrac{1}{50\tau_{\text{rms}}} = \dfrac{1}{50 \times 2.5\times 10^{-6}} = \mathbf{8\text{ kHz}}\)</li>
</ul>
<p>Under the conservative rule, any signal with \(B_s &gt; 8\text{ kHz}\) will likely experience frequency-selective fading, so \(B_s \le \mathbf{8\text{ kHz}}\) is required to remain flat.</p>`,
    explanation: String.raw`Direct check of Lec 6 Slide 18! Note the factor of \(10\) difference between the \(5\tau_{\text{rms}}\) (moderate correlation, \(\sim 0.5\)) and \(50\tau_{\text{rms}}\) (strict correlation, \(\sim 0.9\)) approximations.`
  },
  {
    id: "q-m6-045",
    moduleId: "mod-6",
    topic: "Coherence Bandwidth Sensitivity",
    type: "mcq",
    source: "Extra Practice (Lec 6, Slide 19)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`For a typical indoor environment with \(\tau_{\text{rms}} = 0.1\text{ }\mu\text{s}\), what are the approximate (\(1/5\tau_{\text{rms}}\)) and conservative (\(1/50\tau_{\text{rms}}\)) coherence bandwidths?`,
    diagramId: null,
    options: [
      String.raw`\(200\text{ kHz}\) and \(20\text{ kHz}\)`,
      String.raw`\(2\text{ MHz}\) and \(200\text{ kHz}\)`,
      String.raw`\(10\text{ MHz}\) and \(1\text{ MHz}\)`,
      String.raw`\(500\text{ kHz}\) and \(50\text{ kHz}\)`
    ],
    answerIndex: 1,
    explanation: String.raw`\(B_c \approx \frac{1}{5(0.1\times 10^{-6})} = \frac{1}{0.5\times 10^{-6}} = \mathbf{2\text{ MHz}}\), and \(\frac{1}{50(0.1\times 10^{-6})} = \mathbf{200\text{ kHz}}\) (Lec 6, Slide 19). Option (C) forgets the factor of 5 (\(1/\tau_{\text{rms}} = 10\text{ MHz}\))!`
  },
  {
    id: "q-m6-046",
    moduleId: "mod-6",
    topic: "OFDM Subcarrier Spacing vs Coherence Bandwidth",
    type: "numerical",
    source: "Extra Practice (Lec 6, Slide 20)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A 4G LTE / 5G NR system uses OFDM subcarrier spacing \(\Delta f = 15\text{ kHz}\) (and 5G NR also uses \(\Delta f = 30\text{ kHz}\)). Using the <strong>conservative</strong> coherence bandwidth formula \(B_c \approx \frac{1}{50\tau_{\text{rms}}}\): (a) Show that \(\Delta f = 15\text{ kHz}\) sees flat fading when \(\tau_{\text{rms}} = 0.5\text{ }\mu\text{s}\). (b) Find the maximum tolerable \(\tau_{\text{rms}}\) for \(\Delta f = 15\text{ kHz}\) and \(\Delta f = 30\text{ kHz}\) subcarriers to remain flat.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Verify \(\tau_{\text{rms}} = 0.5\text{ }\mu\text{s}\):</strong></p>
$$B_c \approx \frac{1}{50 \times 0.5\times 10^{-6}} = \mathbf{40\text{ kHz}}$$
<p>Since \(\Delta f = 15\text{ kHz} &lt; B_c = 40\text{ kHz}\), each individual OFDM subcarrier experiences approximately <strong>flat fading</strong>.</p>
<p><strong>(b) Maximum tolerable \(\tau_{\text{rms}}\) (setting \(B_c = \Delta f\)):</strong></p>
$$\tau_{\text{rms},\max} = \frac{1}{50\,\Delta f}$$
<ul>
  <li>For \(\Delta f = 15\text{ kHz}\): \(\tau_{\text{rms},\max} = \dfrac{1}{50 \times 15\times 10^3} = \mathbf{1.33\text{ }\mu\text{s}}\)</li>
  <li>For \(\Delta f = 30\text{ kHz}\): \(\tau_{\text{rms},\max} = \dfrac{1}{50 \times 30\times 10^3} = \mathbf{0.667\text{ }\mu\text{s}}\)</li>
</ul>`,
    explanation: String.raw`Matches Lec 6 Slide 20! Note Slide 20's engineering caveat: verifying \(\Delta f &lt; B_c\) confirms flat subcarriers, but does <em>not</em> by itself verify adequate cyclic prefix, Doppler tolerance, or pilot density.`
  },
  {
    id: "q-m6-047",
    moduleId: "mod-6",
    topic: "ISI — Constructive vs Destructive Phase Rule",
    type: "mcq",
    source: "Extra Practice (Lec 6, Slide 25)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Two equal-amplitude multipath waves arrive with a relative phase difference of \(\Delta\phi = 3\pi\) radians. What type of interference occurs?`,
    diagramId: null,
    options: [
      String.raw`Constructive interference (stronger signal)`,
      String.raw`Destructive interference (deep fade / cancellation)`,
      String.raw`Zero Doppler shift`,
      String.raw`Flat frequency amplification`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 6 Slide 25, phase differences that are <strong>odd multiples of \(\pi\)</strong> (\(\pi, 3\pi, 5\pi, \dots\)) are \(180^\circ\) out of phase and cause <strong>destructive interference (deep fade)</strong>. Even multiples of \(\pi\) (\(0, 2\pi, 4\pi, \dots\)) reinforce each other constructively.`
  },
  {
    id: "q-m6-048",
    moduleId: "mod-6",
    topic: "ISI Condition (\(\tau_{\text{rms}}\) vs \(T_s\))",
    type: "tf",
    source: "Extra Practice (Lec 6, Slide 29)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: When a channel's RMS delay spread satisfies \(\tau_{\text{rms}} \ge T_s\), the receiver experiences negligible Inter-Symbol Interference (ISI).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> When \(\tau_{\text{rms}} \ge T_s\), delayed echoes spill across entire symbol boundaries causing <strong>severe ISI</strong>! Negligible ISI requires \(\tau_{\text{rms}} \ll T_s\) (often stated as \(T_s \gg 10\sigma_\tau\) for flat fading on Lec 6 Slide 31).`
  },
  {
    id: "q-m6-049",
    moduleId: "mod-6",
    topic: "Guard Interval & Cyclic Prefix",
    type: "compare",
    source: "Extra Practice (Lec 6, Slides 27–28)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare a <strong>Zero-Padded Guard Interval (Empty Gap)</strong> with a <strong>Cyclic Prefix (CP)</strong> used to mitigate ISI.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Feature</th><th>Empty Guard Interval</th><th>Cyclic Prefix (CP)</th></tr></thead>
<tbody>
<tr><td><strong>What fills the gap?</strong></td><td>Zero-amplitude silence</td><td>Copy of the <em>tail (end)</em> of the symbol pasted at its <em>start</em></td></tr>
<tr><td><strong>Prevents ISI?</strong></td><td>Yes (if \(T_g &gt; \tau_{\max}\))</td><td>Yes (if \(T_{\text{cp}} &gt; \tau_{\max}\))</td></tr>
<tr><td><strong>Preserves Orthogonality (prevents ICI in OFDM)?</strong></td><td>No (abrupt cut breaks circular convolution)</td><td>Yes (converts linear convolution to circular convolution!)</td></tr>
<tr><td><strong>Main Disadvantage</strong></td><td>Wastes time/bandwidth; lowers data rate</td><td>Wastes time/bandwidth/energy; lowers spectral efficiency</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (4 marks): identifies what fills the gap (1.5 pts), ISI prevention condition (0.5 pt), OFDM orthogonality/circular-convolution advantage of CP (1 pt), shared spectral-efficiency penalty (1 pt).`
  },
  {
    id: "q-m6-050",
    moduleId: "mod-6",
    topic: "Cyclic Prefix Mechanism",
    type: "draw",
    source: "Extra Practice (Lec 6, Slide 28)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`Draw a timeline illustrating two consecutive OFDM symbols with a <strong>Cyclic Prefix (CP)</strong>, correctly showing which portion of each symbol is copied and pasted where.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required timeline:</strong></p>
<ul>
  <li>Horizontal axis: Time \(t\).</li>
  <li>Symbol \(k\) consists of: <code>[CP_k | Useful Symbol k (T_u)]</code>, where <strong>CP_k</strong> (length \(T_{\text{cp}}\)) is an exact copy of the <strong>tail (last \(T_{\text{cp}}\) seconds) of Useful Symbol \(k\)</strong> — arrow goes from the <em>end of Symbol \(k\)</em> to the <em>front of Symbol \(k\)</em>!</li>
  <li>Immediately following is Symbol \(k+1\): <code>[CP_{k+1} | Useful Symbol k+1 (T_u)]</code>, where CP_{k+1} copies the <em>tail of Symbol \(k+1\)</em> to the <em>front of Symbol \(k+1\)</em>.</li>
  <li>Annotate that delayed echoes from Symbol \(k\) spill harmlessly into CP_{k+1} and are <strong>discarded at the receiver</strong> before the FFT.</li>
</ul>`,
    explanation: String.raw`Note Lec 6 Slide 28's slight visual quirk: always copy the tail of Symbol \(k\) to the <strong>front of Symbol \(k\) itself</strong> (NOT Symbol \(k\)'s tail into Symbol \(k+1\)'s gap).`
  },
  {
    id: "q-m6-051",
    moduleId: "mod-6",
    topic: "Cyclic Prefix Design — Path Difference",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`In an OFDM cellular deployment, the longest significant reflected path travels \(\Delta d = 600\text{ m}\) farther than the direct LoS path. (a) What minimum cyclic prefix duration \(T_{\text{cp}}\) is required to eliminate ISI? (b) If the useful OFDM symbol duration is \(T_u = 66.7\text{ }\mu\text{s}\), compute the CP overhead percentage and spectral efficiency.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Minimum Cyclic Prefix Duration:</strong></p>
$$T_{\text{cp}} &gt; \tau_{\max} = \frac{\Delta d}{c} = \frac{600}{3\times 10^8} = \mathbf{2.00\text{ }\mu\text{s}}$$
<p><strong>(b) Overhead &amp; Spectral Efficiency:</strong></p>
$$\text{Total symbol duration} = T_u + T_{\text{cp}} = 66.7 + 2.00 = 68.70\text{ }\mu\text{s}$$
$$\text{Overhead} = \frac{T_{\text{cp}}}{T_u + T_{\text{cp}}} = \frac{2.00}{68.70} = \mathbf{2.91\%}$$
$$\text{Spectral Efficiency} = \frac{T_u}{T_u + T_{\text{cp}}} = \frac{66.7}{68.70} = \mathbf{97.09\%}$$`,
    explanation: String.raw`Key rule: always design \(T_{\text{cp}} \ge \tau_{\max} = \Delta d / c\) to swallow all multipath echoes before the receiver's FFT window opens.`
  },
  {
    id: "q-m6-052",
    moduleId: "mod-6",
    topic: "Cyclic Prefix — LTE Normal vs Extended CP",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`An LTE OFDM symbol has useful duration \(T_u = 66.7\text{ }\mu\text{s}\) and raw peak rate \(100\text{ Mbps}\) (without CP). Compare <strong>Normal CP</strong> (\(T_{\text{cp}} = 4.7\text{ }\mu\text{s}\)) and <strong>Extended CP</strong> (\(T_{\text{cp}} = 16.67\text{ }\mu\text{s}\)) in terms of maximum tolerated path-length difference \(\Delta d_{\max}\) and effective data rate.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Metric</th><th>Normal CP (\(4.7\text{ }\mu\text{s}\))</th><th>Extended CP (\(16.67\text{ }\mu\text{s}\))</th></tr></thead>
<tbody>
<tr><td><strong>\(\Delta d_{\max} = c\,T_{\text{cp}}\)</strong></td><td>\((3\times 10^8)(4.7\times 10^{-6}) = \mathbf{1{,}410\text{ m}}\)</td><td>\((3\times 10^8)(16.67\times 10^{-6}) = \mathbf{5{,}001\text{ m}}\)</td></tr>
<tr><td><strong>Efficiency \(\frac{T_u}{T_u + T_{\text{cp}}}\)</strong></td><td>\(\frac{66.7}{71.4} = \mathbf{93.42\%}\) (6.58% overhead)</td><td>\(\frac{66.7}{83.37} = \mathbf{80.00\%}\) (20.00% overhead)</td></tr>
<tr><td><strong>Effective Data Rate</strong></td><td>\(100 \times 0.9342 = \mathbf{93.42\text{ Mbps}}\)</td><td>\(100 \times 0.8000 = \mathbf{80.00\text{ Mbps}}\)</td></tr>
</tbody></table>`,
    explanation: String.raw`Classic engineering trade-off: Extended CP protects large rural/macro cells (up to \(5\text{ km}\) echo difference) at the cost of a \(20\%\) throughput penalty vs. only \(6.6\%\) for Normal CP!`
  },
  {
    id: "q-m6-053",
    moduleId: "mod-6",
    topic: "Flat vs Selective — Time Domain Condition",
    type: "mcq",
    source: "Extra Practice (Lec 6, Slide 31)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`According to Lecture 6 Slide 31, what is the <strong>time-domain</strong> condition for <strong>Flat Fading</strong>?`,
    diagramId: null,
    options: [
      String.raw`\(T_s \gg 10\,\sigma_\tau\)`,
      String.raw`\(T_s \ll 10\,\sigma_\tau\)`,
      String.raw`\(T_s \ll T_c\)`,
      String.raw`\(T_s &gt; T_c\)`
    ],
    answerIndex: 0,
    explanation: String.raw`When symbol duration is much longer than delay spread (<strong>\(T_s \gg 10\sigma_\tau\)</strong>), multipath echoes die out early inside the same symbol — no ISI and flat fading. Option (B) gives frequency-selective fading; (C) and (D) test <em>slow vs. fast</em> fading (comparing \(T_s\) against \(T_c\), not \(\sigma_\tau\))!`
  },
  {
    id: "q-m6-054",
    moduleId: "mod-6",
    topic: "Fading Classification Matrix (4 Regimes)",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Fill in the 4-cell small-scale fading classification matrix combining frequency selectivity (\(B_s\) vs \(B_c\)) and time selectivity (\(T_s\) vs \(T_c\)).`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th></th><th>Slow Fading (\(T_s &lt; T_c\), low \(f_d\))</th><th>Fast Fading (\(T_s &gt; T_c\), high \(f_d\))</th></tr></thead>
<tbody>
<tr><td><strong>Flat Fading</strong><br/>(\(B_s &lt; B_c\), \(T_s \gg 10\sigma_\tau\))</td><td><strong>Flat Slow:</strong> constant gain over symbol &amp; uniform across BW (easiest to handle)</td><td><strong>Flat Fast:</strong> uniform across BW, but channel flips rapidly within each symbol</td></tr>
<tr><td><strong>Frequency-Selective</strong><br/>(\(B_s &gt; B_c\), \(T_s \ll 10\sigma_\tau\))</td><td><strong>Selective Slow:</strong> severe ISI &amp; notches, but channel stays stable for many symbols (OFDM + pilot eq works well)</td><td><strong>Selective Fast:</strong> ISI + rapid variation within a symbol (hardest wireless regime!)</td></tr>
</tbody></table>`,
    explanation: String.raw`Rubric (4 marks): 1 pt per cell with accurate inequality pair and brief physical effect.`
  },
  {
    id: "q-m6-055",
    moduleId: "mod-6",
    topic: "Doppler Shift — Extremes & Sign",
    type: "mcq",
    source: "Extra Practice (Lec 6, Slides 39–40)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`A car travels at \(v = 30\text{ m/s}\) communicating at \(f_c = 2.4\text{ GHz}\). What is the Doppler shift when moving directly <strong>away</strong> from the base station (\(\theta = 180^\circ\))?`,
    diagramId: null,
    options: [
      String.raw`\(+240\text{ Hz}\)`,
      String.raw`\(0\text{ Hz}\)`,
      String.raw`\(-120\text{ Hz}\)`,
      String.raw`\(-240\text{ Hz}\)`
    ],
    answerIndex: 3,
    explanation: String.raw`$$f_d = \frac{30}{3\times 10^8}\,(2.4\times 10^9)\cos(180^\circ) = 240 \times (-1) = \mathbf{-240\text{ Hz}}$$
Moving directly toward (\(\theta = 0^\circ\)) gives \(+240\text{ Hz}\) (A); moving perpendicular gives \(0\text{ Hz}\) (B). Matches Lec 6 Slide 40 Examples 1 &amp; 2!`
  },
  {
    id: "q-m6-056",
    moduleId: "mod-6",
    topic: "Doppler Shift — 5G Case Study",
    type: "numerical",
    source: "Extra Practice (Lec 6, Slide 41)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A vehicle drives at \(72\text{ km/h}\) toward a \(3.5\text{ GHz}\) 5G base station at angle \(\theta = 60^\circ\) between its velocity vector and the LoS ray. Compute (a) velocity in m/s, (b) Doppler shift \(f_d\), (c) maximum Doppler shift \(f_{d,\max}\), and (d) received carrier frequency.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Convert km/h to m/s:</strong> \(v = \dfrac{72}{3.6} = \mathbf{20\text{ m/s}}\).</p>
<p><strong>(b) Doppler shift at \(\theta = 60^\circ\):</strong></p>
$$f_d = \frac{20}{3\times 10^8}\,(3.5\times 10^9)\cos(60^\circ) = 233.33 \times 0.5 = \mathbf{+116.67\text{ Hz}} \approx +116.7\text{ Hz}$$
<p><strong>(c) Maximum Doppler shift (\(\theta = 0^\circ\)):</strong> \(f_{d,\max} = \dfrac{20}{3\times 10^8}(3.5\times 10^9) = \mathbf{233.33\text{ Hz}}\).</p>
<p><strong>(d) Received carrier frequency:</strong> \(f_r = f_c + f_d = \mathbf{3.5\text{ GHz} + 116.67\text{ Hz}}\) (increases because \(\cos 60^\circ &gt; 0\), approaching).</p>`,
    explanation: String.raw`Matches Lec 6 Slide 41! Always remember to divide km/h by \(3.6\) to get m/s before plugging into \(f_d = \frac{v}{c}f_c\cos\theta\).`
  },
  {
    id: "q-m6-057",
    moduleId: "mod-6",
    topic: "Doppler Shift — High-Speed Rail",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A high-speed train travels at \(360\text{ km/h}\) directly toward a \(2.6\text{ GHz}\) LTE base station (\(\theta = 0^\circ\)). Compute (a) the Doppler shift \(f_d\) and (b) coherence time \(T_c\) using both \(1/f_d\) and \(0.423/f_d\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Velocity &amp; Doppler Shift:</strong> \(v = 360/3.6 = 100\text{ m/s}\).</p>
$$f_d = \frac{100}{3\times 10^8}\,(2.6\times 10^9)\cos(0^\circ) = \mathbf{+866.67\text{ Hz}}$$
<p><strong>(b) Coherence Time:</strong></p>
<ul>
  <li>\(T_c \approx \dfrac{1}{f_d} = \dfrac{1}{866.67} = \mathbf{1.15\text{ ms}}\)</li>
  <li>\(T_c \approx \dfrac{0.423}{f_d} = \dfrac{0.423}{866.67} = \mathbf{0.49\text{ ms}}\)</li>
</ul>`,
    explanation: String.raw`At high-speed rail velocities, coherence time drops to ~\(0.5\)–\(1.15\text{ ms}\), meaning the channel changes dramatically within a single 1 ms LTE subframe!`
  },
  {
    id: "q-m6-058",
    moduleId: "mod-6",
    topic: "Doppler Shift — Obtuse Angle (Receding)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A drone flies at \(v = 15\text{ m/s}\) while communicating at \(f_c = 5.8\text{ GHz}\). The angle between its motion vector and the line toward the ground controller is \(\theta = 120^\circ\). Compute the Doppler shift \(f_d\) and total Doppler spread range \([-f_{\max}, +f_{\max}]\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Maximum Doppler shift:</strong></p>
$$f_{\max} = \frac{15}{3\times 10^8}\,(5.8\times 10^9) = \mathbf{290\text{ Hz}}$$
<p><strong>Step 2 — Shift at \(\theta = 120^\circ\) (\(\cos 120^\circ = -0.5\)):</strong></p>
$$f_d = 290 \times (-0.5) = \mathbf{-145\text{ Hz}}$$
<p><strong>Step 3 — Doppler spread range (multipath):</strong> \([\mathbf{-290\text{ Hz}},\; \mathbf{+290\text{ Hz}}]\) (total width \(2 f_{\max} = 580\text{ Hz}\)).</p>`,
    explanation: String.raw`Any angle between \(90^\circ\) and \(180^\circ\) gives \(\cos\theta &lt; 0\), meaning the drone is moving away from the controller and the received frequency <em>decreases</em>.`
  },
  {
    id: "q-m6-059",
    moduleId: "mod-6",
    topic: "Doppler Shift — Pedestrian vs mmWave Car",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare the maximum Doppler shift \(f_{\max}\) and coherence time (\(T_c \approx 1/f_{\max}\)) for: (a) a pedestrian walking at \(v = 1.5\text{ m/s}\) using \(2.4\text{ GHz}\) Wi-Fi, and (b) a highway car at \(v = 108\text{ km/h}\) using \(28\text{ GHz}\) 5G mmWave.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Pedestrian (\(1.5\text{ m/s}\), \(2.4\text{ GHz}\)):</strong>
    $$f_{\max} = \frac{1.5}{3\times 10^8}(2.4\times 10^9) = \mathbf{12.0\text{ Hz}}, \qquad T_c \approx \frac{1}{12} = \mathbf{83.3\text{ ms}}$$
  </li>
  <li><strong>(b) Highway Car (\(108\text{ km/h} = 30\text{ m/s}\), \(28\text{ GHz}\)):</strong>
    $$f_{\max} = \frac{30}{3\times 10^8}(28\times 10^9) = \mathbf{2{,}800\text{ Hz} = 2.8\text{ kHz}}, \qquad T_c \approx \frac{1}{2800} = \mathbf{0.36\text{ ms}}$$
  </li>
</ul>
<p>The mmWave highway link experiences a Doppler shift <strong>\(233\times\) larger</strong> (and \(T_c\) \(233\times\) shorter!) due to both higher speed (\(20\times\)) and higher carrier frequency (\(11.67\times\)).</p>`,
    explanation: String.raw`This directly explains why 5G mmWave (28 GHz+) needs larger subcarrier spacing (60–120 kHz) and much more frequent pilot/beam tracking than 2.4 GHz indoor Wi-Fi!`
  },
  {
    id: "q-m6-060",
    moduleId: "mod-6",
    topic: "Doppler Shift — Angle \(30^\circ\)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 2,
    prompt: String.raw`A vehicle moves at \(v = 25\text{ m/s}\) at an angle of \(\theta = 30^\circ\) toward a \(1.8\text{ GHz}\) base station. Calculate the Doppler shift \(f_d\) (using \(\cos 30^\circ = 0.8660\)).`,
    diagramId: null,
    answerText: String.raw`$$f_{\max} = \frac{25}{3\times 10^8}(1.8\times 10^9) = 150\text{ Hz}$$
$$f_d = 150\cos(30^\circ) = 150 \times 0.8660 = \mathbf{+129.90\text{ Hz}}$$`,
    explanation: String.raw`Check: \(0^\circ \to 150\text{ Hz}\), \(30^\circ \to 129.9\text{ Hz}\), \(45^\circ \to 106.1\text{ Hz}\), \(60^\circ \to 75\text{ Hz}\), \(90^\circ \to 0\text{ Hz}\). Clean monotonic drop with \(\cos\theta\)!`
  },
  {
    id: "q-m6-061",
    moduleId: "mod-6",
    topic: "Doppler Shift — Impact on Modulation",
    type: "mcq",
    source: "Extra Practice (Lec 6, Slide 37)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`A transmitter sends \(a(t)e^{j2\pi f_c t}\). Due to mobility, the receiver gets \(a(t)e^{j2\pi(f_c + f_d)t}\) and demodulates by multiplying with its local oscillator \(e^{-j2\pi f_c t}\). What is the demodulated signal?`,
    diagramId: null,
    options: [
      String.raw`\(a(t)\)` ,
      String.raw`\(a(t)\,e^{j2\pi f_d t}\)`,
      String.raw`\(a(t)\,e^{j4\pi f_c t}\)`,
      String.raw`\(a(t) + f_d\)`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 6 Slide 37:
$$a(t)e^{j2\pi(f_c + f_d)t} \times e^{-j2\pi f_c t} = a(t)\,e^{j2\pi f_d t}$$
The carrier \(f_c\) cancels, leaving a <strong>residual rotating frequency offset \(f_d\)</strong> that causes phase rotation and synchronization errors unless tracked and compensated!`
  },
  {
    id: "q-m6-062",
    moduleId: "mod-6",
    topic: "Doppler Shift Derivation Geometry",
    type: "draw",
    source: "Extra Practice (Lec 6, Slide 38 Erratum)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Draw the <strong>corrected</strong> right-triangle geometry used to derive the Doppler path-length change \(\Delta L = v\,\Delta t\cos(\theta_i)\). Highlight which side is \(\Delta L\) so you do not repeat Slide 38's erratum.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required corrected diagram:</strong></p>
<ul>
  <li>Horizontal displacement arrow of mobile equipment (ME) from point \(A\) to point \(B\): hypotenuse labeled <strong>\(v\,\Delta t\)</strong>.</li>
  <li>Parallel incoming plane-wave rays approaching at angle \(\theta_i\) above the horizontal motion vector.</li>
  <li>Drop a perpendicular from point \(B\) onto the incoming ray arriving at point \(A\), meeting it at a \(90^\circ\) right-angle mark at point \(C\).</li>
  <li>In right triangle \(\triangle ABC\) (right angle at \(C\), angle \(\theta_i\) at \(A\)):
    <ul>
      <li><strong>Adjacent leg (\(AC\), along the incoming ray):</strong> \(\mathbf{\Delta L = v\,\Delta t\cos(\theta_i)}\) &larr; <em>TRUE \(\Delta L\)!</em></li>
      <li><strong>Opposite leg (\(BC\), perpendicular to the ray):</strong> \(v\,\Delta t\sin(\theta_i)\) &larr; <em>Slide 38 mistakenly labeled this side as \(\Delta L\)!</em></li>
    </ul>
  </li>
</ul>`,
    explanation: String.raw`Rubric (3 marks): displacement hypotenuse \(v\Delta t\) (1 pt), angle \(\theta_i\) with ray and right angle on ray (1 pt), labeling <strong>adjacent</strong> leg as \(\Delta L = v\Delta t\cos\theta_i\) (1 pt).`
  },
  {
    id: "q-m6-063",
    moduleId: "mod-6",
    topic: "Coherence Time Formulas",
    type: "mcq",
    source: "Extra Practice (Lec 6, Slide 35)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`A channel has maximum Doppler shift \(f_m = 50\text{ Hz}\). What are the coherence times given by (i) the lecture formula \(T_c \approx 1/f_m\), (ii) \(T_c \approx 0.423/f_m\), and (iii) \(T_c \approx 9/(16\pi f_m)\)?`,
    diagramId: null,
    options: [
      String.raw`\(20\text{ ms},\; 8.46\text{ ms},\; 3.58\text{ ms}\)`,
      String.raw`\(50\text{ ms},\; 21.15\text{ ms},\; 8.95\text{ ms}\)`,
      String.raw`\(2\text{ ms},\; 0.85\text{ ms},\; 0.36\text{ ms}\)`,
      String.raw`\(100\text{ ms},\; 42.3\text{ ms},\; 17.9\text{ ms}\)`
    ],
    answerIndex: 0,
    explanation: String.raw`\(1/50 = \mathbf{20.0\text{ ms}}\); \(0.423/50 = \mathbf{8.46\text{ ms}}\); \(9/(16\pi \times 50) = 9/2513.27 = \mathbf{3.58\text{ ms}}\). Notice the lecture slides primarily use \(T_c \approx 1/f_d\) (and it's good practice in written exams to mention \(0.423/f_m\) too!).`
  },
  {
    id: "q-m6-064",
    moduleId: "mod-6",
    topic: "Coherence Time — Fast vs Slow Drill A",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>Classification Drill:</strong> \(B_s = 20\text{ kHz}\), \(\tau_{\text{rms}} = 1\text{ }\mu\text{s}\), \(f_d = 200\text{ Hz}\), and \(T_s = 10\text{ ms}\). Using \(B_c = 1/(5\tau_{\text{rms}})\) and \(T_c = 1/f_d\), classify the fading.`,
    diagramId: null,
    options: [
      String.raw`Flat, Slow fading`,
      String.raw`Flat, Fast fading`,
      String.raw`Frequency-Selective, Slow fading`,
      String.raw`Frequency-Selective, Fast fading`
    ],
    answerIndex: 1,
    explanation: String.raw`<ul>
  <li>\(B_c = 1/(5 \times 1\text{ }\mu\text{s}) = 200\text{ kHz}\). Since \(B_s = 20\text{ kHz} &lt; B_c = 200\text{ kHz}\) \(\implies\) <strong>Flat</strong>.</li>
  <li>\(T_c = 1/200 = 5\text{ ms}\). Since \(T_c = 5\text{ ms} &lt; T_s = 10\text{ ms}\) \(\implies\) <strong>Fast</strong>.</li>
</ul>Combined: <strong>Flat, Fast fading</strong>.`
  },
  {
    id: "q-m6-065",
    moduleId: "mod-6",
    topic: "Fast vs Slow Drill B",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>Classification Drill:</strong> \(B_s = 500\text{ kHz}\), \(\tau_{\text{rms}} = 2\text{ }\mu\text{s}\), \(f_d = 10\text{ Hz}\), and \(T_s = 2\text{ }\mu\text{s}\). Classify the fading.`,
    diagramId: null,
    options: [
      String.raw`Flat, Slow fading`,
      String.raw`Flat, Fast fading`,
      String.raw`Frequency-Selective, Slow fading`,
      String.raw`Frequency-Selective, Fast fading`
    ],
    answerIndex: 2,
    explanation: String.raw`<ul>
  <li>\(B_c = 1/(5 \times 2\text{ }\mu\text{s}) = 100\text{ kHz}\). Since \(B_s = 500\text{ kHz} &gt; B_c = 100\text{ kHz}\) \(\implies\) <strong>Frequency-Selective</strong>.</li>
  <li>\(T_c = 1/10 = 100\text{ ms}\). Since \(T_c = 100\text{ ms} &gt; T_s = 2\text{ }\mu\text{s}\) \(\implies\) <strong>Slow</strong>.</li>
</ul>Combined: <strong>Frequency-Selective, Slow fading</strong>.`
  },
  {
    id: "q-m6-066",
    moduleId: "mod-6",
    topic: "Fast vs Slow Drill C",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>Classification Drill:</strong> \(B_s = 2\text{ MHz}\), \(\tau_{\text{rms}} = 0.5\text{ }\mu\text{s}\), \(f_d = 500\text{ Hz}\), and \(T_s = 5\text{ ms}\). Classify the fading.`,
    diagramId: null,
    options: [
      String.raw`Flat, Slow fading`,
      String.raw`Flat, Fast fading`,
      String.raw`Frequency-Selective, Slow fading`,
      String.raw`Frequency-Selective, Fast fading`
    ],
    answerIndex: 3,
    explanation: String.raw`<ul>
  <li>\(B_c = 1/(5 \times 0.5\text{ }\mu\text{s}) = 400\text{ kHz}\). Since \(B_s = 2\text{ MHz} &gt; 400\text{ kHz}\) \(\implies\) <strong>Frequency-Selective</strong>.</li>
  <li>\(T_c = 1/500 = 2\text{ ms}\). Since \(T_c = 2\text{ ms} &lt; T_s = 5\text{ ms}\) \(\implies\) <strong>Fast</strong>.</li>
</ul>Combined: <strong>Frequency-Selective, Fast fading</strong> (hardest regime!).`
  },
  {
    id: "q-m6-067",
    moduleId: "mod-6",
    topic: "Fast vs Slow Drill D",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>Classification Drill:</strong> \(B_s = 10\text{ kHz}\), \(\tau_{\text{rms}} = 0.2\text{ }\mu\text{s}\), \(f_d = 5\text{ Hz}\), and \(T_s = 1\text{ ms}\). Classify the fading.`,
    diagramId: null,
    options: [
      String.raw`Flat, Slow fading`,
      String.raw`Flat, Fast fading`,
      String.raw`Frequency-Selective, Slow fading`,
      String.raw`Frequency-Selective, Fast fading`
    ],
    answerIndex: 0,
    explanation: String.raw`<ul>
  <li>\(B_c = 1/(5 \times 0.2\text{ }\mu\text{s}) = 1\text{ MHz} = 1000\text{ kHz}\). Since \(B_s = 10\text{ kHz} &lt; 1000\text{ kHz}\) \(\implies\) <strong>Flat</strong>.</li>
  <li>\(T_c = 1/5 = 200\text{ ms}\). Since \(T_c = 200\text{ ms} &gt; T_s = 1\text{ ms}\) \(\implies\) <strong>Slow</strong>.</li>
</ul>Combined: <strong>Flat, Slow fading</strong> (cleanest regime!).`
  },
  {
    id: "q-m6-068",
    moduleId: "mod-6",
    topic: "Full Q2.3-Style Exam Drill",
    type: "numerical",
    source: "Extra Practice (Q2.3 Template)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 7,
    prompt: String.raw`A wireless link transmits signal bandwidth \(B_s = 200\text{ kHz}\) with symbol duration \(T_s = 5\text{ ms}\) over a channel having \(\tau_{\text{rms}} = 0.4\text{ }\mu\text{s}\) and Doppler shift \(B_d = 100\text{ Hz}\).
<ol type="a">
  <li>Compute approximate and conservative \(B_c\).</li>
  <li>Classify flat vs. frequency-selective under <em>both</em> definitions!</li>
  <li>Compute \(T_c\) using both \(1/B_d\) and \(0.423/B_d\).</li>
  <li>Classify fast vs. slow fading.</li>
</ol>`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Coherence Bandwidth:</strong></p>
<ul>
  <li>Approximate: \(B_c \approx \dfrac{1}{5(0.4\times 10^{-6})} = \mathbf{500\text{ kHz}}\)</li>
  <li>Conservative: \(B_c \approx \dfrac{1}{50(0.4\times 10^{-6})} = \mathbf{50\text{ kHz}}\)</li>
</ul>
<p><strong>(b) Flat vs. Frequency-Selective:</strong></p>
<ul>
  <li>Using approximate \(B_c = 500\text{ kHz}\): \(B_s = 200\text{ kHz} &lt; 500\text{ kHz} \implies\) <strong>Flat fading</strong>.</li>
  <li>Using conservative \(B_c = 50\text{ kHz}\): \(B_s = 200\text{ kHz} &gt; 50\text{ kHz} \implies\) <strong>Frequency-Selective fading</strong>.</li>
</ul>
<p><strong>(c) Coherence Time:</strong></p>
<ul>
  <li>Lecture formula: \(T_c \approx \dfrac{1}{100} = \mathbf{10.0\text{ ms}}\)</li>
  <li>Rappaport formula: \(T_c \approx \dfrac{0.423}{100} = \mathbf{4.23\text{ ms}}\)</li>
</ul>
<p><strong>(d) Fast vs. Slow Fading (\(T_s = 5\text{ ms}\)):</strong> Under \(1/B_d\) (\(10\text{ ms} &gt; 5\text{ ms}\)) it is <strong>Slow</strong>; under \(0.423/B_d\) (\(4.23\text{ ms} &lt; 5\text{ ms}\)) it sits right in the <strong>Fast</strong> transition zone — ALWAYS state which formula you used on the exam!</p>`,
    explanation: String.raw`This drill shows why stating the exact formula (\(1/5\tau_{\text{rms}}\) vs \(1/50\tau_{\text{rms}}\), \(1/B_d\) vs \(0.423/B_d\)) earns full credit even on borderline cases!`
  },
  {
    id: "q-m6-069",
    moduleId: "mod-6",
    topic: "Mobility vs Coherence Time",
    type: "tf",
    source: "Extra Practice (Lec 6, Slide 35)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: A faster-moving mobile user experiences a <em>larger</em> Doppler spread and therefore a <em>larger</em> coherence time \(T_c\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False!</strong> Higher mobility \(\Rightarrow\) larger Doppler spread \(f_d\) \(\Rightarrow\) <strong>SMALLER (shorter) coherence time \(T_c \approx 1/f_d\)</strong>! The channel changes faster, so it stays constant for a shorter time.`
  },
  {
    id: "q-m6-070",
    moduleId: "mod-6",
    topic: "Large-Scale Shadowing (NOT Poisson!)",
    type: "mcq",
    source: "Extra Practice (Lec 6, Slide 44 & Trap)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which statement correctly describes <strong>Shadowing</strong> in wireless channels?`,
    diagramId: null,
    options: [
      String.raw`It is a small-scale rapid fluctuation following a Poisson distribution`,
      String.raw`It is a slow variation of average received power around path loss caused by large obstacles, modeled as log-normal`,
      String.raw`It occurs only when Tx and Rx move at high speed along a clear LoS highway`,
      String.raw`It represents thermal electron agitation inside resistors`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 6 Slide 44 &amp; Final 2025–2026 MCQ 18: <strong>shadowing</strong> is slow large-scale fading caused by obstacles (buildings, trees, hills) obstructing the signal, causing received power (in dB) to fluctuate slowly as a <strong>Gaussian</strong> random variable around the average path-loss line (i.e., <strong>log-normal</strong> in linear scale — <em>NOT</em> Poisson!).`
  },
  {
    id: "q-m6-071",
    moduleId: "mod-6",
    topic: "Shadowing Distribution Trap",
    type: "tf",
    source: "Extra Practice (Exam Trap)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`True or False: Large-scale shadowing attenuation in dB follows a Poisson distribution.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False!</strong> Shadowing in <strong>dB</strong> follows a <strong>Gaussian (normal)</strong> distribution, so linear power follows a <strong>log-normal</strong> distribution. Poisson models <em>shot noise</em> and <em>M/M/1 packet arrivals</em> — do NOT mix them up!`
  },
  {
    id: "q-m6-072",
    moduleId: "mod-6",
    topic: "Shadowing vs Path Loss Graph",
    type: "draw",
    source: "Extra Practice (Lec 6, Slide 44)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`Sketch the <strong>Received Signal Power (dB) vs. Distance (m)</strong> plot illustrating how <strong>Shadowing</strong> combines with <strong>Average Path Loss</strong> (and optionally small-scale fading).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>Axes:</strong> Y-axis = Received Signal Power (dB), X-axis = Distance \(d\) (m, log scale makes path loss linear).</li>
  <li><strong>Dashed downward-sloping straight line:</strong> labeled <em>Average Path Loss</em> (monotonic decay with distance).</li>
  <li><strong>Solid smooth undulating curve:</strong> slowly oscillating above and below the dashed line (variation in dB ~ Gaussian), labeled <em>Shadowing (Slow / Large-Scale Fading)</em>.</li>
  <li><em>(Optional bonus):</em> rapid jagged ripples superimposed on the shadowing curve labeled <em>Small-Scale Fading</em>.</li>
</ul>`,
    explanation: String.raw`Rubric (3 marks): axes (0.5 pt), downward-sloping average path loss line (1 pt), smooth slowly undulating shadowing curve around it (1.5 pts) matching Lec 6 Slide 44.`
  },
  {
    id: "q-m6-073",
    moduleId: "mod-6",
    topic: "Probability Distributions Master Check",
    type: "compare",
    source: "Extra Practice (Cross-Module Exam Trap)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Match each wireless phenomenon to its correct probability distribution: <strong>Thermal Noise</strong>, <strong>Shot Noise</strong>, <strong>Large-Scale Shadowing</strong>, <strong>Small-Scale Fading (NLoS)</strong>, <strong>Small-Scale Fading (LoS)</strong>, and <strong>M/M/1 Arrivals</strong>.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
<thead><tr><th>Phenomenon</th><th>Correct Distribution</th><th>Common Wrong Trap</th></tr></thead>
<tbody>
<tr><td><strong>Thermal Noise (AWGN)</strong></td><td>Gaussian (Normal)</td><td>Poisson / Rayleigh</td></tr>
<tr><td><strong>Shot Noise (semiconductors)</strong></td><td>Poisson</td><td>Gaussian / Atmospheric</td></tr>
<tr><td><strong>Large-Scale Shadowing</strong></td><td>Log-normal (Gaussian in dB)</td><td>Poisson / Rayleigh</td></tr>
<tr><td><strong>Small-Scale Fading (NLoS)</strong></td><td>Rayleigh (envelope)</td><td>Log-normal</td></tr>
<tr><td><strong>Small-Scale Fading (dominant LoS)</strong></td><td>Rician (envelope)</td><td>Rayleigh</td></tr>
<tr><td><strong>Queueing Arrivals (M/M/1)</strong></td><td>Poisson (inter-arrival: Exponential)</td><td>Log-normal</td></tr>
</tbody></table>`,
    explanation: String.raw`This single table eliminates 3+ guaranteed MCQ traps observed directly on the scanned Final 2025–2026!`
  },
  {
    id: "q-m6-074",
    moduleId: "mod-6",
    topic: "Doppler Shift — Multipath Spread",
    type: "mcq",
    source: "Extra Practice (Lec 6, Slide 36)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`When a moving receiver receives signals from multiple scatterers (buildings, trees, ground) at different arrival angles \(\theta_i\), what happens to the single transmitted carrier frequency \(f_c\)?`,
    diagramId: null,
    options: [
      String.raw`Every path experiences the exact same shift \(+f_{\max}\)`,
      String.raw`Each path experiences a different Doppler shift \(f_{D_i}\), creating a spread of frequencies between \(-f_{\max}\) and \(+f_{\max}\)`,
      String.raw`All Doppler shifts cancel out completely to zero`,
      String.raw`The carrier frequency is permanently halved`
    ],
    answerIndex: 1,
    explanation: String.raw`Per Lec 6 Slides 36 &amp; 39, each multipath component has its own angle of arrival \(\theta_i\), so its Doppler shift \(f_{D_i} = \frac{v}{c}f_c\cos\theta_i\) differs. Collectively they produce a <strong>Doppler spread</strong> spanning \([-f_{\max}, +f_{\max}]\).`
  },
  {
    id: "q-m6-075",
    moduleId: "mod-6",
    topic: "ISI — Three Impacts",
    type: "short",
    source: "Extra Practice (Lec 6, Slide 26)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`State the root cause of Inter-Symbol Interference (ISI) and list the three main adverse impacts highlighted in Lecture 6 Slide 26.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Root Cause:</strong> Multipath propagation causes delay spread; when delayed echoes of a symbol spill beyond \(T_s\) into subsequent symbol intervals (\(\tau_{\text{rms}} \ge T_s\)), adjacent symbols overlap.</p>
<p><strong>Three Adverse Impacts:</strong></p>
<ol>
  <li><strong>Distortion of signals:</strong> Physical waveform distortion due to overlapping echoes.</li>
  <li><strong>Reduction in signal quality:</strong> Degrades effective SNR and raises Bit Error Rate (BER).</li>
  <li><strong>Difficulty in detection:</strong> Receiver struggles to decide the correct transmitted symbol due to remnants of previous symbols.</li>
</ol>`,
    explanation: String.raw`Rubric (3 marks): causal chain (multipath \(\to\) delay spread \(\to\) overlap) plus all three adverse impacts.`
  },
  {
    id: "q-m6-076",
    moduleId: "mod-6",
    topic: "Single-Carrier ISI vs Multi-Carrier ICI",
    type: "mcq",
    source: "Extra Practice (Exam Trap)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`In a <strong>single-carrier</strong> wireless system experiencing large multipath delay spread, adjacent symbols overlap in time. What is this interference called?`,
    diagramId: null,
    options: [
      String.raw`Inter-Carrier Interference (ICI)`,
      String.raw`Inter-Symbol Interference (ISI)`,
      String.raw`Co-Channel Interference (CCI)`,
      String.raw`Intermodulation Noise (IM3)`
    ],
    answerIndex: 1,
    explanation: String.raw`In a <strong>single-carrier</strong> system, time-domain symbol overlap is <strong>Inter-Symbol Interference (ISI)</strong>. Inter-Carrier Interference (ICI, option A) refers to loss of orthogonality between adjacent <em>subcarriers</em> in multi-carrier (OFDM) systems — e.g., caused by Doppler frequency offsets or insufficient cyclic prefix!`
  },
  {
    id: "q-m6-077",
    moduleId: "mod-6",
    topic: "mmWave Highway Doppler & Coherence Time",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 4,
    prompt: String.raw`A connected autonomous vehicle cruises at \(v = 120\text{ km/h}\) using a \(28\text{ GHz}\) 5G NR mmWave link. (a) Compute \(f_{\max}\). (b) Compute \(T_c\) using both \(1/f_{\max}\) and \(0.423/f_{\max}\). (c) If the system uses 120 kHz subcarrier spacing (\(T_u = 1/\Delta f = 8.33\text{ }\mu\text{s}\)), is fading fast or slow per OFDM symbol?`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Velocity &amp; Maximum Doppler Shift:</strong></p>
$$v = \frac{120}{3.6} = 33.33\text{ m/s}, \qquad f_{\max} = \frac{33.33}{3\times 10^8}\,(28\times 10^9) = \mathbf{3{,}111.1\text{ Hz}} \approx 3.11\text{ kHz}$$
<p><strong>(b) Coherence Time:</strong></p>
<ul>
  <li>\(T_c \approx \dfrac{1}{3111.1} = \mathbf{0.321\text{ ms}} = 321\text{ }\mu\text{s}\)</li>
  <li>\(T_c \approx \dfrac{0.423}{3111.1} = \mathbf{0.136\text{ ms}} = 136\text{ }\mu\text{s}\)</li>
</ul>
<p><strong>(c) Fast vs. Slow per Symbol:</strong> Since \(T_c\) (\(136\)–\(321\text{ }\mu\text{s}\)) \(\gg T_u = 8.33\text{ }\mu\text{s}\), each individual OFDM symbol sees <strong>Slow Fading</strong>! (That is precisely why 5G NR widens subcarrier spacing to 120 kHz at mmWave frequencies!)</p>`,
    explanation: String.raw`Also check Doppler-to-SCS ratio: \(3.11\text{ kHz} / 120\text{ kHz} \approx 2.6\%\), keeping ICI very small. Compare against \(15\text{ kHz}\) SCS where \(3.11/15 = 20.7\%\) — severe ICI!`
  }
);
