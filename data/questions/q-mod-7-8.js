/* CSD441 Mobile Communication Systems — Question Bank: Modules 7 & 8
 * Covers:
 *   - Module 7: Diversity Techniques & SIMO (56 Qs: 8 Old Final + 48 Extra Practice)
 *   - Module 8: MIMO, Alamouti STC, Beamforming, OFDM & Wi-Fi 802.11 (68 Qs: 15 Old Final + 53 Extra Practice)
 * Total: 124 questions (all 23 extracted past-exam questions + 101 Extra Practice)
 * Note: Testbanks (MCQs -for Training.pdf & TB.pdf) have ZERO questions for Modules 5–8!
 */
window.CSD441_DATA.questions.push(
  // =========================================================================
  // MODULE 7 — PART A: REAL OLD FINAL QUESTIONS (8 Qs: q-m7-001 .. q-m7-008)
  // =========================================================================
  {
    id: "q-m7-001",
    moduleId: "mod-7",
    topic: "Time Diversity",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 53)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Time Diversity improves signal reliability by:`,
    diagramId: null,
    options: [
      String.raw`Transmitting over different frequencies`,
      String.raw`Using higher transmission power`,
      String.raw`Transmitting the same data at different time intervals`,
      String.raw`Reducing the symbol rate`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Transmitting the same data at different time intervals.</strong></p>
<ul>
  <li><strong>C (Right):</strong> Time diversity sends or recovers replicas of the same information separated by more than the coherence time (\(\Delta t \gt T_c\)), so a short fade or burst error does not destroy every copy (Lec 7, Slides 27 &amp; 30).</li>
  <li><strong>A (Wrong):</strong> That describes <em>frequency</em> diversity (\(\Delta f \gt B_c\)).</li>
  <li><strong>B (Wrong):</strong> Raising transmit power increases average SNR, not diversity order; a deep fade of \(20\text{–}30\text{ dB}\) can still break a single path.</li>
  <li><strong>D (Wrong):</strong> Lowering symbol rate fights ISI by making \(T_s \gt \sigma_\tau\), rather than creating time-separated replicas.</li>
</ul>`
  },
  {
    id: "q-m7-002",
    moduleId: "mod-7",
    topic: "Diversity Fundamentals",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 25)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Diversity core idea:`,
    diagramId: null,
    options: [
      String.raw`Increase power`,
      String.raw`Send replicas via independent fading paths`,
      String.raw`Reduce modulation`,
      String.raw`Use wider bandwidth`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Send replicas via independent fading paths.</strong></p>
<ul>
  <li><strong>B (Right):</strong> Diversity combats deep fades by providing multiple <em>independently fading</em> copies of the same signal so that at least one branch maintains usable SNR (Lec 7, Slide 14).</li>
  <li><strong>A (Wrong):</strong> Boosting power wastes energy and does not change the fading slope of \(P_{\text{fail}} \propto 1/\text{SNR}^L\).</li>
  <li><strong>C (Wrong):</strong> Lower-order modulation improves noise tolerance (e.g., BPSK vs 64-QAM) but is not diversity.</li>
  <li><strong>D (Wrong):</strong> Wider bandwidth alone can actually cause frequency-selective fading and ISI unless combined with diversity/equalization/OFDM.</li>
</ul>`
  },
  {
    id: "q-m7-003",
    moduleId: "mod-7",
    topic: "Multipath vs Diversity",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 26)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Multipath is:`,
    diagramId: null,
    options: [
      String.raw`Controlled`,
      String.raw`Coding`,
      String.raw`Routing technique`,
      String.raw`Uncontrolled natural phenomenon`
    ],
    answerIndex: 3,
    explanation: String.raw`<p><strong>Correct: D) Uncontrolled natural phenomenon.</strong></p>
<p>Directly lifted from <strong>Lec 7, Slide 15</strong>: <em>&ldquo;Multipath is what the environment does to a signal. Diversity is what the system architect does about it.&rdquo;</em></p>
<ul>
  <li><strong>D (Right):</strong> Multipath is an environmental propagation effect caused by reflections/scattering — naturally occurring and not under user control.</li>
  <li><strong>A (Wrong):</strong> <em>Diversity</em> is controlled/engineered, not multipath.</li>
  <li><strong>B &amp; C (Wrong):</strong> Multipath is a physical radio channel impairment, neither channel coding nor network-layer routing.</li>
</ul>`
  },
  {
    id: "q-m7-004",
    moduleId: "mod-7",
    topic: "Multipath vs Diversity",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 27)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Diversity paths are:`,
    diagramId: null,
    options: [
      String.raw`Natural`,
      String.raw`Environment-dependent`,
      String.raw`Intentionally designed`,
      String.raw`Only for 5G`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Intentionally designed.</strong></p>
<p>Paired directly with <code>MCQ 26</code> from <strong>Lec 7, Slide 15</strong> — professor Dr. Hassan Al-Mahdi loves placing mirror/opposite questions right next to each other!</p>
<ul>
  <li><strong>C (Right):</strong> Diversity branches (spaced antennas, separated carriers, interleavers, orthogonal polarizations) are intentionally engineered by the system designer to experience independent fading.</li>
  <li><strong>A &amp; B (Wrong):</strong> These describe uncontrolled multipath propagation.</li>
  <li><strong>D (Wrong):</strong> Diversity is used across nearly all wireless systems (2G GSM, 3G, 4G LTE, Wi-Fi, 5G, satellite).</li>
</ul>`
  },
  {
    id: "q-m7-005",
    moduleId: "mod-7",
    topic: "Diversity Order & Outage Probability",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 28)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 0.5,
    prompt: String.raw`Increasing diversity order \(L\):`,
    diagramId: null,
    options: [
      String.raw`Increases failure`,
      String.raw`Decreases success`,
      String.raw`Reduces failure \(p^L\)`,
      String.raw`Reduces throughput`
    ],
    answerIndex: 2,
    explanation: String.raw`<div class="callout callout-trap"><strong>Student Exam Trap Warning:</strong> On the scanned Final 2025-2026 paper, the student mistakenly circled <strong>A (Increases failure)</strong>! Remember \(0 \le p \le 1\): raising a fraction to a higher power makes it <em>exponentially smaller</em> (e.g., \(0.1^1 = 0.1\), \(0.1^2 = 0.01\), \(0.1^4 = 0.0001\)).</div>
<p><strong>Correct: C) Reduces failure \(p^L\).</strong></p>
<ul>
  <li>With \(L\) independent branches each fading with probability \(p\), outage occurs only when <em>all</em> \(L\) branches fail simultaneously: \(P_{\text{failure}} = p^L\) and \(P_{\text{success}} = 1 - p^L\) (Lec 7, Slide 17).</li>
  <li><strong>A &amp; B (Wrong):</strong> Exact opposites of how diversity behaves.</li>
  <li><strong>D (Wrong):</strong> Diversity improves link reliability and reduces retransmissions rather than inherently reducing throughput.</li>
</ul>`
  },
  {
    id: "q-m7-006",
    moduleId: "mod-7",
    topic: "Rayleigh Deep Fade Probability",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 29)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 0.5,
    prompt: String.raw`In Rayleigh fading, deep fade probability \(p \approx\):`,
    diagramId: null,
    options: [
      String.raw`\(\text{SNR}\)`,
      String.raw`\(1/\text{SNR}\)`,
      String.raw`\(\text{SNR}^2\)`,
      String.raw`\(\log(\text{SNR})\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) \(1/\text{SNR}\).</strong></p>
<p>From <strong>Lec 7, Slide 19</strong>, in a Rayleigh fading channel (high-SNR approximation, linear scale):</p>
<div class="math-block">$$p \approx \frac{1}{\text{SNR}} \quad \Longrightarrow \quad \text{BER} \propto p^L \approx \frac{1}{\text{SNR}^L}$$</div>
<ul>
  <li><strong>B (Right):</strong> Higher SNR linearly reduces the single-branch deep-fade probability; with \(L\)-branch independent diversity it falls as \(1/\text{SNR}^L\).</li>
  <li><strong>A, C, D (Wrong):</strong> All increase with SNR — physically impossible because better signal quality must lower outage probability!</li>
</ul>`
  },
  {
    id: "q-m7-007",
    moduleId: "mod-7",
    topic: "Frequency Diversity",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 30)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 0.5,
    prompt: String.raw`If \(\Delta f\) is the gap between channels, then frequency diversity is effective when:`,
    diagramId: null,
    options: [
      String.raw`\(\Delta f \lt B_c\)`,
      String.raw`\(\Delta f = 0\)`,
      String.raw`\(\Delta f \gt B_c\)`,
      String.raw`\(\Delta f\) small`
    ],
    answerIndex: 2,
    explanation: String.raw`<div class="callout callout-trap"><strong>Student Exam Trap Warning:</strong> On the scanned Final 2025-2026 paper, the student mistakenly circled <strong>A (\(\Delta f \lt B_c\))</strong>! Inside one coherence bandwidth \(B_c\), the channel fades <em>together</em> (correlated). To get independent fading, you must jump <strong>outside</strong> \(B_c\): \(\Delta f \gt B_c\)!</div>
<p><strong>Correct: C) \(\Delta f \gt B_c\).</strong></p>
<ul>
  <li><strong>C (Right):</strong> Separating carriers by more than the coherence bandwidth (\(\Delta f \gt B_c\)) guarantees uncorrelated fading across replicas (Lec 7, Slides 28–29).</li>
  <li><strong>A, B, D (Wrong):</strong> If carriers lie within \(B_c\) (\(\Delta f \lt B_c\)), a single deep fade wipes out <em>both</em> carriers simultaneously.</li>
</ul>`
  },
  {
    id: "q-m7-008",
    moduleId: "mod-7",
    topic: "Diversity Fundamentals",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 33)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Diversity improves communication by:`,
    diagramId: null,
    options: [
      String.raw`Increasing antenna size`,
      String.raw`Reducing spectral efficiency`,
      String.raw`Mitigating fading`,
      String.raw`Reducing power`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Mitigating fading.</strong></p>
<ul>
  <li><strong>C (Right):</strong> The primary goal of wireless diversity is combating multipath fading to lower outage probability and BER (Lec 7, Slide 16).</li>
  <li><strong>A (Wrong):</strong> Antenna size is governed by wavelength (\(L \propto \lambda = c/f\)), not diversity.</li>
  <li><strong>B (Wrong):</strong> Reducing spectral efficiency is a <em>cost/drawback</em> of naive repetition, not an improvement.</li>
  <li><strong>D (Wrong):</strong> Diversity improves link reliability (though higher reliability can indirectly save retransmission/margin power, its direct mechanism is mitigating fading).</li>
</ul>`
  },

  // =========================================================================
  // MODULE 7 — PART B: EXTRA PRACTICE (48 Qs: q-m7-009 .. q-m7-056)
  // =========================================================================
  // --- Topic 1: Wave Phase, Path Length & Interference (q-m7-009 .. q-m7-018)
  {
    id: "q-m7-009",
    moduleId: "mod-7",
    topic: "Wave Phase & Path Length",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slide 7)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`On a unit-amplitude sinusoidal wave \(\sin(\phi)\), a point sits at phase \(\phi = 135^\circ\) (\(0.75\pi\text{ rad}\)). What is its amplitude, and at what phase does this exact same point repeat in the <em>next</em> cycle?`,
    diagramId: null,
    options: [
      String.raw`Amplitude \(+0.5\), repeats at \(315^\circ\)`,
      String.raw`Amplitude \(+0.707\), repeats at \(495^\circ\)`,
      String.raw`Amplitude \(-0.707\), repeats at \(495^\circ\)`,
      String.raw`Amplitude \(+0.707\), repeats at \(225^\circ\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Amplitude \(+0.707\), repeats at \(495^\circ\).</strong></p>
<ul>
  <li>\(\sin(135^\circ) = \sqrt{2}/2 \approx +0.707\) (between the \(90^\circ\) peak of \(+1\) and the \(180^\circ\) zero crossing, heading down).</li>
  <li>One full cycle is \(360^\circ = 2\pi\text{ rad}\), so the same phase repeats at \(135^\circ + 360^\circ = 495^\circ\) (and \(855^\circ\) in cycle 3).</li>
  <li><strong>C (Wrong):</strong> Sign error — sine is positive in Quadrant II (\(90^\circ\text{–}180^\circ\)).</li>
  <li><strong>A &amp; D (Wrong):</strong> Confuse \(\sin(135^\circ)\) with \(0.5\) or forget to add \(360^\circ\).</li>
</ul>`
  },
  {
    id: "q-m7-010",
    moduleId: "mod-7",
    topic: "Multipath Interference",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slide 9)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Two equal-amplitude, same-frequency waves arrive at a receiver via two paths differing by \(\Delta L = L_2 - L_1\). Assuming no extra reflection phase shift, which set of extra path lengths causes complete <strong>destructive</strong> interference?`,
    diagramId: null,
    options: [
      String.raw`\(0,\; \lambda,\; 2\lambda,\; 3\lambda\)`,
      String.raw`\(0.25\lambda,\; 1.25\lambda,\; 2.25\lambda\)`,
      String.raw`\(0.5\lambda,\; 1.5\lambda,\; 2.5\lambda\)`,
      String.raw`\(0.75\lambda,\; 2\lambda,\; 4\lambda\)`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) \(0.5\lambda,\; 1.5\lambda,\; 2.5\lambda\).</strong></p>
<p>Using \(\Delta\phi = 2\pi \Delta L / \lambda\):</p>
<ul>
  <li><strong>C (Right):</strong> Odd half-integer multiples \((n + \tfrac{1}{2})\lambda\) produce \(\Delta\phi = 180^\circ, 540^\circ, 900^\circ \equiv 180^\circ\), so peaks meet troughs and equal waves cancel to \(0\).</li>
  <li><strong>A (Wrong):</strong> Integer multiples \(n\lambda\) give \(\Delta\phi = 0^\circ \pmod{360^\circ}\) &rarr; <em>constructive</em> interference (amplitude \(2A\)).</li>
  <li><strong>B (Wrong):</strong> Quarter-wavelength offsets give \(\Delta\phi = 90^\circ\) &rarr; <em>intermediate</em> interference (amplitude \(\sqrt{2}A \approx 1.414A\)).</li>
</ul>`
  },
  {
    id: "q-m7-011",
    moduleId: "mod-7",
    topic: "Wave Phase & Path Length",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slides 10–11)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A transmitter radiates a wave of wavelength \(\lambda = 2\text{ m}\). The direct path to a receiver has length \(L_1 = 10\text{ m}\). Each incoming wave has equal amplitude \(A\) and zero reflection phase shift. Compute the number of cycles on each path, \(\Delta L\), phase difference \(\Delta\phi\) (in radians and degrees), interference type, and resultant amplitude when the reflected path is:<br>(a) \(L_2 = 10.5\text{ m}\)<br>(b) \(L_2 = 11.0\text{ m}\)<br>(c) \(L_2 = 12.0\text{ m}\)`,
    diagramId: null,
    answerText: String.raw`<p>Reference path cycles: \(L_1 / \lambda = 10 / 2 = \mathbf{5.0\text{ cycles}}\). Use \(\Delta\phi = \frac{2\pi\Delta L}{\lambda} = 360^\circ \frac{\Delta L}{\lambda}\) and resultant amplitude \(A_{\text{res}} = 2A\left|\cos\left(\frac{\Delta\phi}{2}\right)\right|\).</p>
<table class="data-table">
  <thead><tr><th>Case</th><th>\(L_2/\lambda\)</th><th>\(\Delta L\)</th><th>\(\Delta\phi\) (rad / deg)</th><th>Interference</th><th>Resultant Amp</th></tr></thead>
  <tbody>
    <tr><td>(a) \(L_2=10.5\text{ m}\)</td><td>\(5.25\)</td><td>\(0.5\text{ m}=0.25\lambda\)</td><td>\(0.5\pi\text{ rad}\) / \(90^\circ\)</td><td>Intermediate (quadrature)</td><td>\(\sqrt{2}A \approx \mathbf{1.414A}\)</td></tr>
    <tr><td>(b) \(L_2=11.0\text{ m}\)</td><td>\(5.50\)</td><td>\(1.0\text{ m}=0.50\lambda\)</td><td>\(\pi\text{ rad}\) / \(180^\circ\)</td><td>Destructive</td><td>\(\mathbf{0}\)</td></tr>
    <tr><td>(c) \(L_2=12.0\text{ m}\)</td><td>\(6.00\)</td><td>\(2.0\text{ m}=1.00\lambda\)</td><td>\(2\pi\text{ rad}\) / \(360^\circ\)</td><td>Constructive</td><td>\(\mathbf{2A}\)</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark for reference cycles and formula setup; 1 mark per case (a, b, c) with correct \(\Delta\phi\), interference classification, and resultant amplitude. Common error: comparing \(L_1\) alone instead of \(\Delta L = L_2 - L_1\).</p>`
  },
  {
    id: "q-m7-012",
    moduleId: "mod-7",
    topic: "Wave Phase & Path Length",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slide 8)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A \(2.4\text{ GHz}\) Wi-Fi signal arrives at a receiver via a direct path \(L_1 = 20\text{ m}\) and a reflected path \(L_2\). Find the wavelength \(\lambda\), then calculate \(\Delta\phi\) and the resultant amplitude (in terms of \(A\)) for:<br>(a) \(L_2 = 20.0625\text{ m}\)<br>(b) \(L_2 = 20.03125\text{ m}\)`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Wavelength:</strong></p>
<div class="math-block">$$\lambda = \frac{c}{f} = \frac{3\times 10^8}{2.4\times 10^9} = \mathbf{0.125\text{ m} = 12.5\text{ cm}}$$</div>
<p><strong>Step 2 — Case (a):</strong> \(\Delta L = 0.0625\text{ m} = 0.5\lambda\).</p>
<div class="math-block">$$\Delta\phi = \frac{2\pi(0.0625)}{0.125} = \pi\text{ rad} = \mathbf{180^\circ} \;\Longrightarrow\; \textbf{Destructive: } A_{\text{res}} = \mathbf{0}$$</div>
<p><strong>Step 3 — Case (b):</strong> \(\Delta L = 0.03125\text{ m} = 0.25\lambda\).</p>
<div class="math-block">$$\Delta\phi = \frac{2\pi(0.03125)}{0.125} = \frac{\pi}{2}\text{ rad} = \mathbf{90^\circ} \;\Longrightarrow\; \textbf{Intermediate: } A_{\text{res}} = \sqrt{2}A \approx \mathbf{1.414A}$$</div>`,
    explanation: String.raw`<p><strong>Key Exam Insight:</strong> At \(2.4\text{ GHz}\), just a <strong>\(6.25\text{ cm}\)</strong> path difference flips a signal from peak constructive reinforcement (\(2A\)) straight into complete destructive cancellation (\(0\))! Remember \(\lambda(2.4\text{ GHz}) = 0.125\text{ m}\) — it appeared <strong>5 times</strong> across past papers.</p>`
  },
  {
    id: "q-m7-013",
    moduleId: "mod-7",
    topic: "Wave Phase & Path Length",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A \(5\text{ GHz}\) wireless link experiences two equal-amplitude multipath waves, each of amplitude \(A = 3\text{ V}\).<br>(a) Find the wavelength \(\lambda\).<br>(b) Find the smallest <em>nonzero</em> \(\Delta L\) causing destructive interference and the smallest nonzero \(\Delta L\) causing constructive interference.<br>(c) If \(\Delta L = 0.045\text{ m}\), calculate \(\Delta\phi\) and the resultant voltage amplitude.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Wavelength:</strong> \(\lambda = \dfrac{3\times 10^8}{5\times 10^9} = \mathbf{0.06\text{ m} = 6\text{ cm}}\).</p>
<p><strong>(b) Smallest nonzero \(\Delta L\):</strong></p>
<ul>
  <li>Destructive (\(\Delta L = \lambda/2\)): \(\Delta L = 0.06 / 2 = \mathbf{0.03\text{ m} = 3\text{ cm}}\).</li>
  <li>Constructive (\(\Delta L = \lambda\)): \(\Delta L = \mathbf{0.06\text{ m} = 6\text{ cm}}\).</li>
</ul>
<p><strong>(c) At \(\Delta L = 0.045\text{ m}\):</strong></p>
<div class="math-block">$$\Delta\phi = 360^\circ \times \frac{0.045}{0.06} = \mathbf{270^\circ} \;\left(\frac{3\pi}{2}\text{ rad}\right)$$</div>
<div class="math-block">$$A_{\text{res}} = 2A\left|\cos\left(\frac{270^\circ}{2}\right)\right| = 2(3)\left|\cos(135^\circ)\right| = 6(0.7071) = \mathbf{4.243\text{ V}} \quad (= 3\sqrt{2}\text{ V})$$</div>`,
    explanation: String.raw`<p>Note that \(270^\circ \equiv -90^\circ\) is a quadrature phase shift, just like \(90^\circ\), so the amplitude is \(\sqrt{2}A = 3\sqrt{2} \approx 4.243\text{ V}\).</p>`
  },
  {
    id: "q-m7-014",
    moduleId: "mod-7",
    topic: "Multipath Interference",
    type: "tf",
    source: "Extra Practice (Lec 7, Slide 9)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> Two equal-amplitude, same-frequency waves with a path-length difference of \(\Delta L = 2.5\lambda\) produce constructive interference with resultant amplitude \(2A\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> \(\Delta L = 2.5\lambda\) gives \(\Delta\phi = 2\pi(2.5) = 5\pi \equiv \pi = 180^\circ\). Because the fractional part is \(0.5\lambda\), the two waves arrive out of phase and cancel completely (<strong>destructive</strong> interference, resultant \(= 0\)). Constructive interference occurs at integer multiples (\(2\lambda, 3\lambda, \dots\)).</p>`
  },
  {
    id: "q-m7-015",
    moduleId: "mod-7",
    topic: "Multipath Interference",
    type: "tf",
    source: "Extra Practice (Lec 7, Slide 9)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> Two equal-amplitude waves of amplitude \(A\) separated by \(\Delta L = \lambda/4\) (\(\Delta\phi = 90^\circ\)) combine to an intermediate amplitude of \(\sqrt{2}A \approx 1.414A\).`,
    diagramId: null,
    answerBool: true,
    explanation: String.raw`<p><strong>True.</strong> Directly from <strong>Lec 7, Slide 9</strong>: at \(\Delta L = 0.25\lambda = \lambda/4\), the waves are in quadrature (\(\Delta\phi = 90^\circ\)), so \(A_{\text{res}} = \sqrt{A^2 + A^2} = \sqrt{2}A \approx 1.414A\) — neither full addition (\(2A\)) nor cancellation (\(0\)).</p>`
  },
  {
    id: "q-m7-016",
    moduleId: "mod-7",
    topic: "Wave Phase & Path Length",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 2,
    prompt: String.raw`Two equal-amplitude waves with \(A = 1\text{ V}\) and wavelength \(\lambda = 1.5\text{ m}\) arrive with path difference \(\Delta L = 0.5\text{ m}\). Find \(\Delta\phi\) and the resultant amplitude \(A_{\text{res}}\).`,
    diagramId: null,
    answerText: String.raw`<div class="math-block">$$\Delta\phi = 360^\circ \times \frac{0.5}{1.5} = \mathbf{120^\circ} \quad \left(\frac{2\pi}{3}\text{ rad}\right)$$</div>
<div class="math-block">$$A_{\text{res}} = 2A\left|\cos\left(\frac{\Delta\phi}{2}\right)\right| = 2(1)\cos(60^\circ) = 2(0.5) = \mathbf{1.0\text{ V}}$$</div>
<p>Even though two \(1\text{ V}\) waves arrive, partial cancellation leaves only \(1.0\text{ V}\) (equal to a single wave!).</p>`,
    explanation: String.raw`<p>This tests the general phasor sum formula \(A_{\text{res}} = 2A|\cos(\Delta\phi/2)|\) beyond just \(0^\circ, 90^\circ, 180^\circ\). At \(120^\circ\), \(\cos(60^\circ)=0.5\), so \(A_{\text{res}} = A\).</p>`
  },
  {
    id: "q-m7-017",
    moduleId: "mod-7",
    topic: "Space Diversity",
    type: "short",
    source: "Extra Practice (Lec 7, Slide 38)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`Explain why a deep multipath fade can be \(20\text{–}30\text{ dB}\) below the normal signal level regardless of transmit power, yet moving a mobile antenna by just half a wavelength (\(\lambda/2\)) can restore a strong signal.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>Cause of deep fade:</strong> Direct and reflected copies arrive with different delays and phases. When they combine out of phase (\(\Delta\phi \approx 180^\circ\)), they nearly cancel each other, plunging the received signal \(20\text{–}30\text{ dB}\) below nominal.</li>
  <li><strong>Why transmit power fails:</strong> Raising \(P_t\) scales <em>both</em> the direct and reflected waves equally, so their destructive ratio stays the same at that exact location (you still sit in a null).</li>
  <li><strong>Why moving \(\lambda/2\) fixes it:</strong> A fade is strictly <em>local in space</em>. Shifting position by \(\lambda/2\) changes the relative path lengths by a fraction of a wavelength, rotating \(\Delta\phi\) by up to \(180^\circ\) from destructive cancellation into constructive reinforcement.</li>
</ul>`,
    explanation: String.raw`<p><strong>Rubric (3 marks):</strong> 1 mark for destructive phase cancellation; 1 mark for why location-specific nulls persist when increasing power; 1 mark for spatial locality / \(\lambda/2\) phase shift.</p>`
  },
  {
    id: "q-m7-018",
    moduleId: "mod-7",
    topic: "Wave Phase & Path Length",
    type: "draw",
    source: "Extra Practice (Lec 7, Slides 10–11)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Sketch two aligned spatial snapshot sine waves for \(\lambda = 2\text{ m}\) along a horizontal distance axis from \(0\text{ m}\) to \(12\text{ m}\): one for path \(L_1 = 10\text{ m}\) and one for path \(L_2 = 11\text{ m}\). Clearly label the cycle counts, the extra \(1\text{ m}\) half-cycle, and a small time-domain receiver inset showing the resulting interference.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required drawing elements:</strong></p>
<ol>
  <li><strong>Shared distance axis:</strong> Ticks at \(0, 2, 4, 6, 8, 10, 12\text{ m}\) (each \(2\text{ m}\) interval = 1 complete sine cycle).</li>
  <li><strong>Top wave (\(L_1 = 10\text{ m}\)):</strong> Draw <strong>5 complete cycles</strong> ending cleanly at \(x = 10\text{ m}\) on a zero crossing.</li>
  <li><strong>Bottom wave (\(L_2 = 11\text{ m}\)):</strong> Draw <strong>5.5 complete cycles</strong> ending at \(x = 11\text{ m}\); shade the extra \(10\text{–}11\text{ m}\) region and label <em>&ldquo;Extra \(1\text{ m} = 0.5\lambda = 180^\circ\)&rdquo;</em>.</li>
  <li><strong>Receiver time-domain inset:</strong> Draw two equal-amplitude sine waves shifted by \(180^\circ\) (peaks aligned with troughs) labeled <em>&ldquo;Destructive: Result \(= 0\)&rdquo;</em>.</li>
</ol>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark per wave having exact cycle count (5 vs 5.5), 1 mark for labeling \(\Delta L = 1\text{ m} = \lambda/2\), 1 mark for receiver \(180^\circ\) out-of-phase cancellation inset.</p>`
  },

  // --- Topic 2: Diversity Intuition, Outage Probability & BER (q-m7-019 .. q-m7-027)
  {
    id: "q-m7-019",
    moduleId: "mod-7",
    topic: "Diversity Intuition",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slide 12)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In the coin-toss diversity analogy from Lecture 7, flipping 4 fair independent coins gives what probability of obtaining <strong>at least one Head</strong>?`,
    diagramId: null,
    options: [
      String.raw`\(50\%\) (\(1/2\))`,
      String.raw`\(75\%\) (\(3/4\))`,
      String.raw`\(87.5\%\) (\(7/8\))`,
      String.raw`\(93.75\%\) (\(15/16\))`
    ],
    answerIndex: 3,
    explanation: String.raw`<p><strong>Correct: D) \(93.75\%\) (\(15/16\)).</strong></p>
