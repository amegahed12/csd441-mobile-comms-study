/* ==========================================================================
   CSD441 Question Bank — Modules 3 & 4
   Generated: 2026-12-25
   Contents:
     - ALL 55 extracted Module 3 questions (Old Final 24-25, Mid 24-25, Mid 25-26, TB.pdf)
     - 36 brand-new Module 3 Extra Practice questions (dB/link budgets, M-ary/Nyquist/Shannon, modulation, FDD/TDD, FDMA/TDMA/CDMA, FHSS/DSSS & 3-user orthogonal DSSS)
     - ALL 68 extracted Module 4 questions (Old Final 24-25, Mid 24-25, Mid 25-26, TB.pdf)
     - 32 brand-new Module 4 Extra Practice questions (EM waves, P=Nhf, propagation, antennas, polar plots/HPBW/FNBW/F/B, efficiency, BW, polarization)
   Total: 191 questions (Mod 3: 91, Mod 4: 100)
   ========================================================================== */

window.CSD441_DATA.questions.push(
  {
    id: "f2425-m01",
    moduleId: "mod-3",
    topic: "Baseband Limitations",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "The baseband signal cannot be sent directly over a channel due to ___",
    diagramId: null,
    options: [
      "low power",
      "limited bandwidth",
      "noise",
      "sampling issues"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (noise).</strong> Per <em>Lec 3, Slide 18</em>, baseband signals occupy frequencies near \(0\text{ Hz}\) and are directly vulnerable to low-frequency noise (power-line hum, ground loops). Other baseband limitations include short range / attenuation and huge antenna size (\(l \propto 1/f_m\)).<br><strong>Why distractors fail:</strong> <em>low power</em> (A) is actually listed as a baseband trait rather than why wireless fails; <em>sampling issues</em> (D) relate to ADC/Nyquist conversion, not direct channel transmission; <em>limited bandwidth</em> (B) is sometimes cited in older CS353 notes, so note the exam omitted "large antenna size" here, and C directly pairs with Q9 of the same paper ("Which type of signal is affected by low-frequency noise?").`,
    studentMarkWarning: "Student marked B (limited bandwidth). Exam question omits 'large antenna size'; C (noise) directly pairs with Q9 ('baseband signal affected by low-frequency noise'), though B is sometimes keyed in older CS353 notes."
  },
  {
    id: "f2425-m04",
    moduleId: "mod-3",
    topic: "Decibels (dB)",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "What does -3 dB attenuation in fiber optics mean?",
    diagramId: null,
    options: [
      "Power doubled",
      "Power reduced by 50%",
      "Power increased 10×",
      "No power loss"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Power reduced by 50%).</strong> Using the power-ratio formula, \(P_2/P_1 = 10^{-3/10} \approx 0.501 \approx \frac{1}{2}\), meaning half the power is lost (50% reduction).<br><strong>Exam Trap:</strong> Negative dB means <em>loss</em>, not negative power. Distractors: <em>Power doubled</em> (A) is \(+3\text{ dB}\); <em>10× increase</em> (C) is \(+10\text{ dB}\); <em>No power loss</em> (D) is \(0\text{ dB}\).`,
    outOfDeck: true,
    outOfDeckCategory: "Fiber Optics (example context for dB)"
  },
  {
    id: "f2425-m05",
    moduleId: "mod-3",
    topic: "Decibels (dB)",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "What does the Law of 3s indicate?",
    diagramId: null,
    options: [
      "±3 dB ≈ double/half power",
      "3 dB = 3× power",
      "3 dBm = 3 watts",
      "3 dB = no change"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (\(\pm 3\text{ dB} \approx\) double/half power).</strong> Because \(10\log_{10}(2) \approx +3.01\text{ dB}\) and \(10\log_{10}(0.5) \approx -3.01\text{ dB}\), every \(+3\text{ dB}\) roughly doubles power and every \(-3\text{ dB}\) roughly halves power (<em>Lec 3, Slide 10</em>).<br><strong>Why distractors fail:</strong> \(3\times\) power (B) is \(+4.77\text{ dB}\); \(3\text{ dBm} \approx 2\text{ mW}\), not \(3\text{ W}\) (C); \(0\text{ dB}\) means no change (D).`
  },
  {
    id: "f2425-m06",
    moduleId: "mod-3",
    topic: "Coding Terminologies",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What is a symbol in communication?",
    diagramId: null,
    options: [
      "signal noise",
      "A complete message",
      "A signal delay",
      "Smallest unit with defined amplitude, frequency, phase"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Smallest unit with defined amplitude, frequency, phase).</strong> Per <em>Lec 3, Slide 13</em>, a symbol is the smallest detectable signal element with defined amplitude, frequency, and/or phase (carrying \(n = \log_2 M\) bits).<br><strong>Exam Note:</strong> On the scanned Final 2024–2025 paper, option letters were misprinted out of order (<code>A, C, B, D</code>); normalized here preserving exact wording. Distractors (noise, complete message, delay) do not define a modulation symbol.`
  },
  {
    id: "f2425-m07",
    moduleId: "mod-3",
    topic: "Baud Rate & Bit Rate",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What does baud rate measure?",
    diagramId: null,
    options: [
      "Bits/s",
      "Signal power",
      "Symbols/s",
      "Channel width"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Symbols/s).</strong> Baud rate (symbol rate \(R_s = 1/T_s\)) counts symbols transmitted per second.<br><strong>Exam Trap:</strong> Do NOT confuse <em>baud rate</em> (symbols/s) with <em>bit rate</em> (A, bits/s). They are equal only for binary signaling (\(M = 2\)); in general \(R_b = R_s \log_2 M\). Power (B) is in W/dBm; channel width (D) is bandwidth in Hz.`
  },
  {
    id: "f2425-m08",
    moduleId: "mod-3",
    topic: "M-ary Signaling",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "___ signal power levels are needed to transmit 5 bits/signal.",
    diagramId: null,
    options: [
      "16",
      "32",
      "64",
      "128"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (32).</strong> Each distinct level encodes \(n = 5\) bits, so \(M = 2^n = 2^5 = \mathbf{32}\) distinct signal levels.<br><strong>Why distractors fail:</strong> 16 carries 4 bits; 64 carries 6 bits; 128 carries 7 bits. High-yield mirror of Midterm 2024–2025 Q9 (4 bits \(\to\) 16 levels).`
  },
  {
    id: "f2425-m09",
    moduleId: "mod-3",
    topic: "Baseband Limitations",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which type of signal is affected by low-frequency noise?",
    diagramId: null,
    options: [
      "Baseband signal",
      "Radio frequency signal",
      "Modulated signal",
      "Microwave signal"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Baseband signal).</strong> Baseband signals sit around \(0\text{ Hz}\) (DC), directly overlapping low-frequency noise such as 50/60 Hz hum and ground loops (<em>Lec 3, Slide 18</em>).<br><strong>Why distractors fail:</strong> RF (B), modulated (C), and microwave (D) signals are up-converted to high carrier frequencies far above low-frequency hum.`
  },
  {
    id: "f2425-m10",
    moduleId: "mod-3",
    topic: "Modulation / Up-Conversion",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What is the purpose of frequency modulation [sic: paper typo 'modeulation'] in communication systems?",
    diagramId: null,
    options: [
      "Lower signa [sic] power",
      "Shift the signal to a higher frequency",
      "Reduces signal noise",
      "Increases antenna size"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Shift the signal to a higher frequency).</strong> In this exam's wording (pairing with Q11), "frequency modulation" refers broadly to modulating/up-converting a baseband signal onto a high-frequency carrier so wireless propagation and small antennas become practical.<br><strong>Precision Note:</strong> Strictly speaking, general <em>carrier modulation</em> shifts frequency; FM specifically varies instantaneous frequency with message amplitude and improves noise immunity over AM. Distractors (A, C, D) invert or miss the core wireless up-conversion purpose.`
  },
  {
    id: "f2425-m11",
    moduleId: "mod-3",
    topic: "Modulation & Antenna Size",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "The frequency modulation affects the antenna size by ___",
    diagramId: null,
    options: [
      "Reducing its size",
      "Increasing the bandwidth",
      "Lowering signal quality",
      "Increasing signal noise"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Reducing its size).</strong> Resonant antenna length scales with wavelength: \(L \propto \lambda = \frac{c}{f_c}\). Shifting to a higher carrier frequency \(f_c\) shrinks \(\lambda\) and drastically reduces physical antenna dimensions.<br><strong>Why distractors fail:</strong> Moving to higher frequency does not inherently lower quality (C) or increase noise (D), and simply shifting center frequency preserves message bandwidth (B).`
  },
  {
    id: "f2425-m12",
    moduleId: "mod-3",
    topic: "Multiple Access (TDMA)",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "In TDMA, users share the channel using different ___",
    diagramId: null,
    options: [
      "frequency channels",
      "time slots [sic: 'time slota']",
      "chip codes [sic: 'ship codes']",
      "time slots and frequency channels"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (time slots).</strong> TDMA shares a single frequency channel among users by dividing time into repeating frames of fixed (or dynamic) sequential time slots (<em>Lec 3, Slide 41</em>).<br><strong>Why distractors fail:</strong> Different frequency channels (A) is <strong>FDMA</strong>; chip/spreading codes (C, typo <em>"ship codes"</em> on scanned paper) is <strong>CDMA</strong>; combined time & frequency (D) describes hybrid schemes like OFDMA/GSM.`
  },
  {
    id: "f2425-m13",
    moduleId: "mod-3",
    topic: "Multiple Access (CDMA)",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "In CDMA, users transmit simultaneously using ___",
    diagramId: null,
    options: [
      "unique frequencies",
      "different time slots",
      "unique codes",
      "time and frequency"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (unique codes).</strong> CDMA lets all users transmit simultaneously across the <em>same</em> frequency and time by multiplying each user's bits with a unique spreading (chip) code (<em>Lec 3, Slides 43–47</em>).<br><strong>Why distractors fail:</strong> Unique frequencies (A) = <strong>FDMA</strong>; different time slots (B) = <strong>TDMA</strong>; both time and frequency (D) = hybrid/OFDMA.`
  },
  {
    id: "m2425-04",
    moduleId: "mod-3",
    topic: "Baseband Modulation & Antenna Size",
    type: "short",
    source: "Midterm 2024-2025",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 2,
    prompt: "4) How can a baseband signal be transmitted over long distances using small dimensions antenna? (2 points)",
    diagramId: null,
    answerText: String.raw`A baseband signal has very low frequencies, so its wavelength \(\lambda = c/f\) is huge and requires an impractically large antenna (since \(L \propto \lambda\)). By <strong>modulating (up-converting)</strong> the baseband signal onto a high-frequency carrier wave (\(f_c \gg f_m\)), the wavelength shrinks dramatically, enabling compact practical antennas and efficient long-distance wireless transmission.`,
    explanation: String.raw`<strong>Rubric (2 pts):</strong> (1) Explain why direct baseband fails: low frequency \(f_m \implies\) huge wavelength \(\lambda = c/f_m \implies\) impractically large antenna since \(L \propto \lambda\) (1 pt). (2) State the solution: modulate (up-convert) the baseband signal onto a high-frequency carrier \(f_c \gg f_m\), shrinking \(\lambda\) and enabling compact practical antennas and efficient radiation over long distances (1 pt).<br><strong>Frequency Note:</strong> Tested verbatim across Mid 24–25, Mid 25–26, Final 24–25, and TB.pdf!`
  },
  {
    id: "m2425-07",
    moduleId: "mod-3",
    topic: "dBm Conversion",
    type: "numerical",
    source: "Midterm 2024-2025",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "7) What is the meaning of 20 dBm and -20 dBm in terms of signal power? (1 point)",
    diagramId: null,
    answerText: String.raw`<ul><li><strong>20 dBm:</strong> \(P = 10^{20/10}\text{ mW} = \mathbf{100\text{ mW}}\) (strong signal).</li><li><strong>−20 dBm:</strong> \(P = 10^{-20/10}\text{ mW} = \mathbf{0.01\text{ mW}}\) (weak signal).</li></ul>`,
    explanation: String.raw`<strong>Rubric (1 pt):</strong> 0.5 pt each for \(20\text{ dBm} = 10^{20/10}\text{ mW} = 100\text{ mW}\) and \(-20\text{ dBm} = 10^{-20/10}\text{ mW} = 0.01\text{ mW}\) (\(10\,\mu\text{W}\)).<br><strong>Exam Trap:</strong> Remember \(-20\text{ dBm}\) does <em>not</em> mean negative power—it is \(20\text{ dB}\) (a factor of \(100\times\)) <em>below</em> the \(1\text{ mW}\) reference (<em>Lec 3, Slide 11</em>).`
  },
  {
    id: "m2425-08",
    moduleId: "mod-3",
    topic: "Decibel Loss Calculation",
    type: "numerical",
    source: "Midterm 2024-2025",
    sourceBadge: "Midterm",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 2,
    prompt: "8) If a transmitter sends 10 W and the system experiences a -8 dB loss, find the received power. (2 points)",
    diagramId: null,
    answerText: String.raw`$$-8 = 10\log_{10}\!\left(\frac{P_r}{10}\right) \implies \log_{10}\!\left(\frac{P_r}{10}\right) = -0.8 \implies \frac{P_r}{10} = 10^{-0.8} \approx 0.1585 \implies P_r \approx \mathbf{1.58\text{ W}}\text{ (exact: }1.5849\text{ W)}$$`,
    explanation: String.raw`<strong>Rubric (2 pts):</strong> (1) Setup \(-8 = 10\log_{10}(P_r/10)\) (1 pt). (2) Solve \(P_r = 10 \times 10^{-0.8} = 10 \times 0.15849 \approx \mathbf{1.58\text{ W}}\) (1 pt).<br><strong>Sanity Check:</strong> \(-8\text{ dB}\) is between \(-10\text{ dB}\) (\(1.0\text{ W}\)) and \(-6\text{ dB}\) (\(2.5\text{ W}\)), closer to \(-10\text{ dB}\), so \(1.58\text{ W}\) is right on target!`
  },
  {
    id: "m2425-09",
    moduleId: "mod-3",
    topic: "M-ary Signal Levels",
    type: "numerical",
    source: "Midterm 2024-2025",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "9) What is the required number of signal levels if you want to transmit 4 bits per signal? (1 point)",
    diagramId: null,
    answerText: String.raw`\(L = 2^4 = \mathbf{16}\) signal levels.`,
    explanation: String.raw`<strong>Rubric (1 pt):</strong> State formula \(M = 2^n\) (or \(L = 2^n\)) and substitute \(n = 4 \implies 2^4 = \mathbf{16}\) signal levels. Mirror of Final 2024–2025 MCQ 8 (\(n=5 \to 32\)).`
  },
  {
    id: "m2526-m10",
    moduleId: "mod-3",
    topic: "Baud Rate",
    type: "mcq",
    source: "Midterm 2025-2026",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which statement about baud rate is correct?",
    diagramId: null,
    options: [
      "It is the number of bit per second",
      "It is the number of symbol per second",
      "It is equal to log₂M",
      "It depends only on bit rate"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (It is the number of symbol per second).</strong> Baud rate \(R_s = 1/T_s\) counts symbols/s.<br><strong>Why distractors fail:</strong> Bits per second (A) is <em>bit rate</em> (data rate); \(\log_2 M\) (C) is bits per <em>symbol</em>; baud rate depends on symbol duration \(T_s\) (and \(R_b / \log_2 M\)), not bit rate alone (D).`
  },
  {
    id: "m2526-m11",
    moduleId: "mod-3",
    topic: "M-ary Data Rate Calculation",
    type: "mcq",
    source: "Midterm 2025-2026",
    sourceBadge: "Midterm",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`An \(M\)-ary system uses \(M = 16\) levels at \(250\text{ kbaud}\). What is the data rate?`,
    diagramId: null,
    options: [
      "250 kbps",
      "500 kbps",
      "1 Mbps",
      "4 Mbps"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (1 Mbps).</strong> First compute bits per symbol: \(n = \log_2(16) = 4\text{ bits/symbol}\). Then \(R_b = R_s \times n = 250{,}000\text{ baud} \times 4 = 1{,}000{,}000\text{ bps} = \mathbf{1\text{ Mbps}}\).<br><strong>Why distractors fail:</strong> 250 kbps (A) forgot to multiply by 4; 500 kbps (B) used \(n=2\) (QPSK); 4 Mbps (D) mistakenly multiplied by \(M=16\) instead of \(\log_2(16)=4\)!`
  },
  {
    id: "m2526-m12",
    moduleId: "mod-3",
    topic: "Up-Conversion Sidebands",
    type: "mcq",
    source: "Midterm 2025-2026",
    sourceBadge: "Midterm",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`In up-conversion, a baseband tone at frequency \(f_m\) mixed with a carrier \(f_c\) appears at:`,
    diagramId: null,
    options: [
      "fm only",
      "2fm",
      "fc − fm and fc + fm (sidebands)",
      "fc only"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(f_c - f_m\) and \(f_c + f_m\)).</strong> By the product-to-sum identity: $$\cos(2\pi f_m t)\cos(2\pi f_c t) = \tfrac{1}{2}\cos\!\bigl(2\pi(f_c - f_m)t\bigr) + \tfrac{1}{2}\cos\!\bigl(2\pi(f_c + f_m)t\bigr)$$ creating lower sideband (LSB) at \(f_c - f_m\) and upper sideband (USB) at \(f_c + f_m\).<br><strong>Why distractors fail:</strong> \(f_m\) only (A) is unmodulated baseband; \(2f_m\) (B) comes from squaring the message; \(f_c\) only (D) would be an unmodulated carrier with no information.`
  },
  {
    id: "m2526-m13",
    moduleId: "mod-3",
    topic: "Carrier Frequency & Antenna Size",
    type: "mcq",
    source: "Midterm 2025-2026",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Why does using a high carrier frequency \(f_c\) make transmission hardware more practical?`,
    diagramId: null,
    options: [
      "Antenna length L increases with fc",
      "L is unaffected by fc",
      "L ∝ 1/(fc + fm)",
      "Antennas only depend on power, not frequency"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(L \propto 1/(f_c + f_m)\)).</strong> Because antenna length scales inversely with transmission frequency (\(L \propto \lambda = c/f\)), raising the carrier \(f_c\) drastically shrinks antenna size.<br><strong>Note:</strong> Usually written \(L \propto 1/f_c\) since \(f_c \gg f_m\); C is the only option expressing inverse dependence on \(f_c\). Distractors A (increases), B (unaffected), and D (power only) contradict \(L = k c/f\).`
  },
  {
    id: "m2526-w2",
    moduleId: "mod-3",
    topic: "Decibel Loss Calculation",
    type: "numerical",
    source: "Midterm 2025-2026",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 2,
    prompt: "Compute the loss in dB if received power = 1 mW and transmitted power = 100 mW.",
    diagramId: null,
    answerText: String.raw`\(G_{\text{dB}} = 10\log_{10}\!\left(\frac{P_r}{P_t}\right) = 10\log_{10}\!\left(\frac{1}{100}\right) = \mathbf{-20\text{ dB}}\) (equivalently a positive path loss of \(+20\text{ dB} = 10\log_{10}(P_t/P_r)\)).`,
    explanation: String.raw`<strong>Rubric (2 pts):</strong> Apply \(G_{\text{dB}} = 10\log_{10}(P_r/P_t) = 10\log_{10}(1/100) = 10(-2) = \mathbf{-20\text{ dB}}\).<br><strong>Sign Convention Warning:</strong> Both <em>Mid 2025–2026 Written 2</em> and <em>TB.pdf L3 Q13</em> ask for "loss in dB" and key <strong>\(-20\text{ dB}\)</strong> (gain sign convention). Mention both \(-20\text{ dB}\) gain/attenuation and \(+20\text{ dB}\) positive path loss (\(10\log_{10}(P_t/P_r)\)) on your exam paper for full credit!`
  },
  {
    id: "tbo-l3-01",
    moduleId: "mod-3",
    topic: "Decibels (dB)",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "What does a decibel (dB) measure?",
    diagramId: null,
    options: [
      "Absolute power",
      "A voltage constant",
      "Only sound intensity",
      "Ratio between two quantities on a logarithmic scale"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Ratio between two quantities on a logarithmic scale).</strong> Per <em>Lec 3, Slide 4</em>, dB is a dimensionless relative ratio comparing two powers (or intensities/voltages).<br><strong>Why distractors fail:</strong> Absolute power (A) is expressed in W, mW, dBm, or dBW (not plain dB); voltage constant (B) is false; dB is used across acoustics, electronics, and RF communications, not only sound (C).`
  },
  {
    id: "tbo-l3-02",
    moduleId: "mod-3",
    topic: "Decibel Formula",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "For power ratios, the formula for dB is:",
    diagramId: null,
    options: [
      "10 log₁₀(V₂/V₁)",
      "20 log₁₀(P₂/P₁)",
      "10 log₁₀(P₂/P₁)",
      "5 log₁₀(P₁/P₂)"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(10\log_{10}(P_2/P_1)\)).</strong> Power ratios always use the factor <strong>10</strong>.<br><strong>Why distractors fail & Slide 4 Erratum:</strong> \(20\log_{10}(P_2/P_1)\) (B) wrongly applies the voltage factor to power; \(5\log_{10}\) (D) is fabricated; \(10\log_{10}(V_2/V_1)\) (A) is actually a printed typo on <em>Lec 3, Slide 4</em> — standard electrical engineering uses \(20\log_{10}(V_2/V_1)\) for voltage/current ratios across equal impedance.`
  },
  {
    id: "tbo-l3-03",
    moduleId: "mod-3",
    topic: "Why Use dB",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Why are decibels used in communication systems?",
    diagramId: null,
    options: [
      "To increase signal speed",
      "To handle large ranges and simplify multiplication/division",
      "To reduce voltage loss",
      "To increase bandwidth"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (To handle large ranges and simplify multiplication/division).</strong> Logarithms compress ratios spanning many orders of magnitude (e.g., \(10^{-12}\text{ W}\) to \(100\text{ W}\)) into small numbers and turn cascaded gains/losses from multiplication/division into simple addition/subtraction (<em>Lec 3, Slide 5</em>).<br><strong>Why distractors fail:</strong> dB is strictly a measurement unit; it does not physically alter signal speed (A), voltage loss (C), or bandwidth (D).`
  },
  {
    id: "tbo-l3-04",
    moduleId: "mod-3",
    topic: "dB Amplification",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "If an amplifier has +10 dB gain, the output power is:",
    diagramId: null,
    options: [
      "2× input",
      "5× input",
      "10× input",
      "20× input"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (10× input).</strong> \(P_2/P_1 = 10^{10/10} = 10^1 = 10\times\).<br><strong>Why distractors fail:</strong> \(2\times\) (A) is \(+3\text{ dB}\); \(5\times\) (B) is \(+7\text{ dB}\); \(20\times\) (D) is \(+13\text{ dB}\) (classic trap: confusing dB with linear multiplier!).`
  },
  {
    id: "tbo-l3-05",
    moduleId: "mod-3",
    topic: "dB Attenuation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "A fiber link shows −3 dB attenuation. What does it mean?",
    diagramId: null,
    options: [
      "Power is unchanged",
      "Power is doubled",
      "Power is cut to half",
      "Signal is amplified"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Power is cut to half).</strong> \(10^{-3/10} \approx 0.501 \approx \frac{1}{2}\) (50% loss). Exact concept repeated in Final 2024–2025 MCQ 4.<br><strong>Why distractors fail:</strong> Unchanged (A) is \(0\text{ dB}\); doubled (B) is \(+3\text{ dB}\); negative dB indicates attenuation, never amplification (D).`,
    outOfDeck: true,
    outOfDeckCategory: "Fiber Optics (example context for dB)"
  },
  {
    id: "tbo-l3-06",
    moduleId: "mod-3",
    topic: "dB Calculation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Compute gain when P₁ = 2 W, P₂ = 6 W.",
    diagramId: null,
    options: [
      "4.77 dB",
      "4.17 dB",
      "6 dB",
      "9 dB"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (4.77 dB).</strong> \(10\log_{10}(6/2) = 10\log_{10}(3) \approx 4.771\text{ dB}\).<br><strong>Slide Note:</strong> <em>Lec 3, Slide 10</em> prints this truncated as <code>4.7 dB</code>. Distractors 4.17 dB (B), 6 dB (C, \(\approx 4\times\)), and 9 dB (D, \(\approx 8\times\)) do not match \(10\log_{10}(3)\).`
  },
  {
    id: "tbo-l3-07",
    moduleId: "mod-3",
    topic: "dB Attenuation Calculation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "If power drops from 10 mW to 8 mW, the attenuation is ≈",
    diagramId: null,
    options: [
      "−0.96 dB",
      "+1.2 dB",
      "−3 dB",
      "+0.5 dB"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (−0.96 dB).</strong> \(10\log_{10}(8/10) = 10\log_{10}(0.8) = -0.969\text{ dB}\) (truncated on <em>Lec 3, Slide 10</em> as <code>-0.96 dB</code>).<br><strong>Why distractors fail:</strong> Positive values (B, D) imply gain instead of loss; \(-3\text{ dB}\) (C) would mean power dropped to \(5\text{ mW}\).`
  },
  {
    id: "tbo-l3-08",
    moduleId: "mod-3",
    topic: "dBm Definition",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "What does 0 dBm represent?",
    diagramId: null,
    options: [
      "1 W",
      "1 mW",
      "10 mW",
      "0 W"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (1 mW).</strong> By definition, \(\text{dBm} = 10\log_{10}(P / 1\text{ mW})\), so \(P = 1\text{ mW} \implies 10\log_{10}(1) = 0\text{ dBm}\).<br><strong>Exam Trap:</strong> \(0\text{ dBm}\) does <em>not</em> mean \(0\text{ W}\) (D)! \(1\text{ W}\) (A) is \(0\text{ dBW} = +30\text{ dBm}\); \(10\text{ mW}\) (C) is \(+10\text{ dBm}\).`
  },
  {
    id: "tbo-l3-09",
    moduleId: "mod-3",
    topic: "dBm Conversion",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "A signal of −20 dBm equals:",
    diagramId: null,
    options: [
      "20 dB below 1 mW ≈ 0.01 mW",
      "20 dB above 1 mW = 100 mW",
      "1 mW",
      "10 W"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (20 dB below 1 mW ≈ 0.01 mW).</strong> \(P = 10^{-20/10}\text{ mW} = 10^{-2}\text{ mW} = 0.01\text{ mW} = 10\,\mu\text{W}\). Same value as Midterm 2024–2025 Q7.<br><strong>Why distractors fail:</strong> Option B is \(+20\text{ dBm}\) (opposite sign); \(1\text{ mW}\) (C) is \(0\text{ dBm}\); \(10\text{ W}\) (D) is \(+40\text{ dBm}\).`
  },
  {
    id: "tbo-l3-10",
    moduleId: "mod-3",
    topic: "dBm Conversion",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Convert 20 dBm to mW.",
    diagramId: null,
    options: [
      "1 mW",
      "10 mW",
      "100 mW",
      "1 W"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (100 mW).</strong> \(P = 10^{20/10}\text{ mW} = 10^2\text{ mW} = 100\text{ mW} = 0.1\text{ W}\).<br><strong>Why distractors fail:</strong> \(1\text{ mW}\) (A) = \(0\text{ dBm}\); \(10\text{ mW}\) (B) = \(10\text{ dBm}\); \(1\text{ W}\) (D) = \(30\text{ dBm}\).`
  },
  {
    id: "tbo-l3-11",
    moduleId: "mod-3",
    topic: "dBW Definition",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "1 W equals how many dBW?",
    diagramId: null,
    options: [
      "0 dBW",
      "10 dBW",
      "−10 dBW",
      "1 dBW"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (0 dBW).</strong> \(\text{dBW} = 10\log_{10}(P / 1\text{ W})\). At \(P = 1\text{ W}\), \(10\log_{10}(1) = 0\text{ dBW}\) (which equals \(+30\text{ dBm}\)).<br><strong>Why distractors fail:</strong> \(10\text{ dBW}\) (B) = \(10\text{ W}\); \(-10\text{ dBW}\) (C) = \(0.1\text{ W}\); \(1\text{ dBW}\) (D) \(\approx 1.26\text{ W}\).`
  },
  {
    id: "tbo-l3-12",
    moduleId: "mod-3",
    topic: "dB Attenuation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "If power is reduced by half, attenuation =",
    diagramId: null,
    options: [
      "−1 dB",
      "−10 dB",
      "−6 dB",
      "−3 dB"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (−3 dB).</strong> \(10\log_{10}(0.5) = 10\log_{10}(1) - 10\log_{10}(2) \approx -3.01\text{ dB}\) (<em>Lec 3, Slide 12</em>).<br><strong>Why distractors fail:</strong> \(-1\text{ dB}\) (A) \(\approx 79\%\); \(-10\text{ dB}\) (B) = \(10\%\); \(-6\text{ dB}\) (C) = \(25\%\) of power (or half voltage!).`
  },
  {
    id: "tbo-l3-13",
    moduleId: "mod-3",
    topic: "dB Loss Calculation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Received power 1 mW from 100 mW transmit. Loss =",
    diagramId: null,
    options: [
      "−10 dB",
      "−20 dB",
      "−30 dB",
      "−40 dB"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (−20 dB).</strong> \(10\log_{10}(1/100) = 10(-2) = -20\text{ dB}\) (identical to Midterm 2025–2026 Written 2 and <em>Lec 3, Slide 12</em>). Positive path loss is \(+20\text{ dB}\).<br><strong>Why distractors fail:</strong> \(-10\text{ dB}\) = \(1/10\); \(-30\text{ dB}\) = \(1/1000\); \(-40\text{ dB}\) = \(1/10{,}000\).`
  },
  {
    id: "tbo-l3-14",
    moduleId: "mod-3",
    topic: "Symbol Definition",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Symbol is the smallest detectable:",
    diagramId: null,
    options: [
      "Packet",
      "Byte",
      "Element of a signal (amplitude, frequency, phase)",
      "Noise"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Element of a signal: amplitude, frequency, phase).</strong> Verbatim definition from <em>Lec 3, Slide 13</em> and Final 2024–2025 MCQ 6.<br><strong>Why distractors fail:</strong> A packet (A) and byte (B) are higher-layer data units; noise (D) is unwanted distortion.`
  },
  {
    id: "tbo-l3-16",
    moduleId: "mod-3",
    topic: "Binary Data Rate vs Baud Rate",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "For binary signals, data rate =",
    diagramId: null,
    options: [
      "Baud rate × 2",
      "Baud rate / 2",
      "Baud rate",
      "Baud rate × log₂ M"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Baud rate).</strong> For binary signaling (\(M = 2\)), each symbol carries \(n = \log_2(2) = 1\) bit, so \(R_b = R_s \times 1 = R_s\).<br><strong>Exam Trap:</strong> Option D (\(R_s \log_2 M\)) is the <em>general</em> \(M\)-ary formula, which simplifies to just baud rate for binary! Options A and B invent wrong factors.`
  },
  {
    id: "tbo-l3-17",
    moduleId: "mod-3",
    topic: "Bits per Symbol",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Number of bits per symbol is given by:",
    diagramId: null,
    options: [
      "n = M × 2",
      "n = 1/M",
      "n = log₂ M",
      "n = 10 log₁₀ M"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(n = \log_2 M\)).</strong> Because \(M\) distinct constellation/signal levels can encode \(2^n = M\) unique bit patterns, taking \(\log_2\) gives \(n = \log_2 M\) bits/symbol.<br><strong>Why distractors fail:</strong> \(2M\) (A) and \(1/M\) (B) confuse exponential growth with linear/inverse; \(10\log_{10} M\) (D) is the decibel formula, not bits/symbol.`
  },
  {
    id: "tbo-l3-18",
    moduleId: "mod-3",
    topic: "Modulation Purpose",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What is the main purpose of modulation?",
    diagramId: null,
    options: [
      "Noise reduction",
      "Coding symbols",
      "Power amplification",
      "Make signal suitable for transmission over a medium"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Make signal suitable for transmission over a medium).</strong> Verbatim definition on <em>Lec 3, Slide 16 & Slide 20</em>.<br><strong>Why distractors fail:</strong> Modulation primarily adapts frequency/antenna/channel properties; noise reduction (A) is a secondary benefit of FM/spread spectrum, coding symbols (B) is line/symbol mapping, and power amplification (C) is done by an RF amplifier.`
  },
  {
    id: "tbo-l3-19",
    moduleId: "mod-3",
    topic: "Baseband Spectrum",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Baseband signals are centered around:",
    diagramId: null,
    options: [
      "0 Hz",
      "1 kHz",
      "Carrier frequency",
      "∞"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (0 Hz).</strong> Original unmodulated information signals (audio, video, data) have their energy concentrated around DC (\(0\text{ Hz}\)), spanning \([-f_m, +f_m]\) (<em>Lec 3, Slide 17</em>).<br><strong>Why distractors fail:</strong> Carrier frequency (C) is <em>passband</em>; \(1\text{ kHz}\) (B) is arbitrary; \(\infty\) (D) is physically impossible.`
  },
  {
    id: "tbo-l3-20",
    moduleId: "mod-3",
    topic: "Audio Bandwidth",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Audio signals typically occupy bandwidth of:",
    diagramId: null,
    options: [
      "0–3 kHz",
      "0–20 kHz",
      "0–100 kHz",
      "0–200 kHz"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (0–20 kHz).</strong> Per <em>Lec 3, Slide 17</em>, audio occupies \(0\text{–}20\text{ kHz}\) (full human hearing).<br><strong>Why distractors fail:</strong> \(0\text{–}3\text{ kHz}\) (A) is telephone-grade human speech only; \(0\text{–}100\text{ kHz}\) (C) and \(0\text{–}200\text{ kHz}\) (D) are far above audible audio (note: <em>Slide 17</em> also misprints analog video as \(0\text{–}55\text{ kHz}\); real analog video is \(\sim 4\text{–}6\text{ MHz}\)).`
  },
  {
    id: "tbo-l3-21",
    moduleId: "mod-3",
    topic: "Baseband Limitations",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Why is direct baseband transmission impractical for wireless?",
    diagramId: null,
    options: [
      "It requires very large antennas",
      "It is too fast",
      "It uses too high power",
      "It lacks modulation"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (It requires very large antennas).</strong> Since \(L \propto 1/f_m\), low-frequency baseband signals correspond to wavelengths of kilometers, making mobile antennas physically impossible (<em>Lec 3, Slide 19</em>).<br><strong>Why distractors fail:</strong> Baseband is <em>slow/low-frequency</em> (not too fast, B), uses <em>low</em> power (not too high, C), and lacking modulation (D) is a tautology rather than the physical engineering reason.`
  },
  {
    id: "tbo-l3-22",
    moduleId: "mod-3",
    topic: "Frequency Shifting (Up-Conversion)",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`Multiplying \(x(t)\) by \(e^{j2\pi f_c t}\) causes:`,
    diagramId: null,
    options: [
      "Amplitude reduction",
      "Time delay",
      "Frequency shift to f_c",
      "Noise addition"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Frequency shift to \(f_c\)).</strong> By the Fourier modulation property (<em>Lec 3, Slide 21</em>): \(x(t)e^{j2\pi f_c t} \leftrightarrow X(f - f_c)\), shifting the entire spectrum right to center at \(+f_c\) (up-conversion).<br><strong>Why distractors fail:</strong> \(|e^{j2\pi f_c t}| = 1\), so it does not reduce amplitude (A), delay time (B, which would multiply by \(e^{-j2\pi f a}\) in <em>frequency</em>), or add noise (D).`
  },
  {
    id: "tbo-l3-23",
    moduleId: "mod-3",
    topic: "Demodulation (Down-Conversion)",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: "Demodulation is performed by multiplying received signal with:",
    diagramId: null,
    options: [
      "Same carrier e^{-j2πf_c t}",
      "Random noise",
      "Baseband reference",
      "DC component"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Same carrier \(e^{-j2\pi f_c t}\)).</strong> At the receiver (<em>Lec 3, Slide 23</em>), \(s(t)e^{-j2\pi f_c t} = x(t)e^{j2\pi f_c t}e^{-j2\pi f_c t} = x(t)\), shifting \(X(f - f_c)\) back down to baseband \(X(f)\).<br><strong>Why distractors fail:</strong> Random noise (B) corrupts the signal; baseband reference (C) or DC (D) cannot cancel the carrier frequency \(f_c\).`
  },
  {
    id: "tbo-l3-25",
    moduleId: "mod-3",
    topic: "ASK",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Amplitude Shift Keying (ASK) modulates:",
    diagramId: null,
    options: [
      "Phase",
      "Code",
      "Frequency",
      "Amplitude"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Amplitude).</strong> ASK encodes bits by switching the carrier amplitude between high (bit 1) and low/zero (bit 0, OOK) (<em>Lec 3, Slide 24</em>). It is simple/cheap (RFID, optical) but sensitive to amplitude noise/fading.<br><strong>Why distractors fail:</strong> Phase (A) = PSK; code (B) = DSSS/CDMA; frequency (C) = FSK.`
  },
  {
    id: "tbo-l3-26",
    moduleId: "mod-3",
    topic: "FSK",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Frequency Shift Keying (FSK) changes:",
    diagramId: null,
    options: [
      "Amplitude",
      "Phase",
      "Frequency",
      "Code"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Frequency).</strong> FSK encodes bits by switching between distinct carrier frequencies (\(f_1, f_2\)) at constant amplitude (<em>Lec 3, Slide 25</em>), giving better noise immunity than ASK.<br><strong>Why distractors fail:</strong> Amplitude (A) = ASK; phase (B) = PSK; code (D) = CDMA/DSSS.`
  },
  {
    id: "tbo-l3-27",
    moduleId: "mod-3",
    topic: "PSK",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Phase Shift Keying (PSK) modulates:",
    diagramId: null,
    options: [
      "Phase",
      "Amplitude",
      "Frequency",
      "Noise"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Phase).</strong> PSK varies the carrier's phase across \(M\) equally spaced states (\(2\pi/M\) apart) while holding amplitude and frequency constant (<em>Lec 3, Slide 26</em>).<br><strong>Why distractors fail:</strong> Amplitude (B) = ASK; frequency (C) = FSK; noise (D) is never modulated intentionally.`
  },
  {
    id: "tbo-l3-28",
    moduleId: "mod-3",
    topic: "QAM",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "QAM combines:",
    diagramId: null,
    options: [
      "Amplitude and phase",
      "Frequency and phase",
      "Amplitude and frequency",
      "Noise and power"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Amplitude and phase).</strong> QAM modulates two orthogonal carriers (\(I\) and \(Q\)) simultaneously, varying both amplitude and phase to pack \(\log_2 M\) bits per symbol (<em>Lec 3, Slide 27</em>).<br><strong>Why distractors fail:</strong> Options B and C pair the wrong modulation parameters; option D is nonsensical.`
  },
  {
    id: "tbo-l3-29",
    moduleId: "mod-3",
    topic: "64-QAM Bits/Symbol",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "64-QAM carries how many bits per symbol?",
    diagramId: null,
    options: [
      "4",
      "6",
      "8",
      "6"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (6).</strong> For 64-QAM, \(M = 64 \implies n = \log_2(64) = \mathbf{6\text{ bits/symbol}}\) (an \(8 \times 8\) I–Q grid, <em>Lec 3, Slide 27</em>).<br><strong>Sheet Typo Flag:</strong> <em>TB.pdf L3 Q29</em> accidentally printed <code>6</code> for <strong>both</strong> option B and option D! Distractors 4 (A) = 16-QAM; 8 (C) = 256-QAM.`,
    studentMarkWarning: "SHEET TYPO: TB.pdf prints '6' for both option B and option D!"
  },
  {
    id: "tbo-l3-30",
    moduleId: "mod-3",
    topic: "Nyquist Capacity Formula",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Nyquist formula (for noiseless channel):",
    diagramId: null,
    options: [
      "C = 2B log₂ M",
      "C = B log₂(1 + S/N)",
      "C = B log₁₀ M",
      "C = B × S/N"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (\(C = 2B\log_2 M\)).</strong> Nyquist's theorem bounds the maximum bit rate of a <em>noiseless</em> bandlimited channel with bandwidth \(B\) (Hz) and \(M\) discrete signal levels (<em>Lec 3, Slide 31</em>).<br><strong>Why distractors fail:</strong> \(B\log_2(1 + S/N)\) (B) is <strong>Shannon's</strong> formula for noisy channels; \(\log_{10}\) (C) and \(B\times S/N\) (D) are wrong formulas.`,
    outOfDeck: true,
    outOfDeckCategory: "Channel Capacity (Nyquist & Shannon)"
  },
  {
    id: "tbo-l3-31",
    moduleId: "mod-3",
    topic: "Shannon Capacity Formula",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Shannon capacity (for noisy channel):",
    diagramId: null,
    options: [
      "C = B log₂(1 + S/N)",
      "C = 2B log₂ M",
      "C = B(S/N)",
      "C = S/N × M"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (\(C = B\log_2(1 + S/N)\)).</strong> Shannon–Hartley capacity gives the upper bound for a channel of bandwidth \(B\) (Hz) with additive noise and <strong>linear</strong> SNR \(S/N\) (<em>Lec 3, Slide 32</em>).<br><strong>Exam Trap:</strong> Never plug \(\text{SNR}_{\text{dB}}\) directly into \(S/N\)—always convert via \(S/N = 10^{\text{SNR}_{\text{dB}}/10}\) first! Option B is Nyquist (noiseless); C and D are wrong.`,
    outOfDeck: true,
    outOfDeckCategory: "Channel Capacity (Nyquist & Shannon)"
  },
  {
    id: "tbo-l3-32",
    moduleId: "mod-3",
    topic: "Nyquist Calculation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: "Given B = 3100 Hz, M = 64. Find Nyquist rate.",
    diagramId: null,
    options: [
      "18 kbps",
      "24 kbps",
      "37.2 kbps",
      "62 kbps"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (37.2 kbps).</strong> Apply Nyquist: \(R_{\max} = 2 \times 3100 \times \log_2(64) = 6200 \times 6 = 37{,}200\text{ bps} = \mathbf{37.2\text{ kbps}}\) (exact worked example from <em>Lec 3, Slide 33</em>).<br><strong>Why distractors fail:</strong> 18 kbps (A) and 24 kbps (B) undercount \(2B\log_2 M\); 62 kbps (D) forgets to multiply correctly by 6 (uses 10).`,
    outOfDeck: true,
    outOfDeckCategory: "Channel Capacity (Nyquist & Shannon)"
  },
  {
    id: "tbo-l3-33",
    moduleId: "mod-3",
    topic: "Shannon Calculation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: "For B = 3100 Hz, SNR = 30 dB, find Shannon capacity.",
    diagramId: null,
    options: [
      "3 kbps",
      "30.9 kbps",
      "37 kbps",
      "60 kbps"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (30.9 kbps).</strong> First convert SNR: \(S/N = 10^{30/10} = 1000\). Then \(C = 3100 \times \log_2(1 + 1000) = 3100 \times 9.967226 = \mathbf{30{,}898.4\text{ bps} \approx 30.9\text{ kbps}}\).<br><strong>Slide 33 Erratum Note:</strong> <em>Lec 3, Slide 33</em> used \(\log_2(1000) \approx 9.9658\) instead of \(\log_2(1001)\), printing \(30{,}894\text{ bps}\) (still rounds to \(30.9\text{ kbps}\)). Distractors: 3 kbps (A) forgot the log/dB conversion; 37 kbps (C) is the <em>Nyquist</em> result!`,
    outOfDeck: true,
    outOfDeckCategory: "Channel Capacity (Nyquist & Shannon)"
  },
  {
    id: "tbo-l3-34",
    moduleId: "mod-3",
    topic: "SNR dB to Linear",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "SNR = 30 dB implies S/N =",
    diagramId: null,
    options: [
      "30",
      "100",
      "1000",
      "3000"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (1000).</strong> \(S/N = 10^{\text{SNR}_{\text{dB}}/10} = 10^{30/10} = 10^3 = \mathbf{1000}\).<br><strong>Exam Trap:</strong> Do NOT confuse dB with a linear ratio (A: 30) or divide by 10 then multiply instead of exponentiating (B: 100 is 20 dB; D: 3000 is \(\approx 34.8\text{ dB}\)).`
  },
  {
    id: "tbo-l3-35",
    moduleId: "mod-3",
    topic: "Broadcast Channel",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Broadcast channel refers to:",
    diagramId: null,
    options: [
      "Downlink from AP to stations",
      "Uplink only",
      "Point-to-point link",
      "Random access"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Downlink from AP to stations).</strong> Per <em>Lec 3, Slide 34</em>, a broadcast channel transmits from one AP/BS down to multiple stations (Downlink / Forward Link); stations filter and process frames addressed to them.<br><strong>Why distractors fail:</strong> Uplink (B) is a multiple-access channel (many-to-one); point-to-point (C) has one receiver; random access (D) is contention-based MAC.`
  },
  {
    id: "tbo-l3-36",
    moduleId: "mod-3",
    topic: "FDD Duplexing",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "FDD (Frequency Division Duplex):",
    diagramId: null,
    options: [
      "UL/DL share same band",
      "UL/DL in separate bands",
      "Time-multiplexed",
      "Code-multiplexed"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (UL/DL in separate bands).</strong> FDD assigns separate paired frequency bands to uplink and downlink with a frequency separation gap, avoiding Tx/Rx synchronization issues (<em>Lec 3, Slide 35</em>).<br><strong>Why distractors fail:</strong> Same band (A) and time-multiplexed (C) describe <strong>TDD</strong>; code-multiplexed (D) is CDMA (multiple access, not duplexing).`
  },
  {
    id: "tbo-l3-37",
    moduleId: "mod-3",
    topic: "TDD Duplexing",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "TDD (Time Division Duplex) uses:",
    diagramId: null,
    options: [
      "Separate bands for UL/DL",
      "Spread spectrum",
      "Code separation",
      "Same band, different time slots"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Same band, different time slots).</strong> TDD alternates UL and DL in time slots over a single frequency channel, separated by a <strong>guard time</strong> to avoid overlap (<em>Lec 3, Slide 35</em>).<br><strong>Why distractors fail:</strong> Separate bands (A) = <strong>FDD</strong>; spread spectrum (B) and code separation (C) are spreading/multiple-access techniques.`
  },
  {
    id: "q-m3-ep-01",
    moduleId: "mod-3",
    topic: "Cascaded RF Link Budget (dBm/dBW)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A wireless transmitter outputs \(P_{\text{tx}} = 20\text{ dBm}\) into a cascaded RF chain consisting of: a coaxial cable (\(-3\text{ dB}\) loss), a power amplifier (\(+13\text{ dB}\) gain), a splitter (\(-3\text{ dB}\) loss), and a directional antenna (\(+6\text{ dBi}\) gain). Calculate the Effective Isotropically Radiated Power (EIRP) in <strong>dBm</strong>, <strong>dBW</strong>, and <strong>watts</strong>.`,
    diagramId: "db-link-budget",
    answerText: String.raw`<ol>
  <li><strong>Sum gains &amp; losses in dB (since \(\text{dBm} + \text{dB} = \text{dBm}\)):</strong>
    $$\text{EIRP}_{\text{dBm}} = 20 - 3 + 13 - 3 + 6 = \mathbf{33\text{ dBm}}$$</li>
  <li><strong>Convert dBm to dBW (\(\text{dBW} = \text{dBm} - 30\)):</strong>
    $$\text{EIRP}_{\text{dBW}} = 33 - 30 = \mathbf{3\text{ dBW}}$$</li>
  <li><strong>Convert to watts:</strong>
    $$P = 10^{3/10}\text{ W} = 10^{0.3}\text{ W} \approx \mathbf{1.995\text{ W} \approx 2\text{ W}}$$
    <em>Quick check using Law of 3s:</em> \(0\text{ dBW} = 1\text{ W} \implies +3\text{ dBW} \approx 2\text{ W}\).</li>
</ol>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> Adding absolute dBm and relative dB correctly (2 pts); exact dBm \(\to\) dBW conversion using \(-30\text{ dB}\) offset (1 pt); linear power conversion to \(\approx 2\text{ W}\) (1 pt).<br><strong>Exam Trap:</strong> NEVER add two <em>dBm</em> values together (e.g., \(20\text{ dBm} + 20\text{ dBm} \neq 40\text{ dBm}\)—two \(100\text{ mW}\) signals sum to \(200\text{ mW} = 23\text{ dBm}\)). Only add <strong>dB</strong> changes onto a <strong>dBm/dBW</strong> level!`
  },
  {
    id: "q-m3-ep-02",
    moduleId: "mod-3",
    topic: "Fiber Optic Link Attenuation Budget",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`An optical transmitter launches \(+10\text{ dBm}\) into a \(15\text{ km}\) fiber-optic cable with attenuation \(0.4\text{ dB/km}\). The link also contains \(4\) connectors (\(0.5\text{ dB}\) loss each) and \(2\) fusion splices (\(0.2\text{ dB}\) loss each). Find (a) total link loss in dB, (b) received optical power in dBm, and (c) received power in mW.`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>Total link loss:</strong>
    $$L_{\text{total}} = (15 \times 0.4) + (4 \times 0.5) + (2 \times 0.2) = 6.0 + 2.0 + 0.4 = \mathbf{8.4\text{ dB}}$$</li>
  <li><strong>Received power (dBm):</strong>
    $$P_{\text{rx}} = 10\text{ dBm} - 8.4\text{ dB} = \mathbf{+1.6\text{ dBm}}$$</li>
  <li><strong>Received power (mW):</strong>
    $$P_{\text{rx}} = 10^{1.6/10}\text{ mW} = 10^{0.16}\text{ mW} \approx \mathbf{1.445\text{ mW}}$$</li>
</ol>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> 1 pt each for total loss, \(P_{\text{rx}}\) in dBm, and linear mW.<br><strong>Sanity Check:</strong> Launch power is \(10\text{ mW}\). Total loss is \(8.4\text{ dB}\) (slightly less than \(10\text{ dB}\), which would leave \(1\text{ mW}\)), so \(1.445\text{ mW}\) is completely consistent! Notice how every \(3\text{ dB}\) of fiber loss halves optical power.`
  },
  {
    id: "q-m3-ep-03",
    moduleId: "mod-3",
    topic: "Law of 3s and 10s (Mental Math)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`<strong>Without using a calculator</strong>, apply the Law of 3s and Law of 10s (starting from \(0\text{ dBm} = 1\text{ mW}\)) to convert: (a) \(23\text{ dBm}\), (b) \(27\text{ dBm}\), and (c) \(37\text{ dBm}\) into milliwatts or watts.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) \(23\text{ dBm}\):</strong> \(23 = 0 + 10 + 10 + 3 \implies 1\text{ mW} \times 10 \times 10 \times 2 \approx \mathbf{200\text{ mW}}\) (exact: \(199.5\text{ mW}\)).</li>
  <li><strong>(b) \(27\text{ dBm}\):</strong> \(27 = 0 + 10 + 10 + 10 - 3 \implies 1\text{ mW} \times 1000 \div 2 \approx \mathbf{500\text{ mW}}\) (exact: \(501.2\text{ mW}\)).</li>
  <li><strong>(c) \(37\text{ dBm}\):</strong> \(37 = 27 + 10 \implies 500\text{ mW} \times 10 \approx \mathbf{5{,}000\text{ mW} = 5\text{ W}}\) (exact: \(5.012\text{ W}\)).</li>
</ul>`,
    explanation: String.raw`<strong>Core Exam Trick:</strong> Memorize the mental-math decomposition using \(\pm 10\text{ dB}\) (\(\times 10 / \div 10\)) and \(\pm 3\text{ dB}\) (\(\times 2 / \div 2\)): <code>0, 3, 7, 10</code> \(\leftrightarrow\) <code>1, 2, 5, 10</code>! Thus \(27 = 30 - 3\) means half of \(1\text{ W} = 0.5\text{ W}\).`
  },
  {
    id: "q-m3-ep-04",
    moduleId: "mod-3",
    topic: "dBW and dBm Conversions",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 2,
    prompt: String.raw`Convert the following absolute power levels into <strong>both dBW and dBm</strong>: (a) \(P = 4\text{ W}\), and (b) \(P = 25\,\mu\text{W}\).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) \(4\text{ W}\):</strong>
    $$P_{\text{dBW}} = 10\log_{10}(4) \approx \mathbf{+6.02\text{ dBW}}$$
    $$P_{\text{dBm}} = 6.02 + 30 \approx \mathbf{+36.02\text{ dBm}}$$</li>
  <li><strong>(b) \(25\,\mu\text{W} = 2.5\times 10^{-5}\text{ W} = 0.025\text{ mW}\):</strong>
    $$P_{\text{dBW}} = 10\log_{10}(2.5\times 10^{-5}) \approx \mathbf{-46.02\text{ dBW}}$$
    $$P_{\text{dBm}} = -46.02 + 30 \approx \mathbf{-16.02\text{ dBm}}$$</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (2 pts):</strong> 1 pt per power value converted cleanly to both units.<br><strong>Quick Check:</strong> \(4\text{ W} = 2 \times 2 \times 1\text{ W} \implies +3 + 3 = +6\text{ dBW}\). And \(1\text{ mW}/25\,\mu\text{W} = 40 = 4 \times 10 \implies -(6 + 10) = -16\text{ dBm}\).`
  },
  {
    id: "q-m3-ep-05",
    moduleId: "mod-3",
    topic: "Power vs Voltage dB Ratio",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A transmitter sends \(P_t = 2\text{ W}\) over a lossy link and the receiver measures \(P_r = 250\text{ mW}\) across the same load impedance \(R = 50\,\Omega\). Find (a) the gain/attenuation in dB (and positive loss), and (b) the voltage ratio \(V_r / V_t\), verifying that \(20\log_{10}(V_r/V_t)\) gives the exact same dB value.`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>Power ratio in dB:</strong> Convert \(P_t = 2{,}000\text{ mW}\):
    $$G_{\text{dB}} = 10\log_{10}\!\left(\frac{250}{2000}\right) = 10\log_{10}\!\left(\frac{1}{8}\right) \approx \mathbf{-9.03\text{ dB}}$$
    (Positive path loss = \(\mathbf{+9.03\text{ dB}}\).)</li>
  <li><strong>Voltage ratio (since \(P = V^2/R\)):</strong>
    $$\frac{V_r}{V_t} = \sqrt{\frac{P_r}{P_t}} = \sqrt{\frac{1}{8}} = \frac{1}{2\sqrt{2}} \approx \mathbf{0.3536}$$</li>
  <li><strong>Verify with \(20\log_{10}\):</strong>
    $$20\log_{10}(0.3536) \approx \mathbf{-9.03\text{ dB}}\quad\checkmark$$</li>
</ol>`,
    explanation: String.raw`<strong>Slide 4 Erratum Reminder:</strong> <em>Lec 3, Slide 4</em> accidentally prints \(10\log_{10}(V_2/V_1)\) for voltage ratios. In standard engineering, because power scales with \(V^2\), you MUST use \(20\log_{10}(V_2/V_1)\) when comparing voltages across equal impedances so that power dB and voltage dB match!`
  },
  {
    id: "q-m3-ep-06",
    moduleId: "mod-3",
    topic: "dBm Physical Meaning",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`A Wi-Fi received signal strength of \(-70\text{ dBm}\) represents negative electrical power below \(0\text{ W}\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Electrical power is always positive! Negative dBm values simply mean the power is <em>less than the \(1\text{ mW}\) reference</em>: \(-70\text{ dBm} = 10^{-7}\text{ mW} = 10^{-10}\text{ W} = 0.1\text{ nW} > 0\) (<em>Lec 3, Slide 11</em>).`
  },
  {
    id: "q-m3-ep-07",
    moduleId: "mod-3",
    topic: "Voltage vs Power dB Rule",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`In standard electrical engineering across equal impedances, doubling voltage gives approximately \(+6\text{ dB}\), whereas doubling power gives approximately \(+3\text{ dB}\).`,
    diagramId: null,
    answerBool: true,
    explanation: String.raw`<strong>True.</strong> \(20\log_{10}(2) \approx +6.02\text{ dB}\) (since doubling voltage quadruples power: \(10\log_{10}(4) \approx +6.02\text{ dB}\)), while doubling power is \(10\log_{10}(2) \approx +3.01\text{ dB}\). Note: <em>Lec 3, Slide 4</em> contains a printed typo showing \(10\log_{10}(V_2/V_1)\)—watch out on exams!`
  },
  {
    id: "q-m3-ep-08",
    moduleId: "mod-3",
    topic: "dBm vs dBW Offset",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`For any nonzero power level \(P\), what is the exact constant difference \(P_{\text{dBm}} - P_{\text{dBW}}\)?`,
    diagramId: null,
    options: [
      String.raw`\(+3\)`,
      String.raw`\(+10\)`,
      String.raw`\(+30\)`,
      String.raw`\(-30\)`
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(+30\)).</strong> Since \(1\text{ W} = 1000\text{ mW}\): $$P_{\text{dBm}} = 10\log_{10}\!\left(\frac{P}{10^{-3}\text{ W}}\right) = 10\log_{10}\!\left(\frac{P}{1\text{ W}}\right) + 10\log_{10}(1000) = P_{\text{dBW}} + 30$$<br><strong>Trap:</strong> Do not pick \(-30\) (D) — that is \(P_{\text{dBW}} - P_{\text{dBm}}\). For example, \(1\text{ W} = 0\text{ dBW} = +30\text{ dBm}\), so \(30 - 0 = +30\).`
  },
  {
    id: "q-m3-ep-09",
    moduleId: "mod-3",
    topic: "Baud Rate & Bit Rate (64-QAM)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A digital radio uses <strong>64-QAM</strong> with a symbol duration of \(T_s = 2\,\mu\text{s}\). Calculate: (a) the baud rate \(R_s\), (b) the number of bits per symbol \(n\), and (c) the bit rate \(R_b\).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Baud rate:</strong> \(R_s = \dfrac{1}{T_s} = \dfrac{1}{2\times 10^{-6}\text{ s}} = \mathbf{500{,}000\text{ baud} = 500\text{ kbaud}}\).</li>
  <li><strong>(b) Bits per symbol:</strong> \(n = \log_2(64) = \mathbf{6\text{ bits/symbol}}\).</li>
  <li><strong>(c) Bit rate:</strong> \(R_b = R_s \times n = 500\text{ kbaud} \times 6 = \mathbf{3{,}000\text{ kbps} = 3\text{ Mbps}}\).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> 1 pt each for \(R_s\), \(n\), and \(R_b\).<br><strong>Common Trap:</strong> Forgetting to convert \(\mu\text{s}\) (\(10^{-6}\)) to seconds, or multiplying \(R_s\) by \(M = 64\) instead of \(\log_2 M = 6\)!`
  },
  {
    id: "q-m3-ep-10",
    moduleId: "mod-3",
    topic: "Nyquist Modulation Level Design",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A noiseless channel has bandwidth \(B = 20\text{ kHz}\) and must support a data rate of \(R_b = 320\text{ kbps}\). Using Nyquist's theorem, what is the minimum number of discrete signal levels \(M\) required (and what QAM order corresponds to it)?`,
    diagramId: null,
    answerText: String.raw`$$R_{\max} = 2B\log_2 M \implies 320{,}000 = 2(20{,}000)\log_2 M = 40{,}000\log_2 M$$
$$\log_2 M = \frac{320{,}000}{40{,}000} = 8 \implies M = 2^8 = \mathbf{256\text{ levels (256-QAM)}}$$`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> Correct Nyquist formula (1 pt); solving \(\log_2 M = 8\) (1 pt); exponentiating \(2^8 = 256\) (1 pt).<br><strong>Check:</strong> \(2 \times 20\text{ kHz} \times 8 = 320\text{ kbps}\;\checkmark\).`
  },
  {
    id: "q-m3-ep-11",
    moduleId: "mod-3",
    topic: "Nyquist vs Shannon Comparison",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A wireless channel has bandwidth \(B = 1\text{ MHz}\), \(\text{SNR} = 20\text{ dB}\), and uses \(M = 16\) signal levels (16-QAM). Compute: (a) linear \(S/N\), (b) Shannon capacity \(C\), (c) Nyquist maximum rate \(R_{\max}\), and (d) state the true maximum achievable data rate on this real noisy channel.`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>Linear SNR:</strong> \(S/N = 10^{20/10} = 10^2 = \mathbf{100}\).</li>
  <li><strong>Shannon capacity:</strong>
    $$C = 1\text{ MHz} \times \log_2(1 + 100) = \log_2(101) \approx \mathbf{6.658\text{ Mbps}}$$</li>
  <li><strong>Nyquist limit (noiseless):</strong>
    $$R_{\max} = 2 \times 1\text{ MHz} \times \log_2(16) = 2 \times 4 = \mathbf{8\text{ Mbps}}$$</li>
  <li><strong>True achievable rate:</strong> Limited by <strong>Shannon (\(\approx 6.66\text{ Mbps}\))</strong> because \(C < R_{\max}\). Attempting to push \(8\text{ Mbps}\) through \(20\text{ dB}\) SNR causes unavoidable symbol errors!</li>
</ol>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 1 pt per part. This extends <em>Lec 3, Slide 33</em> to MHz wireless channels.<br><strong>Key Insight:</strong> On a real channel, maximum error-free rate is \(\min(\text{Nyquist}, \text{Shannon})\). Increasing \(M\) beyond what SNR supports cannot beat Shannon's ceiling!`
  },
  {
    id: "q-m3-ep-12",
    moduleId: "mod-3",
    topic: "Inverse Shannon Capacity (Required SNR)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 3,
    prompt: String.raw`A communication link has bandwidth \(B = 2\text{ MHz}\) and must achieve a Shannon capacity of \(C = 10\text{ Mbps}\). Calculate the minimum required SNR as (a) a linear ratio \(S/N\) and (b) in decibels (dB).`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>Solve for linear \(S/N\):</strong>
    $$10 = 2\log_2\!\left(1 + \frac{S}{N}\right) \implies \log_2\!\left(1 + \frac{S}{N}\right) = 5$$
    $$1 + \frac{S}{N} = 2^5 = 32 \implies \frac{S}{N} = \mathbf{31}$$</li>
  <li><strong>Convert to dB:</strong>
    $$\text{SNR}_{\text{dB}} = 10\log_{10}(31) \approx \mathbf{14.91\text{ dB}}$$</li>
</ol>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> Isolate \(\log_2(1+S/N)=5\) (1 pt); remember to subtract 1 to get \(S/N = 31\) (1 pt); convert via \(10\log_{10}(31) = 14.91\text{ dB}\) (1 pt).<br><strong>Common Trap:</strong> Forgetting the \(-1\) (\(32\) vs \(31\)) or using \(20\log_{10}\) instead of \(10\log_{10}\)!`
  },
  {
    id: "q-m3-ep-13",
    moduleId: "mod-3",
    topic: "Shannon Capacity from dBm Signal & Noise",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A \(5\text{ MHz}\) receiver measures a desired signal power of \(P_r = -80\text{ dBm}\) and total in-band noise power of \(P_n = -93\text{ dBm}\). Compute the Shannon channel capacity \(C\) in Mbps.`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>SNR in dB (subtract dBm values!):</strong>
    $$\text{SNR}_{\text{dB}} = (-80) - (-93) = \mathbf{13\text{ dB}}$$</li>
  <li><strong>Convert SNR to linear:</strong>
    $$S/N = 10^{13/10} = 10^{1.3} \approx \mathbf{19.95} \approx 20$$</li>
  <li><strong>Apply Shannon:</strong>
    $$C = 5\text{ MHz} \times \log_2(1 + 19.95) = 5 \times \log_2(20.95) \approx 5 \times 4.389 \approx \mathbf{21.95\text{ Mbps}}$$</li>
</ol>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> Subtracting dBm to get dB ratio (1 pt); linear conversion (1 pt); Shannon capacity (1 pt).<br><strong>Check:</strong> By the Law of 3s and 10s, \(13\text{ dB} = 10 + 3 \approx 10 \times 2 = 20\), which matches \(19.95\) closely!`
  },
  {
    id: "q-m3-ep-14",
    moduleId: "mod-3",
    topic: "Shannon SNR Unit Trap",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`In Shannon's capacity formula \(C = B\log_2(1 + S/N)\), an \(\text{SNR}\) given as \(30\text{ dB}\) is plugged directly in as \(C = B\log_2(1 + 30)\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Plugging \(30\) directly is the #1 Shannon exam mistake! \(S/N\) MUST be a <strong>linear power ratio</strong>: \(30\text{ dB} \implies S/N = 10^{30/10} = 1000\), giving \(\log_2(1001) \approx 9.97\) bits/s/Hz (nearly double \(\log_2(31) \approx 4.95\)).`
  },
  {
    id: "q-m3-ep-15",
    moduleId: "mod-3",
    topic: "QAM Order Scaling vs Bit Rate",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`Upgrading a radio from <strong>16-QAM</strong> to <strong>256-QAM</strong> while keeping the baud rate constant multiplies the bit rate by what factor?`,
    diagramId: null,
    options: [
      String.raw`\(16\times\)`,
      String.raw`\(4\times\)`,
      String.raw`\(2\times\)`,
      String.raw`\(1.5\times\)`
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(2\times\)).</strong> 16-QAM carries \(\log_2(16) = 4\text{ bits/symbol}\); 256-QAM carries \(\log_2(256) = 8\text{ bits/symbol}\). Ratio \(= 8/4 = \mathbf{2\times}\).<br><strong>Trap:</strong> Do NOT divide \(256/16 = 16\times\) (A)! Constellation size grows <em>exponentially</em> while bits/symbol grows <em>logarithmically</em>.`
  },
  {
    id: "q-m3-ep-16",
    moduleId: "mod-3",
    topic: "M-PSK Angular Spacing & Gray Coding",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`What is the angular spacing between adjacent phase states in <strong>8-PSK</strong> and <strong>16-PSK</strong>, respectively?`,
    diagramId: null,
    options: [
      String.raw`\(90^\circ\) and \(45^\circ\)`,
      String.raw`\(45^\circ\) and \(22.5^\circ\)`,
      String.raw`\(60^\circ\) and \(30^\circ\)`,
      String.raw`\(30^\circ\) and \(15^\circ\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (\(45^\circ\) and \(22.5^\circ\)).</strong> Per <em>Lec 3, Slide 26</em>, \(M\)-PSK spaces \(M\) points evenly around \(360^\circ\) (\(2\pi/M\)): \(360^\circ/8 = 45^\circ\) and \(360^\circ/16 = 22.5^\circ\).<br><strong>Slide 26 Erratum:</strong> The bit labels printed around the 8-PSK circle on Slide 26 are <em>not</em> a valid Gray code (e.g., \(0^\circ\,[111] \to 45^\circ\,[000]\) flips 3 bits). True Gray coding ensures adjacent points differ by only 1 bit.`
  },
  {
    id: "q-m3-ep-17",
    moduleId: "mod-3",
    topic: "Baseband vs Passband Transmission",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare <strong>Baseband</strong> and <strong>Passband (Carrier-Modulated)</strong> transmission across at least 5 technical dimensions (spectrum center, antenna size, noise vulnerability, multiplexing capability, and typical media/uses).`,
    diagramId: "baseband-passband-shift",
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Dimension</th><th>Baseband</th><th>Passband (Up-Converted)</th></tr></thead>
  <tbody>
    <tr><td>Spectrum Center</td><td>Centered at \(0\text{ Hz}\) (DC), spanning \([-f_m, +f_m]\)</td><td>Centered at \(\pm f_c\) (\(f_c \gg f_m\)), spanning \(f_c \pm f_m\)</td></tr>
    <tr><td>Antenna Size (\(L \propto 1/f\))</td><td>Impractically huge (km scale for voice/audio)</td><td>Compact &amp; practical (cm–mm scale at MHz/GHz)</td></tr>
    <tr><td>Noise Vulnerability</td><td>Highly vulnerable to low-frequency hum &amp; ground loops</td><td>Shifted away from DC hum; bandpass filtered at \(f_c\)</td></tr>
    <tr><td>Multiplexing</td><td>Poor (multiple signals collide around \(0\text{ Hz}\))</td><td>Easy via FDM/OFDM on different carriers \(f_{c1}, f_{c2}, \dots\)</td></tr>
    <tr><td>Typical Media / Uses</td><td>Short wired links (Ethernet, USB, PCB traces, fiber)</td><td>Long-range wireless (cellular, Wi-Fi, radio, satellite)</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 4+ accurate contrasting rows directly referencing <em>Lec 3, Slides 17–22</em>.`
  },
  {
    id: "q-m3-ep-18",
    moduleId: "mod-3",
    topic: "ASK vs FSK vs PSK vs QAM",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare the four digital modulation schemes covered in Lecture 3: <strong>ASK, FSK, PSK, and QAM</strong> (parameter varied, constant envelope?, noise immunity, spectral efficiency, and typical applications).`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>ASK</th><th>FSK</th><th>PSK</th><th>QAM</th></tr></thead>
  <tbody>
    <tr><td>Parameter Varied</td><td>Amplitude</td><td>Frequency</td><td>Phase</td><td>Amplitude <strong>and</strong> Phase</td></tr>
    <tr><td>Constant Envelope?</td><td>No</td><td>Yes</td><td>Yes</td><td>No (for \(M \ge 16\))</td></tr>
    <tr><td>Noise Immunity</td><td>Low (sensitive to amplitude noise/fading)</td><td>Good (better than ASK)</td><td>High (compact phase detection)</td><td>Moderate–High (needs high SNR as \(M\) grows)</td></tr>
    <tr><td>Bits/Symbol</td><td>Usually 1 (OOK)</td><td>Usually 1 (BFSK)</td><td>\(\log_2 M\) (e.g., BPSK=1, QPSK=2, 8-PSK=3)</td><td>\(\log_2 M\) (e.g., 16=4, 64=6, 256=8)</td></tr>
    <tr><td>Typical Uses</td><td>RFID, remote controls, fiber OOK</td><td>Walkie-talkies, pagers, telemetry</td><td>Wi-Fi control, satellite, 5G</td><td>Wi-Fi, LTE/5G data, cable modems</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> Correctly identifies the varied carrier parameter, envelope property, SNR/noise trade-off, and real-world uses (<em>Lec 3, Slides 24–28</em>).`
  },
  {
    id: "q-m3-ep-19",
    moduleId: "mod-3",
    topic: "Fourier Time-Frequency Trade-Off",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`A rectangular pulse \(s(t) = \Pi(t/T)\) has Fourier transform \(S(f) = T\,\operatorname{sinc}(\pi T f)\) with first spectral zeros at \(f = \pm 1/T\). If the pulse duration \(T\) is <strong>halved</strong> (sharper/faster pulse), what happens to its spectrum?`,
    diagramId: null,
    options: [
      "Spectral width halves and peak height doubles",
      "Spectral width doubles and peak height halves",
      "Spectral width and peak height both stay unchanged",
      "Spectral zeros vanish completely"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Spectral width doubles and peak height halves).</strong> Per <em>Lec 3, Slide 15</em>: "The more time-limited (sharper) a signal is, the wider its spectrum in frequency." Replacing \(T \to T/2\) moves the first nulls from \(\pm 1/T\) out to \(\pm 2/T\) (width \(\times 2\)) and reduces the DC peak \(T\) to \(T/2\).`
  },
  {
    id: "q-m3-ep-20",
    moduleId: "mod-3",
    topic: "Passband Bandwidth After Up-Conversion",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`A real baseband signal occupying \(|f| \le 15\text{ kHz}\) is modulated onto a real cosine carrier \(f_c = 1\text{ MHz}\) via \(s(t) = x(t)\cos(2\pi f_c t)\). What positive-frequency range and total passband bandwidth does \(s(t)\) occupy?`,
    diagramId: "baseband-passband-shift",
    options: [
      String.raw`\(1{,}000\text{–}1{,}015\text{ kHz}\), BW \(= 15\text{ kHz}\)`,
      String.raw`\(985\text{–}1{,}015\text{ kHz}\), BW \(= 30\text{ kHz}\)`,
      String.raw`\(0\text{–}15\text{ kHz}\), BW \(= 15\text{ kHz}\)`,
      String.raw`\(970\text{–}1{,}030\text{ kHz}\), BW \(= 60\text{ kHz}\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (\(985\text{–}1{,}015\text{ kHz}\), BW \(= 30\text{ kHz}\)).</strong> Multiplying by \(\cos(2\pi f_c t)\) creates spectral copies \(\frac{1}{2}X(f-f_c) + \frac{1}{2}X(f+f_c)\) centered at \(\pm 1{,}000\text{ kHz}\) (<em>Lec 3, Slide 22</em>). The positive copy spans \(f_c - f_m = 985\text{ kHz}\) to \(f_c + f_m = 1{,}015\text{ kHz}\), doubling the single-sided baseband bandwidth to \(2 f_m = 30\text{ kHz}\) (DSB-SC).`
  },
  {
    id: "q-m3-ep-21",
    moduleId: "mod-3",
    topic: "Coherent Down-Conversion Math Proof",
    type: "short",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Given a real modulated signal \(s(t) = x(t)\cos(2\pi f_c t)\), show mathematically using a trigonometric identity from Lecture 3 Slide 14 how multiplying by \(2\cos(2\pi f_c t)\) and applying a Low-Pass Filter (LPF) recovers \(x(t)\).`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>Mix with local carrier \(2\cos(2\pi f_c t)\):</strong>
    $$y(t) = x(t)\cos(2\pi f_c t)\cdot 2\cos(2\pi f_c t) = 2x(t)\cos^2(2\pi f_c t)$$</li>
  <li><strong>Apply trig identity \(\cos^2(\theta) = \dfrac{1 + \cos(2\theta)}{2}\):</strong>
    $$y(t) = x(t)\bigl[1 + \cos(4\pi f_c t)\bigr] = \underbrace{x(t)}_{\text{baseband (DC)}} + \underbrace{x(t)\cos(4\pi f_c t)}_{\text{high freq at }\pm 2f_c}$$</li>
  <li><strong>Apply Low-Pass Filter (LPF):</strong> Rejects the \(2f_c\) component and passes only \(\mathbf{x(t)}\).</li>
</ol>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> Multiplication setup (1 pt); correct \(\cos^2\theta\) identity yielding DC + \(2f_c\) terms (1 pt); LPF isolating \(x(t)\) (1 pt).`
  },
  {
    id: "q-m3-ep-22",
    moduleId: "mod-3",
    topic: "Antenna Size Scaling Trap",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`A baseband voice signal at \(f_m = 4\text{ kHz}\) requires a smaller antenna than a passband wireless signal at \(f_c = 4\text{ GHz}\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Antenna size is inversely proportional to frequency (\(L = k c/f\)). A \(4\text{ kHz}\) signal is \(10^6\times\) lower in frequency, so its wavelength is \(75\text{ km}\) (quarter-wave = \(18.75\text{ km}\)!), whereas \(4\text{ GHz}\) has \(\lambda = 7.5\text{ cm}\) (quarter-wave = \(1.875\text{ cm}\)).`
  },
  {
    id: "q-m3-ep-23",
    moduleId: "mod-3",
    topic: "Fourier Transform of Complex Exponential",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`Under the standard forward Fourier transform \(S(f) = \int_{-\infty}^{\infty} s(t)e^{-j2\pi ft}\,dt\), what is the exact transform of \(s(t) = e^{-j2\pi f_c t}\)?`,
    diagramId: null,
    options: [
      String.raw`\(\delta(f - f_c)\)`,
      String.raw`\(\delta(f + f_c)\)`,
      String.raw`\(\frac{1}{2}\delta(f - f_c) + \frac{1}{2}\delta(f + f_c)\)`,
      String.raw`\(e^{-j2\pi f f_c}\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (\(\delta(f + f_c)\)).</strong> Substituting gives \(\int e^{-j2\pi(f + f_c)t}\,dt = \delta(f + f_c)\).<br><strong>Slide 15 Row 5 Erratum:</strong> <em>Lec 3, Slide 15</em> accidentally prints \(e^{-j2\pi f_c t} \leftrightarrow \delta(f - f_c)\); in fact \(\mathcal{F}\{e^{+j2\pi f_c t}\} = \delta(f - f_c)\). Option C is the transform of \(\cos(2\pi f_c t)\); Option D is a shifted impulse's transform.`
  },
  {
    id: "q-m3-ep-24",
    moduleId: "mod-3",
    topic: "4-QAM / QPSK Gray-Coded Constellation",
    type: "draw",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Sketch the <strong>4-QAM (QPSK)</strong> constellation in the \(I\text{–}Q\) plane. Label: (a) the 4 constellation points with their phase angles (\(45^\circ, 135^\circ, 225^\circ, 315^\circ\)), (b) a valid 2-bit <strong>Gray-coded</strong> mapping, and (c) the receiver decision boundaries.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>Axes &amp; Circle:</strong> Horizontal axis \(I\) (In-phase), vertical axis \(Q\) (Quadrature). Draw a dashed circle passing through all 4 equal-amplitude points at \((\pm 1, \pm 1)\).</li>
  <li><strong>Gray-Coded Points (matching <em>Lec 3, Slide 28 plot</em>):</strong>
    <ul>
      <li>Q-I \((+1, +1)\), \(45^\circ\): <strong><code>01</code></strong></li>
      <li>Q-II \((-1, +1)\), \(135^\circ\): <strong><code>11</code></strong></li>
      <li>Q-III \((-1, -1)\), \(225^\circ\): <strong><code>10</code></strong></li>
      <li>Q-IV \((+1, -1)\), \(315^\circ\): <strong><code>00</code></strong></li>
    </ul>
    <em>Verify Gray code:</em> Adjacent quadrants differ by exactly 1 bit (<code>01↔11↔10↔00↔01</code>).</li>
  <li><strong>Decision Boundaries:</strong> The \(I\)-axis (\(Q=0\)) and \(Q\)-axis (\(I=0\)) divide the plane into 4 nearest-neighbor quadrants!</li>
</ul>`,
    explanation: String.raw`<strong>Slide 28 Erratum Warning:</strong> The 4-QAM time-domain equations on <em>Lec 3, Slide 28</em> swap the bit labels relative to the plot (<code>+π/4 ↔ 11, +3π/4 ↔ 01, -3π/4 ↔ 00, -π/4 ↔ 10</code>). Both are valid cyclic Gray codes individually, just rotated—keep your sketch internally consistent!`
  },
  {
    id: "q-m3-ep-25",
    moduleId: "mod-3",
    topic: "Half-Duplex FDD vs Full-Duplex FDD vs TDD",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare <strong>Half-Duplex FDD</strong>, <strong>Full-Duplex FDD</strong>, and <strong>TDD</strong> across: frequency bands, simultaneous Tx/Rx, guard mechanism, complexity/cost, and typical applications.`,
    diagramId: "fdd-tdd-duplex",
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>Half-Duplex FDD</th><th>Full-Duplex FDD</th><th>TDD</th></tr></thead>
  <tbody>
    <tr><td>Frequency Bands</td><td>Two separate (\(f_1, f_2\))</td><td>Two separate (\(f_1, f_2\))</td><td>Single shared band</td></tr>
    <tr><td>Simultaneous Tx/Rx?</td><td><strong>No</strong> (alternates in time)</td><td><strong>Yes</strong></td><td><strong>No</strong> (alternates in time)</td></tr>
    <tr><td>Guard Mechanism</td><td>Frequency gap (+ switching time)</td><td>Frequency separation (duplexer)</td><td><strong>Guard time</strong> between UL/DL slots</td></tr>
    <tr><td>Sync Requirement</td><td>Low</td><td>None / minimal</td><td>Strict frame timing sync</td></tr>
    <tr><td>Complexity / Cost</td><td>Lower</td><td><strong>Higher</strong> (needs duplexer filter)</td><td>Moderate (flexible UL/DL ratio)</td></tr>
    <tr><td>Examples</td><td>Walkie-talkies, IoT/LTE-M power saving, some satellites</td><td>Commercial FDD cellular (3G/4G/5G voice)</td><td>Wi-Fi, TD-LTE, 5G NR (3.5 GHz)</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> Synthesizes <em>Lec 3, Slides 35–38</em> accurately. Key exam distinction: Half-Duplex FDD still uses <em>two</em> frequencies, just never transmits and receives at the same instant!`
  },
  {
    id: "q-m3-ep-26",
    moduleId: "mod-3",
    topic: "FDMA vs Fixed TDMA vs Dynamic TDMA vs CDMA",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`Compare <strong>FDMA</strong>, <strong>Fixed TDMA</strong>, <strong>Dynamic TDMA</strong>, and <strong>CDMA</strong> across: how the channel is split, simultaneous transmission?, idle-user bandwidth waste, overhead/sync needs, and classroom analogy.`,
    diagramId: "multiple-access-grid",
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>FDMA</th><th>Fixed TDMA</th><th>Dynamic TDMA</th><th>CDMA</th></tr></thead>
  <tbody>
    <tr><td>Resource Split</td><td>Disjoint frequency bands</td><td>Fixed time slots per frame</td><td>On-demand time slots</td><td>Unique spreading codes (same time &amp; freq)</td></tr>
    <tr><td>Simultaneous?</td><td>Yes (diff. freqs)</td><td>No (turns in time)</td><td>No (scheduled turns)</td><td><strong>Yes</strong> (all overlap)</td></tr>
    <tr><td>Idle User Waste</td><td>High (band stays idle)</td><td>High (slot stays idle)</td><td><strong>Low</strong> (reassigned!)</td><td>Low (soft capacity)</td></tr>
    <tr><td>Overhead / Sync</td><td>Guard bands</td><td>Frame/slot sync, guard time</td><td>Sync + scheduling control overhead</td><td>Code sync &amp; power control</td></tr>
    <tr><td>Lec 3 Analogy</td><td>Same time, different rooms</td><td>Take turns, fixed clock</td><td>Take turns, skip silent speakers</td><td>Same room, same time, different languages</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (5 pts):</strong> 1 pt per column plus accurate comparison of idle waste and overhead (<em>Lec 3, Slides 40–44</em>).`
  },
  {
    id: "q-m3-ep-27",
    moduleId: "mod-3",
    topic: "Half-Duplex FDD Trap",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "In Half-Duplex FDD, the transmitter and receiver operate simultaneously on the same frequency band.",
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> That statement gets <em>both</em> parts wrong! Half-Duplex FDD uses <strong>two separate frequencies</strong> (e.g., \(f_1\) Tx, \(f_2\) Rx) and <strong>does NOT</strong> transmit and receive simultaneously—it alternates between slots (<em>Lec 3, Slide 36</em>).`
  },
  {
    id: "q-m3-ep-28",
    moduleId: "mod-3",
    topic: "TDD Guard Time vs FDD Separation",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "TDD requires a guard time between uplink and downlink intervals to avoid overlap, whereas FDD separates uplink and downlink with a frequency separation gap.",
    diagramId: null,
    answerBool: true,
    explanation: String.raw`<strong>True.</strong> Directly from <em>Lec 3, Slide 35</em>: TDD isolates UL/DL in time (guard time handles propagation delay &amp; Tx/Rx switching), while FDD isolates them in frequency.`
  },
  {
    id: "q-m3-ep-29",
    moduleId: "mod-3",
    topic: "Dynamic vs Fixed TDMA",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`What is the main advantage and main trade-off of <strong>Dynamic TDMA</strong> compared to Fixed TDMA under uneven (bursty) traffic?`,
    diagramId: null,
    options: [
      "Eliminates all synchronization needs, at the cost of requiring two frequency bands",
      "Reassigns idle slots to active stations for higher utilization, at the cost of small scheduling/control overhead",
      "Lets all users transmit simultaneously using orthogonal chip codes",
      "Divides spectrum into narrower guard bands, lowering peak data rate"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B.</strong> Per <em>Lec 3, Slide 42</em>, Dynamic (demand-assigned) TDMA allocates slots only to stations with data to send, eliminating wasted idle slots at the cost of small control/scheduling overhead per frame.<br><strong>Why distractors fail:</strong> A confuses TDD/FDD; C describes CDMA; D describes FDMA.`
  },
  {
    id: "q-m3-ep-30",
    moduleId: "mod-3",
    topic: "Multiple Access Analogy",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "In Lecture 3's classroom analogy, *\"different pairs talk at the same time in the same room using different languages\"* describes which multiple-access scheme?",
    diagramId: null,
    options: [
      "FDMA",
      "Fixed TDMA",
      "Dynamic TDMA",
      "CDMA"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (CDMA).</strong> Per <em>Lec 3, Slide 43</em> ("Hello", "你好", "Hola", "Bonjour" spoken simultaneously in one open space), different languages correspond to unique spreading codes allowing receivers to lock onto one user while ignoring others.`
  },
  {
    id: "q-m3-ep-31",
    moduleId: "mod-3",
    topic: "FHSS vs DSSS Comparison",
    type: "short",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Briefly explain how <strong>FHSS</strong> and <strong>DSSS</strong> differ in: (a) how each spreads the spectrum, (b) key timing parameter (dwell time vs. chip rate), (c) interference resistance / multi-user support, and (d) real-world examples.`,
    diagramId: "fhss-vs-dsss",
    answerText: String.raw`<ul>
  <li><strong>FHSS (Frequency Hopping):</strong> Carrier hops rapidly among discrete narrow channels via a shared pseudo-random sequence, staying on each channel for a short <strong>dwell time</strong> (e.g., \(50\text{ ms}\)). Narrowband jammer hits only occasional hops. Used in <strong>Bluetooth</strong>, military radios, and cordless phones.</li>
  <li><strong>DSSS (Direct Sequence):</strong> Each data bit is multiplied/XORed with a high-rate pseudo-random <strong>chip sequence</strong> (\(R_c = N \cdot R_b\)), spreading power continuously across the entire wideband \(W_{\text{ss}}\). Suppresses narrowband interference &amp; supports simultaneous multi-user <strong>CDMA</strong> via orthogonal codes. Used in <strong>GPS, 3G CDMA, IEEE 802.11b</strong>.</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 1 pt each for spreading mechanism, timing parameter, interference/CDMA note, and examples (<em>Lec 3, Slides 48–50</em>).`
  },
  {
    id: "q-m3-ep-32",
    moduleId: "mod-3",
    topic: "Spread Spectrum Purpose Trap",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Spread spectrum compresses a signal into a narrower bandwidth than the original baseband data in order to conserve spectrum.",
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Exact opposite! Per <em>Lec 3, Slide 48</em>, spread spectrum intentionally spreads a narrowband signal over a <strong>much wider bandwidth</strong>—trading extra bandwidth for interference/jamming resistance, low probability of interception (privacy), and CDMA multi-user separation.`
  },
  {
    id: "q-m3-ep-33",
    moduleId: "mod-3",
    topic: "3-User Orthogonal DSSS Despreading (Lec 3 Replica)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "hard",
    marks: 6,
    prompt: String.raw`In the Lecture 3 (Slides 51–54) 3-user DSSS system using XOR spreading and polar mapping (\(0 \mapsto +1\text{ V},\; 1 \mapsto -1\text{ V}\)):
<ul>
  <li><strong>User #1:</strong> Data = <code>0 0</code>, Code = <code>0 1 0 1</code></li>
  <li><strong>User #2:</strong> Data = <code>1 0</code>, Code = <code>0 0 1 1</code></li>
  <li><strong>User #3:</strong> Data = <code>1 1</code>, Code = <code>0 0 0 0</code></li>
</ul>
The composite signal is <code>[-1, -3, +1, -1 | +1, -1, -1, -3]</code> V. Perform chip-by-chip despreading to recover <strong>User #2</strong> AND <strong>User #3</strong> (Lecture 3 Slide 54 only showed User #1!).`,
    diagramId: "dsss-3user-recovery",
    answerText: String.raw`<p><strong>Recall polar codes:</strong> User #2 code <code>0 0 1 1</code> \(\to [+1, +1, -1, -1]\); User #3 code <code>0 0 0 0</code> \(\to [+1, +1, +1, +1]\).</p>
<p><strong>1. Recover User #2:</strong></p>
<table class="data-table">
  <thead><tr><th>Step</th><th>Bit 1 (Chips 1–4)</th><th>Bit 2 (Chips 5–8)</th></tr></thead>
  <tbody>
    <tr><td>Composite</td><td>\(-1, -3, +1, -1\)</td><td>\(+1, -1, -1, -3\)</td></tr>
    <tr><td>User #2 Code</td><td>\(+1, +1, -1, -1\)</td><td>\(+1, +1, -1, -1\)</td></tr>
    <tr><td>Multiply</td><td>\(-1, -3, -1, +1\)</td><td>\(+1, -1, +1, +3\)</td></tr>
    <tr><td>Sum &amp; Avg (\(\div 4\))</td><td>\(-4 / 4 = \mathbf{-1\text{ V}}\)</td><td>\(+4 / 4 = \mathbf{+1\text{ V}}\)</td></tr>
    <tr><td>Decoded Bit</td><td><strong><code>1</code></strong></td><td><strong><code>0</code></strong></td></tr>
  </tbody>
</table>
<p>Recovered User #2 Data = <strong><code>1 0</code></strong> \(\checkmark\).</p>
<p><strong>2. Recover User #3:</strong></p>
<table class="data-table">
  <thead><tr><th>Step</th><th>Bit 1 (Chips 1–4)</th><th>Bit 2 (Chips 5–8)</th></tr></thead>
  <tbody>
    <tr><td>Composite</td><td>\(-1, -3, +1, -1\)</td><td>\(+1, -1, -1, -3\)</td></tr>
    <tr><td>User #3 Code</td><td>\(+1, +1, +1, +1\)</td><td>\(+1, +1, +1, +1\)</td></tr>
    <tr><td>Multiply</td><td>\(-1, -3, +1, -1\)</td><td>\(+1, -1, -1, -3\)</td></tr>
    <tr><td>Sum &amp; Avg (\(\div 4\))</td><td>\(-4 / 4 = \mathbf{-1\text{ V}}\)</td><td>\(-4 / 4 = \mathbf{-1\text{ V}}\)</td></tr>
    <tr><td>Decoded Bit</td><td><strong><code>1</code></strong></td><td><strong><code>1</code></strong></td></tr>
  </tbody>
</table>
<p>Recovered User #3 Data = <strong><code>1 1</code></strong> \(\checkmark\).</p>`,
    explanation: String.raw`<strong>Rubric (6 pts):</strong> 3 pts per user (polar code mapping, chip-by-chip multiplication, sum/average &amp; bit decision). Because all three Walsh-Hadamard codes are mutually orthogonal (inner product = 0), interfering users cancel <em>exactly</em> to zero!`
  },
  {
    id: "q-m3-ep-34",
    moduleId: "mod-3",
    topic: "3-User Orthogonal DSSS (Full End-to-End)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 8,
    prompt: String.raw`Three CDMA users transmit simultaneously using XOR spreading and polar voltage mapping (\(0 \mapsto +1\text{ V},\; 1 \mapsto -1\text{ V}\)):
<ul>
  <li><strong>User A:</strong> Data = <code>1 0</code>, Code = <code>0 1 0 1</code></li>
  <li><strong>User B:</strong> Data = <code>0 1</code>, Code = <code>0 0 1 1</code></li>
  <li><strong>User C:</strong> Data = <code>1 0</code>, Code = <code>0 1 1 0</code></li>
</ul>
(a) Verify pairwise orthogonality of the 3 codes. (b) Compute each user's 8-chip XOR sequence and polar voltage stream. (c) Find the superimposed composite signal. (d) Recover all three users' 2-bit data streams!`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Orthogonality (polar codes):</strong> \(c_A = [+1,-1,+1,-1]\), \(c_B = [+1,+1,-1,-1]\), \(c_C = [+1,-1,-1,+1]\).<br>
\(c_A \cdot c_B = 1 - 1 - 1 + 1 = 0\), \(c_A \cdot c_C = 1 + 1 - 1 - 1 = 0\), \(c_B \cdot c_C = 1 - 1 + 1 - 1 = 0\;\checkmark\).</p>
<p><strong>(b) &amp; (c) Spreading &amp; Superposition:</strong></p>
<table class="data-table">
  <thead><tr><th>User</th><th>XOR Chips (8 bits)</th><th>Polar Voltages (V)</th></tr></thead>
  <tbody>
    <tr><td>A (<code>1 0</code> \(\oplus\) <code>0101</code>)</td><td><code>1010 0101</code></td><td>\(-1, +1, -1, +1 \mid +1, -1, +1, -1\)</td></tr>
    <tr><td>B (<code>0 1</code> \(\oplus\) <code>0011</code>)</td><td><code>0011 1100</code></td><td>\(+1, +1, -1, -1 \mid -1, -1, +1, +1\)</td></tr>
    <tr><td>C (<code>1 0</code> \(\oplus\) <code>0110</code>)</td><td><code>1001 0110</code></td><td>\(-1, +1, +1, -1 \mid +1, -1, -1, +1\)</td></tr>
    <tr><td><strong>Composite Sum</strong></td><td>—</td><td><strong>\(-1, +3, -1, -1 \mid +1, -3, +1, +1\)</strong></td></tr>
  </tbody>
</table>
<p><strong>(d) Despreading &amp; Recovery:</strong></p>
<ul>
  <li><strong>User A</strong> (\(\times c_A\)): Bit 1: \([-1,-3,-1,+1]\to \Sigma=-4 \to -1\text{ V} \to \mathbf{1}\); Bit 2: \([+1,+3,+1,-1]\to \Sigma=+4 \to +1\text{ V} \to \mathbf{0}\) \(\implies\) <strong><code>1 0</code></strong> \(\checkmark\).</li>
  <li><strong>User B</strong> (\(\times c_B\)): Bit 1: \([-1,+3,+1,+1]\to \Sigma=+4 \to +1\text{ V} \to \mathbf{0}\); Bit 2: \([+1,-3,-1,-1]\to \Sigma=-4 \to -1\text{ V} \to \mathbf{1}\) \(\implies\) <strong><code>0 1</code></strong> \(\checkmark\).</li>
  <li><strong>User C</strong> (\(\times c_C\)): Bit 1: \([-1,-3,+1,-1]\to \Sigma=-4 \to -1\text{ V} \to \mathbf{1}\); Bit 2: \([+1,+3,-1,+1]\to \Sigma=+4 \to +1\text{ V} \to \mathbf{0}\) \(\implies\) <strong><code>1 0</code></strong> \(\checkmark\).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (8 pts):</strong> Orthogonality check (2 pts), XOR/polar spreading (2 pts), composite sum (1 pt), despreading all 3 users (3 pts). Great full-length exam drill — remember XOR with <code>0</code> leaves the code unchanged (\(+1\text{ V}\)) and XOR with <code>1</code> flips the code (\(-1\text{ V}\))!`
  },
  {
    id: "q-m3-ep-35",
    moduleId: "mod-3",
    topic: "DSSS Chip Rate & Processing Gain",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A DSSS system transmits data at \(R_b = 10\text{ kbps}\) using a spreading factor of \(N = 64\text{ chips/bit}\). Calculate: (a) the chip rate \(R_c\), (b) the processing gain \(G_p = N\) in dB, and (c) show numerically why correlating a received bit from code \([+1, -1, +1, -1]\) with an orthogonal user code \([+1, +1, -1, -1]\) produces zero output.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Chip rate:</strong> \(R_c = N \times R_b = 64 \times 10\text{ kbps} = \mathbf{640\text{ kchips/s}}\).</li>
  <li><strong>(b) Processing gain (dB):</strong> \(G_p(\text{dB}) = 10\log_{10}(64) \approx \mathbf{18.06\text{ dB}}\).</li>
  <li><strong>(c) Orthogonal rejection:</strong>
    $$s = \frac{1}{4}\bigl[(+1)(+1) + (-1)(+1) + (+1)(-1) + (-1)(-1)\bigr] = \frac{1}{4}(1 - 1 - 1 + 1) = \mathbf{0}$$</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> 1 pt each. Higher spreading factor \(N\) widens the RF bandwidth proportionally (\(W_{\text{ss}} \approx N \times B_{\text{data}}\)), boosting interference rejection (processing gain) in dB (<em>Lec 3, Slide 50</em>).`
  },
  {
    id: "q-m3-ep-36",
    moduleId: "mod-3",
    topic: "FHSS Hop Grid & DSSS Spectrum Sketch",
    type: "draw",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Draw two labeled diagrams: (a) an <strong>FHSS Frequency-vs-Time hop grid</strong> showing at least 5 channels (\(f_1\text{–}f_5\)), 6 hops, and the <em>dwell time</em>; and (b) a <strong>Power Spectral Density (PSD) before vs. after DSSS spreading</strong> illustrating narrowband-to-wideband energy spreading.`,
    diagramId: "fhss-vs-dsss",
    answerText: String.raw`<ul>
  <li><strong>(a) FHSS Grid:</strong> Vertical axis = discrete frequencies \(f_1, \dots, f_5\); horizontal axis = time divided into equal hop slots. Draw one colored bar per slot following a pseudo-random hop order (e.g., \(f_1, f_3, f_4, f_2, f_4, f_1\)), with a double-headed arrow across one slot labeled <strong>Dwell Time</strong> (<em>Lec 3, Slide 49</em>).</li>
  <li><strong>(b) DSSS PSD:</strong> Two stacked plots of PSD vs. Frequency. Top ("Before Spreading"): tall, narrow pulse of bandwidth \(B_{\text{data}}\). Bottom ("After Spreading"): low, flat, wide rectangle spanning \(W_{\text{ss}} \gg B_{\text{data}}\) (same total area/power spread thinly, looking noise-like to unintended receivers — <em>Lec 3, Slide 48</em>).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 2 pts for FHSS grid with dwell time + pseudo-random sequence; 2 pts for DSSS PSD showing reduced peak height and expanded bandwidth preserving total power.`
  },
  {
    id: "f2425-m14",
    moduleId: "mod-4",
    topic: "EM Waves",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "What is the speed of electromagnetic waves in a vacuum?",
    diagramId: null,
    options: [
      "3×10⁶ m/s",
      "3×10⁷ m/s",
      "3×10⁸ m/s",
      "3×10⁹ m/s"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(3\times 10^8\text{ m/s}\)).</strong> All electromagnetic waves (radio, microwave, light, X-rays) propagate in vacuum at \(c \approx 3\times 10^8\text{ m/s}\) (<em>Lec 4, Slide 4</em>).<br><strong>Why distractors fail:</strong> Options A (\(10^6\)), B (\(10^7\)), and D (\(10^9\)) are off by factors of 10–100.`
  },
  {
    id: "f2425-m15",
    moduleId: "mod-4",
    topic: "EM Wave Far-Field",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: "How do electromagnetic waves behave far from source?",
    diagramId: null,
    options: [
      "Form circular waves",
      "Become stronger",
      "Become plane waves",
      "Stop propagating"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Become plane waves).</strong> Per <em>Lec 4, Slide 5</em>, the <em>near field</em> is complex with tightly curved spherical wavefronts; in the <em>far field</em> (\(d \gg \lambda\)), wavefronts flatten out locally and are approximated as parallel <strong>plane waves</strong>.<br><strong>Why distractors fail:</strong> Spherical wavefronts get flatter (not tighter circles, A), weaken with distance (not stronger, B), and continue propagating indefinitely in free space (not stopping, D).`
  },
  {
    id: "f2425-m16",
    moduleId: "mod-4",
    topic: "Antenna Size (2.4 GHz)",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: "What is the antenna size for Wi-Fi operating at 2.4 GHz?",
    diagramId: null,
    options: [
      "1.25 m",
      "0.125 m",
      "6.25 m",
      "0.0625 m"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (0.0625 m).</strong> First compute wavelength: \(\lambda = \frac{c}{f} = \frac{3\times 10^8}{2.4\times 10^9} = 0.125\text{ m}\) (\(12.5\text{ cm}\)). A standard resonant <strong>half-wave dipole</strong> is \(L = \frac{\lambda}{2} = \mathbf{0.0625\text{ m}}\) (\(6.25\text{ cm}\)), and a quarter-wave monopole is \(0.03125\text{ m}\).<br><strong>CRITICAL SLIDE 27 ERRATUM:</strong> <em>Lec 4, Slide 27</em> mistakenly doubled the entire 2.4 GHz column, printing <code>0.25 m</code> (full-wave), <code>0.125 m</code> (half-wave), and <code>0.0625 m</code> (quarter-wave)! Always know both true physics (\(0.0625\text{ m}\)) and the slide typo (\(0.125\text{ m}\)).`,
    studentMarkWarning: "Student marked B (0.125 m). That equals full wavelength λ (and matches the doubled typo on Lec 4 Slide 27), whereas the true half-wave dipole length is D (0.0625 m)!"
  },
  {
    id: "f2425-m17",
    moduleId: "mod-4",
    topic: "Antenna Types (Yagi)",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What is a key feature of a Yagi (array) antenna?",
    diagramId: null,
    options: [
      "Omni-directional radiation",
      "Circular polarization",
      "High directional gain",
      "Used only indoors"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (High directional gain).</strong> A Yagi-Uda array uses a driven element, a slightly longer reflector behind, and shorter directors in front to focus radiation into a narrow forward beam with high directional gain (<em>Lec 4, Slides 36 & 46</em>).<br><strong>Why distractors fail:</strong> It is directional, not omni (A); standard Yagis are linearly polarized, not circular (B, helical is circular); commonly used outdoors for TV/point-to-point (D).`
  },
  {
    id: "f2425-m18",
    moduleId: "mod-4",
    topic: "Antenna Types (Dipole)",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What best describes a dipole antenna?",
    diagramId: null,
    options: [
      "Single-wire",
      "Directional loop",
      "Two equal-length conductors",
      "Satellite-only"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Two equal-length conductors).</strong> "Di-pole" literally means two poles—two equal-length arms fed at the center (<em>Lec 4, Slide 23</em>).<br><strong>Exam Trap:</strong> Do NOT confuse with a <em>monopole</em> (single-wire whip above a ground plane, A)! Also, dipoles are omni-directional in azimuth (not directional loops, B) and used everywhere, not satellite-only (D).`,
    studentMarkWarning: "WRONG STUDENT MARK: Student circled A (Single-wire). Correct answer is C (Two equal-length conductors)!"
  },
  {
    id: "f2425-m19",
    moduleId: "mod-4",
    topic: "Antenna Types (Horn)",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What is a horn antenna mainly used for?",
    diagramId: null,
    options: [
      "Omni-directional",
      "High-gain directional",
      "Underwater communication",
      "Mobile phone signals"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (High-gain directional).</strong> Per <em>Lec 4, Slide 37</em>, a horn antenna flares smoothly from a waveguide into a pyramidal/conical aperture for high-gain directional microwave radiation (radar, measurements, dish feeds).<br><strong>Exam Trap:</strong> Horns are strongly <em>directional</em>, NOT omni-directional (A). They are impractical for underwater VLF (C) or compact phones (D).`,
    studentMarkWarning: "WRONG STUDENT MARK: Student circled A (Omni-directional). Correct answer is B (High-gain directional)!"
  },
  {
    id: "f2425-m20",
    moduleId: "mod-4",
    topic: "Radiation Pattern",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What does a radiation pattern represent?",
    diagramId: null,
    options: [
      "Antenna length",
      "Frequency range",
      "Power distribution in space",
      "Material of the antenna"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Power distribution in space).</strong> A radiation pattern plots relative radiated power (or field strength) versus direction/angle at a fixed distance (<em>Lec 4, Slides 40 & 43</em>).<br><strong>Why distractors fail:</strong> It does not show antenna length (A), frequency range (B — that's bandwidth), or material (D).`
  },
  {
    id: "f2425-m21",
    moduleId: "mod-4",
    topic: "Antenna Gain",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What does antenna gain measure?",
    diagramId: null,
    options: [
      "Antenna size",
      "Signal frequency",
      "Power loss in cables",
      "Power compared to an isotropic antenna"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Power compared to an isotropic antenna).</strong> \(G = P_{\text{antenna}} / P_{\text{isotropic}}\) in a given direction, or \(G_{\text{dBi}} = 10\log_{10} G\) (<em>Lec 4, Slide 48</em>).<br><strong>Why distractors fail:</strong> It does not measure size (A), frequency (B), or cable loss (C). Remember: antennas cannot <em>create</em> power—they focus available power.`
  },
  {
    id: "f2425-m22",
    moduleId: "mod-4",
    topic: "Isotropic Antenna Gain",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "What is the gain of isotropic antenna compared to itself?",
    diagramId: null,
    options: [
      "1 dBi",
      "0 dBi",
      "−1 dBi",
      "3 dBi"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (0 dBi).</strong> Comparing an isotropic radiator to itself gives \(G = 1\), so \(G_{\text{dBi}} = 10\log_{10}(1) = \mathbf{0\text{ dBi}}\) (<em>Lec 4, Slide 49</em>).<br><strong>Why distractors fail:</strong> \(1\text{ dBi}\) (A) \(\approx 1.26\times\) linear (confuses linear 1 with dB 0!); \(3\text{ dBi}\) (D) \(\approx 2\times\).`
  },
  {
    id: "f2425-m23",
    moduleId: "mod-4",
    topic: "Isotropic Directivity",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What is the directivity of an isotropic antenna?",
    diagramId: null,
    options: [
      "Unity",
      "0",
      "∞",
      "Depends on frequency"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Unity).</strong> Because an isotropic point source radiates uniformly across all \(4\pi\) steradians, its peak intensity equals its average intensity, giving directivity \(D = 1\) (unity, \(0\text{ dBi}\)).<br><strong>Why distractors fail:</strong> \(D = 0\) (B) would mean zero radiation; \(\infty\) (C) would mean an infinitely thin laser beam; ideal isotropic radiation is independent of frequency (D).`
  },
  {
    id: "f2425-m24",
    moduleId: "mod-4",
    topic: "Radiation Resistance",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What does radiation resistance indicate?",
    diagramId: null,
    options: [
      "Heat loss",
      "Antenna's size",
      "Signal frequency",
      "Power converted to radio waves"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Power converted to radio waves).</strong> Radiation resistance \(R_r\) is an equivalent circuit resistance representing useful power launched as EM waves: \(P_{\text{rad}} = I_{\text{rms}}^2 R_r\) (<em>Lec 4, Slide 51</em>).<br><strong>Exam Trap:</strong> Heat loss (A) is modeled by <em>loss resistance</em> \(R_L\), NOT \(R_r\)!`
  },
  {
    id: "f2425-m25",
    moduleId: "mod-4",
    topic: "Antenna Efficiency",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What does antenna efficiency relate to?",
    diagramId: null,
    options: [
      "Power delivered and radiated/dissipated",
      "Antenna size",
      "Frequency range",
      "Antenna gain"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Power delivered and radiated/dissipated).</strong> \(\eta = \frac{P_{\text{rad}}}{P_{\text{in}}} = \frac{P_{\text{rad}}}{P_{\text{rad}} + P_{\text{loss}}} = \frac{R_r}{R_r + R_L}\) (<em>Lec 4, Slide 52</em>).<br><strong>Why distractors fail:</strong> Efficiency is strictly a power ratio; it does not directly measure physical size (B), operating frequency span (C — bandwidth), or angular focusing (D — directivity).`
  },
  {
    id: "f2425-m26",
    moduleId: "mod-4",
    topic: "Radiation Pattern Lobes",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which lobe carries the strongest radiated signal?",
    diagramId: null,
    options: [
      "Beam width",
      "Main lobe",
      "Side-lobes",
      "Null"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Main lobe).</strong> The main (major) lobe points in the preferred direction of peak radiation (<em>Lec 4, Slides 34 & 50</em>).<br><strong>Why distractors fail:</strong> Beam width (A) is an angle (degrees); side-lobes (C) carry weak unwanted energy; a null (D) carries minimal/zero power.`
  },
  {
    id: "f2425-m27",
    moduleId: "mod-4",
    topic: "Radiation Pattern Lobes",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which lobes have weak radiation in unwanted directions?",
    diagramId: null,
    options: [
      "Beam width",
      "Main lobe",
      "Side-lobes",
      "Null"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Side-lobes).</strong> Side-lobes are smaller secondary lobes radiating energy in unintended directions (wasted power / potential interference, <em>Lec 4, Slide 34</em>).<br><strong>Why distractors fail:</strong> Main lobe (B) is strongest desired beam; null (D) is minimum radiation; beam width (A) is an angular measure.`
  },
  {
    id: "f2425-m28",
    moduleId: "mod-4",
    topic: "Radiation Pattern Nulls",
    type: "mcq",
    source: "Old Final 2024-2025",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which area has nearly zero radiated power?",
    diagramId: null,
    options: [
      "Beam width",
      "Main lobe",
      "Side-lobes",
      "Null"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Null).</strong> Nulls are angular regions of minimum/zero radiated power—very useful for suppressing known interference sources (<em>Lec 4, Slide 50</em>).<br><strong>Why distractors fail:</strong> Main lobe (B) is peak power; side-lobes (C) are weak nonzero peaks; beam width (A) is an angular span.`
  },
  {
    id: "m2425-05",
    moduleId: "mod-4",
    topic: "Radiation Patterns (Dipole vs Yagi)",
    type: "draw",
    source: "Midterm 2024-2025",
    sourceBadge: "Midterm",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "5) Sketch the 2D elevation radiation patterns for both the dipole and Yagi antennas. (1 point)",
    diagramId: null,
    answerText: String.raw`<ul><li><strong>Dipole (elevation plane):</strong> Symmetric figure-eight (doughnut cross-section) with maximum gain broadside (0° and 180°) and deep nulls along the antenna axis (90° and 270°).</li><li><strong>Yagi (elevation plane):</strong> Strong narrow directional main lobe pointing along the director axis (90° in key plot) with small back lobe and minor side lobes.</li></ul>`,
    explanation: String.raw`<strong>Rubric (1 pt):</strong> 0.5 pt per sketch.<br>• <strong>Half-wave Dipole (elevation cut):</strong> Symmetric figure-8 pattern with peak lobes broadside to the dipole axis and deep nulls directly along the dipole axis (<em>Lec 4, Slide 45</em>).<br>• <strong>Yagi-Uda (elevation/azimuth cut):</strong> Narrow, high-gain forward main lobe pointing along the directors, small side lobes flanking it, and a tiny back lobe behind the reflector (<em>Lec 4, Slides 46–47</em>).<br><em>Note on orientation:</em> If the dipole is drawn vertically, broadside peaks sit at \(0^\circ/180^\circ\) and nulls at \(90^\circ/270^\circ\) (matching the Midterm 24–25 key).`
  },
  {
    id: "m2425-10",
    moduleId: "mod-4",
    topic: "Quarter-Wave Antenna Length",
    type: "numerical",
    source: "Midterm 2024-2025",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`10) A communication system is designed to transmit a baseband signal with a maximum frequency of \(10\text{ kHz}\). To efficiently radiate the signal, the antenna size must be about one-quarter of the wavelength (\(\lambda/4\)). Calculate the antenna length. (3 points <em>[sic: printed 'pints']</em>)`,
    diagramId: null,
    answerText: String.raw`<p><strong>Part A — Baseband Transmission (\(f = 10\text{ kHz}\)):</strong> \(\lambda = \frac{3\times 10^8}{10{,}000} = 30{,}000\text{ m}\), \(L = \frac{\lambda}{4} = \mathbf{7{,}500\text{ m}}\).</p><p><strong>Part B — After Modulation (Key adds Carrier \(f = 100\text{ MHz}\)):</strong> \(\lambda = \frac{3\times 10^8}{100\times 10^6} = 3\text{ m}\), \(L = \frac{3}{4} = \mathbf{0.75\text{ m}}\).</p>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> Compute \(\lambda = c/f\) with \(c = 3\times 10^8\text{ m/s}\), then \(L = \lambda/4\).<br>• <strong>Part A (prompted, \(10\text{ kHz}\) baseband):</strong> \(\lambda = 30{,}000\text{ m} \implies L = \mathbf{7{,}500\text{ m}}\) (\(7.5\text{ km}\) — impossible for a handheld!).<br>• <strong>Part B (added in official answer key, \(100\text{ MHz}\) carrier):</strong> \(\lambda = 3\text{ m} \implies L = \mathbf{0.75\text{ m}}\) (\(75\text{ cm}\) — practical!).<br>Notice how this proves why modulation is essential for wireless communication.`
  },
  {
    id: "m2425-11",
    moduleId: "mod-4",
    topic: "Radiation Resistance Calculation",
    type: "numerical",
    source: "Midterm 2024-2025",
    sourceBadge: "Midterm",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 2,
    prompt: "11) Suppose you have a transmitting antenna that radiates 100 W of power into free space when a current of 2 A flows through it. Find the radiation resistance (Rr) of the antenna. (2 points)",
    diagramId: null,
    answerText: String.raw`\(R_r = \frac{P_{\text{rad}}}{I^2} = \frac{100}{2^2} = \frac{100}{4} = \mathbf{25\,\Omega}\).`,
    explanation: String.raw`<strong>Rubric (2 pts):</strong> State \(P_{\text{rad}} = I^2 R_r\) (1 pt), rearrange \(R_r = \frac{100}{2^2} = \frac{100}{4} = \mathbf{25\,\Omega}\) (1 pt).<br><strong>Common Error:</strong> Forgetting to square the current (\(100/2 = 50\,\Omega\) — wrong!).`
  },
  {
    id: "m2526-m14",
    moduleId: "mod-4",
    topic: "EM Wave Properties",
    type: "mcq",
    source: "Midterm 2025-2026",
    sourceBadge: "Midterm",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which statement about electromagnetic (EM) waves is correct?",
    diagramId: null,
    options: [
      "They require a material medium (e.g., wires) to carry energy",
      "Electric and magnetic fields are perpendicular to each other and to the direction of travel",
      "A changing magnetic field does not create an electric field",
      "They propagate at the speed of sound (~340 m/s)"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Electric and magnetic fields are perpendicular to each other and to the direction of travel).</strong> EM waves are transverse waves with \(E \perp H \perp \text{propagation}\) traveling at \(c \approx 3\times 10^8\text{ m/s}\) in free space (<em>Lec 4, Slide 4</em>).<br><strong>Why distractors fail:</strong> No medium is needed (A is false); changing \(H\) generates \(E\) and vice versa (C is false); \(340\text{ m/s}\) (D) is the speed of sound in air, nearly \(10^6\times\) slower.`
  },
  {
    id: "m2526-m15",
    moduleId: "mod-4",
    topic: "Radiation Pattern Nulls",
    type: "mcq",
    source: "Midterm 2025-2026",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which region is most useful for suppressing interference in a specific direction?",
    diagramId: null,
    options: [
      "Main lobe",
      "Side-lobes",
      "Null",
      "Back lobe"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Null).</strong> Aiming a pattern null toward an interferer maximizes attenuation of that unwanted signal (<em>Lec 4, Slide 50</em>).<br><strong>Why distractors fail:</strong> Main lobe (A) amplifies signals; side-lobes (B) and back lobe (D) still admit unwanted residual power.`
  },
  {
    id: "m2526-w1",
    moduleId: "mod-4",
    topic: "Antenna Radiation Efficiency",
    type: "numerical",
    source: "Midterm 2025-2026",
    sourceBadge: "Midterm",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: "An antenna is modeled by a radiation resistance Rr = 50 Ω in series with a loss resistance Rl = 10 Ω. The antenna is driven with an RMS feed current = 2 A. Find radiation efficiency.",
    diagramId: null,
    answerText: String.raw`<ul><li>Radiated power: \(P_{\text{rad}} = I^2 R_r = 2^2 \times 50 = 200\text{ W}\)</li><li>Power lost as heat: \(P_{\text{loss}} = I^2 R_l = 2^2 \times 10 = 40\text{ W}\)</li><li>Total input power: \(P_{\text{in}} = I^2 (R_r + R_l) = 2^2 \times 60 = 240\text{ W}\)</li><li>Radiation efficiency: \(\eta = \frac{200}{240} = \frac{50}{60} = 0.8333 = \mathbf{83.3\%}\)</li></ul>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong><br>• \(P_{\text{rad}} = I^2 R_r = 4 \times 50 = 200\text{ W}\) (1 pt).<br>• \(P_{\text{loss}} = I^2 R_l = 4 \times 10 = 40\text{ W}\), \(P_{\text{in}} = 240\text{ W}\) (1 pt).<br>• \(\eta = \frac{200}{240} = \frac{50}{60} = \mathbf{83.3\%}\) (1 pt).<br>Notice \(I^2\) cancels out when both resistances are in series: \(\eta = R_r/(R_r + R_l)\)! Exact same numbers as <em>Lec 4, Slide 52 Scenario A</em> and <em>TB.pdf L4 Q29</em>.`
  },
  {
    id: "tbo-l4-01",
    moduleId: "mod-4",
    topic: "EM Waves",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What are electromagnetic (EM) waves?",
    diagramId: null,
    options: [
      "Vibrations of electric fields only",
      "Vibrations of magnetic fields only",
      "Vibrations of electric and magnetic fields that carry energy",
      "Static energy waves"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Vibrations of electric and magnetic fields that carry energy).</strong> EM waves are mutually sustaining oscillations of orthogonal \(E\) and \(H\) fields transporting energy and information through space (<em>Lec 4, Slide 4</em>).<br><strong>Why distractors fail:</strong> Neither field propagates alone as an EM wave (A, B); static fields do not radiate (D).`
  },
  {
    id: "tbo-l4-03",
    moduleId: "mod-4",
    topic: "Speed of Light",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "The speed of electromagnetic waves in free space is approximately:",
    diagramId: null,
    options: [
      "3 × 10⁶ m/s",
      "3 × 10⁴ m/s",
      "3 × 10⁵ km/s",
      "3 × 10⁸ m/s"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (\(3\times 10^8\text{ m/s}\)).</strong> Standard SI form used across all exams.<br><strong>Sheet Ambiguity Flag:</strong> Option C (\(3\times 10^5\text{ km/s}\)) is mathematically <em>identical</em> to \(3\times 10^8\text{ m/s}\) because \(1\text{ km} = 10^3\text{ m}\)! Always choose SI units (<code>m/s</code>) when both appear.`,
    studentMarkWarning: "SHEET AMBIGUITY: 3×10⁵ km/s (C) mathematically equals 3×10⁸ m/s (D)! D is standard SI units."
  },
  {
    id: "tbo-l4-04",
    moduleId: "mod-4",
    topic: "Wavelength Equation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Which of the following correctly relates wavelength, frequency, and speed of light?",
    diagramId: null,
    options: [
      "λ = c × f",
      "λ = f/c",
      "λ = c/f",
      "λ = c²/f"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(\lambda = c/f\)).</strong> Frequency and wavelength are inversely proportional: \(c = f\lambda \implies \lambda = c/f\).<br><strong>Why distractors fail:</strong> A multiplies them; B inverts the ratio; D squares \(c\).`
  },
  {
    id: "tbo-l4-05",
    moduleId: "mod-4",
    topic: "Photon Energy",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Energy of a photon is given by:",
    diagramId: null,
    options: [
      "E = mc²",
      "E = hf",
      "E = hc/λ",
      "Both B and C"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Both B and C).</strong> By Planck–Einstein, \(E = hf\), and substituting \(f = c/\lambda\) gives \(E = hc/\lambda\) (<em>Lec 4, Slides 7–9</em>).<br><strong>Why distractors fail:</strong> \(E = mc^2\) (A) is Einstein's mass–energy equivalence for rest mass, not the photon frequency relation.`
  },
  {
    id: "tbo-l4-07",
    moduleId: "mod-4",
    topic: "Ground Wave Propagation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Ground wave propagation is best suited for:",
    diagramId: null,
    options: [
      "Very-low to medium frequencies",
      "High-frequency (HF) communication",
      "Microwaves",
      "Infrared"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Very-low to medium frequencies).</strong> Ground waves follow Earth's curvature via diffraction below \(\sim 2\text{ MHz}\) (VLF/LF/MF, e.g., AM radio, <em>Lec 4, Slide 14</em>).<br><strong>Why distractors fail:</strong> HF (B) uses sky waves; microwaves (C) use LOS; infrared (D) is optical LOS.`
  },
  {
    id: "tbo-l4-08",
    moduleId: "mod-4",
    topic: "Sky Wave Propagation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Sky wave propagation depends on reflection from:",
    diagramId: null,
    options: [
      "Troposphere",
      "Ground surface",
      "Stratosphere",
      "Ionosphere"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Ionosphere).</strong> HF waves (\(3\text{–}30\text{ MHz}\)) are bent back to Earth by ionospheric refraction (loosely called reflection), enabling multi-hop global links (<em>Lec 4, Slides 15–16</em>).<br><strong>Why distractors fail:</strong> Troposphere (A), ground surface (B), and stratosphere (C) do not perform HF ionospheric sky-wave return.`
  },
  {
    id: "tbo-l4-09",
    moduleId: "mod-4",
    topic: "LOS Propagation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Line-of-sight (LOS) propagation typically occurs at:",
    diagramId: null,
    options: [
      "Below 30 MHz",
      "Above 30 MHz",
      "1–3 MHz only",
      "Any frequency"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Above 30 MHz).</strong> Above \(\sim 30\text{ MHz}\) (VHF, UHF, microwaves), waves penetrate straight through the ionosphere, requiring direct line-of-sight paths (<em>Lec 4, Slide 18</em>).<br><strong>Why distractors fail:</strong> Below \(30\text{ MHz}\) (A, C) supports ground/sky waves.`
  },
  {
    id: "tbo-l4-10",
    moduleId: "mod-4",
    topic: "LOS Applications",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which propagation mode is used for satellite links and mobile communication?",
    diagramId: null,
    options: [
      "Ground wave",
      "Sky wave",
      "Line-of-sight",
      "Underground wave"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Line-of-sight).</strong> Cellular, Wi-Fi, radar, microwave backhaul, and satellite links operate well above \(30\text{ MHz}\) and pass through the ionosphere via LOS (<em>Lec 4, Slide 18</em>).<br><strong>Why distractors fail:</strong> Ground wave (A) and sky wave (B) apply below \(30\text{ MHz}\); underground wave (D) is not a standard RF mode.`
  },
  {
    id: "tbo-l4-11",
    moduleId: "mod-4",
    topic: "Antenna Definition",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "An antenna is a:",
    diagramId: null,
    options: [
      "Reflector",
      "Transducer that converts electrical energy into EM waves",
      "Transmission cable",
      "Filter"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Transducer that converts electrical energy into EM waves).</strong> Verbatim definition from <em>Lec 4, Slide 20</em>: interface converting guided RF currents to free-space EM waves (and vice versa).<br><strong>Why distractors fail:</strong> A reflector (A) only redirects waves; a cable (C) guides waves without radiating; a filter (D) selects frequencies.`
  },
  {
    id: "tbo-l4-12",
    moduleId: "mod-4",
    topic: "Antenna Reciprocity",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "In two-way communication, the same antenna can:",
    diagramId: null,
    options: [
      "Only transmit",
      "Only receive",
      "Both transmit and receive",
      "Reflect signals"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Both transmit and receive).</strong> By the Principle of Reciprocity (<em>Lec 4, Slide 21</em>), most linear passive antennas share identical gain, impedance, and pattern in Tx and Rx modes (usually alternating via duplexing).`
  },
  {
    id: "tbo-l4-13",
    moduleId: "mod-4",
    topic: "Open Transmission Line",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: "What happens if a parallel-wire transmission line is left open?",
    diagramId: null,
    options: [
      "No radiation occurs",
      "Fields escape and radiate weakly",
      "Current doubles",
      "Energy reflects perfectly"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Fields escape and radiate weakly).</strong> At an open end of a two-wire line, fields fringe out and detach weakly, though most energy stays stored near the wires or cancels—flaring the arms outward creates an efficient dipole (<em>Lec 4, Slides 22–23</em>).`
  },
  {
    id: "tbo-l4-14",
    moduleId: "mod-4",
    topic: "Antenna Length vs Wavelength",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "The antenna length (L) is typically proportional to:",
    diagramId: null,
    options: [
      "1/λ",
      "λ³",
      "λ",
      "1/λ²"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(\lambda\)).</strong> Resonant antenna dimensions are chosen as fractions or multiples of wavelength: \(L = k\lambda\) (e.g., \(k=0.5\) half-wave dipole, \(k=0.25\) quarter-wave monopole, <em>Lec 4, Slide 25</em>).`
  },
  {
    id: "tbo-l4-15",
    moduleId: "mod-4",
    topic: "Low Frequency Antenna",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "A low frequency signal implies:",
    diagramId: null,
    options: [
      "Small antenna",
      "No antenna required",
      "Large antenna",
      "Isotropic radiation"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Large antenna).</strong> Low \(f \implies\) long \(\lambda = c/f \implies\) physically huge antenna (<em>Lec 4, Slide 26</em>: \(1\text{ MHz}\) half-wave dipole is \(150\text{ m}\) long!).`
  },
  {
    id: "tbo-l4-16",
    moduleId: "mod-4",
    topic: "Omni-Directional Antenna",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "An omni-directional antenna radiates:",
    diagramId: null,
    options: [
      "Equally in all horizontal directions",
      "In one direction only",
      "Only vertically",
      "In random directions"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Equally in all horizontal directions).</strong> Omni-directional means \(360^\circ\) uniform coverage in the <em>horizontal (azimuth) plane</em> (<em>Lec 4, Slide 29</em>)—NOT a 3D sphere (that's isotropic!).`
  },
  {
    id: "tbo-l4-17",
    moduleId: "mod-4",
    topic: "Omni-Directional Examples",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Examples of omni-directional antennas include:",
    diagramId: null,
    options: [
      "Parabolic reflector",
      "Horn antenna",
      "Yagi array",
      "Dipole and monopole"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Dipole and monopole).</strong> Vertical dipole, monopole (whip), folded dipole, loop, and discone are omni-directional in azimuth (<em>Lec 4, Slide 31</em>). Parabolic dish (A), horn (B), and Yagi (C) are all high-gain <em>directional</em> antennas.`
  },
  {
    id: "tbo-l4-18",
    moduleId: "mod-4",
    topic: "Directional Antenna",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "A directional antenna:",
    diagramId: null,
    options: [
      "Radiates power uniformly",
      "Emits in all directions equally",
      "Absorbs signals",
      "Concentrates power in a single direction"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Concentrates power in a single direction).</strong> Directional antennas focus energy into a narrow main beam for higher gain, longer range, and reduced interference (<em>Lec 4, Slide 33</em>). Uniform emission (A, B) describes omni/isotropic.`
  },
  {
    id: "tbo-l4-19",
    moduleId: "mod-4",
    topic: "Isotropic Antenna",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "An isotropic antenna is:",
    diagramId: null,
    options: [
      "Real and omni-directional",
      "A folded dipole",
      "Hypothetical, radiates equally in all directions",
      "A parabolic reflector"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Hypothetical, radiates equally in all directions).</strong> An isotropic antenna is an idealized theoretical point source emitting a perfect 3D sphere, used solely as a \(0\text{ dBi}\) benchmark (<em>Lec 4, Slide 39</em>). It does not physically exist.`
  },
  {
    id: "tbo-l4-20",
    moduleId: "mod-4",
    topic: "Radiation Pattern",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "The radiation pattern describes:",
    diagramId: null,
    options: [
      "Voltage variation with time",
      "Power loss",
      "Distribution of radiated power as a function of direction",
      "Beam efficiency"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Distribution of radiated power as a function of direction).</strong> Matches Final 2024–2025 MCQ 20 and <em>Lec 4, Slide 40</em>. It plots strength vs. angle, not time (A) or distance.`
  },
  {
    id: "tbo-l4-21",
    moduleId: "mod-4",
    topic: "Antenna Gain",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Antenna gain compares:",
    diagramId: null,
    options: [
      "Real antenna power to isotropic reference",
      "Voltage to current",
      "Frequency to wavelength",
      "Height to base area"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Real antenna power to isotropic reference).</strong> \(G = P_{\text{antenna}}/P_{\text{isotropic}}\) in the peak/specified direction (<em>Lec 4, Slide 48</em>).`
  },
  {
    id: "tbo-l4-22",
    moduleId: "mod-4",
    topic: "Antenna Gain dB",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "If an antenna radiates 10× more power in a direction than an isotropic antenna, its gain is:",
    diagramId: null,
    options: [
      "10 dB",
      "3 dB",
      "20 dB",
      "30 dB"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (10 dB).</strong> \(G_{\text{dBi}} = 10\log_{10}(10) = \mathbf{10\text{ dBi}}\). Distractors: \(3\text{ dB}\) (B) = \(2\times\); \(20\text{ dB}\) (C) = \(100\times\); \(30\text{ dB}\) (D) = \(1000\times\).`
  },
  {
    id: "tbo-l4-23",
    moduleId: "mod-4",
    topic: "Directivity",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Directivity measures:",
    diagramId: null,
    options: [
      "Energy loss",
      "Resistance",
      "How concentrated radiation is in one direction",
      "Power reflection"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (How concentrated radiation is in one direction).</strong> Directivity \(D\) quantifies beam focusing purely from pattern geometry (ignoring ohmic losses); gain includes efficiency (\(G = \eta D\)).`
  },
  {
    id: "tbo-l4-24",
    moduleId: "mod-4",
    topic: "Isotropic Directivity",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "A perfectly isotropic antenna has directivity =",
    diagramId: null,
    options: [
      "1 (0 dB)",
      "10 (10 dB)",
      "0.1",
      "100"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (1 (0 dB)).</strong> \(D = 1 \implies 10\log_{10}(1) = 0\text{ dBi}\). Matches Final 2024–2025 MCQ 23.`
  },
  {
    id: "tbo-l4-25",
    moduleId: "mod-4",
    topic: "Radiation Resistance",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Radiation resistance converts:",
    diagramId: null,
    options: [
      "Power to heat",
      "Magnetic field to electric field",
      "RF energy to DC",
      "Electrical power into EM waves"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Electrical power into EM waves).</strong> Radiation resistance \(R_r\) represents useful RF-to-EM radiation (\(P_{\text{rad}} = I^2 R_r\)); heat (A) is \(R_L\) (<em>Lec 4, Slide 51</em>).`
  },
  {
    id: "tbo-l4-26",
    moduleId: "mod-4",
    topic: "Antenna Resistances",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Two resistance components in an antenna are:",
    diagramId: null,
    options: [
      "Capacitive and inductive",
      "Radiation and loss resistances",
      "Thermal and impedance",
      "Parallel and series"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Radiation and loss resistances).</strong> Total antenna input resistance is \(R_{\text{in}} = R_r + R_L\) (radiation + ohmic/heat loss, <em>Lec 4, Slide 51</em>).`
  },
  {
    id: "tbo-l4-27",
    moduleId: "mod-4",
    topic: "Antenna Input Power",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "The total input power to antenna =",
    diagramId: null,
    options: [
      "I² R_r only",
      "V²/R_L",
      "I²(R_r + R_L)",
      "I R_L"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(I^2(R_r + R_L)\)).</strong> Because \(R_r\) and \(R_L\) carry the feed current \(I_{\text{rms}}\) in series, \(P_{\text{in}} = P_{\text{rad}} + P_{\text{loss}} = I^2(R_r + R_L)\). Option A omits heat loss.`
  },
  {
    id: "tbo-l4-28",
    moduleId: "mod-4",
    topic: "Radiation Efficiency Formula",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "Radiation efficiency (η) is given by:",
    diagramId: null,
    options: [
      "P_rad / P_input",
      "R_L / R_r",
      "R_r / P_L",
      "P_input / P_rad"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (\(P_{\text{rad}} / P_{\text{input}}\)).</strong> \(\eta = P_{\text{rad}} / (P_{\text{rad}} + P_{\text{loss}}) = R_r/(R_r + R_L)\) (always \(\le 100\%\)). Options B and D invert or omit terms; C mixes units (\(\Omega/\text{W}\)).`
  },
  {
    id: "tbo-l4-29",
    moduleId: "mod-4",
    topic: "Radiation Efficiency Calculation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "If an antenna radiates 200 W and loses 40 W as heat, its efficiency is:",
    diagramId: null,
    options: [
      "70%",
      "80%",
      "83.3%",
      "90%"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (83.3%).</strong> \(\eta = \frac{200}{200 + 40} = \frac{200}{240} = 0.8333 = \mathbf{83.3\%}\). Exact same ratio as Midterm 2025–2026 Written 1 and <em>Lec 4, Slide 52</em>.<br><strong>Common Trap:</strong> Dividing \(200/40\) or subtracting \(40/200 = 20\% \to 80\%\) (B) instead of dividing by total input power \(240\text{ W}\)!`
  },
  {
    id: "tbo-l4-30",
    moduleId: "mod-4",
    topic: "Antenna Bandwidth",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Bandwidth of an antenna is defined as:",
    diagramId: null,
    options: [
      "Range of angles of radiation",
      "Frequency range over which antenna performs well",
      "Difference between voltage and current",
      "Power range"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Frequency range over which antenna performs well).</strong> \(BW = F_H - F_L\) (<em>Lec 4, Slide 53</em>). Range of angles (A) is <em>beamwidth</em>—a common exam mix-up!`
  },
  {
    id: "tbo-l4-31",
    moduleId: "mod-4",
    topic: "Antenna Bandwidth Importance",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Why is antenna bandwidth important?",
    diagramId: null,
    options: [
      "Determines power consumption",
      "Prevents damage to transmitter due to mismatch",
      "Affects temperature",
      "Determines voltage gain"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Prevents damage to transmitter due to mismatch).</strong> Outside its operating band, reactance rises sharply, causing impedance mismatch and high reflected power back into the transmitter PA (<em>Lec 4, Slide 53</em>).`
  },
  {
    id: "tbo-l4-32",
    moduleId: "mod-4",
    topic: "Antenna Bandwidth Calculation",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "If an antenna operates correctly from 2.3 to 2.5 GHz, find BW.",
    diagramId: null,
    options: [
      "0.1 GHz",
      "0.15 GHz",
      "0.2 GHz",
      "0.25 GHz"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (0.2 GHz).</strong> \(BW = F_H - F_L = 2.5\text{ GHz} - 2.3\text{ GHz} = 0.2\text{ GHz} = 200\text{ MHz}\).`
  },
  {
    id: "tbo-l4-33",
    moduleId: "mod-4",
    topic: "Beamwidth",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Beamwidth is defined as:",
    diagramId: null,
    options: [
      "Full width of main lobe at half power",
      "Angular distance between nulls",
      "Sum of side lobes",
      "Ratio of lobes"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Full width of main lobe at half power).</strong> Standard Half-Power Beamwidth (HPBW) is measured between the \(-3\text{ dB}\) (50% power) points on either side of the main lobe peak (<em>Lec 4, Slide 50</em>). Option B defines <em>First Null Beamwidth</em> (FNBW).`
  },
  {
    id: "tbo-l4-34",
    moduleId: "mod-4",
    topic: "Side Lobes",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Side lobes in an antenna pattern represent:",
    diagramId: null,
    options: [
      "Main radiation",
      "Minor unwanted radiation directions",
      "Zero radiation",
      "Reflected beams"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Minor unwanted radiation directions).</strong> Matches Final 2024–2025 MCQ 27. Main lobe (A) is desired peak; zero radiation (C) is a null.`
  },
  {
    id: "tbo-l4-35",
    moduleId: "mod-4",
    topic: "Front-to-Back Ratio",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "The front-to-back ratio compares:",
    diagramId: null,
    options: [
      "Main lobe gain to total power",
      "Power radiated in front vs. back directions",
      "Antenna height to width",
      "Resistance to inductance"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Power radiated in front vs. back directions).</strong> Front-to-Back (F/B) ratio compares peak forward main-lobe power (\(0^\circ\)) to rear-lobe power (\(180^\circ\)), usually expressed in dB.`
  },
  {
    id: "tbo-l4-36",
    moduleId: "mod-4",
    topic: "Front-to-Back Ratio",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "A high front-to-back ratio indicates:",
    diagramId: null,
    options: [
      "Omni radiation",
      "High loss",
      "Weak antenna",
      "Strong directional performance"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Strong directional performance).</strong> A high F/B ratio (e.g., \(20\text{–}30\text{ dB}\)) means strong forward radiation and heavy suppression of rear interference/radiation.`
  },
  {
    id: "tbo-l4-37",
    moduleId: "mod-4",
    topic: "Polarization",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Polarization describes:",
    diagramId: null,
    options: [
      "Color of the EM wave",
      "Strength of current",
      "Orientation of the electric field vector",
      "Frequency band"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Orientation of the electric field vector).</strong> Per <em>Lec 4, Slide 54</em>, polarization is defined by the trajectory/orientation of the <strong>E-field vector</strong> relative to the ground plane (linear, circular, or elliptical).`
  },
  {
    id: "tbo-l4-38",
    moduleId: "mod-4",
    topic: "Polarization Matching",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "For maximum power transfer, the transmitting and receiving antennas must have:",
    diagramId: null,
    options: [
      "Same polarization",
      "Same size",
      "Same resistance",
      "Same impedance only"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Same polarization).</strong> Matching Tx and Rx polarization maximizes coupled power and minimizes polarization loss factor (orthogonal linear polarizations suffer severe/infinite theoretical loss!).`
  },
  {
    id: "tbo-l4-39",
    moduleId: "mod-4",
    topic: "Improving Efficiency",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "The efficiency of an antenna improves when:",
    diagramId: null,
    options: [
      "R_L is high",
      "R_r = 0",
      "R_L >> R_r",
      "R_r >> R_L"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (\(R_r \gg R_L\)).</strong> Since \(\eta = \frac{R_r}{R_r + R_L}\), maximizing radiation resistance relative to ohmic loss resistance pushes \(\eta \to 100\%\) (<em>Lec 4, Slide 52</em>).`
  },
  {
    id: "tbo-l4-40",
    moduleId: "mod-4",
    topic: "Antenna Gain in dB",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "The gain of an antenna in dB is calculated by:",
    diagramId: null,
    options: [
      "20 log₁₀(G)",
      "G/10",
      "10 log₁₀(G)",
      "G × 10"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (\(10\log_{10}(G)\)).</strong> Gain is a <em>power</em> ratio, so conversion to dB/dBi uses factor 10 (never 20, which is for field/voltage amplitudes, A).`
  },
  {
    id: "tbo-l4-41",
    moduleId: "mod-4",
    topic: "Yagi Antenna",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "A Yagi antenna is typically used for:",
    diagramId: null,
    options: [
      "Omni coverage",
      "Submarine signaling",
      "Cellular base station",
      "Directional TV or point-to-point communication"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Directional TV or point-to-point communication).</strong> Classic rooftop Yagi-Uda application for VHF/UHF TV and directional links (<em>Lec 4, Slides 36 & 55</em>).`
  },
  {
    id: "tbo-l4-42",
    moduleId: "mod-4",
    topic: "Microstrip Patch Antenna",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Microstrip patch antennas are often used in:",
    diagramId: null,
    options: [
      "AM radio",
      "Power transmission",
      "Ground-wave maritime links",
      "Satellite and mobile phones"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Satellite and mobile phones).</strong> Microstrip patch antennas are flat, compact, and low-profile—ideal for WLAN, GPS, mobile devices, and satellites (<em>Lec 4, Slide 37</em>).`
  },
  {
    id: "tbo-l4-43",
    moduleId: "mod-4",
    topic: "Frequency Doubling Effect",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: "If frequency doubles, what happens to antenna length (L)?",
    diagramId: null,
    options: [
      "Doubles",
      "Halves",
      "Stays constant",
      "Triples"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Halves).</strong> Because \(L = k\lambda = kc/f\), doubling \(f\) halves \(\lambda\) and halves required antenna length \(L\).`
  },
  {
    id: "tbo-l4-44",
    moduleId: "mod-4",
    topic: "Main Lobe",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "The main lobe in an antenna pattern contains:",
    diagramId: null,
    options: [
      "Maximum radiated power",
      "Minimum power",
      "Reflected signals",
      "Zero gain"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Maximum radiated power).</strong> Matches Final 2024–2025 MCQ 26. Minimum/zero power (B, D) is a null.`
  },
  {
    id: "tbo-l4-45",
    moduleId: "mod-4",
    topic: "Null Region",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "What is the null region in antenna pattern?",
    diagramId: null,
    options: [
      "Where maximum radiation occurs",
      "Where all fields overlap",
      "Where reflection occurs",
      "Where radiated power is minimum"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Where radiated power is minimum).</strong> Matches Final 2024–2025 MCQ 28 and Midterm 2025–2026 MCQ 15.`
  },
  {
    id: "tbo-l4-46",
    moduleId: "mod-4",
    topic: "Efficiency Factors",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Radiation efficiency depends mainly on:",
    diagramId: null,
    options: [
      "Frequency",
      "Wavelength only",
      "Modulation type",
      "Material losses and design"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Material losses and design).</strong> Conductor/dielectric resistance (\(R_L\)) and radiation structure (\(R_r\)) determine \(\eta = R_r/(R_r + R_L)\). Modulation type (C) has no effect on antenna ohmic efficiency.`
  },
  {
    id: "tbo-l4-47",
    moduleId: "mod-4",
    topic: "Parabolic Dish Antenna",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which antenna type uses a parabolic reflector?",
    diagramId: null,
    options: [
      "Dipole",
      "Horn",
      "Dish",
      "Loop"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Dish).</strong> A parabolic reflector dish focuses microwave signals onto a feed horn at its focal point for ultra-high gain (e.g., \(30\text{ dBi}\), satellite & radio astronomy, <em>Lec 4, Slides 37 & 49</em>).`
  },
  {
    id: "tbo-l4-49",
    moduleId: "mod-4",
    topic: "Omni vs Directional",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Which property differentiates omni vs directional antennas?",
    diagramId: null,
    options: [
      "Frequency",
      "Power",
      "Radiation pattern shape",
      "Impedance"
    ],
    answerIndex: 2,
    explanation: String.raw`<strong>Correct: C (Radiation pattern shape).</strong> Omni radiates \(360^\circ\) horizontally (doughnut); directional concentrates energy into a narrow main beam (<em>Lec 4, Slides 29–34</em>).`
  },
  {
    id: "tbo-l4-50",
    moduleId: "mod-4",
    topic: "Antenna Design Purpose",
    type: "mcq",
    source: "Sheet (TB.pdf)",
    sourceBadge: "Sheet",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "The main purpose of antenna design is to:",
    diagramId: null,
    options: [
      "Convert AC to DC",
      "Reduce bandwidth",
      "Generate sound waves",
      "Efficiently radiate or receive EM energy at desired frequency"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Efficiently radiate or receive EM energy at desired frequency).</strong> Antennas are tuned metallic transducers designed for maximum radiation efficiency and matching at their operating band (<em>Lec 4, Slides 20 & 53</em>).`
  },
  {
    id: "q-m4-ep-01",
    moduleId: "mod-4",
    topic: "EM Wave E & H Field Orthogonality",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In a free-space plane electromagnetic wave traveling along the \(+x\) direction, the electric field \(\mathbf{E}\) and magnetic field \(\mathbf{H}\) oscillate in phase, perpendicular to each other, and both perpendicular to \(+x\).`,
    diagramId: "em-wave-eh-fields",
    answerBool: true,
    explanation: String.raw`<strong>True.</strong> Directly from <em>Lec 4, Slide 4</em>: EM waves are transverse waves where \(\mathbf{E} \perp \mathbf{H} \perp \text{direction of propagation}\), and both fields reach peaks and zero crossings together (in phase).`
  },
  {
    id: "q-m4-ep-02",
    moduleId: "mod-4",
    topic: "Photon Rate vs Frequency Myth",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`At an equal transmitted power of \(P = 1\text{ W}\), a \(10\text{ GHz}\) carrier transmits 10 times <em>more</em> photons per second than a \(1\text{ GHz}\) carrier.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Exact opposite! Since \(P = Nhf \implies N = P/(hf)\), each \(10\text{ GHz}\) photon carries \(10\times\) more energy, so to deliver the same \(1\text{ W}\) total power, the \(10\text{ GHz}\) transmitter emits <strong>10 times FEWER photons per second</strong> than the \(1\text{ GHz}\) transmitter (<em>Lec 4, Slides 9–11</em>).`
  },
  {
    id: "q-m4-ep-03",
    moduleId: "mod-4",
    topic: "Photon Energy & Emission Rate (P = Nhf)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Using Planck's constant \(h = 6.626\times 10^{-34}\text{ J}\cdot\text{s}\) and \(P = Nhf\), compare two \(P = 1\text{ W}\) transmitters operating at \(f_1 = 2.4\text{ GHz}\) and \(f_2 = 24\text{ GHz}\). Compute (a) photon energy \(E = hf\) for each, (b) photon emission rate \(N\) (photons/s) for each, and (c) the ratio \(N_1 / N_2\).`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>At \(f_1 = 2.4\times 10^9\text{ Hz}\):</strong>
    $$E_1 = (6.626\times 10^{-34})(2.4\times 10^9) = \mathbf{1.590\times 10^{-24}\text{ J}}$$
    $$N_1 = \frac{1}{1.590\times 10^{-24}} \approx \mathbf{6.29\times 10^{23}\text{ photons/s}}$$</li>
  <li><strong>At \(f_2 = 2.4\times 10^{10}\text{ Hz}\):</strong>
    $$E_2 = 10\,E_1 = \mathbf{1.590\times 10^{-23}\text{ J}}$$
    $$N_2 = \frac{1}{1.590\times 10^{-23}} \approx \mathbf{6.29\times 10^{22}\text{ photons/s}}$$</li>
  <li><strong>Ratio:</strong> \(\dfrac{N_1}{N_2} = \dfrac{f_2}{f_1} = \mathbf{10}\). The \(2.4\text{ GHz}\) transmitter sends \(10\times\) more photons/s ("many small cups vs. fewer large bottles", <em>Lec 4, Slide 10</em>).</li>
</ol>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 1.5 pts per transmitter (energy + photon rate), 1 pt for ratio proof. Reinforces that higher frequency does NOT automatically mean higher total signal power!`
  },
  {
    id: "q-m4-ep-04",
    moduleId: "mod-4",
    topic: "Signal Strength Myth & Near vs Far Field",
    type: "short",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`(a) Explain the <strong>"Signal Strength Myth"</strong> regarding frequency and transmitted power (<em>Lec 4, Slide 8</em>). (b) Contrast the <strong>Near Field</strong> and <strong>Far Field</strong> regions of a radiating antenna (<em>Lec 4, Slide 5</em>).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Signal Strength Myth:</strong> Higher frequency produces higher energy <em>per photon</em> (\(E=hf\)), but does <strong>not</strong> mean higher total transmitted power (\(P = Nhf\)). Total power depends on both photon energy and photon rate \(N\).</li>
  <li><strong>(b) Near vs. Far Field:</strong> Close to the antenna (<strong>near field</strong>), reactive/stored fields dominate and wavefronts are tightly curved and spatially complex. Far from the antenna (<strong>far field</strong>), wavefronts flatten locally and propagate cleanly as transverse <strong>plane waves</strong>.</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> 1.5 pts for myth debunking with \(P = Nhf\); 1.5 pts for wavefront/complexity contrast between near and far fields.`
  },
  {
    id: "q-m4-ep-05",
    moduleId: "mod-4",
    topic: "3D Transverse EM Wave Sketch",
    type: "draw",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Sketch a 3D diagram of a propagating electromagnetic wave along the \(+x\) axis. Clearly label: (a) all three mutually orthogonal axes (\(x, y, z\)), (b) the electric field \(\mathbf{E}\) oscillation, (c) the magnetic field \(\mathbf{H}\) oscillation, and (d) mark two points confirming they are <strong>in phase</strong>.`,
    diagramId: "em-wave-eh-fields",
    answerText: String.raw`<ul>
  <li>Draw 3 orthogonal axes from the origin: \(+x\) (propagation direction), \(+y\) (vertical), and \(+z\) (into/out of plane).</li>
  <li>Draw a sinusoidal \(\mathbf{E}\)-wave oscillating strictly in the \(x\text{–}y\) plane with vertical arrows from the \(x\)-axis to the curve.</li>
  <li>Draw a sinusoidal \(\mathbf{H}\)-wave oscillating strictly in the \(x\text{–}z\) plane with angled arrows from the \(x\)-axis to the curve.</li>
  <li>Ensure every crest, trough, and zero-crossing of \(\mathbf{E}\) and \(\mathbf{H}\) occurs at the <em>exact same \(x\)-coordinate</em> (in phase), showing \(1.5\text{–}2\) full wavelengths \(\lambda\) (<em>Lec 4, Slide 4</em>).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> Orthogonal axes labeled (1 pt), distinct orthogonal planes for \(\mathbf{E}\) and \(\mathbf{H}\) (1 pt), in-phase alignment &amp; propagation arrow (1 pt).`
  },
  {
    id: "q-m4-ep-06",
    moduleId: "mod-4",
    topic: "Ground vs Sky vs LOS Propagation",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare the three EM wave propagation modes from Lecture 4: <strong>Ground Wave</strong>, <strong>Sky Wave</strong>, and <strong>Line-of-Sight (LOS)</strong> across frequency band, physical mechanism, curvature/obstacle behavior, and typical applications.`,
    diagramId: "propagation-modes",
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>Ground Wave</th><th>Sky Wave</th><th>Line-of-Sight (LOS)</th></tr></thead>
  <tbody>
    <tr><td>Frequency Band</td><td>VLF / LF / MF (below \(\sim 2\text{–}3\text{ MHz}\))</td><td>HF (\(\sim 3\text{–}30\text{ MHz}\))</td><td>Above \(30\text{ MHz}\) (VHF, UHF, microwaves)</td></tr>
    <tr><td>Physical Mechanism</td><td><strong>Diffraction</strong> &amp; surface following</td><td>Ionospheric <strong>refraction</strong> (multi-hop)</td><td>Straight-line direct path</td></tr>
    <tr><td>Earth Curvature / Obstacles</td><td>Follows curvature &amp; bends around obstacles beyond horizon</td><td>Bounces between ionosphere &amp; Earth far beyond LOS</td><td>Limited by Earth curvature, hills, buildings &amp; weather (rain)</td></tr>
    <tr><td>Applications</td><td>AM radio, maritime navigation</td><td>Shortwave, international broadcast, military HF</td><td>TV, cellular, Wi-Fi, radar, microwave, satellite</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> Accurate band cutoffs (\(\sim 3\text{ MHz}, 30\text{ MHz}\)), mechanisms, limitations, and applications (<em>Lec 4, Slides 13–18</em>).`
  },
  {
    id: "q-m4-ep-07",
    moduleId: "mod-4",
    topic: "Sky Wave Physical Mechanism",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`According to Lecture 4 Slide 15, what is the <em>primary</em> physical process by which the ionosphere returns HF sky waves back to Earth?`,
    diagramId: null,
    options: [
      "Diffraction around Earth's surface",
      "Ionospheric refraction (loosely called reflection)",
      "Total absorption and re-emission",
      "Magnetic waveguide trapping"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Ionospheric refraction).</strong> Waves bend gradually as they pass through ionized layers of varying electron density until returning toward Earth (often loosely described as reflection).<br><strong>Why distractors fail:</strong> Diffraction (A) drives <em>ground waves</em>; absorption (C) destroys the signal; waveguide trapping (D) is not the standard HF sky-wave description.`
  },
  {
    id: "q-m4-ep-08",
    moduleId: "mod-4",
    topic: "Ionospheric Sky-Wave Factors",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which three environmental variables govern ionospheric conditions for HF sky-wave propagation (<em>Lec 4, Slide 16</em>)?`,
    diagramId: null,
    options: [
      "Humidity, rainfall, and barometric pressure",
      "Time of day, season, and solar activity",
      "Building height, street width, and foliage",
      "Cable length, SWR, and polarization"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Time of day, season, and solar activity).</strong> Solar UV radiation ionizes the upper atmosphere, so ionization density changes dramatically between day/night, winter/summer, and solar cycles.<br><strong>Why distractors fail:</strong> Weather (A) and buildings/foliage (C) affect <em>LOS</em> links above 30 MHz; D lists antenna/hardware traits.`
  },
  {
    id: "q-m4-ep-09",
    moduleId: "mod-4",
    topic: "Ground Wave Diffraction",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "Ground wave propagation relies heavily on diffraction to bend around obstacles and Earth's curvature beyond the visual horizon.",
    diagramId: null,
    answerBool: true,
    explanation: String.raw`<strong>True.</strong> Directly stated on <em>Lec 4, Slide 14</em>: ground waves travel close to Earth's surface and diffract around curvature/obstacles at low-to-medium frequencies.`
  },
  {
    id: "q-m4-ep-10",
    moduleId: "mod-4",
    topic: "Multi-Band Wavelength, Propagation & Sizing Table",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`Complete the wavelength (\(\lambda = c/f\)), dominant propagation mode, half-wave dipole length (\(\lambda/2\)), and quarter-wave monopole length (\(\lambda/4\)) for: <strong>(a) \(300\text{ kHz}\)</strong>, <strong>(b) \(10\text{ MHz}\)</strong>, <strong>(c) \(900\text{ MHz}\)</strong>, <strong>(d) \(5\text{ GHz}\)</strong>, and <strong>(e) \(28\text{ GHz}\)</strong>. (Use \(c = 3\times 10^8\text{ m/s}\).)`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Frequency \(f\)</th><th>Propagation Mode</th><th>\(\lambda = c/f\)</th><th>Half-Wave (\(\lambda/2\))</th><th>Quarter-Wave (\(\lambda/4\))</th></tr></thead>
  <tbody>
    <tr><td>\(300\text{ kHz}\) (LF)</td><td>Ground wave</td><td>\(1{,}000\text{ m}\)</td><td>\(500\text{ m}\)</td><td>\(250\text{ m}\)</td></tr>
    <tr><td>\(10\text{ MHz}\) (HF)</td><td>Sky wave</td><td>\(30\text{ m}\)</td><td>\(15\text{ m}\)</td><td>\(7.5\text{ m}\)</td></tr>
    <tr><td>\(900\text{ MHz}\) (UHF)</td><td>LOS</td><td>\(0.333\text{ m}\) (\(33.3\text{ cm}\))</td><td>\(0.167\text{ m}\) (\(16.7\text{ cm}\))</td><td>\(0.083\text{ m}\) (\(8.3\text{ cm}\))</td></tr>
    <tr><td>\(5\text{ GHz}\) (Wi-Fi)</td><td>LOS</td><td>\(0.060\text{ m}\) (\(6.0\text{ cm}\))</td><td>\(0.030\text{ m}\) (\(3.0\text{ cm}\))</td><td>\(0.015\text{ m}\) (\(1.5\text{ cm}\))</td></tr>
    <tr><td>\(28\text{ GHz}\) (5G mmWave)</td><td>LOS</td><td>\(1.07\text{ cm}\) (\(10.7\text{ mm}\))</td><td>\(5.36\text{ mm}\)</td><td>\(2.68\text{ mm}\)</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (5 pts):</strong> 1 pt per row. Notice how moving from LF to 5G mmWave shrinks a half-wave dipole from \(500\text{ m}\) down to just \(5.4\text{ mm}\)—allowing massive MIMO arrays inside a smartphone!`
  },
  {
    id: "q-m4-ep-11",
    moduleId: "mod-4",
    topic: "Omni-Directional vs Directional Antennas",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare <strong>Omni-Directional</strong> and <strong>Directional</strong> antennas across: horizontal coverage, 3D pattern shape, gain, beamwidth, interference rejection, and typical applications.`,
    diagramId: "omni-vs-directional",
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>Omni-Directional</th><th>Directional</th></tr></thead>
  <tbody>
    <tr><td>Horizontal (Azimuth) Coverage</td><td>\(360^\circ\) uniform</td><td>Concentrated in one preferred sector/direction</td></tr>
    <tr><td>3D Pattern Shape</td><td>Toroid ("doughnut") with axis nulls</td><td>Narrow main lobe + minor side lobes + small back lobe</td></tr>
    <tr><td>Gain</td><td>Low–moderate (e.g., dipole \(\approx 2.15\text{ dBi}\))</td><td>High to very high (e.g., dish \(\approx 30\text{ dBi}\))</td></tr>
    <tr><td>Beamwidth</td><td>Very wide (\(360^\circ\) azimuth)</td><td>Narrow (e.g., \(5^\circ\text{–}120^\circ\))</td></tr>
    <tr><td>Interference Rejection</td><td>Low (hears all horizontal directions)</td><td>High (nulls &amp; low back lobe reject interferers)</td></tr>
    <tr><td>Examples &amp; Uses</td><td>Dipole, monopole, loop, discone (AM/FM, mobile phones, scanning)</td><td>Yagi, helical, sector panel, patch, horn, dish (TV, cell sectors, satellite, radar)</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> Accurate contrast covering coverage, gain/beamwidth trade-off, interference, and real antenna examples (<em>Lec 4, Slides 29–37</em>).`
  },
  {
    id: "q-m4-ep-12",
    moduleId: "mod-4",
    topic: "6 Directional Antenna Types Comparison",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Compare the 6 directional antenna types presented in Lecture 4 Slides 36–37: <strong>Yagi-Uda, Helical, Cell-Site Sector, Microstrip Patch, Horn, and Parabolic Reflector (Dish)</strong>.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Antenna</th><th>Physical Form</th><th>Key Pattern / Feature</th><th>Main Application</th></tr></thead>
  <tbody>
    <tr><td><strong>Yagi-Uda</strong></td><td>Boom + reflector + driven element + directors</td><td>Narrow forward main lobe, high gain</td><td>VHF/UHF TV reception, point-to-point</td></tr>
    <tr><td><strong>Helical</strong></td><td>Corkscrew wire helix over ground plane</td><td>Directional <strong>circular polarization</strong></td><td>VHF/UHF &amp; satellite links</td></tr>
    <tr><td><strong>Cell-Site Sector</strong></td><td>Vertical flat panel on tower</td><td>Wide fan sector (\(60^\circ\text{–}120^\circ\))</td><td>Cellular base stations</td></tr>
    <tr><td><strong>Microstrip Patch</strong></td><td>Flat metal patch on dielectric substrate</td><td>Low-profile, moderate broad lobe</td><td>Smartphones, WLAN, GPS</td></tr>
    <tr><td><strong>Horn</strong></td><td>Flared rectangular/conical waveguide</td><td>High-gain microwave beam</td><td>Radar, measurements, dish feeds</td></tr>
    <tr><td><strong>Parabolic Dish</strong></td><td>Curved reflector + feed horn at focus</td><td>Razor-narrow pencil beam, ultra-high gain</td><td>Satellite, deep-space, radio astronomy</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> Identifying structure, beam/polarization feature, and application across all 6 types (<em>Lec 4, Slides 36–37</em>).`
  },
  {
    id: "q-m4-ep-13",
    moduleId: "mod-4",
    topic: "Omni-Directional Antenna Identification",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which omni-directional antenna consists of a flat horizontal circular disc suspended just above an inverted open cone (<em>Lec 4, Slide 31</em>)?`,
    diagramId: null,
    options: [
      "Folded dipole",
      "Discone",
      "Loop antenna",
      "Helical antenna"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B (Discone).</strong> "Disc + cone" = <strong>Discone</strong>, a wideband omni-directional antenna popular for VHF/UHF scanning and monitoring.<br><strong>Why distractors fail:</strong> Folded dipole (A) is a parallel oval loop; loop (C) is a circular wire loop; helical (D) is a <em>directional</em> corkscrew.`
  },
  {
    id: "q-m4-ep-14",
    moduleId: "mod-4",
    topic: "Yagi-Uda Element Roles",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`In a Yagi-Uda antenna, what is the correct ordering and role of the three element types from <strong>back to front</strong> (opposite to vs. along the main beam direction)?`,
    diagramId: null,
    options: [
      String.raw`Shorter directors (back) \(\to\) Driven element \(\to\) Longer reflector (front)`,
      String.raw`Longer reflector (back) \(\to\) Driven element (connected to feed) \(\to\) Shorter directors (front)`,
      String.raw`Driven element (back) \(\to\) Parabolic dish \(\to\) Directors (front)`,
      "Identical-length elements spaced randomly along the boom"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B.</strong> Per <em>Lec 4, Slide 46</em>: behind sits the slightly longer parasitic <strong>reflector</strong> (bouncing energy forward); in the middle sits the fed <strong>driven element</strong>; in front sit one or more shorter parasitic <strong>directors</strong> focusing energy into the narrow forward main lobe.`
  },
  {
    id: "q-m4-ep-15",
    moduleId: "mod-4",
    topic: "Cell-Site Sector Antenna Coverage",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which directional antenna is mounted on cellular base station towers to radiate a fan-shaped wedge typically covering \(60^\circ\text{–}120^\circ\)?`,
    diagramId: null,
    options: [
      "Cell-site sector panel antenna",
      "Isotropic antenna",
      "Parabolic reflector dish",
      "Quarter-wave monopole whip"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Cell-site sector panel antenna).</strong> Three \(120^\circ\) sector panels (or six \(60^\circ\) panels) tile a full \(360^\circ\) cellular site with higher gain and better interference isolation than one omni antenna (<em>Lec 4, Slide 36</em>).`
  },
  {
    id: "q-m4-ep-16",
    moduleId: "mod-4",
    topic: "Circular Polarization Antenna",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which directional antenna uses a corkscrew wire geometry above a ground plane and naturally provides <strong>circular polarization</strong> for VHF/UHF and satellite links?`,
    diagramId: null,
    options: [
      "Helical antenna",
      "Half-wave dipole",
      "Monopole whip",
      "Yagi-Uda array"
    ],
    answerIndex: 0,
    explanation: String.raw`<strong>Correct: A (Helical antenna).</strong> Per <em>Lec 4, Slide 36</em>, a helical antenna radiates circularly polarized waves, ideal for satellite links where spacecraft orientation rotates relative to the ground station.`
  },
  {
    id: "q-m4-ep-17",
    moduleId: "mod-4",
    topic: "Dipole 3D Pattern Trap (Doughnut vs Sphere)",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "An omni-directional half-wave dipole radiates equal power in every 3D direction, including straight up and straight down along the dipole axis.",
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Classic exam trap! Only a theoretical <em>isotropic</em> point source forms a 3D sphere. A real vertical half-wave dipole forms a 3D <strong>toroid (doughnut)</strong>: strong uniform radiation around the horizon (\(G = 1.64 = 2.15\text{ dBi}\)), with <strong>deep nulls (zero radiation)</strong> along its vertical axis (<em>Lec 4, Slides 30 & 44</em>).`
  },
  {
    id: "q-m4-ep-18",
    moduleId: "mod-4",
    topic: "Principle of Reciprocity",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: "By the Principle of Reciprocity, most linear passive antennas exhibit the exact same radiation pattern and gain in both transmit and receive modes.",
    diagramId: null,
    answerBool: true,
    explanation: String.raw`<strong>True.</strong> Directly from <em>Lec 4, Slide 21</em>. That is why a single antenna can both transmit and receive in two-way systems (using duplexing when not simultaneous).`
  },
  {
    id: "q-m4-ep-19",
    moduleId: "mod-4",
    topic: "Dipole Evolution from Open-Ended Line",
    type: "short",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Explain the three-stage evolution from a <strong>parallel two-wire transmission line</strong> to a <strong>half-wave dipole</strong> (<em>Lec 4, Slides 22–23</em>), and explain why a dipole radiates far more efficiently than an open-ended line.`,
    diagramId: "dipole-antenna-evolution",
    answerText: String.raw`<ol>
  <li><strong>Open-ended two-wire line:</strong> Equal and opposite currents on closely spaced parallel wires cancel out in the far field; only weak fringing fields escape at the open end.</li>
  <li><strong>Flared/bent conductors (\(\sim 45^\circ\)):</strong> Bending the wire ends apart separates the opposing fields so they begin reinforcing rather than canceling.</li>
  <li><strong>Center-fed Dipole (\(90^\circ\) perpendicular):</strong> Currents in both collinear arms flow in the <em>same</em> instantaneous direction, so their fields <strong>add constructively</strong> broadside, launching strong waves into free space.</li>
</ol>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> 1 pt per stage explaining current cancellation vs. constructive addition.`
  },
  {
    id: "q-m4-ep-20",
    moduleId: "mod-4",
    topic: "Reading a Normalized Polar Radiation Plot",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`On a normalized polar plot (<em>Lec 4, Slides 40–41</em>), the outer \(0\text{ dB}\) reference ring corresponds to maximum radiated power \(P_{\max} = 40\text{ W}\). Find the relative percentage AND absolute power (in W) at angles where the pattern touches: (a) \(-10\text{ dB}\) (side lobe), (b) \(-20\text{ dB}\) (back lobe), and (c) \(-30\text{ dB}\) (near a null).`,
    diagramId: null,
    answerText: String.raw`Using \(P / P_{\max} = 10^{\text{dB}/10}\):
<ul>
  <li><strong>(a) \(-10\text{ dB}\):</strong> \(10^{-1} = \mathbf{10\%} \implies 0.1 \times 40\text{ W} = \mathbf{4.0\text{ W}}\).</li>
  <li><strong>(b) \(-20\text{ dB}\):</strong> \(10^{-2} = \mathbf{1\%} \implies 0.01 \times 40\text{ W} = \mathbf{0.4\text{ W}}\).</li>
  <li><strong>(c) \(-30\text{ dB}\):</strong> \(10^{-3} = \mathbf{0.1\%} \implies 0.001 \times 40\text{ W} = \mathbf{0.04\text{ W}}\) (\(40\text{ mW}\)).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> 1 pt each. Each concentric \(-10\text{ dB}\) ring represents a <strong>tenfold drop in power</strong> (not a linear 10% step!).`
  },
  {
    id: "q-m4-ep-21",
    moduleId: "mod-4",
    topic: "HPBW, FNBW & Front-to-Back Ratio",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A directional Yagi antenna pattern has:
<ul>
  <li>Main lobe peak at \(\theta = 0^\circ\) with gain \(+18\text{ dBi}\)</li>
  <li>Gain drops to \(+15\text{ dBi}\) at \(\theta = -14^\circ\) and \(\theta = +14^\circ\)</li>
  <li>First nulls occur at \(\theta = -32^\circ\) and \(\theta = +32^\circ\)</li>
  <li>Back lobe peak at \(\theta = 180^\circ\) has gain \(-4\text{ dBi}\)</li>
</ul>
Compute: (a) <strong>HPBW</strong>, (b) <strong>FNBW</strong>, and (c) <strong>Front-to-Back (F/B) ratio</strong> in both dB and linear power ratio.`,
    diagramId: "antenna-lobe-hpbw",
    answerText: String.raw`<ul>
  <li><strong>(a) HPBW (\(-3\text{ dB}\) width):</strong> Since \(+15 = +18 - 3\text{ dB}\),
    $$\text{HPBW} = (+14^\circ) - (-14^\circ) = \mathbf{28^\circ}$$</li>
  <li><strong>(b) FNBW (first-null width):</strong>
    $$\text{FNBW} = (+32^\circ) - (-32^\circ) = \mathbf{64^\circ}$$</li>
  <li><strong>(c) Front-to-Back (F/B) Ratio:</strong>
    $$\text{F/B}_{\text{dB}} = (+18) - (-4) = \mathbf{22\text{ dB}}$$
    $$\text{F/B}_{\text{linear}} = 10^{22/10} = 10^{2.2} \approx \mathbf{158.5\times}$$</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 1 pt each for HPBW, FNBW, F/B (dB), and F/B (linear).<br><strong>Common Trap:</strong> Writing half-angle (\(14^\circ\) or \(32^\circ\)) instead of the <strong>full</strong> angular width (\(28^\circ\) or \(64^\circ\)), or adding \(-4\) instead of subtracting \(-4\) (<code>18 - (-4) = 22 dB</code>, NOT <code>14 dB</code>!).`
  },
  {
    id: "q-m4-ep-22",
    moduleId: "mod-4",
    topic: "Polar Plot Distance Misconception",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`On a polar radiation pattern plot, a point on the outer \(0\text{ dB}\) circle means the radio signal physically travels farther in space than a point on the \(-20\text{ dB}\) circle.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Directly debunked on <em>Lec 4, Slide 43</em>! A radiation pattern graphs <strong>relative power strength versus angle at the SAME observation distance</strong>—it is NOT a physical map of distance! \(0\text{ dB}\) simply means \(100\%\) of maximum radiation intensity (i.e., \(10\log_{10}(P_{\max}/P_{\max}) = 0\text{ dB}\)).`
  },
  {
    id: "q-m4-ep-23",
    moduleId: "mod-4",
    topic: "Gain vs Beamwidth Inverse Trade-Off",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Why does increasing the gain of a passive directional antenna necessarily narrow its beamwidth (<em>Lec 4, Slides 35 & 48</em>)?`,
    diagramId: null,
    options: [
      "High-gain antennas generate extra electrical power from the air",
      "Because a passive antenna cannot create power, focusing fixed power into a smaller angular cone increases intensity inside the main lobe",
      String.raw`Higher gain raises ohmic loss resistance \(R_L\), narrowing the bandwidth`,
      "Higher gain forces the antenna to switch from far field to near field"
    ],
    answerIndex: 1,
    explanation: String.raw`<strong>Correct: B.</strong> Conservation of energy! A passive antenna only <em>redistributes</em> available power—concentrating energy into a tighter beam produces higher peak intensity (gain) while reducing coverage in other directions.`
  },
  {
    id: "q-m4-ep-24",
    moduleId: "mod-4",
    topic: "Annotated Directional Polar Plot Sketch",
    type: "draw",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Sketch an annotated 2D polar radiation plot of a directional antenna pointing toward \(0^\circ\). Label ALL 8 features: <code>0 dB</code> outer ring, <code>-10 / -20 / -30 dB</code> inner rings, <strong>Main Lobe</strong>, <strong>Side Lobes</strong>, <strong>Back Lobe</strong>, <strong>Nulls</strong>, <strong>HPBW</strong> (\(-3\text{ dB}\) points), and <strong>FNBW</strong> (first nulls).`,
    diagramId: "antenna-lobe-hpbw",
    answerText: String.raw`<ul>
  <li>Draw 4 concentric circles labeled from outside inward: \(0\text{ dB}\), \(-10\text{ dB}\), \(-20\text{ dB}\), \(-30\text{ dB}\), with radial lines at \(0^\circ, 90^\circ, 180^\circ, 270^\circ\).</li>
  <li>Draw a large forward <strong>Main Lobe</strong> touching \(0\text{ dB}\) at \(0^\circ\), flanking smaller <strong>Side Lobes</strong> peaking near \(-15\text{ dB}\), deep inward pinch points reaching the center labeled <strong>Nulls</strong>, and a small rear <strong>Back Lobe</strong> at \(180^\circ\).</li>
  <li>Mark the angular arc across the main lobe at the <strong>\(-3\text{ dB}\)</strong> contour as <strong>HPBW</strong>, and the wider angular arc between the two nulls bracketing the main lobe as <strong>FNBW</strong> (<em>Lec 4, Slides 40 & 50</em>).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 0.5 pt per accurately labeled feature (8 features total).`
  },
  {
    id: "q-m4-ep-25",
    moduleId: "mod-4",
    topic: "Half-Wave Dipole Efficiency & dB Loss",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A classic half-wave dipole antenna has radiation resistance \(R_r = 73\,\Omega\) and ohmic loss resistance \(R_L = 7\,\Omega\), driven by an RMS feed current of \(I_{\text{rms}} = 3\text{ A}\). Compute: (a) \(P_{\text{rad}}\), (b) \(P_{\text{loss}}\), (c) total input power \(P_{\text{in}}\), (d) radiation efficiency \(\eta\) (%), and (e) efficiency loss in dB.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Radiated power:</strong> \(P_{\text{rad}} = I^2 R_r = 3^2 \times 73 = 9 \times 73 = \mathbf{657\text{ W}}\).</li>
  <li><strong>(b) Loss power (heat):</strong> \(P_{\text{loss}} = I^2 R_L = 3^2 \times 7 = 9 \times 7 = \mathbf{63\text{ W}}\).</li>
  <li><strong>(c) Total input power:</strong> \(P_{\text{in}} = 657 + 63 = \mathbf{720\text{ W}}\).</li>
  <li><strong>(d) Efficiency:</strong> \(\eta = \dfrac{657}{720} = \dfrac{73}{80} = 0.9125 = \mathbf{91.25\%}\).</li>
  <li><strong>(e) Efficiency in dB:</strong> \(10\log_{10}(0.9125) \approx \mathbf{-0.398\text{ dB}}\) (very small heat loss!).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 0.5–1 pt per sub-part. Note \(R_r = 73\,\Omega\) is the famous free-space input impedance resistance of a resonant half-wave dipole!`
  },
  {
    id: "q-m4-ep-26",
    moduleId: "mod-4",
    topic: "Comparing High- vs Low-Efficiency Antennas",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`From Lecture 4 Slide 52, compare two antennas both driven by \(I = 2\text{ A}\) with \(R_L = 10\,\Omega\): <strong>Antenna A</strong> has \(R_r = 50\,\Omega\) and <strong>Antenna B</strong> has \(R_r = 10\,\Omega\). Find \(P_{\text{rad}}\), \(P_{\text{loss}}\), \(P_{\text{in}}\), and \(\eta\) for both, then calculate the radiated power improvement (in <strong>dB</strong>) of Antenna A over Antenna B's efficiency.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Metric</th><th>Antenna A (\(R_r = 50\,\Omega\))</th><th>Antenna B (\(R_r = 10\,\Omega\))</th></tr></thead>
  <tbody>
    <tr><td>\(P_{\text{rad}} = I^2 R_r\)</td><td>\(4 \times 50 = 200\text{ W}\)</td><td>\(4 \times 10 = 40\text{ W}\)</td></tr>
    <tr><td>\(P_{\text{loss}} = I^2 R_L\)</td><td>\(4 \times 10 = 40\text{ W}\)</td><td>\(4 \times 10 = 40\text{ W}\)</td></tr>
    <tr><td>\(P_{\text{in}} = P_{\text{rad}} + P_{\text{loss}}\)</td><td>\(240\text{ W}\)</td><td>\(80\text{ W}\)</td></tr>
    <tr><td>Efficiency \(\eta\)</td><td>\(200/240 = \mathbf{83.3\%}\)</td><td>\(40/80 = \mathbf{50.0\%}\)</td></tr>
  </tbody>
</table>
<p><strong>Efficiency Gain (A vs. B):</strong> \(10\log_{10}\!\left(\dfrac{83.33\%}{50\%}\right) = 10\log_{10}(1.667) \approx \mathbf{+2.22\text{ dB}}\) (same input power radiates \(1.67\times\) more energy!).</p>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 2 pts for completing both columns matching <em>Lec 4, Slide 52</em>; 2 pts for dB comparison. Takeaway: higher \(R_r\) and lower \(R_L\) maximize useful radiated power!`
  },
  {
    id: "q-m4-ep-27",
    moduleId: "mod-4",
    topic: "Gain, Directivity & Efficiency (G = ηD)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 2,
    prompt: String.raw`An antenna has a directivity of \(D = 20\) (linear) and a radiation efficiency of \(\eta = 80\%\). Compute (a) the linear gain \(G = \eta D\), and (b) both directivity and gain in dBi.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Linear Gain:</strong> \(G = \eta \cdot D = 0.80 \times 20 = \mathbf{16}\).</li>
  <li><strong>(b) In dBi:</strong>
    $$D_{\text{dBi}} = 10\log_{10}(20) \approx \mathbf{13.01\text{ dBi}}$$
    $$G_{\text{dBi}} = 10\log_{10}(16) \approx \mathbf{12.04\text{ dBi}}$$
    <em>Check:</em> \(10\log_{10}(0.8) = -0.97\text{ dB}\), and \(13.01 - 0.97 = 12.04\text{ dBi}\;\checkmark\).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (2 pts):</strong> Realized gain is ALWAYS \(\le\) directivity because practical ohmic losses reduce \(\eta < 1\). Only an ideal lossless antenna (\(\eta = 100\%\)) has \(G = D\)!`
  },
  {
    id: "q-m4-ep-28",
    moduleId: "mod-4",
    topic: "Antenna Bandwidth & Fractional Bandwidth",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`A wideband cellular antenna (<em>Lec 4, Slide 53</em>) operates cleanly from \(F_L = 700\text{ MHz}\) to \(F_H = 2.5\text{ GHz}\). Find: (a) absolute bandwidth \(BW = F_H - F_L\), (b) center frequency \(F_c = (F_H + F_L)/2\), and (c) fractional bandwidth \(BW / F_c\) (in %).`,
    diagramId: null,
    answerText: String.raw`Convert units consistently (\(F_L = 0.7\text{ GHz},\; F_H = 2.5\text{ GHz}\)):
<ul>
  <li><strong>(a) Absolute Bandwidth:</strong> \(BW = 2.5 - 0.7 = \mathbf{1.8\text{ GHz} = 1{,}800\text{ MHz}}\).</li>
  <li><strong>(b) Center Frequency:</strong> \(F_c = \dfrac{2.5 + 0.7}{2} = \mathbf{1.6\text{ GHz}}\).</li>
  <li><strong>(c) Fractional Bandwidth:</strong> \(\dfrac{1.8}{1.6} \times 100\% = \mathbf{112.5\%}\) (ultra-wideband!).</li>
</ul>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> 1 pt each. <strong>Common Trap:</strong> Subtracting \(2.5 - 700\) without converting MHz to GHz! Outside \([F_L, F_H]\), antenna reactance grows too large, hurting efficiency and risking PA damage from reflections.`
  },
  {
    id: "q-m4-ep-29",
    moduleId: "mod-4",
    topic: "2.4 GHz vs 5 GHz Wi-Fi Sizing (Slide 27 Trap)",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Calculate the <strong>true physical values</strong> of wavelength (\(\lambda\)), full-wave dipole (\(\lambda\)), half-wave dipole (\(\lambda/2\)), and quarter-wave monopole (\(\lambda/4\)) for dual-band Wi-Fi at <strong>\(2.4\text{ GHz}\)</strong> and <strong>\(5\text{ GHz}\)</strong>. Also identify the exact error printed on Lecture 4 Slide 27.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Parameter</th><th>Wi-Fi 2.4 GHz (TRUE)</th><th>Wi-Fi 5 GHz (TRUE)</th><th>Slide 27 Printed 2.4 GHz (ERROR!)</th></tr></thead>
  <tbody>
    <tr><td>Wavelength (\(\lambda = c/f\))</td><td>\(\mathbf{0.125\text{ m}}\) (\(12.5\text{ cm}\))</td><td>\(\mathbf{0.060\text{ m}}\) (\(6.0\text{ cm}\))</td><td>\(0.125\text{ m}\) (correct)</td></tr>
    <tr><td>Full-wave Dipole (\(k=1\))</td><td>\(\mathbf{0.125\text{ m}}\) (\(12.5\text{ cm}\))</td><td>\(\mathbf{0.060\text{ m}}\) (\(6.0\text{ cm}\))</td><td>\(0.25\text{ m}\) (wrong: \(2\lambda\)!)</td></tr>
    <tr><td>Half-wave Dipole (\(k=0.5\))</td><td>\(\mathbf{0.0625\text{ m}}\) (\(6.25\text{ cm}\))</td><td>\(\mathbf{0.030\text{ m}}\) (\(3.0\text{ cm}\))</td><td>\(0.125\text{ m}\) (wrong: \(\lambda\)!)</td></tr>
    <tr><td>Quarter-wave Monopole (\(k=0.25\))</td><td>\(\mathbf{0.03125\text{ m}}\) (\(3.125\text{ cm}\))</td><td>\(\mathbf{0.015\text{ m}}\) (\(1.5\text{ cm}\))</td><td>\(0.0625\text{ m}\) (wrong: \(\lambda/2\)!)</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (4 pts):</strong> 1.5 pts for 2.4 GHz column, 1.5 pts for 5 GHz column, 1 pt for flagging Slide 27's doubled-row erratum (which directly caused a student mistake on Final 2024–2025 MCQ 16!).`
  },
  {
    id: "q-m4-ep-30",
    moduleId: "mod-4",
    topic: "Linear vs Circular vs Elliptical Polarization",
    type: "compare",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Compare the three types of EM wave polarization from Lecture 4 Slide 54: <strong>Linear</strong>, <strong>Circular</strong>, and <strong>Elliptical</strong> (path of \(\mathbf{E}\)-vector, sub-types, alignment sensitivity, and applications).`,
    diagramId: "antenna-polarization",
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Polarization</th><th>\(\mathbf{E}\)-Vector Path</th><th>Sub-types</th><th>Alignment Sensitivity &amp; Uses</th></tr></thead>
  <tbody>
    <tr><td><strong>Linear</strong></td><td>Oscillates in a single fixed plane</td><td>Vertical, Horizontal (or slant \(\pm 45^\circ\))</td><td>Very sensitive to rotation (\(90^\circ\) = total loss). TV, FM/AM, cellular dipoles, Wi-Fi</td></tr>
    <tr><td><strong>Circular</strong></td><td>Constant-magnitude tip traces a circle/helix</td><td>RHCP (Right-Hand), LHCP (Left-Hand)</td><td>Robust to orientation rotation (only \(3\text{ dB}\) loss to linear!). Satellites, GPS, helical antennas</td></tr>
    <tr><td><strong>Elliptical</strong></td><td>Tip rotates with varying magnitude tracing an ellipse</td><td>CW / CCW tilted ellipses (general case)</td><td>Most general form (linear &amp; circular are special cases); occurs in reflections &amp; real imperfect antennas</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<strong>Rubric (3 pts):</strong> 1 pt per polarization type referencing \(\mathbf{E}\)-vector trajectory and matching rule (<em>Lec 4, Slide 54</em>).`
  },
  {
    id: "q-m4-ep-31",
    moduleId: "mod-4",
    topic: "Cross-Polarization Mismatch Loss",
    type: "mcq",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`In ideal free space (no reflections), a vertically polarized transmitter sends a wave directly to a horizontally polarized receiving dipole (\(90^\circ\) polarization mismatch). What happens to the received signal power?`,
    diagramId: "antenna-polarization",
    options: [
      String.raw`It doubles (\(+3\text{ dB}\))`,
      String.raw`It drops by half (\(-3\text{ dB}\))`,
      String.raw`It remains unchanged (\(0\text{ dB}\))`,
      "It theoretically drops to zero (complete loss)"
    ],
    answerIndex: 3,
    explanation: String.raw`<strong>Correct: D (Theoretically drops to zero).</strong> Polarization loss follows \(\cos^2\psi\), where \(\psi\) is the angle between Tx and Rx \(\mathbf{E}\)-vectors: at \(\psi = 90^\circ\), \(\cos^2(90^\circ) = 0\)! (That's why matching polarization maximizes power, <em>Lec 4, Slide 54</em>; \(-3\text{ dB}\) occurs at \(\psi = 45^\circ\) or linear-to-circular!)`
  },
  {
    id: "q-m4-ep-32",
    moduleId: "mod-4",
    topic: "Radiation Resistance Concept Trap",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Radiation resistance (\(R_r\)) is a physical resistor soldered inside an antenna that dissipates RF power as heat.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<strong>False.</strong> Directly highlighted on <em>Lec 4, Slide 51</em>: "\(R_r\) is NOT a physical hot resistor; it is an equivalent circuit concept for radiated power" (\(P_{\text{rad}} = I_{\text{rms}}^2 R_r\)). It is <strong>loss resistance \(R_L\)</strong> that represents ohmic heat waste!`
  }
);