<ul>
  <li>Each coin fails (Tails) with \(p = 0.5\). All 4 fail only for \(\{T,T,T,T\}\), which has probability \(0.5^4 = 1/16 = 6.25\%\).</li>
  <li>Therefore \(P(\text{at least one H}) = 1 - 1/16 = 15/16 = \mathbf{93.75\%}\).</li>
  <li>Compare: 1 coin \(= 50\%\), 2 coins \(= 75\%\), 3 coins \(= 87.5\%\), 4 coins \(= 93.75\%\) (Lec 7, Slide 12).</li>
</ul>`
  },
  {
    id: "q-m7-020",
    moduleId: "mod-7",
    topic: "Multipath vs Diversity",
    type: "compare",
    source: "Extra Practice (Lec 7, Slide 15)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`Compare <strong>Multipath</strong> and <strong>Diversity</strong> across Nature, Control, Typical Effect, and Purpose.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Dimension</th><th>Multipath</th><th>Diversity</th></tr></thead>
  <tbody>
    <tr><td><strong>Nature</strong></td><td>Environmental propagation effect</td><td>Intentional reliability technique</td></tr>
    <tr><td><strong>Control</strong></td><td>Naturally occurring; uncontrolled</td><td>Created intentionally by system design</td></tr>
    <tr><td><strong>Typical Effect</strong></td><td>Often harmful: fading, distortion, ISI</td><td>Generally beneficial: combats fading, boosts SNR</td></tr>
    <tr><td><strong>Purpose</strong></td><td>Fundamental channel impairment</td><td>Engineered to improve link reliability</td></tr>
  </tbody>
</table>
<p><strong>One-line summary:</strong> Multipath is what the environment does to a signal; diversity is what the system architect does about it.</p>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark for each correctly contrasted row (Nature, Control, Effect, Purpose). Notice this exact table directly produced <code>MCQ 26</code> and <code>MCQ 27</code> on Final 2025-2026!</p>`
  },
  {
    id: "q-m7-021",
    moduleId: "mod-7",
    topic: "Diversity Goals",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slide 16)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which of the following is <strong>NOT</strong> one of the six key goals of diversity listed in Lecture 7?`,
    diagramId: null,
    options: [
      String.raw`Improve signal reliability and reduce deep fades`,
      String.raw`Reduce Bit Error Rate (BER)`,
      String.raw`Increase multipath delay spread to create ISI`,
      String.raw`Improve coverage and Quality of Service (QoS)`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Increase multipath delay spread to create ISI.</strong></p>
<p>Per <strong>Lec 7, Slide 16</strong>, the 6 key goals of diversity are: (1) Improve Signal Reliability, (2) Enhance Coverage, (3) Reduce BER, (4) Increase Capacity &amp; Throughput, (5) Combat Multipath Fading, and (6) Improve QoS. Creating ISI is a harmful channel distortion, never a goal!</p>`
  },
  {
    id: "q-m7-022",
    moduleId: "mod-7",
    topic: "Diversity Order & Outage Probability",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slide 17)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`Compute the overall outage (failure) probability \(P_{\text{fail}}\) and success probability \(P_{\text{succ}}\) for:<br>(a) Identical independent branches with \(p = 0.1\) (\(10\%\)) for diversity orders \(L = 1, 2, 3, 4\).<br>(b) Three <em>unequal</em> independent branches with \(P_A = 0.2\), \(P_B = 0.1\), and \(P_C = 0.05\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Identical independent branches (\(P_{\text{fail}} = p^L\), \(P_{\text{succ}} = 1 - p^L\)):</strong></p>
<table class="data-table">
  <thead><tr><th>Diversity Order \(L\)</th><th>\(P_{\text{fail}} = 0.1^L\)</th><th>\(P_{\text{succ}} = 1 - 0.1^L\)</th></tr></thead>
  <tbody>
    <tr><td>\(L = 1\) (SISO)</td><td>\(0.1\) (\(10\%\))</td><td>\(0.9\) (\(90\%\))</td></tr>
    <tr><td>\(L = 2\)</td><td>\(0.01\) (\(1\%\))</td><td>\(0.99\) (\(99\%\))</td></tr>
    <tr><td>\(L = 3\)</td><td>\(0.001\) (\(0.1\%\))</td><td>\(0.999\) (\(99.9\%\))</td></tr>
    <tr><td>\(L = 4\)</td><td>\(0.0001\) (\(0.01\%\))</td><td>\(0.9999\) (\(99.99\%\))</td></tr>
  </tbody>
</table>
<p><strong>(b) Unequal independent branches:</strong></p>
<div class="math-block">$$P_{\text{fail}} = P_A \times P_B \times P_C = 0.2 \times 0.1 \times 0.05 = \mathbf{0.001\; (0.1\%)}$$</div>
<div class="math-block">$$P_{\text{succ}} = 1 - 0.001 = \mathbf{0.999\; (99.9\%)}$$</div>`,
    explanation: String.raw`<p>Notice how moving from \(L=1\) to \(L=2\) slashes deep-fade outage from <strong>\(10\% \to 1\%\)</strong> (exact figure quoted on Lec 7, Slide 39!). Each added independent branch multiplies the outage probability by another factor of \(p\).</p>`
  },
  {
    id: "q-m7-023",
    moduleId: "mod-7",
    topic: "Diversity Order & Outage Probability",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A critical wireless link requires outage probability \(P_{\text{fail}} \le 10^{-4}\). What is the minimum integer diversity order \(L\) required if each independent branch has fade probability:<br>(a) \(p = 0.1\)<br>(b) \(p = 0.2\)`,
    diagramId: null,
    answerText: String.raw`<p>Solve \(p^L \le 10^{-4}\) by taking logarithms (remember \(\ln p \lt 0\), so the inequality flips!):</p>
<div class="math-block">$$L \ge \frac{\ln(10^{-4})}{\ln(p)}$$</div>
<p><strong>(a) For \(p = 0.1\):</strong></p>
<div class="math-block">$$L \ge \frac{\ln(10^{-4})}{\ln(0.1)} = \frac{-4}{-1} = 4.000 \;\Longrightarrow\; \mathbf{L = 4} \quad (0.1^4 = 10^{-4})$$</div>
<p><strong>(b) For \(p = 0.2\):</strong></p>
<div class="math-block">$$L \ge \frac{\ln(10^{-4})}{\ln(0.2)} = \frac{-9.210}{-1.609} = 5.723 \;\Longrightarrow\; \mathbf{L = 6} \quad (\text{ceiling!})$$</div>
<p><em>Check:</em> \(0.2^5 = 3.2\times 10^{-4} \gt 10^{-4}\) (fails target); \(0.2^6 = 6.4\times 10^{-5} \le 10^{-4}\) (meets target!).</p>`,
    explanation: String.raw`<div class="callout callout-trap"><strong>Rounding Trap:</strong> Always round \(L\) <strong>UP</strong> (ceiling) to the next integer — rounding \(5.72\) down or forgetting to flip the inequality when dividing by negative \(\ln(p)\) leaves outage above the limit!</div>`
  },
  {
    id: "q-m7-024",
    moduleId: "mod-7",
    topic: "BER Scaling with Diversity",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slide 19)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`In Rayleigh fading at high SNR, \(\text{BER} \propto 1/\text{SNR}^L\). If the average SNR increases by \(+10\text{ dB}\) (a factor of \(10\) in linear scale), by what factor does BER decrease for diversity orders \(L = 1, 2, 3,\) and \(4\)?`,
    diagramId: null,
    answerText: String.raw`<p>A \(+10\text{ dB}\) increase means \(\text{SNR}_{\text{new}} = 10\,\text{SNR}_{\text{old}}\). Therefore:</p>
<div class="math-block">$$\frac{\text{BER}_{\text{new}}}{\text{BER}_{\text{old}}} = \frac{1}{10^L} = 10^{-L}$$</div>
<ul>
  <li><strong>\(L = 1\):</strong> BER drops by a factor of <strong>\(10\times\)</strong> (1 decade per 10 dB).</li>
  <li><strong>\(L = 2\):</strong> BER drops by a factor of <strong>\(100\times\)</strong> (2 decades per 10 dB).</li>
  <li><strong>\(L = 3\):</strong> BER drops by a factor of <strong>\(1{,}000\times\)</strong> (3 decades per 10 dB).</li>
  <li><strong>\(L = 4\):</strong> BER drops by a factor of <strong>\(10{,}000\times\)</strong> (4 decades per 10 dB).</li>
</ul>`,
    explanation: String.raw`<p>This rule of thumb explains why the curves on <strong>Lec 7, Slides 18 &amp; 20</strong> plunge dramatically steeper as \(L\) grows: diversity order \(L\) literally sets the asymptotic slope of BER vs SNR (in dB)!</p>`
  },
  {
    id: "q-m7-025",
    moduleId: "mod-7",
    topic: "BER Scaling with Diversity",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slides 18–20)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Using the high-SNR Rayleigh approximation \(P_{\text{fail}} \approx (1/\text{SNR})^L\) (with linear SNR):<br>(a) Compute \(P_{\text{fail}}\) at \(\text{SNR} = 10\text{ dB}\) and \(\text{SNR} = 20\text{ dB}\) for \(L = 1, 2, 3\).<br>(b) Find the minimum SNR (in dB) needed to reach \(P_{\text{fail}} = 10^{-6}\) for \(L = 1, 2,\) and \(3\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Convert dB to linear first!</strong> \(10\text{ dB} = 10\), \(20\text{ dB} = 100\).</p>
<table class="data-table">
  <thead><tr><th>Order \(L\)</th><th>\(P_{\text{fail}}\) at \(10\text{ dB}\)</th><th>\(P_{\text{fail}}\) at \(20\text{ dB}\)</th></tr></thead>
  <tbody>
    <tr><td>\(L = 1\)</td><td>\(10^{-1} = 0.1\)</td><td>\(10^{-2} = 0.01\)</td></tr>
    <tr><td>\(L = 2\)</td><td>\(10^{-2} = 0.01\)</td><td>\(10^{-4}\)</td></tr>
    <tr><td>\(L = 3\)</td><td>\(10^{-3}\)</td><td>\(10^{-6}\)</td></tr>
  </tbody>
</table>
<p><strong>(b) Required SNR for \(P_{\text{fail}} = 10^{-6}\):</strong> Set \((1/\text{SNR})^L = 10^{-6} \Rightarrow \text{SNR} = 10^{6/L}\).</p>
<ul>
  <li><strong>\(L = 1\):</strong> \(\text{SNR} = 10^6 \implies \mathbf{60\text{ dB}}\)</li>
  <li><strong>\(L = 2\):</strong> \(\text{SNR} = 10^3 \implies \mathbf{30\text{ dB}}\) (saves <strong>30 dB</strong>!)</li>
  <li><strong>\(L = 3\):</strong> \(\text{SNR} = 10^2 \implies \mathbf{20\text{ dB}}\) (saves <strong>40 dB</strong>!)</li>
</ul>`,
    explanation: String.raw`<div class="callout callout-trap"><strong>Common Trap:</strong> Never plug \(\text{SNR}_{\text{dB}}\) directly into \(1/\text{SNR}^L\)! Always convert dB to linear (\(\text{SNR}_{\text{lin}} = 10^{\text{SNR}_{\text{dB}}/10}\)) first.</div>`
  },
  {
    id: "q-m7-026",
    moduleId: "mod-7",
    topic: "Diversity Order & Outage Probability",
    type: "tf",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> Adding a second receive antenna whose fading is <em>completely correlated</em> (\(\rho = 1\)) with the first antenna still lowers the outage probability from \(p\) to \(p^2\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> Multiplication of probabilities \(P_{\text{fail}} = P_A \times P_B = p^2\) holds <strong>only if the branches fade independently</strong>. If \(\rho = 1\), both antennas enter deep fades at the exact same instant, so \(P(A\text{ and }B\text{ fail}) = P(A\text{ fails}) = p\) — zero diversity gain!</p>`
  },
  {
    id: "q-m7-027",
    moduleId: "mod-7",
    topic: "BER Scaling with Diversity",
    type: "short",
    source: "Extra Practice (Lec 7, Slides 18–20)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`On a semi-log plot of BER vs. Average SNR (dB), describe how increasing diversity order \(L\) from \(1\) to \(4\) changes the curve shape and explain the physical meaning for practical link power budgets.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>Slope / steepness:</strong> Higher \(L\) makes the BER curve drop <strong>much more steeply</strong> because \(\text{BER} \propto 1/\text{SNR}^L\). Moving from \(L=1\) to \(L=4\) multiplies the asymptotic slope (in decades per 10 dB) by \(4\times\).</li>
  <li><strong>Power-budget saving:</strong> To hit a target BER such as \(10^{-6}\) (Lec 7, Slide 20), \(L=1\) needs roughly \(\sim 39\text{ dB}\) while \(L=2\) needs \(\sim 30\text{ dB}\), \(L=3\) needs \(\sim 26\text{ dB}\), and \(L=4\) needs \(\sim 22.5\text{ dB}\) — saving over \(16\text{ dB}\) of transmit power!</li>
  <li><strong>Diminishing marginal gain:</strong> The largest single jump occurs from \(L=1 \to L=2\); adding further antennas still helps, but each additional dB saving gets smaller.</li>
</ul>`,
    explanation: String.raw`<p><strong>Rubric (3 marks):</strong> 1 mark for steeper downward slope (\(\propto \text{SNR}^{-L}\)), 1 mark for large SNR/power saving at fixed target BER, 1 mark for diminishing returns as \(L\) grows.</p>`
  },

  // --- Topic 3: Combining Techniques — SC vs EGC vs MRC (q-m7-028 .. q-m7-037)
  {
    id: "q-m7-028",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slides 22–24 & 40)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which diversity combining method requires <strong>no phase alignment</strong> and can operate with a <strong>single RF receiver chain</strong> placed behind a switch?`,
    diagramId: null,
    options: [
      String.raw`Selection Combining (SC)`,
      String.raw`Equal Gain Combining (EGC)`,
      String.raw`Maximal Ratio Combining (MRC)`,
      String.raw`Alamouti Space-Time Combining`
    ],
    answerIndex: 0,
    explanation: String.raw`<p><strong>Correct: A) Selection Combining (SC).</strong></p>
<ul>
  <li><strong>A (Right):</strong> SC monitors branch SNRs and switches only the single strongest branch to the receiver (\(\text{SNR}_{\text{SC}} = \max_i \gamma_i\)). It is cheap and simple, needing no phase alignment — at the cost of discarding energy from the other \(N-1\) branches (Lec 7, Slides 24 &amp; 40).</li>
  <li><strong>B &amp; C (Wrong):</strong> Both EGC and MRC co-phase and add all \(N\) branches simultaneously, requiring one RF chain per branch and phase/CSI estimation.</li>
</ul>`
  },
  {
    id: "q-m7-029",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slides 25–26)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In a multi-branch diversity receiver with equal, uncorrelated AWGN noise power across all branches, which weight maximizes the combined output SNR in Maximal Ratio Combining (MRC)?`,
    diagramId: null,
    options: [
      String.raw`\(w_i = 1\) for all branches`,
      String.raw`\(w_i = h_i\) (channel itself)`,
      String.raw`\(w_i = h_i^*\) (complex conjugate of channel)`,
      String.raw`\(w_i = 1/|h_i|^2\) (inverse channel power)`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) \(w_i = h_i^*\) (complex conjugate of channel).</strong></p>
<ul>
  <li><strong>C (Right):</strong> If \(h_i = |h_i|e^{j\phi_i}\), then \(w_i = h_i^* = |h_i|e^{-j\phi_i}\). Multiplying gives \(w_i h_i = |h_i|^2\), which simultaneously removes the channel phase (co-phasing) and weights stronger branches more heavily.</li>
  <li><strong>A (Wrong):</strong> Constant weight without phase correction allows branches to cancel destructively!</li>
  <li><strong>B (Wrong):</strong> Using \(h_i\) <em>doubles</em> the phase rotation (\(e^{j2\phi_i}\)) instead of canceling it.</li>
  <li><strong>D (Wrong):</strong> Zero-forcing inversion amplifies noise wildly on deeply faded branches.</li>
</ul>`
  },
  {
    id: "q-m7-030",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slide 25)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`When different receive branches in MRC have <strong>unequal</strong> uncorrelated noise powers \(\sigma_{ni}^2\), what is the optimal complex weight for branch \(i\)?`,
    diagramId: null,
    options: [
      String.raw`\(w_i \propto h_i^* \cdot \sigma_{ni}^2\)`,
      String.raw`\(w_i \propto \dfrac{h_i^*}{\sigma_{ni}^2}\)`,
      String.raw`\(w_i \propto \dfrac{1}{\sigma_{ni}^2}\)`,
      String.raw`\(w_i \propto h_i\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) \(w_i \propto \dfrac{h_i^*}{\sigma_{ni}^2}\).</strong></p>
<ul>
  <li><strong>B (Right):</strong> Directly from <strong>Lec 7, Slide 25</strong>: it performs the same phase reversal (\(h_i^*\)) while down-weighting noisier branches (larger \(\sigma_{ni}^2\) &rarr; smaller weight magnitude).</li>
  <li><strong>A (Wrong):</strong> Multiplying by \(\sigma_{ni}^2\) would recklessly amplify the noisiest branch!</li>
  <li><strong>C (Wrong):</strong> Drops the phase-correction factor \(h_i^*\).</li>
</ul>`
  },
  {
    id: "q-m7-031",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slide 26)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`Three independent diversity branches have instantaneous <strong>linear</strong> SNRs \(\gamma_1 = 10\), \(\gamma_2 = 5\), and \(\gamma_3 = 2\). Compute:<br>(a) Selection Combining (SC) output SNR (linear and dB).<br>(b) Maximal Ratio Combining (MRC) output SNR (linear and dB).<br>(c) MRC gain over SC in both dB and percentage.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Selection Combining (SC):</strong></p>
<div class="math-block">$$\text{SNR}_{\text{SC}} = \max(10, 5, 2) = \mathbf{10} = 10\log_{10}(10) = \mathbf{10.00\text{ dB}}$$</div>
<p><strong>(b) Maximal Ratio Combining (MRC):</strong></p>
<div class="math-block">$$\text{SNR}_{\text{MRC}} = \gamma_1 + \gamma_2 + \gamma_3 = 10 + 5 + 2 = \mathbf{17} = 10\log_{10}(17) \approx \mathbf{12.30\text{ dB}}$$</div>
<p><strong>(c) MRC Gain over SC:</strong></p>
<ul>
  <li>In dB: \(12.30 - 10.00 = \mathbf{+2.30\text{ dB}}\).</li>
  <li>In percentage: \(\dfrac{17 - 10}{10} \times 100\% = \mathbf{+70.0\%}\) higher linear SNR!</li>
</ul>`,
    explanation: String.raw`<p>Exact numbers from <strong>Lec 7, Slide 26</strong>! Remember: MRC sums linear SNRs (\(\sum \gamma_i\)), <em>never</em> dB values directly (\(10 + 7 + 3 \neq 20\text{ dB}\)!).</p>`
  },
  {
    id: "q-m7-032",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slide 41)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A two-branch diversity receiver measures Branch 1 SNR \(= 0\text{ dB}\) and Branch 2 SNR \(= 3\text{ dB}\) (equal uncorrelated noise powers). Compute the output SNR (linear and dB) for:<br>(a) Selection Combining (SC)<br>(b) Equal Gain Combining (EGC)<br>(c) Maximal Ratio Combining (MRC)<br><em>Verify that your results match the Lecture 7 Slide 41 table (\(3.0,\; 4.6,\; 4.8\text{ dB}\)).</em>`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Convert dB to linear:</strong> \(\gamma_1 = 10^{0/10} = 1\), \(\gamma_2 = 10^{3/10} \approx 2\) (exact \(1.9953\)).</p>
<p><strong>(a) SC (keep strongest):</strong></p>
<div class="math-block">$$\text{SNR}_{\text{SC}} = \max(1, 2) = 2 \;\Longrightarrow\; 10\log_{10}(2) \approx \mathbf{3.0\text{ dB}}$$</div>
<p><strong>(b) EGC (co-phase, equal weights \(w_i = e^{-j\phi_i}\)):</strong> For \(N\) equal-noise branches, \(\text{SNR}_{\text{EGC}} = \dfrac{1}{N}\left(\sum_{i=1}^N \sqrt{\gamma_i}\right)^2\).</p>
<div class="math-block">$$\text{SNR}_{\text{EGC}} = \frac{(\sqrt{1} + \sqrt{2})^2}{2} = \frac{(1 + 1.4142)^2}{2} = \frac{5.8284}{2} \approx 2.914 \;\Longrightarrow\; 10\log_{10}(2.914) = 4.65\text{ dB} \approx \mathbf{4.6\text{ dB}}$$</div>
<p><strong>(c) MRC (co-phase, weight by \(h_i^*\)):</strong></p>
<div class="math-block">$$\text{SNR}_{\text{MRC}} = \gamma_1 + \gamma_2 = 1 + 2 = 3 \;\Longrightarrow\; 10\log_{10}(3) = 4.77\text{ dB} \approx \mathbf{4.8\text{ dB}}$$</div>`,
    explanation: String.raw`<p>Using exact \(10^{0.3} = 1.9953\) gives SC \(= 3.00\text{ dB}\), EGC \(= 4.64\text{ dB}\), MRC \(= 4.76\text{ dB}\); using the slide's rounded \(\gamma_2 = 2\) gives \(3.01 / 4.65 / 4.77\text{ dB}\) (rounded to <strong>3.0 / 4.6 / 4.8 dB</strong> on Lec 7, Slide 41). Notice EGC captures almost all of MRC's gain without needing amplitude weighting!</p>`
  },
  {
    id: "q-m7-033",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A two-branch receiver has Branch 1 SNR \(= 6\text{ dB}\) and Branch 2 SNR \(= 0\text{ dB}\) (equal uncorrelated noise powers). Compare SC, EGC, and MRC output SNRs (linear and dB), and explain why the gap between EGC and MRC is larger here than in the \(0\text{ dB} / 3\text{ dB}\) case.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Linear SNRs:</strong> \(\gamma_1 = 10^{6/10} \approx 3.981\), \(\gamma_2 = 10^{0/10} = 1.000\).</p>
<ul>
  <li><strong>SC:</strong> \(\max(3.981, 1.000) = 3.981 \implies \mathbf{6.00\text{ dB}}\).</li>
  <li><strong>EGC:</strong> \(\dfrac{(\sqrt{3.981} + \sqrt{1})^2}{2} = \dfrac{(1.9953 + 1)^2}{2} = \dfrac{8.972}{2} \approx 4.486 \implies \mathbf{6.52\text{ dB}}\).</li>
  <li><strong>MRC:</strong> \(3.981 + 1.000 = 4.981 \implies \mathbf{6.97\text{ dB}}\).</li>
</ul>
<p><strong>Why EGC lags MRC more here:</strong> Because the branches are more unbalanced (\(4:1\) power ratio vs \(2:1\)). EGC adds the weak, noisy branch with the <em>same</em> weight as the strong branch, pulling down efficiency by \(0.45\text{ dB}\) vs only \(0.12\text{ dB}\) before!</p>`,
    explanation: String.raw`<p>In the extreme limit where Branch 2 is completely dead (\(\gamma_2 = 0\)), EGC drops <strong>\(3\text{ dB}\) below SC</strong> because it blindly mixes in 100% pure noise from the dead branch at full weight, whereas MRC sets \(w_2 = 0\) and matches Branch 1 perfectly.</p>`
  },
  {
    id: "q-m7-034",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slide 25)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`In a \(1\times 2\) SIMO receiver with \(P = 1\), both channels have equal gain \(h_1 = h_2 = 1\) (so \(|h_1|^2 = |h_2|^2 = 1\)), but their uncorrelated noise powers differ: \(\sigma_{n1}^2 = 0.5\) and \(\sigma_{n2}^2 = 0.1\). Find:<br>(a) The optimal MRC weights ratio \(w_2 / w_1\).<br>(b) Individual branch SNRs and the combined \(\text{SNR}_{\text{MRC}}\) (linear and dB).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Optimal weights (\(w_i = h_i^* / \sigma_{ni}^2\)):</strong></p>
<div class="math-block">$$w_1 = \frac{1}{0.5} = 2, \qquad w_2 = \frac{1}{0.1} = 10 \;\Longrightarrow\; \frac{w_2}{w_1} = \mathbf{5}$$</div>
<p>Branch 2 receives <strong>5&times; higher weight</strong> because its noise variance is 5&times; smaller!</p>
<p><strong>(b) SNRs:</strong></p>
<ul>
  <li>\(\gamma_1 = \dfrac{|h_1|^2 P}{\sigma_{n1}^2} = \dfrac{1}{0.5} = \mathbf{2}\) (\(3.01\text{ dB}\))</li>
  <li>\(\gamma_2 = \dfrac{|h_2|^2 P}{\sigma_{n2}^2} = \dfrac{1}{0.1} = \mathbf{10}\) (\(10.00\text{ dB}\))</li>
  <li>\(\text{SNR}_{\text{MRC}} = \gamma_1 + \gamma_2 = 2 + 10 = \mathbf{12} = 10\log_{10}(12) \approx \mathbf{10.79\text{ dB}}\)</li>
</ul>`,
    explanation: String.raw`<p>Verify directly from \(z = w_1 y_1 + w_2 y_2 = (2+10)x + (2n_1 + 10n_2)\): signal power \(= 12^2 = 144\), noise power \(= 4(0.5) + 100(0.1) = 2 + 10 = 12\), so \(\text{SNR} = 144/12 = 12\)!</p>`
  },
  {
    id: "q-m7-035",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "compare",
    source: "Extra Practice (Lec 7, Slides 22–26, 40–41)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 6,
    prompt: String.raw`Build a complete comparison table for <strong>SC (Selection Combining)</strong>, <strong>EGC (Equal Gain Combining)</strong>, and <strong>MRC (Maximal Ratio Combining)</strong> covering: Combining Action, Weights, Phase Alignment, CSI Required, RF Chains Needed, Output SNR Formula, and Complexity.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>SC (Selection)</th><th>EGC (Equal Gain)</th><th>MRC (Maximal Ratio)</th></tr></thead>
  <tbody>
    <tr><td><strong>Action</strong></td><td>Keep single strongest branch</td><td>Co-phase &amp; add equally</td><td>Co-phase, weight by SNR, &amp; add</td></tr>
    <tr><td><strong>Weights \(w_i\)</strong></td><td>\(1\) for best, \(0\) for others</td><td>\(e^{-j\phi_i}\) (unit magnitude)</td><td>\(h_i^*\) (or \(h_i^*/\sigma_{ni}^2\))</td></tr>
    <tr><td><strong>Phase Alignment</strong></td><td>No</td><td>Yes</td><td>Yes</td></tr>
    <tr><td><strong>CSI Required</strong></td><td>SNR/magnitude only</td><td>Channel phase \(\phi_i\) only</td><td>Full complex \(h_i\) (amp + phase)</td></tr>
    <tr><td><strong>RF Chains</strong></td><td>1 (behind a switch)</td><td>\(N\) (one per branch)</td><td>\(N\) (one per branch)</td></tr>
    <tr><td><strong>Output SNR</strong></td><td>\(\max_i \gamma_i\)</td><td>\(\frac{1}{N}\left(\sum \sqrt{\gamma_i}\right)^2\)</td><td>\(\sum_{i=1}^{N} \gamma_i\) (optimal!)</td></tr>
    <tr><td><strong>Complexity</strong></td><td>Lowest</td><td>Moderate</td><td>Highest</td></tr>
  </tbody>
</table>
<p>Always satisfies: \(\text{SNR}_{\text{MRC}} \ge \text{SNR}_{\text{EGC}} \ge \text{SNR}_{\text{SC}}\) (for equal noise and exact CSI; note extreme unbalanced branches can briefly allow EGC &lt; SC).</p>`,
    explanation: String.raw`<p><strong>Rubric (6 marks):</strong> 1 mark per row (Weights, Phase, CSI, RF Chains, SNR Formula, Complexity/Ordering).</p>`
  },
  {
    id: "q-m7-036",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "tf",
    source: "Extra Practice (Lec 7, Slide 26)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> If the Channel State Information (CSI) estimate \(\hat{h}_i\) used by an MRC receiver is stale or inaccurate, the combiner still achieves the maximum theoretical SNR \(\sum \gamma_i\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> Directly from <strong>Lec 7, Slide 26</strong>: inaccurate or stale CSI produces wrong weights \(\hat{h}_i^*\), causing <em>misaligned combining</em> (residual phase errors and poor weighting) and destroying MRC's optimality.</p>`
  },
  {
    id: "q-m7-037",
    moduleId: "mod-7",
    topic: "Combining Techniques",
    type: "short",
    source: "Extra Practice (Lec 7, Slide 41)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Explain intuitively why MRC always achieves \(\text{SNR}_{\text{MRC}} \ge \text{SNR}_{\text{SC}}\) and \(\text{SNR}_{\text{MRC}} \ge \text{SNR}_{\text{EGC}}\).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>vs. SC:</strong> SC keeps only the strongest branch \(\gamma_{\max}\) and discards the useful signal energy in all other \(N-1\) branches. Because every branch SNR \(\gamma_i \ge 0\), MRC's sum \(\sum \gamma_i = \gamma_{\max} + \sum_{i\neq\max}\gamma_i\) is strictly larger whenever any other branch has nonzero SNR.</li>
  <li><strong>vs. EGC:</strong> EGC co-phases branches so signals add constructively, but weights every branch identically even if one is weak and noisy. MRC maximizes the SNR ratio by Cauchy–Schwarz optimality: weighting each branch proportionally to \(h_i^*/\sigma_{ni}^2\) gives maximum constructive alignment while preventing weak noisy branches from diluting the output.</li>
</ul>`,
    explanation: String.raw`<p><strong>Rubric (3 marks):</strong> 1 mark for why MRC beats SC (retains discarded branch energy); 2 marks for why MRC beats EGC (weights proportional to branch quality, optimal by Cauchy–Schwarz).</p>`
  },

  // --- Topic 4: 4-Domain Diversity — Time, Frequency, Space, Polarization (q-m7-038 .. q-m7-048)
  {
    id: "q-m7-038",
    moduleId: "mod-7",
    topic: "Diversity Domains",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slide 27)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which pairing correctly matches <strong>every</strong> diversity domain with its independence condition from Lecture 7 Slide 27?`,
    diagramId: null,
    options: [
      String.raw`Time: \(\Delta t \gt T_c\) &middot; Frequency: \(\Delta f \gt B_c\) &middot; Space: \(d \gt d_c\) &middot; Polarization: orthogonal states (V/H)`,
      String.raw`Time: \(\Delta t \lt T_c\) &middot; Frequency: \(\Delta f \lt B_c\) &middot; Space: \(d \lt d_c\) &middot; Polarization: identical states`,
      String.raw`Time: \(\Delta t \gt B_c\) &middot; Frequency: \(\Delta f \gt T_c\) &middot; Space: \(d \gt \lambda\) &middot; Polarization: circular only`,
      String.raw`Time: \(\Delta t \gt T_c\) &middot; Frequency: \(\Delta f \lt B_c\) &middot; Space: \(d \gt d_c\) &middot; Polarization: orthogonal states`
    ],
    answerIndex: 0,
    explanation: String.raw`<p><strong>Correct: A) Time: \(\Delta t \gt T_c\), Frequency: \(\Delta f \gt B_c\), Space: \(d \gt d_c\), Polarization: orthogonal states (V/H).</strong></p>
<ul>
  <li>Every domain requires pushing copies <em>beyond</em> the channel's correlation window (\(T_c\), \(B_c\), or \(d_c \approx \lambda/2\) on handsets) — or using orthogonal polarization planes so reflections affect them differently.</li>
  <li><strong>B, C, D (Wrong):</strong> Invert inequalities or swap \(T_c\) and \(B_c\)!</li>
</ul>`
  },
  {
    id: "q-m7-039",
    moduleId: "mod-7",
    topic: "Space Diversity",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slide 39)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`For a mobile handset, minimum antenna spacing for decorrelated space diversity is \(d_{\min} = \lambda/2\). Compute \(d_{\min}\) (in cm and mm) at:<br>(a) \(2.0\text{ GHz}\)<br>(b) \(2.4\text{ GHz}\)<br>(c) \(5.0\text{ GHz}\)<br>(d) \(28\text{ GHz}\) (5G mmWave)<br>Also note how base-station rooftop spacing compares.`,
    diagramId: null,
    answerText: String.raw`<p>Use \(d_{\min} = \dfrac{\lambda}{2} = \dfrac{c}{2f}\) with \(c = 3\times 10^8\text{ m/s}\):</p>
<table class="data-table">
  <thead><tr><th>Frequency \(f\)</th><th>Wavelength \(\lambda\)</th><th>Min Spacing \(d_{\min} = \lambda/2\)</th></tr></thead>
  <tbody>
    <tr><td>(a) \(2.0\text{ GHz}\)</td><td>\(15.00\text{ cm}\)</td><td><strong>\(7.50\text{ cm}\) (\(75.0\text{ mm}\))</strong></td></tr>
    <tr><td>(b) \(2.4\text{ GHz}\)</td><td>\(12.50\text{ cm}\)</td><td><strong>\(6.25\text{ cm}\) (\(62.5\text{ mm}\))</strong></td></tr>
    <tr><td>(c) \(5.0\text{ GHz}\)</td><td>\(6.00\text{ cm}\)</td><td><strong>\(3.00\text{ cm}\) (\(30.0\text{ mm}\))</strong></td></tr>
    <tr><td>(d) \(28\text{ GHz}\)</td><td>\(1.07\text{ cm}\)</td><td><strong>\(0.54\text{ cm}\) (\(5.36\text{ mm}\))</strong></td></tr>
  </tbody>
</table>
<p><strong>Base-station note:</strong> Rooftop base-station antennas experience narrower angular spread, so they require <em>much larger</em> spacing — <strong>several to tens of wavelengths</strong> (Lec 7, Slide 39).</p>`,
    explanation: String.raw`<p>Notice why mmWave (\(28\text{ GHz}\)) enables massive antenna arrays inside tiny phones: \(\lambda/2\) shrinks to just <strong>\(5.36\text{ mm}\)</strong>, compared to \(7.5\text{ cm}\) at \(2\text{ GHz}\)!</p>`
  },
  {
    id: "q-m7-040",
    moduleId: "mod-7",
    topic: "Frequency Diversity",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slides 28–29)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`A multipath wireless channel has RMS delay spread \(\sigma_\tau = 2\,\mu\text{s}\). Using the course's standard coherence bandwidth formula \(B_c \approx \frac{1}{5\sigma_\tau}\), determine whether each carrier separation \(\Delta f\) achieves effective frequency diversity: \(50\text{ kHz}\), \(100\text{ kHz}\), \(250\text{ kHz}\), and \(1\text{ MHz}\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Coherence bandwidth:</strong></p>
<div class="math-block">$$B_c \approx \frac{1}{5\sigma_\tau} = \frac{1}{5 \times 2\times 10^{-6}} = \mathbf{100\text{ kHz}}$$</div>
<p><strong>Step 2 — Apply condition \(\Delta f \gt B_c = 100\text{ kHz}\):</strong></p>
<ul>
  <li>\(50\text{ kHz}\): \(50 \lt 100\) &rarr; <strong>NO</strong> (correlated fading — both carriers dip together).</li>
  <li>\(100\text{ kHz}\): \(100 = 100\) &rarr; <strong>Borderline / Marginal</strong> (not strictly &gt; \(B_c\)).</li>
  <li>\(250\text{ kHz}\): \(250 \gt 100\) &rarr; <strong>YES</strong> (effective frequency diversity).</li>
  <li>\(1\text{ MHz}\): \(1000 \gt 100\) &rarr; <strong>YES</strong> (strongly independent fading).</li>
</ul>`,
    explanation: String.raw`<div class="callout callout-trap"><strong>Cross-Module Exam Trap:</strong> Remember the <strong>factor of 5</strong> in \(B_c \approx 1/(5\sigma_\tau)\)! On Final 2025-2026 Q2.3(b), a student wrote \(1/\sigma_\tau = 500\text{ kHz}\) instead of \(100\text{ kHz}\) and got the classification completely backwards!</div>`
  },
  {
    id: "q-m7-041",
    moduleId: "mod-7",
    topic: "Time Diversity",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slide 27)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`At carrier frequency \(f_c = 2\text{ GHz}\), compare the maximum Doppler shift \(f_d\), coherence time \(T_c \approx 1/f_d\) (also note \(0.423/f_d\)), and minimum repetition gap \(\Delta t\) needed for time diversity for:<br>(a) A pedestrian walking at \(v = 1.5\text{ m/s}\).<br>(b) A highway car traveling at \(v = 30\text{ m/s}\) (\(108\text{ km/h}\)).`,
    diagramId: null,
    answerText: String.raw`<p>Wavelength \(\lambda = \dfrac{3\times 10^8}{2\times 10^9} = 0.15\text{ m}\).</p>
<table class="data-table">
  <thead><tr><th>Scenario</th><th>\(f_d = v/\lambda\)</th><th>\(T_c \approx 1/f_d\)</th><th>\(T_c \approx 0.423/f_d\)</th><th>Required \(\Delta t\)</th></tr></thead>
  <tbody>
    <tr><td>(a) Pedestrian (\(1.5\text{ m/s}\))</td><td>\(10.0\text{ Hz}\)</td><td><strong>\(100\text{ ms}\)</strong></td><td>\(42.3\text{ ms}\)</td><td>\(\Delta t \gt 100\text{ ms}\) (or \(42.3\text{ ms}\))</td></tr>
    <tr><td>(b) Car (\(30\text{ m/s}\))</td><td>\(200\text{ Hz}\)</td><td><strong>\(5.0\text{ ms}\)</strong></td><td>\(2.12\text{ ms}\)</td><td>\(\Delta t \gt 5.0\text{ ms}\) (or \(2.12\text{ ms}\))</td></tr>
  </tbody>
</table>
<p><strong>Key takeaway:</strong> Time diversity works much <em>better</em> (lower latency!) at high speeds because fast fading rapidly decorrelates the channel; a nearly stationary user suffers long fades requiring huge interleaving delay.</p>`,
    explanation: String.raw`<p>Both \(T_c \approx 1/f_d\) (simple course convention) and \(T_c \approx 0.423/f_d\) (Clarke's 50% correlation threshold) are shown so you match whichever definition the exam specifies.</p>`
  },
  {
    id: "q-m7-042",
    moduleId: "mod-7",
    topic: "Time Diversity",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slide 36)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which time-diversity technique sends narrow pulses in <strong>non-consecutive, hopped time slot positions</strong> and is commonly used in <strong>Ultra-Wideband (UWB)</strong> systems?`,
    diagramId: null,
    options: [
      String.raw`Automatic Repeat reQuest (ARQ)`,
      String.raw`Block Interleaving`,
      String.raw`Time-Hopping Spread Spectrum (THSS)`,
      String.raw`Selection Combining (SC)`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Time-Hopping Spread Spectrum (THSS).</strong></p>
<p>Directly from <strong>Lec 7, Slide 36</strong>: THSS hops narrow pulses across pseudo-random time slots so short bursts of interference or noise affect only some pulses — classic in UWB systems.</p>`
  },
  {
    id: "q-m7-043",
    moduleId: "mod-7",
    topic: "Interleaving",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slides 32–34)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`A block interleaver writes \(N\) coded blocks into a matrix by <strong>rows</strong> and transmits symbols over the air by <strong>columns</strong>. If a short deep fade creates a contiguous burst of \(N\) corrupted symbols on the air, how many errors appear in <em>each</em> decoded block after de-interleaving?`,
    diagramId: null,
    options: [
      String.raw`\(0\) errors (interleaving erases errors)`,
      String.raw`\(1\) error per block`,
      String.raw`\(N\) errors in one block`,
      String.raw`\(N/2\) errors per block`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) \(1\) error per block.</strong></p>
<ul>
  <li><strong>B (Right):</strong> General rule from <strong>Lec 7, Slide 34</strong>: with \(N\) blocks interleaved, a burst of up to \(N\) consecutive air symbols becomes at most <strong>1 error per block</strong> after the receiver rebuilds the matrix by columns and reads by rows.</li>
  <li><strong>A (Wrong):</strong> Interleaving <em>never</em> removes errors — it only spreads them out so Forward Error Correction (FEC) can repair them!</li>
  <li><strong>C (Wrong):</strong> That is what happens <em>without</em> interleaving.</li>
</ul>`
  },
  {
    id: "q-m7-044",
    moduleId: "mod-7",
    topic: "Interleaving",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slides 32–34)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`Four coded blocks (A, B, C, D) of 4 symbols each are written into a \(4\times 4\) interleaver <strong>by rows</strong> and transmitted <strong>by columns</strong>. Each block's error-correcting code can repair <strong>1 error per block</strong>.<br>(a) Write the full transmitted symbol sequence on the air.<br>(b) Suppose a burst corrupts 4 consecutive air symbols starting at <code>C2</code> (i.e., <code>C2, D2, A3, B3</code>). Reconstruct the de-interleaved matrix and determine whether all 4 blocks are recovered.<br>(c) What happens if the burst extends by 1 more symbol to also corrupt <code>C3</code> (5 consecutive errors)?`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Transmitted air sequence (read by columns):</strong></p>
<p><code>A1 B1 C1 D1 | A2 B2 C2 D2 | A3 B3 C3 D3 | A4 B4 C4 D4</code></p>
<p><strong>(b) De-interleaved matrix with burst on <code>C2, D2, A3, B3</code>:</strong></p>
<table class="data-table">
  <thead><tr><th>Block</th><th>col 1</th><th>col 2</th><th>col 3</th><th>col 4</th><th>Errors</th></tr></thead>
  <tbody>
    <tr><td><strong>Block A</strong></td><td>A1</td><td>A2</td><td><strong>A3 (ERR)</strong></td><td>A4</td><td>1 &check;</td></tr>
    <tr><td><strong>Block B</strong></td><td>B1</td><td>B2</td><td><strong>B3 (ERR)</strong></td><td>B4</td><td>1 &check;</td></tr>
    <tr><td><strong>Block C</strong></td><td>C1</td><td><strong>C2 (ERR)</strong></td><td>C3</td><td>C4</td><td>1 &check;</td></tr>
    <tr><td><strong>Block D</strong></td><td>D1</td><td><strong>D2 (ERR)</strong></td><td>D3</td><td>D4</td><td>1 &check;</td></tr>
  </tbody>
</table>
<p>Even though the burst straddled two columns, every single block suffers <strong>exactly 1 error</strong> — within the code's 1-error limit, so <strong>all 4 blocks are fully recovered!</strong></p>
<p><strong>(c) If <code>C3</code> is also corrupted (5-symbol burst):</strong> Block C now has <strong>2 errors</strong> (<code>C2</code> and <code>C3</code>), exceeding its 1-error correction limit — <strong>Block C fails</strong>, while A, B, and D still recover (1 error each).</p>`,
    explanation: String.raw`<p>Awesome twist on Slide 33: any 4 consecutive symbols (not just an aligned column!) wrap cleanly across the 4 rows with 1 hit per row. A burst of \(N+1 = 5\) guarantees at least one block gets 2 errors!</p>`
  },
  {
    id: "q-m7-045",
    moduleId: "mod-7",
    topic: "Interleaving",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slide 34)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What is the main <strong>disadvantage / cost</strong> of using block interleaving in a real-time wireless system?`,
    diagramId: null,
    options: [
      String.raw`It doubles the required transmit power`,
      String.raw`It introduces extra delay/latency due to buffering the full matrix at both ends`,
      String.raw`It permanently deletes redundant parity bits`,
      String.raw`It requires at least 4 physical antennas`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) It introduces extra delay/latency due to buffering the full matrix at both ends.</strong></p>
<p>Per <strong>Lec 7, Slide 34</strong>: the entire \(N\times M\) matrix must be buffered before transmission and again at the receiver before decoding, adding latency that hurts real-time voice/interactive apps if the interleaver is too deep.</p>`
  },
  {
    id: "q-m7-046",
    moduleId: "mod-7",
    topic: "Frequency Diversity",
    type: "tf",
    source: "Extra Practice (Lec 7, Slide 28)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> Achieving frequency diversity requires deploying multiple physical antennas at the receiver.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> Directly from <strong>Lec 7, Slides 28–29</strong>: frequency diversity does <em>not</em> necessarily require multiple antennas. A single antenna can transmit/receive replicas across separated carriers or subcarriers (\(\Delta f \gt B_c\)), as in FHSS, DSSS, and OFDM.</p>`
  },
  {
    id: "q-m7-047",
    moduleId: "mod-7",
    topic: "Time Diversity",
    type: "short",
    source: "Extra Practice (Lec 7, Slides 31–36)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`List the <strong>four main techniques of Time Diversity</strong> presented in Lecture 7, briefly explain each mechanism, and name one real-world standard/system that uses it.`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>Interleaving:</strong> Rearranges coded symbols (write by rows, send by columns) so a burst fade is dispersed across different blocks, enabling FEC to correct errors. <em>Cost:</em> buffering delay. <em>Use:</em> GSM, LTE, Wi-Fi, deep-space links.</li>
  <li><strong>Automatic Repeat reQuest (ARQ):</strong> Receiver detects errors and sends a NACK (or times out), asking the sender to retransmit the packet later when the channel may have improved. <em>Use:</em> TCP/IP, Wi-Fi, LTE.</li>
  <li><strong>Time-Hopping Spread Spectrum (THSS):</strong> Transmits narrow pulses in non-consecutive hopped time positions so brief interference harms only a subset of pulses. <em>Use:</em> Ultra-Wideband (UWB).</li>
  <li><strong>Multiple Time Slots in TDMA:</strong> Allocates different time slots within a frame to users/transmissions, reducing the chance all are damaged simultaneously. <em>Use:</em> 2G GSM cellular.</li>
</ol>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark per technique with accurate mechanism and example (Lec 7, Slides 31–36).</p>`
  },
  {
    id: "q-m7-048",
    moduleId: "mod-7",
    topic: "Diversity Domains",
    type: "compare",
    source: "Extra Practice (Lec 7, Slide 27)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 6,
    prompt: String.raw`Compare the <strong>4 dimensions of wireless diversity</strong> (Time, Frequency, Space, Polarization) in terms of Independence Condition, Multi-Antenna Requirement, Primary Trade-off/Cost, and Practical Example.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Domain</th><th>Independence Condition</th><th>Multiple Antennas?</th><th>Primary Cost / Trade-off</th><th>Example</th></tr></thead>
  <tbody>
    <tr><td><strong>Time</strong></td><td>\(\Delta t \gt T_c\)</td><td>No</td><td>Delay / latency (buffering)</td><td>Interleaving, ARQ, THSS, TDMA</td></tr>
    <tr><td><strong>Frequency</strong></td><td>\(\Delta f \gt B_c\)</td><td>No</td><td>Extra spectrum / bandwidth</td><td>FHSS, DSSS, OFDM</td></tr>
    <tr><td><strong>Space</strong></td><td>\(d \gt d_c\) (\(\ge \lambda/2\) handset)</td><td>Yes</td><td>Physical size, RF chains, cost</td><td>SIMO/MIMO arrays</td></tr>
    <tr><td><strong>Polarization</strong></td><td>Orthogonal (e.g., V &amp; H)</td><td>Dual-pol / 2 elements</td><td>Cross-pol coupling / orientation</td><td>Cellular base-station X-pol panels</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<p><strong>Rubric (6 marks):</strong> 1.5 marks per diversity type with accurate condition, antenna need, cost, and example.</p>`
  },

  // --- Topic 5: SIMO Mathematical Model & Complex MRC Numericals (q-m7-049 .. q-m7-056)
  {
    id: "q-m7-049",
    moduleId: "mod-7",
    topic: "SIMO System Model",
    type: "mcq",
    source: "Extra Practice (Lec 7, Slides 43–45)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In a \(1 \times N\) SIMO system modeled by \(\mathbf{y}(t) = x(t)\mathbf{H}(t) + \mathbf{n}(t)\), what are the dimensions of \(x(t)\), \(\mathbf{H}(t)\), \(\mathbf{n}(t)\), and \(\mathbf{y}(t)\)?`,
    diagramId: null,
    options: [
      String.raw`\(x\): scalar &middot; \(\mathbf{H}, \mathbf{n}, \mathbf{y}\): \(N\times 1\) column vectors`,
      String.raw`\(x\): \(N\times 1\) vector &middot; \(\mathbf{H}\): \(N\times N\) matrix &middot; \(\mathbf{y}\): scalar`,
      String.raw`\(x\): scalar &middot; \(\mathbf{H}\): \(1\times N\) row vector &middot; \(\mathbf{n}, \mathbf{y}\): \(N\times 1\)`,
      String.raw`All four terms are \(N\times 1\) column vectors`
    ],
    answerIndex: 0,
    explanation: String.raw`<p><strong>Correct: A) \(x\): scalar &middot; \(\mathbf{H}, \mathbf{n}, \mathbf{y}\): \(N\times 1\) column vectors.</strong></p>
<p>Directly from <strong>Lec 7, Slide 45</strong>: Single Input (\(1\) Tx antenna &rarr; scalar \(x(t)\)), Multiple Output (\(N\) Rx antennas &rarr; column vectors \(\mathbf{y}=[y_1,\dots,y_N]^T\), \(\mathbf{H}=[h_1,\dots,h_N]^T\), \(\mathbf{n}=[n_1,\dots,n_N]^T\)).</p>`
  },
  {
    id: "q-m7-050",
    moduleId: "mod-7",
    topic: "SIMO MRC Numericals",
    type: "numerical",
    source: "Extra Practice (Lec 7, Slides 46–49)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 8,
    prompt: String.raw`<strong>SIMO \(1\times 2\) Complex MRC (Lecture 7 Master Example):</strong> Symbol \(x = 1\) is sent through two branches:<br>&bull; Branch 1: \(h_1 = 0.8 + 0.6j\), \(n_1 = 0.1 + 0.05j\)<br>&bull; Branch 2: \(h_2 = 0.3 - 0.4j\), \(n_2 = -0.02 + 0.03j\)<br>(a) Find \(y_1\) and \(y_2\).<br>(b) Compute weights \(w_i = h_i^*\), channel powers \(|h_i|^2\), and weighted outputs \(w_i y_i\).<br>(c) Sum \(z = w_1 y_1 + w_2 y_2\), verify signal/noise separation, and normalize \(\hat{x} = z / G\).<br>(d) Assuming \(P = 1\) and \(N_0 = E[|n_i|^2] = 0.1\) (uncorrelated), compute \(\text{SNR}_1\), \(\text{SNR}_2\), and \(\text{SNR}_{\text{MRC}}\) (linear &amp; dB) and the dB gain over Branch 1.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Received signals \(y_i = h_i x + n_i\) (with \(x=1\)):</strong></p>
<ul>
  <li>\(y_1 = (0.8 + 0.6j)(1) + (0.1 + 0.05j) = \mathbf{0.9 + 0.65j}\)</li>
  <li>\(y_2 = (0.3 - 0.4j)(1) + (-0.02 + 0.03j) = \mathbf{0.28 - 0.37j}\)</li>
</ul>
<p><strong>(b) Weights, powers, and weighted branches:</strong></p>
<ul>
  <li>Branch 1: \(w_1 = h_1^* = 0.8 - 0.6j\), \(|h_1|^2 = 0.64 + 0.36 = \mathbf{1.0}\),<br>\(w_1 y_1 = (0.8 - 0.6j)(0.9 + 0.65j) = (0.72 + 0.39) + j(0.52 - 0.54) = \mathbf{1.11 - 0.02j}\).</li>
  <li>Branch 2: \(w_2 = h_2^* = 0.3 + 0.4j\), \(|h_2|^2 = 0.09 + 0.16 = \mathbf{0.25}\),<br>\(w_2 y_2 = (0.3 + 0.4j)(0.28 - 0.37j) = (0.084 + 0.148) + j(-0.111 + 0.112) = \mathbf{0.232 + 0.001j}\).</li>
</ul>
<p><strong>(c) Combine &amp; normalize:</strong></p>
<ul>
  <li>\(z = (1.11 - 0.02j) + (0.232 + 0.001j) = \mathbf{1.342 - 0.019j}\)</li>
  <li><em>Split check:</em> signal \(= (1 + 0.25)x = 1.25\); noise \(= (0.11 - 0.02j) + (-0.018 + 0.001j) = 0.092 - 0.019j\); sum \(= 1.342 - 0.019j\) &check;.</li>
  <li>\(G = |h_1|^2 + |h_2|^2 = 1 + 0.25 = \mathbf{1.25}\)</li>
  <li>\(\hat{x} = \dfrac{1.342 - 0.019j}{1.25} = \mathbf{1.0736 - 0.0152j} \approx 1\) (real part \(+1.0736 \to +1\)).</li>
</ul>
<p><strong>(d) SNR calculation (\(P=1,\; N_0=0.1\)):</strong></p>
<ul>
  <li>\(\text{SNR}_1 = 1/0.1 = \mathbf{10}\) (\(10.00\text{ dB}\)), \(\text{SNR}_2 = 0.25/0.1 = \mathbf{2.5}\) (\(3.98\text{ dB}\))</li>
  <li>\(\text{SNR}_{\text{MRC}} = 10 + 2.5 = \mathbf{12.5} \implies 10\log_{10}(12.5) = \mathbf{10.97\text{ dB}}\)</li>
  <li>Gain over Branch 1: <strong>\(+25\%\)</strong> linear, or <strong>\(+0.97\text{ dB}\)</strong>.</li>
</ul>`,
    explanation: String.raw`<p>Every intermediate digit matches <strong>Lec 7, Slides 46–49</strong> and has been double-verified in Python. Remember: \(n_1, n_2\) are individual noise <em>samples</em>, not noise-power estimates — always use the given \(N_0 = E[|n_i|^2]\) for SNR!</p>`
  },
  {
    id: "q-m7-051",
    moduleId: "mod-7",
    topic: "SIMO MRC Numericals",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 8,
    prompt: String.raw`<strong>Brand-New \(1\times 2\) SIMO MRC Practice:</strong> BPSK symbol \(x = -1\) is transmitted over:<br>&bull; Branch 1: \(h_1 = 0.6 - 0.8j\), \(n_1 = -0.05 + 0.1j\)<br>&bull; Branch 2: \(h_2 = 0.4 + 0.3j\), \(n_2 = 0.08 - 0.04j\)<br>Assume \(P = 1\) and \(N_0 = 0.2\) per branch (uncorrelated).<br>(a) Find \(y_1, y_2\).<br>(b) Find \(w_1, w_2, |h_1|^2, |h_2|^2, w_1 y_1, w_2 y_2\).<br>(c) Find \(z\), \(G\), normalized \(\hat{x}\), and the BPSK bit decision.<br>(d) Compute \(\text{SNR}_1, \text{SNR}_2, \text{SNR}_{\text{MRC}}\) (linear &amp; dB) and compare against SC.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Received signals (\(x = -1\)):</strong></p>
<ul>
  <li>\(y_1 = -(0.6 - 0.8j) + (-0.05 + 0.1j) = (-0.6 + 0.8j) + (-0.05 + 0.1j) = \mathbf{-0.65 + 0.9j}\)</li>
  <li>\(y_2 = -(0.4 + 0.3j) + (0.08 - 0.04j) = (-0.4 - 0.3j) + (0.08 - 0.04j) = \mathbf{-0.32 - 0.34j}\)</li>
</ul>
<p><strong>(b) Weights &amp; weighted branches:</strong></p>
<ul>
  <li>\(w_1 = h_1^* = 0.6 + 0.8j\), \(|h_1|^2 = 0.36 + 0.64 = \mathbf{1.00}\).<br>\(w_1 y_1 = (0.6 + 0.8j)(-0.65 + 0.9j) = (-0.39 - 0.72) + j(0.54 - 0.52) = \mathbf{-1.11 + 0.02j}\).</li>
  <li>\(w_2 = h_2^* = 0.4 - 0.3j\), \(|h_2|^2 = 0.16 + 0.09 = \mathbf{0.25}\).<br>\(w_2 y_2 = (0.4 - 0.3j)(-0.32 - 0.34j) = (-0.128 - 0.102) + j(-0.136 + 0.096) = \mathbf{-0.23 - 0.04j}\).</li>
</ul>
<p><strong>(c) Combine, normalize &amp; decide:</strong></p>
<ul>
  <li>\(z = (-1.11 + 0.02j) + (-0.23 - 0.04j) = \mathbf{-1.34 - 0.02j}\)</li>
  <li>\(G = 1.00 + 0.25 = \mathbf{1.25}\)</li>
  <li>\(\hat{x} = \dfrac{-1.34 - 0.02j}{1.25} = \mathbf{-1.072 - 0.016j}\)</li>
  <li><strong>BPSK Decision:</strong> \(\text{Re}(\hat{x}) = -1.072 \lt 0 \implies \mathbf{\hat{x}_{\text{dec}} = -1}\) (correct!).</li>
</ul>
<p><strong>(d) SNR comparison (\(P=1,\; N_0=0.2\)):</strong></p>
<ul>
  <li>\(\text{SNR}_1 = 1.0/0.2 = \mathbf{5.0}\) (\(6.99\text{ dB}\)) &mdash; this is also <strong>SC</strong>.</li>
  <li>\(\text{SNR}_2 = 0.25/0.2 = \mathbf{1.25}\) (\(0.97\text{ dB}\)).</li>
  <li>\(\text{SNR}_{\text{MRC}} = 5.0 + 1.25 = \mathbf{6.25} \implies 10\log_{10}(6.25) = \mathbf{7.96\text{ dB}}\) (<strong>\(+0.97\text{ dB}\)</strong> over SC).</li>
</ul>`,
    explanation: String.raw`<p>Python-verified! Watch the sign trap when multiplying \(h_1 \cdot (-1)\) and \(j \cdot j = -1\): double-check that the imaginary part of \(\hat{x}\) collapses close to \(0\) (\(-0.016j\)) — that is your built-in exam sanity check!</p>`
  },
  {
    id: "q-m7-052",
    moduleId: "mod-7",
    topic: "SIMO MRC Numericals",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`A \(1\times 3\) SIMO MRC receiver has complex channels \(h_1 = 1 + 0j\), \(h_2 = 0.5 + 0.5j\), and \(h_3 = -0.3 + 0.4j\). Transmit power is \(P = 2\) and each branch has equal uncorrelated noise power \(N_0 = 0.25\).<br>(a) Calculate \(|h_1|^2, |h_2|^2, |h_3|^2\) and total power gain \(G\).<br>(b) Calculate \(\text{SNR}_1, \text{SNR}_2, \text{SNR}_3\), \(\text{SNR}_{\text{SC}}\), and \(\text{SNR}_{\text{MRC}}\) (linear &amp; dB).<br>(c) How many dB does MRC gain over SC?`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Channel power gains:</strong></p>
<ul>
  <li>\(|h_1|^2 = 1^2 + 0^2 = \mathbf{1.00}\)</li>
  <li>\(|h_2|^2 = 0.5^2 + 0.5^2 = 0.25 + 0.25 = \mathbf{0.50}\)</li>
  <li>\(|h_3|^2 = (-0.3)^2 + 0.4^2 = 0.09 + 0.16 = \mathbf{0.25}\)</li>
  <li>\(G = 1.00 + 0.50 + 0.25 = \mathbf{1.75}\)</li>
</ul>
<p><strong>(b) SNRs (\(\text{SNR}_i = |h_i|^2 P / N_0\), with \(P/N_0 = 2/0.25 = 8\)):</strong></p>
<ul>
  <li>\(\text{SNR}_1 = 1.00 \times 8 = \mathbf{8.0}\) (\(9.03\text{ dB}\)) &rarr; <strong>SC \(= 8.0\) (\(9.03\text{ dB}\))</strong></li>
  <li>\(\text{SNR}_2 = 0.50 \times 8 = \mathbf{4.0}\) (\(6.02\text{ dB}\))</li>
  <li>\(\text{SNR}_3 = 0.25 \times 8 = \mathbf{2.0}\) (\(3.01\text{ dB}\))</li>
  <li>\(\text{SNR}_{\text{MRC}} = 8 + 4 + 2 = \mathbf{14.0} \implies 10\log_{10}(14) = \mathbf{11.46\text{ dB}}\)</li>
</ul>
<p><strong>(c) MRC gain over SC:</strong> \(11.46 - 9.03 = \mathbf{+2.43\text{ dB}}\) (75% higher linear SNR!).</p>`,
    explanation: String.raw`<p>Quick check: \(\text{SNR}_{\text{MRC}} = G \cdot (P/N_0) = 1.75 \times 8 = 14.0\) — always matches \(\sum \text{SNR}_i\) when noise powers are equal!</p>`
  },
  {
    id: "q-m7-053",
    moduleId: "mod-7",
    topic: "SIMO MRC Numericals",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`<strong>Complex QPSK Symbol in \(1\times 2\) SIMO MRC:</strong> A complex symbol \(x = 1 + j\) is transmitted over noiseless channels \(h_1 = 0.5 + 0.5j\) and \(h_2 = 1 + 0j\). Compute \(y_1, y_2\), apply MRC conjugate weights \(w_i = h_i^*\), find \(z\) and \(G\), and prove \(\hat{x} = z/G\) recovers \(x = 1 + j\) exactly.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Received signals (noiseless):</strong></p>
<ul>
  <li>\(y_1 = h_1 x = (0.5 + 0.5j)(1 + j) = (0.5 - 0.5) + j(0.5 + 0.5) = \mathbf{j}\) (pure imaginary!)</li>
  <li>\(y_2 = h_2 x = (1)(1 + j) = \mathbf{1 + j}\)</li>
</ul>
<p><strong>Conjugate weights &amp; products:</strong></p>
<ul>
  <li>\(w_1 = h_1^* = 0.5 - 0.5j\), \(w_1 y_1 = (0.5 - 0.5j)(j) = \mathbf{0.5 + 0.5j}\), \(|h_1|^2 = 0.5\).</li>
  <li>\(w_2 = h_2^* = 1\), \(w_2 y_2 = \mathbf{1 + j}\), \(|h_2|^2 = 1.0\).</li>
</ul>
<p><strong>Combine &amp; normalize:</strong></p>
<ul>
  <li>\(z = (0.5 + 0.5j) + (1 + j) = \mathbf{1.5 + 1.5j}\)</li>
  <li>\(G = |h_1|^2 + |h_2|^2 = 0.5 + 1.0 = \mathbf{1.5}\)</li>
  <li>\(\hat{x} = \dfrac{1.5 + 1.5j}{1.5} = \mathbf{1 + j} = x\) &check;</li>
</ul>`,
    explanation: String.raw`<p>Even though \(h_1\) rotated \(x\) by \(+45^\circ\) into the pure imaginary number \(j\), multiplying by \(h_1^*\) rotated it right back onto the exact phase of \(x\) without distorting the QPSK constellation point!</p>`
  },
  {
    id: "q-m7-054",
    moduleId: "mod-7",
    topic: "SIMO MRC Theory",
    type: "tf",
    source: "Extra Practice (Lec 7, Slide 25)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> Multiplying every MRC weight \(w_i\) by a common nonzero constant \(c\) (for example, using \(w_i = 5 h_i^*\) instead of \(w_i = h_i^*\)) changes the output SNR of the combiner.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> Directly noted on <strong>Lec 7, Slide 25</strong>: <em>&ldquo;Common nonzero scaling does not change SNR.&rdquo;</em> Scaling all weights by \(c\) multiplies both signal power and noise power by \(|c|^2\), which cancels cleanly in the SNR ratio.</p>`
  },
  {
    id: "q-m7-055",
    moduleId: "mod-7",
    topic: "SIMO MRC Theory",
    type: "short",
    source: "Extra Practice (Lec 7, Slide 48)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`When MRC multiplies a received branch \(y_i = h_i x + n_i\) by \(w_i = h_i^*\), we obtain \(w_i y_i = |h_i|^2 x + h_i^* n_i\). Identify the physical meaning of each term, explain what happens when we sum across all \(N\) branches, and state why we divide by \(G = \sum |h_i|^2\).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>Signal term (\(|h_i|^2 x\)):</strong> Since \(h_i^* h_i = |h_i|^2\) is purely real and non-negative, the channel phase rotation is canceled completely and the copy of \(x\) is weighted by its channel power.</li>
  <li><strong>Noise term (\(h_i^* n_i\)):</strong> Leftover uncorrelated noise rotated and scaled by \(h_i^*\).</li>
  <li><strong>Summing across \(N\) branches:</strong> Signal amplitudes add <em>coherently in phase</em> (\(\sum |h_i|^2 x = Gx\)), while uncorrelated noise adds incoherently (in power), boosting output SNR to \(\sum \gamma_i\).</li>
  <li><strong>Dividing by \(G = \sum |h_i|^2\):</strong> Removes the net amplitude scaling so the final estimate \(\hat{x} = x + \text{noise}/G\) is properly centered on the true constellation symbols for detection!</li>
</ul>`,
    explanation: String.raw`<p><strong>Rubric (3 marks):</strong> 1 mark for real/positive signal term; 1 mark for coherent signal vs incoherent noise summation; 1 mark for why normalization by \(G\) recovers the true scale of \(x\).</p>`
  },
  {
    id: "q-m7-056",
    moduleId: "mod-7",
    topic: "SIMO System Model",
    type: "draw",
    source: "Extra Practice (Lec 7, Slides 26 & 43)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`Draw the complete block diagram of a \(1 \times N\) <strong>SIMO receiver with Maximal Ratio Combining (MRC)</strong> from transmitted symbol \(x\) through final estimate \(\hat{x}\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required blocks &amp; labels (left to right):</strong></p>
<ol>
  <li><strong>Transmitter (Tx):</strong> 1 antenna sending scalar symbol \(x\) (or \(s(t)\)).</li>
  <li><strong>Channel branches:</strong> \(N\) arrows labeled \(h_1, h_2, \dots, h_N\) going to \(N\) receive antennas.</li>
  <li><strong>Additive noise:</strong> Summing node at each Rx antenna adding \(n_1, n_2, \dots, n_N\) to produce \(y_i = h_i x + n_i\).</li>
  <li><strong>Weighting multipliers:</strong> \(N\) blocks labeled \(w_1 = h_1^*,\; w_2 = h_2^*,\; \dots,\; w_N = h_N^*\) (with a note that CSI provides \(\hat{h}_i\)).</li>
  <li><strong>Combiner summer (\(\Sigma\)):</strong> Adds all \(w_i y_i\) to produce \(z = \sum_{i=1}^N w_i y_i\).</li>
  <li><strong>Normalization block (\(\div G\)):</strong> Divides by \(G = \sum_{i=1}^N |h_i|^2\) to output estimated symbol \(\hat{x}\).</li>
</ol>`,
    explanation: String.raw`<p><strong>Rubric (5 marks):</strong> 1 mark each for Tx &amp; \(N\) channels, AWGN nodes, conjugate weights \(h_i^*\), summer \(\Sigma\), and normalization \(1/G\).</p>`
  }
);

window.CSD441_DATA.questions.push(
  // =========================================================================
  // MODULE 8 — PART A: REAL OLD FINAL QUESTIONS (15 Qs: q-m8-001 .. q-m8-015)
  // =========================================================================
  {
    id: "q-m8-001",
    moduleId: "mod-8",
    topic: "Single-Carrier vs OFDM",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 54)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`What is the primary issue faced in single-carrier transmission systems in frequency-selective channels?`,
    diagramId: null,
    options: [
      String.raw`Inter-Symbol Interference (ISI)`,
      String.raw`Adjacent Channel Interference`,
      String.raw`Inter-Carrier Interference (ICI)`,
      String.raw`Doppler Shift`
    ],
    answerIndex: 0,
    explanation: String.raw`<div class="callout callout-trap"><strong>Student Exam Trap Warning:</strong> On the scanned Final 2024-2025 paper, the student mistakenly circled <strong>C (ICI)</strong>! A single-carrier system has only <em>one</em> carrier, so there are no neighbor subcarriers to cause ICI. The correct answer is <strong>A (ISI)</strong>!</div>
<p><strong>Correct: A) Inter-Symbol Interference (ISI).</strong></p>
<ul>
  <li><strong>A (Right):</strong> In a wideband frequency-selective channel (\(B_s \gt B_c\), equivalently \(T_s \lt \sigma_\tau\)), delayed multipath echoes smear symbols beyond their time slots into subsequent symbols, causing <strong>ISI</strong> (Lec 8, Slides 39–40).</li>
  <li><strong>C (Wrong):</strong> ICI occurs in <em>multi-carrier</em> systems (FDM/OFDM) when subcarriers overlap or lose orthogonality.</li>
  <li><strong>B &amp; D (Wrong):</strong> ACI is leakage from neighboring frequency bands; Doppler shift is motion-induced frequency shift, not the primary time-dispersion artifact of single-carrier channels.</li>
</ul>`
  },
  {
    id: "q-m8-002",
    moduleId: "mod-8",
    topic: "OFDM Cyclic Prefix",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 55)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What technique does OFDM use to reduce Inter-Symbol Interference (ISI)?`,
    diagramId: null,
    options: [
      String.raw`Guard bands`,
      String.raw`Cyclic prefix`,
      String.raw`Power control`,
      String.raw`Time division`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Cyclic prefix.</strong></p>
<p><strong>Guaranteed Repeat Topic:</strong> Appeared in <em>both</em> Final 2024-2025 and Final 2025-2026!</p>
<ul>
  <li><strong>B (Right):</strong> OFDM prepends a cyclic prefix (CP) — a copy of the tail end of the OFDM symbol — longer than the maximum channel delay spread to absorb multipath echoes and preserve circular convolution/orthogonality, eliminating ISI.</li>
  <li><strong>A (Wrong):</strong> Frequency guard bands fight <em>ACI/ICI</em> in the frequency domain, not multipath ISI in the time domain.</li>
  <li><strong>C &amp; D (Wrong):</strong> Power control manages interference/battery; time division (TDMA) shares access among users.</li>
</ul>`
  },
  {
    id: "q-m8-003",
    moduleId: "mod-8",
    topic: "OFDM Inter-Carrier Interference",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 56)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`What causes Inter-Carrier Interference (ICI) in OFDM systems?`,
    diagramId: null,
    options: [
      String.raw`High transmission power`,
      String.raw`Lack of guard bands`,
      String.raw`Loss of subcarrier orthogonality due to frequency offsets or Doppler shift`,
      String.raw`Use of a cyclic prefix`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Loss of subcarrier orthogonality due to frequency offsets or Doppler shift.</strong></p>
<ul>
  <li><strong>C (Right):</strong> Directly from <strong>Lec 8, Slides 45 &amp; 52</strong>: OFDM intentionally overlaps subcarriers with zero interference <em>only</em> while \(\Delta f = 1/T\). Relative motion (Doppler shift) or oscillator phase noise / carrier frequency offset (CFO) shifts subcarriers off neighbors' zero-crossings, creating ICI.</li>
  <li><strong>B (Wrong):</strong> OFDM does <em>not</em> use frequency guard bands between adjacent subcarriers — orthogonality replaces them!</li>
  <li><strong>D (Wrong):</strong> The cyclic prefix prevents ISI and helps preserve orthogonality across multipath echoes.</li>
</ul>`
  },
  {
    id: "q-m8-004",
    moduleId: "mod-8",
    topic: "Guard Bands",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 57)",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What is the primary function of guard bands in a wireless communication system?`,
    diagramId: null,
    options: [
      String.raw`Eliminate ISI`,
      String.raw`Eliminate ICI in OFDM`,
      String.raw`Improve subcarrier orthogonality`,
      String.raw`Reduce adjacent channel interference`
    ],
    answerIndex: 3,
    explanation: String.raw`<p><strong>Correct: D) Reduce adjacent channel interference.</strong></p>
<ul>
  <li><strong>D (Right):</strong> Frequency guard bands leave unused spectrum between neighboring frequency allocations so spectral roll-off does not spill into adjacent channels (reducing ACI, and reducing ICI in conventional non-orthogonal FDM at the cost of wasted bandwidth; Lec 8, Slide 46).</li>
  <li><strong>A (Wrong):</strong> Time-domain <em>guard intervals / cyclic prefixes</em> fight ISI, not frequency guard bands.</li>
  <li><strong>B &amp; C (Wrong):</strong> OFDM eliminates ICI via <em>orthogonality</em> (\(\Delta f = 1/T\)), not guard bands between subcarriers.</li>
</ul>`
  },
  {
    id: "q-m8-005",
    moduleId: "mod-8",
    topic: "Wi-Fi 2.4 GHz Channels",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 58)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`How many channels are defined in the 2.4 GHz Wi-Fi band?`,
    diagramId: null,
    options: [
      String.raw`11`,
      String.raw`13`,
      String.raw`16`,
      String.raw`14`
    ],
    answerIndex: 3,
    explanation: String.raw`<p><strong>Correct: D) 14.</strong></p>
<p>Directly from <strong>Lec 8, Slides 63 &amp; 65 (Table 4)</strong>: the 2.4 GHz ISM band defines <strong>14 channels total</strong> (center frequencies \(2412\text{–}2484\text{ MHz}\)). Note regional availability: only <strong>11</strong> in US/FCC, <strong>13</strong> in Europe/ETSI, and all <strong>14</strong> in Japan (with only <strong>3 non-overlapping</strong> channels: 1, 6, 11).</p>`
  },
  {
    id: "q-m8-006",
    moduleId: "mod-8",
    topic: "Wi-Fi 2.4 GHz Channels",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 59)",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What is the default Wi-Fi channel used by most routers in the 2.4 GHz band?`,
    diagramId: null,
    options: [
      String.raw`Channel 1`,
      String.raw`Channel 6`,
      String.raw`Channel 11`,
      String.raw`Channel 14`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Channel 6.</strong></p>
<p>Verbatim slide lift from <strong>Lec 8, Slide 63</strong>: <em>&ldquo;Most Wi-Fi routers default to channel 6.&rdquo;</em> Channel 6 is the middle non-overlapping channel centered at \(2437\text{ MHz}\) (\(2426\text{–}2448\text{ MHz}\)).</p>`
  },
  {
    id: "q-m8-007",
    moduleId: "mod-8",
    topic: "Wi-Fi MAC (Hidden Node)",
    type: "mcq",
    source: "Old Final 2024-2025 (MCQ 60)",
    sourceBadge: "Old Final",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which wireless protocol feature is primarily used to address the Hidden Node Problem in Wi-Fi networks?`,
    diagramId: null,
    options: [
      String.raw`CSMA/CD`,
      String.raw`RTS/CTS handshake`,
      String.raw`Beacon frames`,
      String.raw`MAC address filtering`
    ],
    answerIndex: 1,
    explanation: String.raw`<div class="callout callout-tip"><strong>Out-of-Deck Note:</strong> Wi-Fi MAC / RTS-CTS is general IEEE 802.11 knowledge not printed inside Lec 8 Slides 53–65, yet it was tested directly on Final 2024-2025!</div>
<p><strong>Correct: B) RTS/CTS handshake.</strong></p>
<ul>
  <li><strong>B (Right):</strong> Before sending data, the sender transmits <strong>Request-to-Send (RTS)</strong>; the AP replies with <strong>Clear-to-Send (CTS)</strong> containing a duration timer (NAV). Even &ldquo;hidden&rdquo; nodes that cannot hear the sender <em>can</em> hear the AP's CTS and defer transmission to avoid collisions.</li>
  <li><strong>A (Wrong):</strong> CSMA/CD (Collision Detection) is for <em>wired</em> Ethernet; wireless radios cannot listen while transmitting.</li>
  <li><strong>C &amp; D (Wrong):</strong> Beacons advertise the AP network; MAC filtering is basic access control.</li>
</ul>`
  },
  {
    id: "q-m8-008",
    moduleId: "mod-8",
    topic: "OFDM Cyclic Prefix",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 20)",
    sourceBadge: "Old Final",
    frequency: "repeated",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Cyclic Prefix (CP) is:`,
    diagramId: null,
    options: [
      String.raw`A new symbol`,
      String.raw`Delay reducer`,
      String.raw`Noise filter`,
      String.raw`Copy of end inserted at start`
    ],
    answerIndex: 3,
    explanation: String.raw`<p><strong>Correct: D) Copy of end inserted at start.</strong></p>
<p><strong>Guaranteed Repeat Topic:</strong> Tested in both Final 2024-2025 and Final 2025-2026! Copying the last \(T_{\text{CP}}\) seconds of an OFDM symbol and prepending them to the beginning turns linear multipath convolution into circular convolution and absorbs ISI as long as \(T_{\text{CP}} \ge \tau_{\max}\).</p>`
  },
  {
    id: "q-m8-009",
    moduleId: "mod-8",
    topic: "MIMO Fundamentals",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 34)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`MIMO uses antennas at:`,
    diagramId: null,
    options: [
      String.raw`Tx only`,
      String.raw`Rx only`,
      String.raw`Both Tx &amp; Rx`,
      String.raw`Base station only`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Both Tx &amp; Rx.</strong></p>
<p>Directly from <strong>Lec 8, Slide 5</strong>: <strong>M</strong>ultiple-<strong>I</strong>nput <strong>M</strong>ultiple-<strong>O</strong>utput uses multiple transmit antennas AND multiple receive antennas. (Tx only = MISO; Rx only = SIMO; 1 Tx &amp; 1 Rx = SISO.)</p>`
  },
  {
    id: "q-m8-010",
    moduleId: "mod-8",
    topic: "MIMO Fundamentals",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 35)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`MIMO benefit:`,
    diagramId: null,
    options: [
      String.raw`Lower data rate`,
      String.raw`Reduced reliability`,
      String.raw`Higher latency`,
      String.raw`Higher spectral efficiency`
    ],
    answerIndex: 3,
    explanation: String.raw`<p><strong>Correct: D) Higher spectral efficiency.</strong></p>
<p>Directly from <strong>Lec 8, Slides 5 &amp; 12</strong>: MIMO transmits multiple spatial streams in the same frequency band and time slot, increasing bits/s/Hz (spectral efficiency), data rate, and/or reliability.</p>`
  },
  {
    id: "q-m8-011",
    moduleId: "mod-8",
    topic: "MIMO Matrix Model",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 36)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`If the received signal is modelled as \(\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}\), then \(\mathbf{H}\) is:`,
    diagramId: null,
    options: [
      String.raw`Channel Noise`,
      String.raw`Channel precoding matrix`,
      String.raw`Channel response matrix`,
      String.raw`Receiver filter`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Channel response matrix.</strong></p>
<p>Per <strong>Lec 8, Slides 9–10 &amp; 18</strong>: \(\mathbf{y}\) is the \(L\times 1\) received vector, \(\mathbf{x}\) is the \(N\times 1\) transmitted vector, \(\mathbf{n}\) is the \(L\times 1\) noise vector, and \(\mathbf{H}\) is the \(L\times N\) <strong>channel response matrix</strong> containing every path gain \(h_{k,m}\) from Tx antenna \(m\) to Rx antenna \(k\).</p>`
  },
  {
    id: "q-m8-012",
    moduleId: "mod-8",
    topic: "Spatial Multiplexing",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 37)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Spatial Multiplexing increases:`,
    diagramId: null,
    options: [
      String.raw`Coverage`,
      String.raw`Data rate`,
      String.raw`Range`,
      String.raw`Power`
    ],
    answerIndex: 1,
    explanation: String.raw`<div class="callout callout-trap"><strong>Student Exam Trap Warning:</strong> On the scanned Final 2025-2026 paper, the student mistakenly circled <strong>C (Range)</strong>! Remember the exact 3-way slogan from <strong>Lec 8, Slide 7</strong>:<br>&bull; <strong>Spatial Multiplexing (SM)</strong> &rarr; <strong>Data rate</strong><br>&bull; <strong>Space-Time Coding (STC)</strong> &rarr; <strong>Reliability / Quality</strong><br>&bull; <strong>Beamforming</strong> &rarr; <strong>Coverage / Capacity / Range</strong></div>
<p><strong>Correct: B) Data rate.</strong> SM sends multiple independent streams simultaneously on the same frequency, multiplying throughput up to \(\min(N, L) \times R\).</p>`
  },
  {
    id: "q-m8-013",
    moduleId: "mod-8",
    topic: "MIMO Limitations",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 38)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Limitation of adding more antennas:`,
    diagramId: null,
    options: [
      String.raw`Channel correlation`,
      String.raw`Reduced diversity`,
      String.raw`Too much free space`,
      String.raw`Low power`
    ],
    answerIndex: 0,
    explanation: String.raw`<p><strong>Correct: A) Channel correlation.</strong></p>
<p>Per <strong>Lec 8, Slides 13–15</strong>, packing antennas closer than \(\lambda/2\) on compact devices causes <strong>high spatial channel correlation</strong>, which makes the channel matrix ill-conditioned and destroys both diversity and multiplexing gains. (The other 3 limitations are hardware complexity/cost, power/energy consumption, and signal processing complexity.)</p>`
  },
  {
    id: "q-m8-014",
    moduleId: "mod-8",
    topic: "Space-Time Coding (STC)",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 39)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`Space-Time Coding in MIMO is used to increase:`,
    diagramId: null,
    options: [
      String.raw`Data rate`,
      String.raw`Bandwidth`,
      String.raw`Quality`,
      String.raw`Security`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Quality.</strong></p>
<p>Directly from <strong>Lec 8, Slide 7</strong>: <em>&ldquo;Space-Time Coding (STC): Adds diversity across antennas and time &rarr; Increases reliability and link quality.&rdquo;</em> STC (like Alamouti \(2\times 1\)) sends redundant coded copies, NOT extra independent data streams — so peak data rate does not double.</p>`
  },
  {
    id: "q-m8-015",
    moduleId: "mod-8",
    topic: "OFDM Orthogonality",
    type: "mcq",
    source: "Old Final 2025-2026 (MCQ 40)",
    sourceBadge: "Old Final",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 0.5,
    prompt: String.raw`If \(T\) is the symbol duration, then the subcarrier spacing for orthogonality in OFDM is given as:`,
    diagramId: null,
    options: [
      String.raw`\(1/T\)`,
      String.raw`\(T\)`,
      String.raw`\(2T\)`,
      String.raw`\(f_0 - f_1\)`
    ],
    answerIndex: 0,
    explanation: String.raw`<p><strong>Correct: A) \(1/T\).</strong></p>
<p>Directly from <strong>Lec 8, Slide 52</strong>: subcarriers \(f_k = f_0 + k\,\Delta f\) are mutually orthogonal over useful symbol period \(T\) when \(\Delta f = \dfrac{1}{T}\). At each subcarrier's sampling peak, every other subcarrier's \(\operatorname{sinc}\) spectrum equals exactly zero!</p>`
  },

  // =========================================================================
  // MODULE 8 — PART B: EXTRA PRACTICE (53 Qs: q-m8-016 .. q-m8-068)
  // =========================================================================
  // --- Topic 1: MIMO Fundamentals, Taxonomy, Matrix Model, SM & Limitations (q-m8-016 .. q-m8-027)
  {
    id: "q-m8-016",
    moduleId: "mod-8",
    topic: "MIMO Techniques",
    type: "compare",
    source: "Extra Practice (Lec 8, Slides 7–8)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 6,
    prompt: String.raw`Compare the <strong>three independent MIMO techniques</strong> from Lecture 8: <strong>Spatial Multiplexing (SM)</strong>, <strong>Space-Time Coding (STC)</strong>, and <strong>Beamforming</strong> across Primary Goal, How Antennas Are Used, Redundancy vs. Parallelism, CSI Need, and Example.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>Spatial Multiplexing (SM)</th><th>Space-Time Coding (STC)</th><th>Beamforming</th></tr></thead>
  <tbody>
    <tr><td><strong>Primary Goal</strong></td><td>Increase <strong>data rate</strong> / spectral efficiency</td><td>Increase <strong>reliability / link quality</strong> (lower BER)</td><td>Increase <strong>coverage, range &amp; capacity</strong></td></tr>
    <tr><td><strong>Antenna Role</strong></td><td>Send independent streams in parallel</td><td>Send related coded copies across space &amp; time</td><td>Apply complex weights \(w_i\) to steer main beam</td></tr>
    <tr><td><strong>Rate vs. Diversity</strong></td><td>Up to \(\min(N,L)\times R\) rate gain</td><td>Rate \(=1\) (Alamouti); full transmit diversity</td><td>Array gain \(N\) (\(+10\log_{10}N\text{ dB}\))</td></tr>
    <tr><td><strong>Tx CSI Needed?</strong></td><td>Optional (helps precoding)</td><td>No (standard Alamouti needs Rx CSI only)</td><td><strong>Yes</strong> (critical to aim beam correctly)</td></tr>
    <tr><td><strong>Example</strong></td><td>LTE/Wi-Fi multi-stream SU-MIMO</td><td>Alamouti \(2\times 1\) STC</td><td>5G massive-MIMO directed beams</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<p><strong>Rubric (6 marks):</strong> 2 marks per technique covering primary goal, mechanism, and rate/diversity/CSI behavior.</p>`
  },
  {
    id: "q-m8-017",
    moduleId: "mod-8",
    topic: "MIMO Taxonomy",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 8)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which beamforming-based MIMO variant allows a base station to steer separate beams to <strong>serve multiple users simultaneously</strong> on the same time-frequency resource?`,
    diagramId: null,
    options: [
      String.raw`Single-User MIMO (SU-MIMO)`,
      String.raw`Multi-User MIMO (MU-MIMO)`,
      String.raw`Single-Input Single-Output (SISO)`,
      String.raw`Alamouti \(2\times 1\) STC`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Multi-User MIMO (MU-MIMO).</strong></p>
<p>From <strong>Lec 8, Slide 8</strong>: SU-MIMO focuses energy for <em>one</em> user; <strong>MU-MIMO</strong> serves <em>multiple</em> users simultaneously; Massive MIMO scales this up to very many antennas for large capacity gains.</p>`
  },
  {
    id: "q-m8-018",
    moduleId: "mod-8",
    topic: "MIMO Matrix Model",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slides 9–10 & 18)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`A MIMO wireless link has \(N = 3\) transmit antennas and \(L = 4\) receive antennas, modeled by \(\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}\). Give the exact matrix dimensions of \(\mathbf{x}\), \(\mathbf{y}\), \(\mathbf{n}\), and \(\mathbf{H}\), and state the total number of distinct channel coefficients inside \(\mathbf{H}\).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>\(\mathbf{x}\) (transmitted vector):</strong> \(N \times 1 = \mathbf{3 \times 1}\)</li>
  <li><strong>\(\mathbf{y}\) (received vector):</strong> \(L \times 1 = \mathbf{4 \times 1}\)</li>
  <li><strong>\(\mathbf{n}\) (noise vector):</strong> \(L \times 1 = \mathbf{4 \times 1}\)</li>
  <li><strong>\(\mathbf{H}\) (channel response matrix):</strong> \(L \times N = \mathbf{4 \times 3}\)</li>
  <li><strong>Total channel paths:</strong> \(L \times N = 4 \times 3 = \mathbf{12\text{ channel coefficients}}\).</li>
</ul>
<p><em>Dimension check:</em> \((4 \times 3)(3 \times 1) + (4 \times 1) = (4 \times 1)\) &check;.</p>`,
    explanation: String.raw`<p>Always remember: number of <strong>rows = Rx antennas (\(L\))</strong>, number of <strong>columns = Tx antennas (\(N\))</strong> — matching \(y_k = \sum_{m=1}^{N} h_{k,m} x_m + n_k\).</p>`
  },
  {
    id: "q-m8-019",
    moduleId: "mod-8",
    topic: "MIMO Matrix Model",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slides 9–11)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Using the RX-first convention from Lecture 8 Slides 9–10 (\(h_{k,m}\) = path from Tx \(m\) to Rx \(k\)), a \(2\times 2\) MIMO link has \(h_{11} = 1.0\), \(h_{12} = 0.5\), \(h_{21} = 0.2\), \(h_{22} = 0.8\). The transmitter sends \(\mathbf{x} = [1,\; -1]^T\) and receiver noise is \(\mathbf{n} = [0.1,\; -0.05]^T\).<br>(a) Write out \(\mathbf{H}\) and compute the received vector \(\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}\).<br>(b) Briefly warn how Slide 11's embedded diagram flips the subscript order.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Matrix multiplication:</strong></p>
<div class="math-block">$$\mathbf{y} = \begin{bmatrix} 1.0 & 0.5 \\ 0.2 & 0.8 \end{bmatrix}\begin{bmatrix} 1 \\ -1 \end{bmatrix} + \begin{bmatrix} 0.1 \\ -0.05 \end{bmatrix} = \begin{bmatrix} 1.0 - 0.5 \\ 0.2 - 0.8 \end{bmatrix} + \begin{bmatrix} 0.1 \\ -0.05 \end{bmatrix} = \begin{bmatrix} 0.5 \\ -0.6 \end{bmatrix} + \begin{bmatrix} 0.1 \\ -0.05 \end{bmatrix} = \begin{bmatrix} \mathbf{0.6} \\ \mathbf{-0.65} \end{bmatrix}$$</div>
<p><strong>(b) Index-convention warning:</strong> Slides 9–10 define <strong>RX-first</strong> (\(h_{k,m}\): Tx \(m \to\) Rx \(k\), so \(h_{12}\) goes from Tx 2 to Rx 1). However, Slide 11's embedded Spatial Multiplexing graphic labels the crossing arrows <strong>TX-first</strong> (\(h_{m,k}\): e.g., \(h_{12}\) from Tx 1 to Rx 2). Mixing these up transposes \(\mathbf{H}\) and gives the wrong off-diagonal terms!</p>`,
    explanation: String.raw`<p>Python-verified: \(y_1 = 0.6\), \(y_2 = -0.65\). Always double-check whether a problem defines \(h_{rx,tx}\) or \(h_{tx,rx}\) before populating \(\mathbf{H}\).</p>`
  },
  {
    id: "q-m8-020",
    moduleId: "mod-8",
    topic: "Spatial Multiplexing",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slide 12)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`A single spatial stream delivers \(R = 50\text{ Mbps}\). Assuming rich scattering (full-rank channel), compute the maximum number of independent parallel streams and peak Spatial Multiplexing data rate for:<br>(a) \(4 \times 2\) MIMO (4 Tx, 2 Rx)<br>(b) \(2 \times 4\) MIMO (2 Tx, 4 Rx)<br>(c) \(4 \times 4\) MIMO (4 Tx, 4 Rx)`,
    diagramId: null,
    answerText: String.raw`<p>Maximum independent streams \(= \text{rank}(\mathbf{H}) \le \min(N, L)\), so \(R_{\max} = \min(N, L) \times R\):</p>
<ul>
  <li><strong>(a) \(4 \times 2\):</strong> \(\min(4, 2) = \mathbf{2\text{ streams}} \implies 2 \times 50 = \mathbf{100\text{ Mbps}}\) (NOT \(200\text{ Mbps}\)!).</li>
  <li><strong>(b) \(2 \times 4\):</strong> \(\min(2, 4) = \mathbf{2\text{ streams}} \implies 2 \times 50 = \mathbf{100\text{ Mbps}}\) (extra Rx antennas can still add diversity/array gain!).</li>
  <li><strong>(c) \(4 \times 4\):</strong> \(\min(4, 4) = \mathbf{4\text{ streams}} \implies 4 \times 50 = \mathbf{200\text{ Mbps}}\).</li>
</ul>`,
    explanation: String.raw`<div class="callout callout-trap"><strong>Common Exam Trap:</strong> A \(4\times 2\) system cannot push 4 parallel streams — the smaller antenna count bottlenecks the matrix rank! Peak rate is capped at \(\min(N, L) \times R\).</div>`
  },
  {
    id: "q-m8-021",
    moduleId: "mod-8",
    topic: "MIMO Limitations",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slides 13–15)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`At \(2.4\text{ GHz}\) (\(\lambda = 12.5\text{ cm}\)), what is the minimum antenna spacing needed to keep MIMO channels uncorrelated, and why is this difficult on a small smartphone?`,
    diagramId: null,
    options: [
      String.raw`\(\lambda/2 = 6.25\text{ cm}\); compact phone bodies force antennas closer, raising correlation`,
      String.raw`\(\lambda/4 = 3.125\text{ cm}\); phones have no metal frames`,
      String.raw`\(2\lambda = 25\text{ cm}\); phones cannot transmit above 1 GHz`,
      String.raw`\(0.1\lambda = 1.25\text{ cm}\); spacing never affects MIMO`
    ],
    answerIndex: 0,
    explanation: String.raw`<p><strong>Correct: A) \(\lambda/2 = 6.25\text{ cm}\); compact phone bodies force antennas closer, raising correlation.</strong></p>
<p>Directly combines <strong>Lec 8, Slides 14–15</strong>: \(d \ge \lambda/2 = 12.5/2 = 6.25\text{ cm}\). A Wi-Fi router with external whip antennas easily maintains spacing, whereas a slim smartphone struggles to fit multiple independent antennas at 2.4 GHz.</p>`
  },
  {
    id: "q-m8-022",
    moduleId: "mod-8",
    topic: "MIMO Limitations",
    type: "short",
    source: "Extra Practice (Lec 8, Slides 13–18)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Name and briefly explain the <strong>four major MIMO limitations</strong> covered in Lecture 8 (Slides 13–18), and give one engineering mitigation for each.`,
    diagramId: null,
    answerText: String.raw`<ol>
  <li><strong>Channel Correlation (Antenna Spacing &amp; Device Size):</strong> Placing antennas closer than \(\lambda/2\) makes paths look identical, losing diversity/multiplexing gains (severe on compact smartphones). <em>Mitigation:</em> Space antennas \(\ge \lambda/2\) (or use higher carrier frequencies / orthogonal polarizations).</li>
  <li><strong>Hardware Complexity &amp; Cost:</strong> More antennas require more dedicated RF chains, increasing cost, size, and deployment expense. <em>Mitigation:</em> Hybrid beamforming and advanced antenna design.</li>
  <li><strong>Power &amp; Energy Consumption:</strong> Every extra antenna consumes Tx power, Rx power, and baseband processing power — critical on battery devices. <em>Mitigation:</em> Energy-efficient precoding and smart power allocation.</li>
  <li><strong>Signal Processing Complexity:</strong> Recovering \(\mathbf{x}\) from \(\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}\) requires high-dimensional matrix inversion/equalization and precoding computations. <em>Mitigation:</em> Efficient linear/iterative detectors (ZF/MMSE) and specialized hardware accelerators.</li>
</ol>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark per limitation with accurate explanation and practical mitigation.</p>`
  },
  {
    id: "q-m8-023",
    moduleId: "mod-8",
    topic: "MIMO Limitations",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 18)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Given \(\mathbf{y} = \mathbf{H}\mathbf{x} + \mathbf{n}\), what fundamental mathematical task must a MIMO receiver perform to recover the transmitted vector \(\mathbf{x}\)?`,
    diagramId: null,
    options: [
      String.raw`Square every element of \(\mathbf{y}\)`,
      String.raw`Invert (undo) the effect of the channel matrix \(\mathbf{H}\)`,
      String.raw`Integrate \(\mathbf{H}\) over one carrier cycle`,
      String.raw`Discard all receive antennas except the first`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Invert (undo) the effect of the channel matrix \(\mathbf{H}\).</strong></p>
<p>Directly from <strong>Lec 8, Slide 18</strong>: recovering \(\mathbf{x}\) from the mixed received vector \(\mathbf{y}\) requires inverting the effect of the \(L\times N\) channel matrix \(\mathbf{H}\) — which grows rapidly in computational complexity with larger arrays.</p>`
  },
  {
    id: "q-m8-024",
    moduleId: "mod-8",
    topic: "MIMO Fundamentals",
    type: "tf",
    source: "Extra Practice (Lec 8, Slide 5)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> A \(3 \times 3\) MIMO link contains exactly \(6\) individual point-to-point channel paths between the transmitter and receiver.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> It forms a complete bipartite graph of \(3 \times 3 = \mathbf{9}\) channel paths (each of the 3 Tx antennas connects to all 3 Rx antennas; Lec 8, Slide 5). Never add \(N + L\) when the model multiplies \(N \times L\)!</p>`
  },
  {
    id: "q-m8-025",
    moduleId: "mod-8",
    topic: "Spatial Multiplexing",
    type: "tf",
    source: "Extra Practice (Lec 8, Slide 12)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> A \(4 \times 2\) MIMO system (4 transmit, 2 receive antennas) can achieve up to \(4\times\) the single-stream data rate using Spatial Multiplexing.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> Spatial Multiplexing streams are limited by the channel rank \(\le \min(N, L) = \min(4, 2) = \mathbf{2}\), so the peak rate is up to \(2\times R\), not \(4\times R\)!</p>`
  },
  {
    id: "q-m8-026",
    moduleId: "mod-8",
    topic: "MIMO Limitations",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 16)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which technique specifically helps mitigate the high <strong>hardware cost and RF-chain count</strong> of large MIMO antenna arrays?`,
    diagramId: null,
    options: [
      String.raw`Adding more guard bands`,
      String.raw`Hybrid beamforming and advanced antenna design`,
      String.raw`Replacing OFDM with single-carrier AM`,
      String.raw`Removing channel coding`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Hybrid beamforming and advanced antenna design.</strong></p>
<p>Directly from <strong>Lec 8, Slide 16</strong>: hybrid beamforming shares fewer RF chains across many analog phase shifters, dramatically lowering cost and power consumption.</p>`
  },
  {
    id: "q-m8-027",
    moduleId: "mod-8",
    topic: "MIMO Matrix Model",
    type: "draw",
    source: "Extra Practice (Lec 8, Slide 9)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`Draw a complete \(2 \times 2\) MIMO channel block diagram showing Tx block (\(x_1, x_2\)), all 4 directed paths labeled with the <strong>RX-first</strong> convention (\(h_{k,m}\)), Rx summing junctions with AWGN (\(n_1, n_2\)), and outputs (\(y_1, y_2\)).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required elements:</strong></p>
<ol>
  <li>Left <strong>TX Part</strong> with ports \(x_1\) (top) and \(x_2\) (bottom).</li>
  <li><strong>4 directed arrows</strong> labeled RX-first (from Tx \(m\) to Rx \(k\)):
    <ul>
      <li>Tx 1 &rarr; Rx 1: \(h_{1,1}\)</li>
      <li>Tx 2 &rarr; Rx 1: \(h_{1,2}\)</li>
      <li>Tx 1 &rarr; Rx 2: \(h_{2,1}\)</li>
      <li>Tx 2 &rarr; Rx 2: \(h_{2,2}\)</li>
    </ul>
  </li>
  <li>Two <strong>summing nodes (`+`)</strong> injecting noise \(n_1\) at Rx 1 and \(n_2\) at Rx 2.</li>
  <li>Right <strong>RX Part</strong> outputting \(y_1 = h_{11}x_1 + h_{12}x_2 + n_1\) and \(y_2 = h_{21}x_1 + h_{22}x_2 + n_2\).</li>
</ol>`,
    explanation: String.raw`<p><strong>Rubric (5 marks):</strong> 1 mark Tx/Rx blocks, 2 marks all 4 arrows with accurate RX-first subscripts, 1 mark AWGN summing junctions, 1 mark exact output equations.</p>`
  },

  // --- Topic 2: Alamouti 2x1 Space-Time Coding (q-m8-028 .. q-m8-037)
  {
    id: "q-m8-028",
    moduleId: "mod-8",
    topic: "Alamouti STC",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 21)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In the standard <strong>Alamouti \(2 \times 1\) Space-Time Code</strong> sending symbols \(x_1, x_2\) over two time slots \(t_1, t_2\), what does each transmit antenna send in slot \(t_2\)?`,
    diagramId: null,
    options: [
      String.raw`Antenna 1: \(x_2\), &nbsp; Antenna 2: \(x_1\)`,
      String.raw`Antenna 1: \(-x_2^*\), &nbsp; Antenna 2: \(x_1^*\)`,
      String.raw`Antenna 1: \(x_2^*\), &nbsp; Antenna 2: \(-x_1^*\)`,
      String.raw`Antenna 1: \(-x_1\), &nbsp; Antenna 2: \(-x_2\)`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Antenna 1: \(-x_2^*\), Antenna 2: \(x_1^*\).</strong></p>
<table class="data-table">
  <thead><tr><th>Slot</th><th>Antenna 1</th><th>Antenna 2</th></tr></thead>
  <tbody>
    <tr><td>\(t_1\)</td><td>\(x_1\)</td><td>\(x_2\)</td></tr>
    <tr><td>\(t_2\)</td><td><strong>\(-x_2^*\)</strong></td><td><strong>\(x_1^*\)</strong></td></tr>
  </tbody>
</table>
<p>This exact cross-conjugate negative pattern makes the two space-time codewords orthogonal! (Watch out for Option C, which swaps the minus sign to the wrong antenna.)</p>`
  },
  {
    id: "q-m8-029",
    moduleId: "mod-8",
    topic: "Alamouti STC",
    type: "short",
    source: "Extra Practice (Lec 8, Slides 22–24)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 6,
    prompt: String.raw`<strong>Alamouti \(2\times 1\) Orthogonality Proof:</strong> Assuming noiseless reception and constant channel gains \(h_1, h_2\) across two time slots, we receive:<br>\(y_1 = h_1 x_1 + h_2 x_2\) &nbsp; and &nbsp; \(y_2 = -h_1 x_2^* + h_2 x_1^*\).<br>Prove algebraically that the Alamouti combiner \(\hat{x}_1 = h_1^* y_1 + h_2 y_2^*\) and \(\hat{x}_2 = h_2^* y_1 - h_1 y_2^*\) cancels all cross-terms and decouples \(x_1\) and \(x_2\) with gain \(G = |h_1|^2 + |h_2|^2\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Take complex conjugate of \(y_2\):</strong></p>
<div class="math-block">$$y_2^* = (-h_1 x_2^* + h_2 x_1^*)^* = -h_1^* x_2 + h_2^* x_1$$</div>
<p><strong>Step 2 — Extract \(\hat{x}_1\):</strong></p>
<div class="math-block">$$\begin{aligned}
\hat{x}_1 &= h_1^* y_1 + h_2 y_2^* \\
&= h_1^*(h_1 x_1 + h_2 x_2) + h_2(-h_1^* x_2 + h_2^* x_1) \\
&= |h_1|^2 x_1 + \cancel{h_1^* h_2 x_2} - \cancel{h_1^* h_2 x_2} + |h_2|^2 x_1 \\
&= \mathbf{(|h_1|^2 + |h_2|^2)\,x_1}
\end{aligned}$$</div>
<p><strong>Step 3 — Extract \(\hat{x}_2\):</strong></p>
<div class="math-block">$$\begin{aligned}
\hat{x}_2 &= h_2^* y_1 - h_1 y_2^* \\
&= h_2^*(h_1 x_1 + h_2 x_2) - h_1(-h_1^* x_2 + h_2^* x_1) \\
&= \cancel{h_2^* h_1 x_1} + |h_2|^2 x_2 + |h_1|^2 x_2 - \cancel{h_1 h_2^* x_1} \\
&= \mathbf{(|h_1|^2 + |h_2|^2)\,x_2}
\end{aligned}$$</div>
<p><strong>Step 4 — Normalize:</strong> Dividing by \(G = |h_1|^2 + |h_2|^2\) recovers \(x_1\) and \(x_2\) exactly with diversity order 2!</p>`,
    explanation: String.raw`<p><strong>Rubric (6 marks):</strong> 1 mark for \(y_2^*\), 2 marks for \(\hat{x}_1\) derivation &amp; cancellation, 2 marks for \(\hat{x}_2\) derivation &amp; cancellation, 1 mark for dividing by \(G = |h_1|^2 + |h_2|^2\).</p>`
  },
  {
    id: "q-m8-030",
    moduleId: "mod-8",
    topic: "Alamouti STC",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 22)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What key channel assumption must hold across time slots \(t_1\) and \(t_2\) for Alamouti \(2\times 1\) combining to cancel cross-terms completely?`,
    diagramId: null,
    options: [
      String.raw`\(h_1 = h_2\) at all times`,
      String.raw`\(h_1\) and \(h_2\) remain approximately constant over the two consecutive time slots`,
      String.raw`Both channels must be purely real numbers`,
      String.raw`No noise is present at the receiver`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) \(h_1\) and \(h_2\) remain approximately constant over the two consecutive time slots.</strong></p>
<p>If the channel changes rapidly between \(t_1\) and \(t_2\) (very fast fading), \(h_1(t_1) \neq h_1(t_2)\), so the cross-terms fail to cancel completely! Channels do <em>not</em> need to be equal or real, and Alamouti works smoothly in AWGN noise.</p>`
  },
  {
    id: "q-m8-031",
    moduleId: "mod-8",
    topic: "Alamouti STC Numericals",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slides 25–27)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 5,
    prompt: String.raw`<strong>Alamouti \(2\times 1\) Real Noiseless (Lecture 8 Example 1):</strong> BPSK symbols \(s_1 = +1\), \(s_2 = -1\) are sent over real channels \(h_1 = 1.0\) and \(h_2 = 0.5\) with zero noise (\(n_1 = n_2 = 0\)).<br>(a) Write the \(2\times 2\) transmit matrix (slot vs. antenna).<br>(b) Calculate received signals \(y_1\) and \(y_2\).<br>(c) Combine to get \(\hat{s}_1, \hat{s}_2\), compute \(G\), and normalize to recover \(s_1, s_2\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Transmit table</strong> (real numbers, so \(s^* = s\)):</p>
<table class="data-table">
  <thead><tr><th>Slot</th><th>Antenna 1</th><th>Antenna 2</th></tr></thead>
  <tbody>
    <tr><td>\(t_1\)</td><td>\(s_1 = +1\)</td><td>\(s_2 = -1\)</td></tr>
    <tr><td>\(t_2\)</td><td>\(-s_2^* = +1\)</td><td>\(s_1^* = +1\)</td></tr>
  </tbody>
</table>
<p><strong>(b) Received signals:</strong></p>
<ul>
  <li>\(y_1 = (1.0)(+1) + (0.5)(-1) = 1.0 - 0.5 = \mathbf{0.5}\)</li>
  <li>\(y_2 = -(1.0)(-1) + (0.5)(+1) = 1.0 + 0.5 = \mathbf{1.5}\)</li>
</ul>
<p><strong>(c) Combine &amp; normalize (\(y_2^* = y_2,\; h^* = h\)):</strong></p>
<ul>
  <li>\(\hat{s}_1 = h_1^* y_1 + h_2 y_2^* = (1.0)(0.5) + (0.5)(1.5) = 0.5 + 0.75 = \mathbf{1.25}\)</li>
  <li>\(\hat{s}_2 = h_2^* y_1 - h_1 y_2^* = (0.5)(0.5) - (1.0)(1.5) = 0.25 - 1.50 = \mathbf{-1.25}\)</li>
  <li>\(G = |h_1|^2 + |h_2|^2 = 1.0^2 + 0.5^2 = 1.0 + 0.25 = \mathbf{1.25}\)</li>
  <li>Recovered: \(s_1 = 1.25/1.25 = \mathbf{+1}\), &nbsp; \(s_2 = -1.25/1.25 = \mathbf{-1}\) &check;.</li>
</ul>`,
    explanation: String.raw`<p>Exact match to <strong>Lec 8, Slides 25–27</strong> (Python-verified). Note how both symbols are recovered cleanly despite Antenna 2 having half the gain of Antenna 1!</p>`
  },
  {
    id: "q-m8-032",
    moduleId: "mod-8",
    topic: "Alamouti STC Numericals",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slides 28–31)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 8,
    prompt: String.raw`<strong>Alamouti \(2\times 1\) Complex Noisy (Lecture 8 Example 2):</strong> BPSK symbols \(s_1 = +1\), \(s_2 = -1\) are transmitted over complex channels \(h_1 = 0.8 + 0.6j\), \(h_2 = 0.5 - 0.5j\), with noise \(n_1 = 0.1 + 0.05j\), \(n_2 = -0.05 + 0.1j\).<br>(a) Compute \(y_1, y_2,\) and \(y_2^*\).<br>(b) Combine using \(\hat{s}_1 = h_1^* y_1 + h_2 y_2^*\) and \(\hat{s}_2 = h_2^* y_1 - h_1 y_2^*\).<br>(c) Compute \(G = |h_1|^2 + |h_2|^2\), normalize both estimates, and make the BPSK bit decisions.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Received signals:</strong></p>
<ul>
  <li>\(y_1 = h_1 s_1 + h_2 s_2 + n_1 = (0.8 + 0.6j) + (-0.5 + 0.5j) + (0.1 + 0.05j) = \mathbf{0.4 + 1.15j}\)</li>
  <li>\(y_2 = -h_1 s_2^* + h_2 s_1^* + n_2 = (0.8 + 0.6j) + (0.5 - 0.5j) + (-0.05 + 0.1j) = \mathbf{1.25 + 0.2j}\)</li>
  <li>Conjugate: \(y_2^* = \mathbf{1.25 - 0.2j}\)</li>
</ul>
<p><strong>(b) Combining (using \(h_1^* = 0.8 - 0.6j\), \(h_2^* = 0.5 + 0.5j\)):</strong></p>
<ul>
  <li>\(h_1^* y_1 = (0.8 - 0.6j)(0.4 + 1.15j) = (0.32 + 0.69) + j(0.92 - 0.24) = 1.01 + 0.68j\)</li>
  <li>\(h_2 y_2^* = (0.5 - 0.5j)(1.25 - 0.2j) = (0.625 - 0.1) + j(-0.1 - 0.625) = 0.525 - 0.725j\)</li>
  <li><strong>\(\hat{s}_1 = (1.01 + 0.68j) + (0.525 - 0.725j) = \mathbf{1.535 - 0.045j}\)</strong></li>
  <li>\(h_2^* y_1 = (0.5 + 0.5j)(0.4 + 1.15j) = (0.2 - 0.575) + j(0.575 + 0.2) = -0.375 + 0.775j\)</li>
  <li>\(h_1 y_2^* = (0.8 + 0.6j)(1.25 - 0.2j) = (1.0 + 0.12) + j(-0.16 + 0.75) = 1.12 + 0.59j\)</li>
  <li><strong>\(\hat{s}_2 = (-0.375 + 0.775j) - (1.12 + 0.59j) = \mathbf{-1.495 + 0.185j}\)</strong></li>
</ul>
<p><strong>(c) Normalize &amp; decide:</strong></p>
<ul>
  <li>\(G = (0.8^2 + 0.6^2) + (0.5^2 + (-0.5)^2) = 1.0 + 0.5 = \mathbf{1.5}\)</li>
  <li>\(\hat{s}_1 / 1.5 = \mathbf{1.0233 - 0.030j} \implies \text{Re} \gt 0 \implies \mathbf{s_1 = +1}\) &check;</li>
  <li>\(\hat{s}_2 / 1.5 = \mathbf{-0.9967 + 0.1233j} \implies \text{Re} \lt 0 \implies \mathbf{s_2 = -1}\) &check;</li>
</ul>`,
    explanation: String.raw`<p>Every single intermediate complex value matches <strong>Lec 8, Slides 28–31</strong> and was verified in Python! Notice the sanity check: after combining, the imaginary parts collapse near zero (\(-0.030j\), \(+0.123j\)) and real parts land right next to \(\pm 1\).</p>`
  },
  {
    id: "q-m8-033",
    moduleId: "mod-8",
    topic: "Alamouti STC Numericals",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 8,
    prompt: String.raw`<strong>Brand-New Alamouti \(2\times 1\) Complex Noisy Practice:</strong> BPSK symbols \(s_1 = -1\), \(s_2 = +1\) are transmitted over \(h_1 = 0.6 + 0.8j\), \(h_2 = 0.4 - 0.3j\), with noise \(n_1 = -0.1 + 0.05j\), \(n_2 = 0.05 - 0.1j\). Compute \(y_1, y_2, y_2^*, \hat{s}_1, \hat{s}_2, G\), normalized estimates, and final BPSK decisions.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Step 1 — Transmit matrix:</strong> \(t_1: (-1,\; +1)\), &nbsp; \(t_2: (-s_2^* = -1,\; s_1^* = -1)\).</p>
<p><strong>Step 2 — Received signals:</strong></p>
<ul>
  <li>\(y_1 = -(0.6 + 0.8j) + (0.4 - 0.3j) + (-0.1 + 0.05j) = \mathbf{-0.3 - 1.05j}\)</li>
  <li>\(y_2 = -(0.6 + 0.8j) - (0.4 - 0.3j) + (0.05 - 0.1j) = \mathbf{-0.95 - 0.6j}\)</li>
  <li>\(y_2^* = \mathbf{-0.95 + 0.6j}\)</li>
</ul>
<p><strong>Step 3 — Combine (\(h_1^* = 0.6 - 0.8j\), \(h_2^* = 0.4 + 0.3j\)):</strong></p>
<ul>
  <li>\(h_1^* y_1 = (0.6 - 0.8j)(-0.3 - 1.05j) = \mathbf{-1.02 - 0.39j}\)</li>
  <li>\(h_2 y_2^* = (0.4 - 0.3j)(-0.95 + 0.6j) = \mathbf{-0.20 + 0.525j}\)</li>
  <li><strong>\(\hat{s}_1 = h_1^* y_1 + h_2 y_2^* = \mathbf{-1.22 + 0.135j}\)</strong></li>
  <li>\(h_2^* y_1 = (0.4 + 0.3j)(-0.3 - 1.05j) = \mathbf{0.195 - 0.51j}\)</li>
  <li>\(h_1 y_2^* = (0.6 + 0.8j)(-0.95 + 0.6j) = \mathbf{-1.05 - 0.40j}\)</li>
  <li><strong>\(\hat{s}_2 = h_2^* y_1 - h_1 y_2^* = \mathbf{1.245 - 0.11j}\)</strong></li>
</ul>
<p><strong>Step 4 — Normalize &amp; decide:</strong></p>
<ul>
  <li>\(G = (0.36 + 0.64) + (0.16 + 0.09) = 1.00 + 0.25 = \mathbf{1.25}\)</li>
  <li>\(\hat{s}_1 / 1.25 = \mathbf{-0.976 + 0.108j} \implies \text{Re} \lt 0 \implies \mathbf{s_1 = -1}\) &check;</li>
  <li>\(\hat{s}_2 / 1.25 = \mathbf{0.996 - 0.088j} \implies \text{Re} \gt 0 \implies \mathbf{s_2 = +1}\) &check;</li>
</ul>`,
    explanation: String.raw`<p>Python-verified! Notice the classic sign trap in \(t_2\): since \(s_1 = -1\) and \(s_2 = +1\), <em>both</em> antennas send \(-1\) in \(t_2\) (\(-s_2^* = -1\), \(s_1^* = -1\)).</p>`
  },
  {
    id: "q-m8-034",
    moduleId: "mod-8",
    topic: "Alamouti STC Numericals",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 6,
    prompt: String.raw`<strong>Complex QPSK Alamouti Edge Case:</strong> Complex symbols \(s_1 = 1 + j\) and \(s_2 = -1 + j\) are transmitted over noiseless channels \(h_1 = 1\) and \(h_2 = j\).<br>(a) Find the exact \(t_2\) transmissions \(-s_2^*\) and \(s_1^*\) (careful: \(s_i\) are NOT real!).<br>(b) Compute \(y_1\) and \(y_2\).<br>(c) Run the Alamouti combiner and prove both complex symbols are recovered cleanly.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Slot \(t_2\) conjugates:</strong></p>
<ul>
  <li>\(s_2^* = (-1 + j)^* = -1 - j \implies \mathbf{-s_2^* = 1 + j}\)</li>
  <li><strong>\(s_1^* = (1 + j)^* = 1 - j\)</strong></li>
</ul>
<p><strong>(b) Received signals (noiseless):</strong></p>
<ul>
  <li>\(y_1 = (1)(1 + j) + (j)(-1 + j) = (1 + j) + (-1 - j) = \mathbf{0}\) (complete cancellation in slot 1!)</li>
  <li>\(y_2 = h_1(-s_2^*) + h_2(s_1^*) = (1)(1 + j) + j(1 - j) = (1 + j) + (1 + j) = \mathbf{2 + 2j}\), so \(y_2^* = \mathbf{2 - 2j}\).</li>
</ul>
<p><strong>(c) Combine &amp; normalize (\(h_1^* = 1\), \(h_2^* = -j\), \(G = 1^2 + 1^2 = 2\)):</strong></p>
<ul>
  <li>\(\hat{s}_1 = (1)(0) + (j)(2 - 2j) = 2j - 2j^2 = \mathbf{2 + 2j} \implies \hat{s}_1/2 = \mathbf{1 + j} = s_1\) &check;</li>
  <li>\(\hat{s}_2 = (-j)(0) - (1)(2 - 2j) = \mathbf{-2 + 2j} \implies \hat{s}_2/2 = \mathbf{-1 + j} = s_2\) &check;</li>
</ul>`,
    explanation: String.raw`<p>Python-verified! Even when \(y_1\) cancels completely to <strong>zero</strong> in time slot 1, time slot 2 carries the full orthogonal combination so Alamouti still recovers <em>both</em> complex QPSK symbols perfectly! Watch out for forgetting the conjugation on \(s_1, s_2\) (that shortcut only works for real BPSK!).</p>`
  },
  {
    id: "q-m8-035",
    moduleId: "mod-8",
    topic: "Alamouti STC",
    type: "tf",
    source: "Extra Practice (Lec 8, Slides 19 & 21)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> The Alamouti \(2 \times 1\) Space-Time Code doubles the data rate compared to a single-antenna BPSK link because it uses 2 transmit antennas.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> Alamouti sends <strong>2 symbols across 2 time slots</strong> (\(2/2 = 1\text{ symbol/slot}\)) — the exact same symbol rate as SISO! Its benefit is <strong>transmit diversity order 2</strong> (reliability/lower BER), not rate doubling. (To double the rate, use <em>Spatial Multiplexing</em>!)</p>`
  },
  {
    id: "q-m8-036",
    moduleId: "mod-8",
    topic: "Alamouti STC",
    type: "tf",
    source: "Extra Practice (Lec 8, Slide 23)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> Standard Alamouti \(2 \times 1\) Space-Time Coding requires the <em>transmitter</em> to know the channel gains \(h_1\) and \(h_2\) (Tx CSI) in order to encode \(t_1\) and \(t_2\).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> The transmitter simply sends \([x_1, x_2]\) and \([-x_2^*, x_1^*]\) blindly — zero Tx CSI needed! Only the <strong>receiver</strong> needs \(h_1\) and \(h_2\) to perform the conjugate combining step.</p>`
  },
  {
    id: "q-m8-037",
    moduleId: "mod-8",
    topic: "Alamouti STC",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 31)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`Suppose in a noiseless Alamouti \(2 \times 1\) system (\(s_1=+1, s_2=-1\)), Antenna 1 is completely blocked (\(h_1 = 0\)) while Antenna 2 has \(h_2 = 0.5\). What happens at the receiver after combining and normalizing by \(G\)?`,
    diagramId: null,
    options: [
      String.raw`Both \(s_1\) and \(s_2\) are lost because \(h_1 = 0\)`,
      String.raw`Only \(s_1\) is recovered; \(s_2\) is erased`,
      String.raw`Both \(s_1 = +1\) and \(s_2 = -1\) are still recovered cleanly with \(G = 0.25\)`,
      String.raw`The denominator \(G\) becomes zero (division by zero)`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) Both \(s_1 = +1\) and \(s_2 = -1\) are still recovered cleanly with \(G = 0.25\).</strong></p>
<p>Check: \(y_1 = 0.5(-1) = -0.5\), \(y_2 = 0.5(+1) = +0.5\), \(G = 0^2 + 0.5^2 = 0.25\). Then \(\hat{s}_1 = 0 + 0.5(0.5) = 0.25 \to +1\), and \(\hat{s}_2 = 0.5(-0.5) - 0 = -0.25 \to -1\)! Both channels must fail simultaneously to lose the signal — that is the essence of transmit diversity!</p>`
  },

  // --- Topic 3: Beamforming (q-m8-038 .. q-m8-044)
  {
    id: "q-m8-038",
    moduleId: "mod-8",
    topic: "Beamforming",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 33)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In a beamforming antenna array, each antenna transmits \(w_i \cdot s\). What two signal properties does the complex weight \(w_i\) control?`,
    diagramId: null,
    options: [
      String.raw`Carrier frequency and bandwidth`,
      String.raw`Amplitude (strength) and phase (time shift)`,
      String.raw`Symbol rate and coding rate`,
      String.raw`Noise floor and modulation order`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Amplitude (strength) and phase (time shift).</strong></p>
<p>Directly from <strong>Lec 8, Slide 33</strong>: <code>weight w = amplitude + phase</code>. Adjusting \(|w_i|\) scales the wave's height; adjusting \(\angle w_i\) shifts its cycle position so all elements align constructively toward the target user.</p>`
  },
  {
    id: "q-m8-039",
    moduleId: "mod-8",
    topic: "Beamforming",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 34)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Two antennas transmit the same symbol with equal amplitude and phase. In an unintended direction where the path-length difference between the two antennas is \(\lambda/2\), what happens to the summed wave?`,
    diagramId: null,
    options: [
      String.raw`It doubles in amplitude (constructive interference)`,
      String.raw`It cancels to zero (destructive interference / null)`,
      String.raw`It shifts frequency by \(1/T\)`,
      String.raw`It rotates polarization from V to H`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) It cancels to zero (destructive interference / null).</strong></p>
<p>Directly from <strong>Lec 8, Slide 34</strong>: \(\Delta L = \lambda/2 \Rightarrow 180^\circ\) out of phase (peak meets trough) &rarr; Sum \(= 0\). Equal paths (\(\Delta L = 0\)) double the wave height constructively.</p>`
  },
  {
    id: "q-m8-040",
    moduleId: "mod-8",
    topic: "Beamforming Array Gain",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slide 36)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`Total transmit power \(P = 1\) is split equally across \(N\) transmit antennas whose signals arrive perfectly <strong>in phase</strong> at a single receive antenna.<br>(a) Prove that the linear array gain over a single antenna at power \(1\) equals \(N\) (i.e., \(10\log_{10} N\text{ dB}\)).<br>(b) Fill in the exact linear and dB array gain for \(N = 2, 4, 8,\) and \(16\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Proof:</strong> Each antenna gets power \(1/N\), hence amplitude \(1/\sqrt{N}\). Adding \(N\) in-phase waves gives summed amplitude \(N \cdot \frac{1}{\sqrt{N}} = \sqrt{N}\). Received power \(= (\sqrt{N})^2 = N\), so array gain \(= N/1 = \mathbf{N}\) (or \(\mathbf{10\log_{10} N\text{ dB}}\)).</p>
<table class="data-table">
  <thead><tr><th>Antennas \(N\)</th><th>Linear Array Gain</th><th>Array Gain (dB)</th></tr></thead>
  <tbody>
    <tr><td>\(N = 2\)</td><td>\(2\times\)</td><td><strong>\(3.01\text{ dB}\)</strong> (\(\approx +3\text{ dB}\))</td></tr>
    <tr><td>\(N = 4\)</td><td>\(4\times\)</td><td><strong>\(6.02\text{ dB}\)</strong> (\(\approx +6\text{ dB}\))</td></tr>
    <tr><td>\(N = 8\)</td><td>\(8\times\)</td><td><strong>\(9.03\text{ dB}\)</strong> (\(\approx +9\text{ dB}\))</td></tr>
    <tr><td>\(N = 16\)</td><td>\(16\times\)</td><td><strong>\(12.04\text{ dB}\)</strong> (\(\approx +12\text{ dB}\))</td></tr>
  </tbody>
</table>
<p><strong>Rule of thumb:</strong> <strong>\(+3\text{ dB}\) for every doubling of antennas!</strong> (Lec 8, Slide 36).</p>`,
    explanation: String.raw`<p>Super high-yield mental math shortcut: doubling \(N\) always adds \(+3\text{ dB}\) (NOT \(+6\text{ dB}\), because total transmit power is held fixed and split across the antennas!).</p>`
  },
  {
    id: "q-m8-041",
    moduleId: "mod-8",
    topic: "Beamforming Array Gain",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slide 36)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`A \(4\)-element beamforming array shares a fixed total transmit power of \(P_{\text{total}} = 2\text{ W}\) equally across its antennas. Assuming unit channel gain and coherent in-phase arrival at the user, compute: (a) power per antenna, (b) amplitude per antenna, (c) summed amplitude at the receiver, (d) received power, and (e) array gain (linear &amp; dB) over a single antenna transmitting \(2\text{ W}\).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Power per antenna:</strong> \(2\text{ W} / 4 = \mathbf{0.5\text{ W}}\)</li>
  <li><strong>(b) Amplitude per antenna:</strong> \(\sqrt{0.5} \approx \mathbf{0.7071}\)</li>
  <li><strong>(c) Summed in-phase amplitude:</strong> \(4 \times 0.7071 = \mathbf{2.8284}\) (\(= 2\sqrt{2}\))</li>
  <li><strong>(d) Received power:</strong> \((2\sqrt{2})^2 = \mathbf{8.0\text{ W}}\)</li>
  <li><strong>(e) Array gain over 1 antenna (\(2\text{ W}\)):</strong> \(8.0 / 2.0 = \mathbf{4\times} = 10\log_{10}(4) = \mathbf{6.02\text{ dB}}\) &check;.</li>
</ul>`,
    explanation: String.raw`<p>Python-verified! Notice received power is 4&times; the total transmitted power in the steered direction because the energy is focused tightly into the main beam instead of radiated uniformly in all directions.</p>`
  },
  {
    id: "q-m8-042",
    moduleId: "mod-8",
    topic: "Beamforming",
    type: "tf",
    source: "Extra Practice (Lec 8, Slide 35)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> Beamforming creates extra total radiated electromagnetic energy to boost the target user's received SNR.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> Verbatim key idea from <strong>Lec 8, Slide 35</strong>: <em>&ldquo;Beamforming does not create energy, it steers it.&rdquo;</em> Energy increases constructively toward the user specifically because it cancels destructively in other directions.</p>`
  },
  {
    id: "q-m8-043",
    moduleId: "mod-8",
    topic: "Beamforming",
    type: "short",
    source: "Extra Practice (Lec 8, Slide 37)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`Define <strong>Channel State Information (CSI)</strong> and contrast what happens in transmit beamforming <em>with CSI</em> versus <em>without CSI</em>.`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>CSI Definition:</strong> Knowledge of how each antenna's propagation path (\(h_1, \dots, h_N\)) modifies the amplitude and phase of the transmitted signal.</li>
  <li><strong>With CSI:</strong> The transmitter computes weights \(w_i\) matched to the true channels so waves converge <em>in phase</em> onto the target user (high SNR main beam) and cancel elsewhere.</li>
  <li><strong>Without CSI:</strong> Weights are mismatched — the main beam points the <em>wrong way</em>, leaving the intended user with a weak signal (and potentially causing extra interference to other users!).</li>
</ul>`,
    explanation: String.raw`<p><strong>Rubric (3 marks):</strong> 1 mark for accurate CSI definition, 1 mark for matched beam with CSI, 1 mark for misdirected beam / weak signal without CSI.</p>`
  },
  {
    id: "q-m8-044",
    moduleId: "mod-8",
    topic: "Beamforming",
    type: "draw",
    source: "Extra Practice (Lec 8, Slide 35)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`Sketch a 4-element vertical beamforming antenna array directing energy toward an off-axis user, labeling the weights, main beam, and cancellation regions.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required sketch elements:</strong></p>
<ol>
  <li>Vertical linear array of 4 antenna elements fed with weights <strong>\(w_1, w_2, w_3, w_4\)</strong> (amplitude &amp; phase shifters).</li>
  <li>Large solid-outlined oval/lobe aimed directly at the <strong>User</strong> dot labeled <em>&ldquo;Main beam (in-phase constructive addition)&rdquo;</em>.</li>
  <li>Smaller dashed ovals/lobes above and below the main beam labeled <em>&ldquo;Side-lobes / nulls (out-of-phase cancellation)&rdquo;</em>.</li>
  <li>Caption summarizing: <em>&ldquo;Beamforming does not create energy — it steers it.&rdquo;</em></li>
</ol>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark 4-element array + weights, 1 mark user + aligned main beam, 1 mark side-lobe/null cancellation labels, 1 mark phase-steering caption.</p>`
  },

  // --- Topic 4: OFDM — Principles, Orthogonality, ICI & Cyclic Prefix (q-m8-045 .. q-m8-056)
  {
    id: "q-m8-045",
    moduleId: "mod-8",
    topic: "OFDM vs Single-Carrier & FDM",
    type: "compare",
    source: "Extra Practice (Lec 8, Slides 39–52)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 6,
    prompt: String.raw`Compare <strong>Single-Carrier</strong>, <strong>Conventional FDM (Multi-Carrier)</strong>, and <strong>OFDM</strong> across: Subcarrier Overlap, Symbol Duration \(T_s\), ISI Sensitivity, ICI Mechanism &amp; Mitigation, Guard Bands Needed, Spectral Efficiency, and Receiver Filter Complexity.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>Single-Carrier</th><th>Conventional FDM</th><th>OFDM</th></tr></thead>
  <tbody>
    <tr><td><strong>Carriers</strong></td><td>1 wideband carrier</td><td>Many non-overlapping narrowband</td><td>Many <strong>overlapping orthogonal</strong> subcarriers</td></tr>
    <tr><td><strong>Symbol Duration \(T_s\)</strong></td><td>Short (prone to \(T_s \lt \sigma_\tau\))</td><td>Long (resists multipath)</td><td>Long (\(T = 1/\Delta f\), resists multipath)</td></tr>
    <tr><td><strong>ISI Immunity</strong></td><td>Poor (needs equalizer / guard time)</td><td>Good</td><td>Excellent (with Cyclic Prefix!)</td></tr>
    <tr><td><strong>ICI Mitigation</strong></td><td>N/A (no subcarriers)</td><td>Wide frequency guard bands</td><td>Orthogonality (\(\Delta f = 1/T\))</td></tr>
    <tr><td><strong>Spectral Efficiency</strong></td><td>High (if no guard time)</td><td><strong>Low</strong> (wasted guard bands)</td><td><strong>Very High</strong> (overlapping \(\operatorname{sinc}\)s)</td></tr>
    <tr><td><strong>Rx Filtering</strong></td><td>Single filter + equalizer</td><td>Bank of sharp BPFs &amp; oscillators</td><td>Efficient digital FFT/IFFT</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<p><strong>Rubric (6 marks):</strong> 1 mark per row clearly differentiating single-carrier ISI, FDM guard-band waste, and OFDM orthogonal overlap + FFT efficiency.</p>`
  },
  {
    id: "q-m8-046",
    moduleId: "mod-8",
    topic: "Narrowband vs Wideband",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 39)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In a <strong>wideband channel</strong> where signal bandwidth exceeds coherence bandwidth (\(B_s \gt B_c\)), what two impairments occur?`,
    diagramId: null,
    options: [
      String.raw`Flat fading and zero distortion`,
      String.raw`Frequency-selective fading and Inter-Symbol Interference (ISI)`,
      String.raw`Only Doppler shift and shot noise`,
      String.raw`Perfect orthogonality and array gain`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Frequency-selective fading and Inter-Symbol Interference (ISI).</strong></p>
<p>Directly from <strong>Lec 8, Slide 39</strong>: \(B_s \le B_c\) = narrowband (flat fading, no distortion); \(B_s \gt B_c\) = wideband (frequency-selective fading + ISI) — which motivates splitting the wideband signal into narrowband OFDM subcarriers!</p>`
  },
  {
    id: "q-m8-047",
    moduleId: "mod-8",
    topic: "Guard Space Trade-offs",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 41)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`What are the <strong>two disadvantages</strong> of inserting silent guard time spaces between consecutive single-carrier symbols to combat ISI?`,
    diagramId: null,
    options: [
      String.raw`Increases data rate and doubles transmit power`,
      String.raw`Reduces spectral efficiency (slower data rate) and cannot eliminate ISI if delay spread exceeds the guard interval`,
      String.raw`Causes severe ICI and breaks orthogonality`,
      String.raw`Requires multiple antennas and DFS radar sensing`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Reduces spectral efficiency (slower data rate) and cannot eliminate ISI if delay spread exceeds the guard interval.</strong></p>
<p>Directly from <strong>Lec 8, Slide 41</strong> (notice the slide's blackboard example: stretching \(T\) from \(6\text{ s} \to 8\text{ s}\) drops BW from \(1/6 \to 1/8\text{ Hz}\) and slows the data rate because silent gaps carry zero user bits!).</p>`
  },
  {
    id: "q-m8-048",
    moduleId: "mod-8",
    topic: "OFDM Orthogonality",
    type: "short",
    source: "Extra Practice (Lec 8, Slide 50)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Prove analytically that \(x(t) = \sin(2\pi t)\) (1 Hz) and \(y(t) = \sin(4\pi t)\) (2 Hz) are <strong>orthogonal</strong> over one period \(T = 1\text{ s}\). Use the trigonometric identity \(\sin A\sin B = \frac{1}{2}[\cos(A-B)-\cos(A+B)]\).`,
    diagramId: null,
    answerText: String.raw`<p>Compute the inner product over \(T = 1\text{ s}\) (one full cycle of the lower frequency \(1\text{ Hz}\)):</p>
<div class="math-block">$$\begin{aligned}
\int_0^1 \sin(2\pi t)\sin(4\pi t)\,dt
&= \frac{1}{2}\int_0^1 \bigl[\cos(2\pi t - 4\pi t) - \cos(2\pi t + 4\pi t)\bigr]\,dt \\
&= \frac{1}{2}\int_0^1 \bigl[\cos(2\pi t) - \cos(6\pi t)\bigr]\,dt \quad (\text{since } \cos(-u)=\cos u) \\
&= \frac{1}{2}\left[\frac{\sin(2\pi t)}{2\pi} - \frac{\sin(6\pi t)}{6\pi}\right]_0^1 \\
&= \frac{1}{2}\bigl[(0 - 0) - (0 - 0)\bigr] = \mathbf{0}
\end{aligned}$$</div>
<p>Because the inner product equals zero, the two sinusoids are <strong>orthogonal</strong> and do not interfere when integrated at the receiver.</p>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark integral setup over \([0,1]\); 1 mark product-to-sum identity; 1 mark antiderivative; 1 mark evaluating \(\sin(2\pi)=\sin(6\pi)=\sin(0)=0\) to conclude orthogonality.</p>`
  },
  {
    id: "q-m8-049",
    moduleId: "mod-8",
    topic: "OFDM Orthogonality",
    type: "short",
    source: "Extra Practice (Lec 8, Slide 51)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`Prove that \(\sin(2\pi f t)\) and \(\cos(2\pi f t)\) at the <strong>same frequency \(f\)</strong> are orthogonal over one full period \(T = 1/f\).`,
    diagramId: null,
    answerText: String.raw`<p>Using the double-angle identity \(\sin\theta\cos\theta = \frac{1}{2}\sin(2\theta)\):</p>
<div class="math-block">$$\begin{aligned}
\int_0^T \sin(2\pi f t)\cos(2\pi f t)\,dt
&= \frac{1}{2}\int_0^T \sin(4\pi f t)\,dt \\
&= \frac{1}{2}\left[-\frac{\cos(4\pi f t)}{4\pi f}\right]_0^{1/f} \\
&= -\frac{1}{8\pi f}\bigl[\cos(4\pi) - \cos(0)\bigr] \\
&= -\frac{1}{8\pi f}(1 - 1) = \mathbf{0}
\end{aligned}$$</div>
<p>This is why quadrature I/Q modulation (cosine = In-phase, sine = Quadrature) can carry two independent bitstreams on the <em>exact same carrier frequency</em> without interfering!</p>`,
    explanation: String.raw`<p><strong>Rubric (3 marks):</strong> 1 mark identity (or \(u=\sin(2\pi f t)\) substitution), 1 mark correct integration limits \([0, 1/f]\), 1 mark exact evaluation \(= 0\).</p>`
  },
  {
    id: "q-m8-050",
    moduleId: "mod-8",
    topic: "OFDM Subcarrier Spacing",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slide 52)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`An OFDM system uses useful symbol duration \(T = 4\,\mu\text{s}\) and \(N = 64\) orthogonal subcarriers.<br>(a) Find the minimum orthogonal subcarrier spacing \(\Delta f\).<br>(b) Write the general subcarrier frequency formula \(f_k\).<br>(c) Compute the total occupied bandwidth \(B = N\,\Delta f\).`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>(a) Subcarrier spacing:</strong> \(\Delta f = \dfrac{1}{T} = \dfrac{1}{4\times 10^{-6}\text{ s}} = \mathbf{250\text{ kHz}}\).</li>
  <li><strong>(b) Subcarrier formula:</strong> \(f_k = f_0 + k\,\Delta f = f_0 + k(250\text{ kHz})\) for \(k = 0, 1, \dots, 63\).</li>
  <li><strong>(c) Total occupied bandwidth:</strong> \(B = 64 \times 250\text{ kHz} = \mathbf{16.0\text{ MHz}}\).</li>
</ul>`,
    explanation: String.raw`<p>Compare with IEEE 802.11a/g Wi-Fi, which uses \(T = 3.2\,\mu\text{s}\) (\(\Delta f = 312.5\text{ kHz}\)) plus \(0.8\,\mu\text{s}\) cyclic prefix (\(T_{\text{tot}} = 4.0\,\mu\text{s}\)!) — watch the next question for that exact exam trap!</p>`
  },
  {
    id: "q-m8-051",
    moduleId: "mod-8",
    topic: "OFDM Cyclic Prefix & Bit Rate",
    type: "numerical",
    source: "Extra Practice (High-Yield Classic)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "hard",
    marks: 6,
    prompt: String.raw`An IEEE 802.11a/g-like OFDM system uses \(64\) total FFT subcarriers (<strong>\(48\) data subcarriers</strong>, \(16\) pilot/null subcarriers), useful symbol duration \(T_{\text{sym}} = 3.2\,\mu\text{s}\), cyclic prefix \(T_{\text{CP}} = 0.8\,\mu\text{s}\), and <strong>16-QAM</strong> modulation (\(4\text{ bits/subcarrier}\)). Calculate:<br>(a) Subcarrier spacing \(\Delta f\).<br>(b) Total OFDM symbol duration \(T_{\text{tot}}\) and CP overhead percentage.<br>(c) Maximum multipath delay spread \(\tau_{\max}\) tolerated without ISI.<br>(d) Effective uncoded data bit rate (in Mbps) vs. data rate without CP.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Subcarrier spacing</strong> (ALWAYS use <em>useful</em> symbol duration \(T_{\text{sym}}\), NOT \(T_{\text{tot}}\)!):</p>
<div class="math-block">$$\Delta f = \frac{1}{T_{\text{sym}}} = \frac{1}{3.2\times 10^{-6}} = \mathbf{312.5\text{ kHz}}$$</div>
<p><strong>(b) Total symbol duration &amp; CP overhead:</strong></p>
<div class="math-block">$$T_{\text{tot}} = T_{\text{sym}} + T_{\text{CP}} = 3.2 + 0.8 = \mathbf{4.0\,\mu\text{s}}$$</div>
<div class="math-block">$$\text{CP Overhead} = \frac{T_{\text{CP}}}{T_{\text{tot}}} \times 100\% = \frac{0.8}{4.0} \times 100\% = \mathbf{20.0\%}$$</div>
<p><strong>(c) Max tolerable delay spread:</strong> \(\tau_{\max} \le T_{\text{CP}} = \mathbf{0.8\,\mu\text{s}}\) (\(800\text{ ns}\)).</p>
<p><strong>(d) Effective uncoded bit rates:</strong></p>
<ul>
  <li>Bits per OFDM symbol (data subcarriers only): \(48 \times 4 = \mathbf{192\text{ bits/sym}}\).</li>
  <li><strong>With CP (effective rate):</strong> \(R_b = \dfrac{192\text{ bits}}{4.0\,\mu\text{s}} = \mathbf{48.0\text{ Mbps}}\).</li>
  <li>Without CP (data subcarriers): \(\dfrac{192\text{ bits}}{3.2\,\mu\text{s}} = \mathbf{60.0\text{ Mbps}}\).</li>
  <li><em>(Note: raw rate across all 64 bins w/o CP would be \(64\times 4/3.2\,\mu\text{s} = 80.0\text{ Mbps}\).)</em></li>
</ul>`,
    explanation: String.raw`<div class="callout callout-trap"><strong>#1 OFDM Calculation Trap:</strong> Always compute \(\Delta f = 1/T_{\text{sym}}\) (<strong>useful FFT time</strong>, \(3.2\,\mu\text{s}\)), NOT \(1/T_{\text{tot}}\) (\(4.0\,\mu\text{s}\)) — and compute effective bit rate using \(T_{\text{tot}} = T_{\text{sym}} + T_{\text{CP}}\) and <strong>data subcarriers only</strong>! Also double-check CP overhead denominator: \(0.8/4.0 = 20\%\) of total symbol time (some specs quote \(T_{\text{CP}}/T_{\text{sym}} = 0.8/3.2 = 25\%\) — always state your formula explicitly!).</div>`
  },
  {
    id: "q-m8-052",
    moduleId: "mod-8",
    topic: "OFDM Design",
    type: "numerical",
    source: "Extra Practice",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`You are designing an OFDM link for a channel with maximum delay spread \(\tau_{\max} = 2\,\mu\text{s}\) inside total bandwidth \(B = 20\text{ MHz}\). Set \(T_{\text{CP}} = \tau_{\max}\) and keep cyclic prefix overhead equal to \(20\%\) of total symbol duration \(T_{\text{tot}}\). Find:<br>(a) Required \(T_{\text{tot}}\) and useful symbol period \(T_{\text{sym}}\).<br>(b) Subcarrier spacing \(\Delta f\).<br>(c) Maximum number of orthogonal subcarriers \(N\) fitting in \(20\text{ MHz}\).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Timing:</strong></p>
<div class="math-block">$$\frac{T_{\text{CP}}}{T_{\text{tot}}} = 0.20 \;\Longrightarrow\; T_{\text{tot}} = \frac{2\,\mu\text{s}}{0.20} = \mathbf{10.0\,\mu\text{s}}$$</div>
<div class="math-block">$$T_{\text{sym}} = T_{\text{tot}} - T_{\text{CP}} = 10.0 - 2.0 = \mathbf{8.0\,\mu\text{s}}$$</div>
<p><strong>(b) Subcarrier spacing:</strong> \(\Delta f = \dfrac{1}{T_{\text{sym}}} = \dfrac{1}{8\times 10^{-6}} = \mathbf{125\text{ kHz}}\).</p>
<p><strong>(c) Number of subcarriers:</strong> \(N = \dfrac{B}{\Delta f} = \dfrac{20\times 10^6}{125\times 10^3} = \mathbf{160\text{ subcarriers}}\).</p>
<p><em>Gross symbol rate per subcarrier:</em> \(1 / T_{\text{tot}} = 100\text{ kbaud}\).</p>`,
    explanation: String.raw`<p>Python-verified! Notice the engineering trade-off: longer delay spread forces longer \(T_{\text{CP}}\), which forces longer \(T_{\text{sym}}\) and narrower \(\Delta f\) to keep CP overhead low — making the system more sensitive to Doppler/ICI!</p>`
  },
  {
    id: "q-m8-053",
    moduleId: "mod-8",
    topic: "OFDM Inter-Carrier Interference",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slide 45)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO1",
    difficulty: "medium",
    marks: 3,
    prompt: String.raw`An LTE-like OFDM system operates at \(f_c = 2\text{ GHz}\) with subcarrier spacing \(\Delta f = 15\text{ kHz}\) (\(T_{\text{sym}} \approx 66.7\,\mu\text{s}\)). A high-speed train travels at \(v = 300\text{ km/h}\) directly toward the base station.<br>(a) Compute the maximum Doppler shift \(f_d\).<br>(b) Express \(f_d\) as a percentage of \(\Delta f\) and explain the effect on ICI.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Maximum Doppler shift:</strong> Convert speed to m/s: \(v = 300 / 3.6 = 83.33\text{ m/s}\).</p>
<div class="math-block">$$f_d = \frac{v \cdot f_c}{c} = \frac{83.33 \times 2\times 10^9}{3\times 10^8} = \mathbf{555.6\text{ Hz}}$$</div>
<p><strong>(b) Normalized frequency offset:</strong></p>
<div class="math-block">$$\frac{f_d}{\Delta f} = \frac{555.6}{15{,}000} = 0.0370 = \mathbf{3.70\%}$$</div>
<p>Even a \(3.7\%\) shift pushes adjacent subcarriers off exact spectral nulls, breaking orthogonality and introducing measurable <strong>ICI</strong> (which is why 5G NR supports wider subcarrier spacings like \(30, 60, 120\text{ kHz}\) for high mobility and higher frequencies!).</p>`,
    explanation: String.raw`<p>Python-verified! Don't forget to convert <strong>km/h &rarr; m/s</strong> (divide by \(3.6\)) before plugging into \(f_d = vf_c/c\).</p>`
  },
  {
    id: "q-m8-054",
    moduleId: "mod-8",
    topic: "OFDM Orthogonality",
    type: "tf",
    source: "Extra Practice (Lec 8, Slide 52)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> In OFDM, adjacent subcarriers' frequency spectra are strictly prohibited from overlapping with each other in order to prevent Inter-Carrier Interference (ICI).`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> That is conventional <em>FDM</em> (with guard bands). In <strong>OFDM</strong>, the \(\operatorname{sinc}\) spectra of adjacent subcarriers <strong>intentionally overlap heavily</strong>, yet produce zero ICI at the sampling instants because every neighbor hits a zero-crossing at the peak of the desired subcarrier (\(\Delta f = 1/T\); Lec 8, Slide 52).</p>`
  },
  {
    id: "q-m8-055",
    moduleId: "mod-8",
    topic: "OFDM Evolution",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 47)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In the 7-step evolution flow chart toward OFDM (Lec 8, Slide 47), which exact drawback of frequency guard bands directly motivated adopting <strong>OFDM</strong>?`,
    diagramId: null,
    options: [
      String.raw`Guard bands caused severe ISI on single-carrier links`,
      String.raw`Guard bands reduced spectral efficiency by wasting valuable bandwidth`,
      String.raw`Guard bands made symbol durations too long`,
      String.raw`Guard bands eliminated all Doppler shifts`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Guard bands reduced spectral efficiency by wasting valuable bandwidth.</strong></p>
<p>Exact flow (Lec 8, Slide 47): Single carrier &rarr; ISI &rarr; FDM (multiple narrowband) &rarr; ICI &rarr; Frequency guard bands &rarr; <strong>Reduced spectral efficiency (wasted BW)</strong> &rarr; <strong>OFDM</strong>!</p>`
  },
  {
    id: "q-m8-056",
    moduleId: "mod-8",
    topic: "OFDM Orthogonality",
    type: "draw",
    source: "Extra Practice (Lec 8, Slide 52)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`Draw three overlapping orthogonal OFDM \(\operatorname{sinc}\) subcarriers centered at \(f_{-1}, f_0, f_1\) (normalized units \(-1, 0, +1\)). Clearly label the peak height, subcarrier spacing \(\Delta f = 1/T\), neighbor zero-crossings, and the exact sampling points that eliminate ICI.`,
    diagramId: null,
    answerText: String.raw`<p><strong>Required drawing elements:</strong></p>
<ol>
  <li>Horizontal frequency axis with ticks at \(-2, -1, 0, +1, +2\) (in multiples of \(\Delta f = 1/T\)).</li>
  <li>Three \(\operatorname{sinc}\)-shaped curves peaking at amplitude <strong>\(1.0\)</strong>:
    <ul>
      <li>Subcarrier \(f_{-1}\) peaking at \(-1\) (crossing \(0\) at \(-2, 0, +1, +2\)).</li>
      <li>Subcarrier \(f_0\) peaking at \(0\) (crossing \(0\) at \(-2, -1, +1, +2\)).</li>
      <li>Subcarrier \(f_1\) peaking at \(+1\) (crossing \(0\) at \(-2, -1, 0, +2\)).</li>
    </ul>
  </li>
  <li>Double-headed arrow between adjacent peaks labeled <strong>\(\Delta f = 1/T\)</strong>.</li>
  <li>Vertical markers/dots at \(-1, 0, +1\) noting: <em>&ldquo;At each peak, all other subcarriers = 0 &rarr; zero ICI!&rdquo;</em></li>
</ol>`,
    explanation: String.raw`<p><strong>Rubric (5 marks):</strong> 2 marks accurate overlapping \(\operatorname{sinc}\) shapes hitting zeros at integer offsets, 1 mark \(\Delta f = 1/T\), 1 mark peak = 1, 1 mark zero-ICI sampling-point explanation.</p>`
  },

  // --- Topic 5: Wi-Fi / IEEE 802.11 Standards, Spectrum, Channels & MAC (q-m8-057 .. q-m8-068)
  {
    id: "q-m8-057",
    moduleId: "mod-8",
    topic: "Wi-Fi vs IEEE 802.11",
    type: "compare",
    source: "Extra Practice (Lec 8, Slides 56–57 & 60)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO6",
    difficulty: "easy",
    marks: 4,
    prompt: String.raw`Compare <strong>IEEE 802.11</strong> and <strong>Wi-Fi (Wi-Fi Alliance)</strong> across: Organization, Purpose/Nature, Naming Convention, Interoperability Guarantee, and Example Labels.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>Feature</th><th>IEEE 802.11</th><th>Wi-Fi (Wi-Fi Alliance)</th></tr></thead>
  <tbody>
    <tr><td><strong>Organization</strong></td><td>IEEE (Institute of Electrical &amp; Electronics Engineers)</td><td>Wi-Fi Alliance (industry consortium)</td></tr>
    <tr><td><strong>Nature / Role</strong></td><td>Technical standard (PHY + MAC protocols; many optional features)</td><td>Certification program testing vendor interoperability</td></tr>
    <tr><td><strong>Naming Style</strong></td><td>Letters/amendments (n, ac, ax, be)</td><td>Generation numbers (Wi-Fi 4, 5, 6, 7)</td></tr>
    <tr><td><strong>Interoperability</strong></td><td>Not guaranteed alone (vendors may pick different options)</td><td>Guaranteed across certified brands (<em>Wi-Fi CERTIFIED</em> logo)</td></tr>
    <tr><td><strong>Examples</strong></td><td>802.11ax, 802.11be</td><td>Wi-Fi 6, Wi-Fi 7</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark each for organization, standard vs certification role, letter vs number naming, and interoperability guarantee.</p>`
  },
  {
    id: "q-m8-058",
    moduleId: "mod-8",
    topic: "IEEE 802 Hierarchy",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 58)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO6",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In the IEEE 802 numbering hierarchy (Lec 8, Slide 58), which standard sits above <em>both</em> 802.3 (Ethernet) and 802.11 (Wi-Fi) to define <strong>Logical Link Control (LLC)</strong>?`,
    diagramId: null,
    options: [
      String.raw`IEEE 802.1`,
      String.raw`IEEE 802.2`,
      String.raw`IEEE 802.10`,
      String.raw`IEEE 802.17`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) IEEE 802.2.</strong></p>
<ul>
  <li><strong>802.2 (Right):</strong> Logical Link Control (LLC).</li>
  <li><strong>802.1 (Wrong):</strong> Bridging and Management.</li>
  <li><strong>802.10 (Wrong):</strong> Security.</li>
  <li><strong>802.17 (Wrong):</strong> Resilient Packet Ring (RPR) — a peer network technology alongside 802.3 and 802.11.</li>
</ul>`
  },
  {
    id: "q-m8-059",
    moduleId: "mod-8",
    topic: "IEEE 802 Hierarchy",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 59)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO6",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`In IEEE 802 standard naming (e.g., <code>802.1w-2001</code> merged into <code>802.1D-2004</code>, and <code>802.1Qau-2010</code>), what do <strong>lowercase</strong> versus <strong>uppercase</strong> appended letters indicate?`,
    diagramId: null,
    options: [
      String.raw`Lowercase = permanent base standard; Uppercase = temporary draft`,
      String.raw`Lowercase = amendment (disappears after merging); Uppercase = permanent base standard`,
      String.raw`Lowercase = Wi-Fi only; Uppercase = Ethernet only`,
      String.raw`Lowercase = 2.4 GHz; Uppercase = 5 GHz`
    ],
    answerIndex: 1,
    explanation: String.raw`<p><strong>Correct: B) Lowercase = amendment (disappears after merging); Uppercase = permanent base standard.</strong></p>
<p>Directly from <strong>Lec 8, Slide 59</strong>! In <code>802.1Qau-2010</code>, <code>Q</code> is the permanent base standard and <code>au</code> is the amendment. Also note appended letters apply <em>only</em> to that specific network (e.g., 802.11i is for Wi-Fi, not Ethernet 802.3).</p>`
  },
  {
    id: "q-m8-060",
    moduleId: "mod-8",
    topic: "Wi-Fi Generations",
    type: "compare",
    source: "Extra Practice (Lec 8, Slides 55, 60–61, 63–64)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO6",
    difficulty: "easy",
    marks: 5,
    prompt: String.raw`Complete a quick-reference table mapping IEEE 802.11 standards (<strong>802.11 legacy, a, b, g, n, ac, ax, be</strong>) to their <strong>Wi-Fi Alliance name</strong>, <strong>primary frequency band(s)</strong>, and <strong>key feature / headline rate</strong>.`,
    diagramId: null,
    answerText: String.raw`<table class="data-table">
  <thead><tr><th>IEEE Standard</th><th>Wi-Fi Alliance Name</th><th>Band(s)</th><th>Key Note / Headline Speed</th></tr></thead>
  <tbody>
    <tr><td>802.11 (1997)</td><td>Legacy</td><td>2.4 GHz</td><td>1 &amp; 2 Mbps (original standard; FHSS/DSSS)</td></tr>
    <tr><td>802.11a</td><td>&mdash;</td><td>5 GHz</td><td>Up to 54 Mbps (OFDM; 20 MHz channels)</td></tr>
    <tr><td>802.11b</td><td>&mdash;</td><td>2.4 GHz</td><td>Up to 11 Mbps (DSSS; 22 MHz channels)</td></tr>
    <tr><td>802.11g</td><td>&mdash;</td><td>2.4 GHz</td><td>Up to 54 Mbps (OFDM, backward compat. w/ b)</td></tr>
    <tr><td><strong>802.11n</strong></td><td><strong>Wi-Fi 4</strong></td><td>2.4 / 5 GHz</td><td>Introduced MIMO; 20/40 MHz channels</td></tr>
    <tr><td><strong>802.11ac</strong></td><td><strong>Wi-Fi 5</strong></td><td>5 GHz</td><td>MU-MIMO, wider channels, high throughput</td></tr>
    <tr><td><strong>802.11ax</strong></td><td><strong>Wi-Fi 6</strong> (6E adds 6 GHz)</td><td>2.4 / 5 GHz</td><td>High efficiency, dense environments</td></tr>
    <tr><td><strong>802.11be</strong></td><td><strong>Wi-Fi 7</strong></td><td>2.4 / 5 / 6 GHz</td><td>Next-gen ultra-high throughput</td></tr>
  </tbody>
</table>`,
    explanation: String.raw`<p><strong>Must-memorize 4-row mapping from Lec 8, Slide 60:</strong> <strong>Wi-Fi 4 = 802.11n</strong> &middot; <strong>Wi-Fi 5 = 802.11ac</strong> &middot; <strong>Wi-Fi 6 = 802.11ax</strong> &middot; <strong>Wi-Fi 7 = 802.11be</strong>!</p>`
  },
  {
    id: "q-m8-061",
    moduleId: "mod-8",
    topic: "IEEE 802.11 Features",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 61)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`To prevent interference in license-free ISM bands, the original IEEE 802.11 physical layer specifies which two spread-spectrum techniques?`,
    diagramId: null,
    options: [
      String.raw`Direct Sequence (DS/DSSS) and Frequency Hopping (FHSS)`,
      String.raw`Space-Time Coding and Beamforming`,
      String.raw`CSMA/CD and Token Ring`,
      String.raw`FDMA and WDM`
    ],
    answerIndex: 0,
    explanation: String.raw`<p><strong>Correct: A) Direct Sequence (DS/DSSS) and Frequency Hopping (FHSS).</strong></p>
<p>Directly from <strong>Lec 8, Slide 61</strong>. Also note two other 802.11 features on the same slide: traffic <strong>priority</strong> (time-critical voice + data on the same LAN) and <strong>power management</strong> (sleep mode when idle).</p>`
  },
  {
    id: "q-m8-062",
    moduleId: "mod-8",
    topic: "Unlicensed Spectrum",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 62)",
    sourceBadge: "Extra Practice",
    frequency: "standard",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`Which of the following is <strong>NOT</strong> listed on Lecture 8 Slide 62 as sharing the unlicensed <strong>2.4 GHz</strong> spectrum (2400–2483.5 MHz)?`,
    diagramId: null,
    options: [
      String.raw`Bluetooth and ZigBee`,
      String.raw`Cordless telephones`,
      String.raw`Microwave ovens`,
      String.raw`Weather and military radar (DFS primary users)`
    ],
    answerIndex: 3,
    explanation: String.raw`<p><strong>Correct: D) Weather and military radar (DFS primary users).</strong></p>
<p>Directly from <strong>Lec 8, Slide 62</strong>:<br>&bull; <strong>2.4 GHz</strong> shares with: Wi-Fi, Bluetooth, ZigBee, cordless telephones, and microwave ovens.<br>&bull; <strong>5 GHz</strong> shares with: Wi-Fi, <strong>radars</strong> (requiring DFS), and potentially LTE in unlicensed spectrum.</p>`
  },
  {
    id: "q-m8-063",
    moduleId: "mod-8",
    topic: "Wi-Fi 2.4 GHz Channels",
    type: "numerical",
    source: "Extra Practice (Lec 8, Slides 63 & 65 Table 4)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "medium",
    marks: 5,
    prompt: String.raw`In the 2.4 GHz Wi-Fi band, each channel is <strong>\(22\text{ MHz}\) wide</strong> with center frequencies spaced <strong>\(5\text{ MHz}\) apart</strong> (starting at Channel 1 centered at \(2412\text{ MHz}\)), except Channel 14.<br>(a) Compute the lower, center, and upper frequencies (MHz) of Channels 1, 6, 11, and 13.<br>(b) Prove mathematically that Channels 1, 6, and 11 are <strong>non-overlapping</strong>.<br>(c) State the Channel 14 exception (center spacing, lower, center, upper frequencies).`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) Formula (Ch 1–13):</strong> \(f_c(k) = 2412 + 5(k - 1)\text{ MHz}\), lower \(= f_c - 11\), upper \(= f_c + 11\).</p>
<table class="data-table">
  <thead><tr><th>Channel</th><th>Lower (MHz)</th><th>Center (MHz)</th><th>Upper (MHz)</th></tr></thead>
  <tbody>
    <tr><td>Ch 1</td><td>2401</td><td><strong>2412</strong></td><td>2423</td></tr>
    <tr><td>Ch 6</td><td>2426</td><td><strong>2437</strong></td><td>2448</td></tr>
    <tr><td>Ch 11</td><td>2451</td><td><strong>2462</strong></td><td>2473</td></tr>
    <tr><td>Ch 13</td><td>2461</td><td><strong>2472</strong></td><td>2483</td></tr>
    <tr><td><strong>Ch 14*</strong></td><td>2473</td><td><strong>2484</strong></td><td>2495</td></tr>
  </tbody>
</table>
<p><strong>(b) Non-overlap proof:</strong></p>
<ul>
  <li>Ch 1 upper (<strong>\(2423\text{ MHz}\)</strong>) &lt; Ch 6 lower (<strong>\(2426\text{ MHz}\)</strong>) &rarr; <strong>\(3\text{ MHz}\) gap</strong> &check;</li>
  <li>Ch 6 upper (<strong>\(2448\text{ MHz}\)</strong>) &lt; Ch 11 lower (<strong>\(2451\text{ MHz}\)</strong>) &rarr; <strong>\(3\text{ MHz}\) gap</strong> &check;</li>
</ul>
<p><strong>(c) Channel 14 exception:</strong> Centered at <strong>\(2484\text{ MHz}\)</strong> — <strong>\(12\text{ MHz}\) above Channel 13</strong> (not \(5\text{ MHz}\)!), spanning \(2473\text{–}2495\text{ MHz}\). Note: Ch 14 only just touches Ch 11's upper edge at \(2473\text{ MHz}\).</p>`,
    explanation: String.raw`<p>Every single entry matches <strong>Lec 8, Table 4 (Slide 65)</strong> and Python verification! Also remember: Channels 1, 6, 11 are centered <strong>25 MHz apart</strong> (\(\gt 22\text{ MHz}\) width), leaving a clean 3 MHz guard gap between them.</p>`
  },
  {
    id: "q-m8-064",
    moduleId: "mod-8",
    topic: "Wi-Fi 2.4 GHz Channels",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slides 63 & 65)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO1",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`How many megahertz of spectral <strong>overlap</strong> exist between 2.4 GHz Wi-Fi Channel 1 (\(2401\text{–}2423\text{ MHz}\)) and Channel 3 (\(2411\text{–}2433\text{ MHz}\))?`,
    diagramId: null,
    options: [
      String.raw`\(0\text{ MHz}\) (non-overlapping)`,
      String.raw`\(5\text{ MHz}\)`,
      String.raw`\(12\text{ MHz}\)`,
      String.raw`\(22\text{ MHz}\)`
    ],
    answerIndex: 2,
    explanation: String.raw`<p><strong>Correct: C) \(12\text{ MHz}\).</strong></p>
<p>Overlap \(= \text{Ch 1 upper} - \text{Ch 3 lower} = 2423 - 2411 = \mathbf{12\text{ MHz}}\) (over half the entire 22 MHz channel!). That is why network engineers configure nearby 2.4 GHz APs strictly on <strong>Channels 1, 6, and 11</strong> rather than 1, 3, 5, etc.</p>`
  },
  {
    id: "q-m8-065",
    moduleId: "mod-8",
    topic: "Wi-Fi 5 GHz Channels",
    type: "mcq",
    source: "Extra Practice (Lec 8, Slide 64)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 1,
    prompt: String.raw`In the 5 GHz Wi-Fi band (20 MHz non-overlapping channels), which U-NII sub-bands match their channel numbers correctly from Lecture 8 Slide 64?`,
    diagramId: null,
    options: [
      String.raw`U-NII-1: 36–48 &middot; U-NII-2: 52–64 &middot; U-NII-2 Ext: 100–140 &middot; U-NII-3: 149–161`,
      String.raw`U-NII-1: 1–14 &middot; U-NII-2: 36–64 &middot; U-NII-3: 100–140`,
      String.raw`U-NII-1: 149–161 &middot; U-NII-2: 100–140 &middot; U-NII-3: 36–48`,
      String.raw`U-NII-1: 20–40 &middot; U-NII-2: 60–80 &middot; U-NII-3: 120–140`
    ],
    answerIndex: 0,
    explanation: String.raw`<p><strong>Correct: A) U-NII-1: 36–48 &middot; U-NII-2: 52–64 &middot; U-NII-2 Ext: 100–140 &middot; U-NII-3: 149–161.</strong></p>
<ul>
  <li><strong>U-NII-1 (always available):</strong> Ch 36, 40, 44, 48 (\(5.180\text{–}5.240\text{ GHz}\))</li>
  <li><strong>U-NII-2 (DFS radar):</strong> Ch 52, 56, 60, 64 (\(5.260\text{–}5.320\text{ GHz}\))</li>
  <li><strong>U-NII-2 Extended (DFS radar):</strong> Ch 100, 104, 108, 112, 116, 120, 124, 128, 132, 136, 140 (\(5.500\text{–}5.700\text{ GHz}\))</li>
  <li><strong>U-NII-3 (always available):</strong> Ch 149, 153, 157, 161 (\(5.745\text{–}5.825\text{ GHz}\))</li>
</ul>`
  },
  {
    id: "q-m8-066",
    moduleId: "mod-8",
    topic: "Wi-Fi 5 GHz & DFS",
    type: "short",
    source: "Extra Practice (Lec 8, Slide 64)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 3,
    prompt: String.raw`What is <strong>Dynamic Frequency Selection (DFS)</strong> in the 5 GHz Wi-Fi band, why is it required, and what user-visible symptom occurs when DFS triggers?`,
    diagramId: null,
    answerText: String.raw`<ul>
  <li><strong>What it is:</strong> A mandatory regulatory mechanism in shared 5 GHz channels (U-NII-2 and U-NII-2 Extended) where a Wi-Fi Access Point monitors the channel for radar signals.</li>
  <li><strong>Why required:</strong> Radars (weather, aviation, military) hold primary priority in those bands; Wi-Fi must vacate the channel immediately to avoid interfering with safety-critical radar systems.</li>
  <li><strong>User-visible symptom:</strong> When radar is detected, the AP automatically switches to another channel and all connected clients must switch with it — causing <strong>momentary connection drops</strong> (Lec 8, Slide 64).</li>
</ul>`,
    explanation: String.raw`<p><strong>Rubric (3 marks):</strong> 1 mark definition/radar detection, 1 mark why required (shared radar bands / U-NII-2 &amp; 2-Ext), 1 mark momentary connection drop when AP switches channels.</p>`
  },
  {
    id: "q-m8-067",
    moduleId: "mod-8",
    topic: "Wi-Fi MAC (CSMA/CA & Hidden Node)",
    type: "short",
    source: "Extra Practice (Final 2024-2025 MCQ 60 Follow-up)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "medium",
    marks: 4,
    prompt: String.raw`Explain (a) why IEEE 802.11 Wi-Fi uses <strong>CSMA/CA</strong> instead of wired Ethernet's <strong>CSMA/CD</strong>, (b) what the <strong>Hidden Node Problem</strong> is, and (c) how the <strong>RTS/CTS handshake</strong> solves it.`,
    diagramId: null,
    answerText: String.raw`<p><strong>(a) CSMA/CA vs CSMA/CD:</strong> Wired Ethernet listens to the cable voltage while transmitting to detect collisions immediately (CSMA/CD). A Wi-Fi radio's own transmit signal overwhelms its receiver by tens of dB, so it <em>cannot detect collisions while transmitting</em>. Therefore Wi-Fi uses <strong>CSMA/CA (Collision Avoidance)</strong>: listen before talking, random backoff, and explicit ACKs.</p>
<p><strong>(b) Hidden Node Problem:</strong> Nodes A and C are both inside AP B's coverage radius, yet <em>out of range of each other</em> (hidden by distance or an obstacle). A listens, hears silence, and transmits to B while C simultaneously transmits to B — causing a collision at B!</p>
<p><strong>(c) RTS/CTS Solution:</strong> A sends a short <strong>RTS (Request-to-Send)</strong> frame to B. B replies with <strong>CTS (Clear-to-Send)</strong> specifying a reservation duration (NAV timer). Node C hears B's CTS (even though it couldn't hear A!) and stays silent until A finishes and receives B's ACK.</p>`,
    explanation: String.raw`<p><strong>Rubric (4 marks):</strong> 1 mark why CSMA/CD fails wirelessly, 1 mark Hidden Node geometry (A &amp; C reach B but not each other), 2 marks RTS/CTS + NAV virtual carrier sensing.</p>`
  },
  {
    id: "q-m8-068",
    moduleId: "mod-8",
    topic: "Wi-Fi 2.4 GHz Channels",
    type: "tf",
    source: "Extra Practice (Lec 8, Slides 63 & 65)",
    sourceBadge: "Extra Practice",
    frequency: "high-yield",
    clo: "CLO2",
    difficulty: "easy",
    marks: 1,
    prompt: String.raw`<strong>True or False:</strong> All 14 channels in the 2.4 GHz Wi-Fi band are legally available in every country, and each channel is \(20\text{ MHz}\) wide with \(20\text{ MHz}\) spacing between adjacent channel centers.`,
    diagramId: null,
    answerBool: false,
    explanation: String.raw`<p><strong>False.</strong> Double trap! (1) Availability depends on country (11 in US/FCC, 13 in Europe/ETSI, 14 in Japan). (2) In 2.4 GHz, each channel is <strong>\(22\text{ MHz}\) wide</strong> with centers spaced only <strong>\(5\text{ MHz}\) apart</strong> (except Ch 14, which is \(12\text{ MHz}\) above Ch 13). It is the <em>5 GHz</em> band that has \(20\text{ MHz}\) non-overlapping channels!</p>`
  }
);
